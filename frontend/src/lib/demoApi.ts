import type {
  BreakerStats,
  ClusterSnapshot,
  CostBreakdown,
  DeployRecord,
  DeploymentInfo,
  Envelope,
  MetricSeries,
  PodInfo,
  VersionInfo,
} from "./api";

/* The infrastructure console without an infrastructure.
 *
 * A static copy of the site has no API behind it, so this stands in for one. It
 * answers the same paths with the same shapes as the real backend, in the
 * browser, which means no page had to change to use it: they call /api/... as
 * always and get an answer.
 *
 * It is a simulation and says so. Every response is marked mock, which the
 * panels show as "demo data". The one real thing in it is the deploy history,
 * which is a copy of the real record up to the last release before the cluster
 * was switched off. The pods are a small model of the cluster that ran this
 * site: two API pods and one web pod, and a kill that really does remove one,
 * start a replacement and bring it up a few seconds later, so the chaos button
 * still tells the self-healing story. */

const BOOT = Date.now();
const TAG: string = import.meta.env.VITE_GIT_TAG || "unknown";
const SHA: string = import.meta.env.VITE_GIT_SHA || "unknown";
const NODE = "ip-10-0-1-83";

/* ---------- the pods ---------- */

interface SimPod {
  name: string;
  app: "api" | "web";
  ip: string;
  startedAt: number;
  /* "terminating" until `until`, "pending" until `until`, then running. */
  state: "running" | "terminating" | "pending";
  until: number;
}

const DAY = 86_400_000;
const pods: SimPod[] = [
  { name: "circuit-breaker-api-675b9b885c-mqf9n", app: "api", ip: "10.42.0.136", startedAt: BOOT - 3 * DAY, state: "running", until: 0 },
  { name: "circuit-breaker-api-675b9b885c-psnht", app: "api", ip: "10.42.0.135", startedAt: BOOT - 3 * DAY, state: "running", until: 0 },
  { name: "circuit-breaker-web-cfdfd74d6-6zbll", app: "web", ip: "10.42.0.138", startedAt: BOOT - 3 * DAY, state: "running", until: 0 },
];

const TERMINATING_MS = 2_500;
const PENDING_MS = 4_500;
const KILL_WINDOW_MS = 20_000;
const MIN_READY = 2;
let lastKill = 0;
let nextIp = 140;

function suffix(): string {
  const letters = "abcdefghjklmnpqrstvwxz";
  let out = "";
  for (let i = 0; i < 5; i++) out += letters[Math.floor(Math.random() * letters.length)] ?? "x";
  return out;
}

/* Move the pods along: a terminating pod disappears, a pending one comes up. */
function settle(now: number): void {
  for (let i = pods.length - 1; i >= 0; i--) {
    const pod = pods[i];
    if (!pod) continue;
    if (pod.state === "terminating" && pod.until <= now) pods.splice(i, 1);
    else if (pod.state === "pending" && pod.until <= now) {
      pod.state = "running";
      pod.startedAt = pod.until;
    }
  }
}

function podInfo(pod: SimPod, now: number): PodInfo {
  const running = pod.state === "running";
  const image = `circuit-breaker/${pod.app}:${TAG}`;
  return {
    name: pod.name,
    phase: pod.state === "pending" ? "Pending" : "Running",
    ready: running,
    node: NODE,
    pod_ip: pod.state === "pending" ? null : pod.ip,
    started_at: new Date(pod.startedAt).toISOString(),
    age_seconds: Math.max(0, (now - pod.startedAt) / 1000),
    restart_count: 0,
    containers: [
      {
        name: pod.app,
        image,
        ready: running,
        restart_count: 0,
        state: pod.state === "pending" ? "waiting" : pod.state === "terminating" ? "terminated" : "running",
      },
    ],
  };
}

function cluster(now: number): ClusterSnapshot {
  settle(now);
  const deployment = (app: "api" | "web", desired: number): DeploymentInfo => {
    const of = pods.filter((p) => p.app === app && p.state !== "terminating");
    const ready = of.filter((p) => p.state === "running").length;
    return {
      name: `circuit-breaker-${app}`,
      desired,
      ready,
      available: ready,
      updated: of.length,
      image: `circuit-breaker/${app}:${TAG}`,
    };
  };
  return {
    namespace: "circuit-breaker",
    pods: pods.map((p) => podInfo(p, now)),
    deployments: [deployment("api", 2), deployment("web", 1)],
    observed_at: new Date(now).toISOString(),
  };
}

function killPod(now: number): Reply {
  settle(now);
  const wait = KILL_WINDOW_MS - (now - lastKill);
  if (wait > 0) return reply(429, { detail: `rate limited, retry in ${Math.ceil(wait / 1000)}s` });

  const ready = pods.filter((p) => p.app === "api" && p.state === "running");
  if (ready.length < MIN_READY) {
    return reply(409, { detail: `refusing: only ${ready.length} ready pod(s), minimum is ${MIN_READY}` });
  }

  const victim = ready[Math.floor(Math.random() * ready.length)];
  if (!victim) return reply(409, { detail: "nothing to delete" });

  victim.state = "terminating";
  victim.until = now + TERMINATING_MS;
  pods.push({
    name: `circuit-breaker-api-675b9b885c-${suffix()}`,
    app: "api",
    ip: `10.42.0.${nextIp++}`,
    startedAt: now,
    state: "pending",
    until: now + PENDING_MS,
  });
  lastKill = now;

  return reply(200, {
    killed: victim.name,
    message: "Pod deleted. Kubernetes is rescheduling it now.",
    remaining_ready: ready.length - 1,
  });
}

/* ---------- numbers that look like the real ones ---------- */

/* A small seeded generator, so the same five-minute slot always gives the same
   value and the charts do not shimmer on every refresh. */
function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4_294_967_296;
  };
}

function gauss(next: () => number, mean: number, spread: number): number {
  const u = Math.max(next(), 1e-9);
  const v = next();
  return mean + spread * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function metrics(now: number): MetricSeries[] {
  const slot = 5 * 60_000;
  const current = Math.floor(now / slot);
  const buckets = Array.from({ length: 36 }, (_, i) => current - 35 + i);
  const timestamps = buckets.map((b) => new Date(b * slot).toISOString());
  const series = (label: string, salt: number, mean: number, spread: number): MetricSeries => ({
    label,
    unit: "",
    timestamps,
    values: buckets.map((b) => Math.round(Math.max(0, gauss(seeded(b * 31 + salt), mean, spread)) * 100) / 100),
  });
  return [
    series("CPU utilisation", 1, 12, 4),
    series("Requests", 2, 140, 45),
    series("Errors", 3, 0.4, 0.7),
    series("p95 latency (ms)", 4, 38, 9),
  ];
}

function cost(now: number): CostBreakdown {
  const today = new Date(now);
  const first = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 1));
  const byService = {
    "Amazon Elastic Compute Cloud - Compute": 4.86,
    "Amazon Virtual Private Cloud": 2.19,
    "Amazon Elastic Container Registry": 0.11,
    "AWS Cost Explorer": 0.09,
    "Amazon DynamoDB": 0.02,
  };
  return {
    month_to_date: Math.round(Object.values(byService).reduce((a, b) => a + b, 0) * 100) / 100,
    currency: "USD",
    by_service: byService,
    period_start: first.toISOString().slice(0, 10),
    period_end: today.toISOString().slice(0, 10),
    forecast: 11.4,
  };
}

/* The real deploy history, copied from the running site before it was switched
   off. Every other panel here is a simulation; this one is a record. */
const DEPLOYS: Array<[string, string, string, number, string]> = [
  ["v0.5.5", "f6ce199", "2026-12-09T20:29:19Z", 101, "success"],
  ["v0.5.4", "c99c146", "2026-12-09T20:00:21Z", 100, "success"],
  ["v0.5.3", "8af0b2c", "2026-12-01T14:50:57Z", 101, "success"],
  ["v0.5.2", "b116d06", "2026-12-01T14:26:43Z", 84, "success"],
  ["v0.5.1", "2d848d3", "2026-11-30T13:24:47Z", 89, "success"],
  ["v0.5.0", "9324add", "2026-11-28T04:03:52Z", 90, "success"],
  ["v0.4.0", "a2d1595", "2026-11-27T08:13:58Z", 121, "success"],
  ["v0.3.0", "7f9a801", "2026-10-21T20:41:32Z", 132, "success"],
  ["v0.2.2", "63254df", "2026-08-17T12:15:37Z", 109, "success"],
  ["v0.2.1", "2dc4883", "2026-08-17T11:42:02Z", 103, "success"],
  ["v0.2.0", "717db60", "2026-08-17T11:30:25Z", 85, "success"],
  ["v0.1.9", "08e9bde", "2026-08-17T11:24:06Z", 139, "success"],
  ["v0.1.8", "211db5e", "2026-08-17T10:55:32Z", 104, "success"],
  ["v0.1.7", "7694f72", "2026-08-17T10:18:50Z", 146, "success"],
  ["v0.1.6", "9d3d498", "2026-08-17T10:06:22Z", 144, "success"],
  ["v0.1.5", "6d3252e", "2026-08-17T09:25:42Z", 129, "success"],
  ["v0.1.4", "43c799b", "2026-08-17T08:42:27Z", 129, "success"],
  ["v0.1.3", "e80569e", "2026-08-17T08:35:11Z", 92, "failed"],
];

function deploys(): DeployRecord[] {
  return DEPLOYS.map(([git_tag, git_sha, started_at, duration_seconds, status]) => ({
    deploy_id: started_at,
    git_sha,
    git_tag,
    actor: "animesh-samal",
    started_at,
    duration_seconds,
    status,
    environment: "prod",
  }));
}

function breakers(now: number): { breakers: BreakerStats[] } {
  const beats = Math.floor((now - BOOT) / 15_000);
  const closed = (name: string, base: number, every: number): BreakerStats => ({
    name,
    state: "closed",
    consecutive_failures: 0,
    total_failures: 0,
    total_successes: base + Math.floor(beats / every),
    total_rejections: 0,
    opened_at: null,
    last_error: null,
  });
  return {
    breakers: [
      closed("content", 3, 40),
      closed("dynamodb", 12, 4),
      closed("cloudwatch", 16, 4),
      closed("kubernetes", 48, 1),
      closed("cost-explorer", 5, 20),
    ],
  };
}

function version(): VersionInfo {
  return {
    app: "circuit-breaker",
    environment: "demo",
    git_sha: SHA,
    git_tag: TAG,
    build_time: new Date(BOOT).toISOString(),
  };
}

/* ---------- the routes ---------- */

interface Reply {
  status: number;
  body: unknown;
}

function reply(status: number, body: unknown): Reply {
  return { status, body };
}

function envelope<T>(data: T): Envelope<T> {
  return { data, source: "mock", degraded: false, age_seconds: 0, breaker_state: "closed", error: null, mock: true };
}

function route(method: string, path: string, now: number): Reply {
  if (path.startsWith("/admin")) {
    return reply(503, { detail: "The admin panel is not available on this copy of the site." });
  }
  switch (`${method} ${path}`) {
    case "GET /version":
      return reply(200, version());
    case "GET /cluster":
      return reply(200, envelope(cluster(now)));
    case "GET /metrics":
      return reply(200, envelope(metrics(now)));
    case "GET /cost":
      return reply(200, envelope(cost(now)));
    case "GET /deploys":
      return reply(200, envelope(deploys()));
    case "GET /breakers":
      return reply(200, breakers(now));
    case "POST /chaos/kill-pod":
      return killPod(now);
    case "GET /content":
      // Nothing saved: the pages use the content built into them.
      return reply(200, { version: 0, content: null, updated_at: null, source: "unavailable" });
    default:
      return reply(404, { detail: "Not Found" });
  }
}

/* Answer /api calls in the browser. Everything else goes to the network as usual. */
export function installDemoApi(): void {
  const realFetch = window.fetch.bind(window);

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    const path = new URL(url, window.location.origin).pathname;
    if (!path.startsWith("/api/")) return realFetch(input, init);

    const method = (init?.method ?? (input instanceof Request ? input.method : "GET")).toUpperCase();
    // A little latency, so the panels behave the way they do against a network.
    await new Promise((resolve) => setTimeout(resolve, 40 + Math.random() * 80));

    const { status, body } = route(method, path.slice("/api".length), Date.now());
    return new Response(JSON.stringify(body), {
      status,
      headers: { "Content-Type": "application/json" },
    });
  };
}
