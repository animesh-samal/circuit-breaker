/* Which kind of copy of the site this is.
 *
 * The normal build talks to the API and the cluster behind it. A build made with
 * VITE_STATIC_MODE=true has no backend at all: it is plain files that can be
 * served from anywhere, and the infrastructure console runs on a simulation
 * (see demoApi.ts) that says so on every panel. The point is cost: the static
 * copy needs no server, no cluster and no AWS account.
 *
 * Kept in its own tiny module so the pages can ask without pulling the
 * simulation into a normal build. */
export const STATIC_MODE = import.meta.env.VITE_STATIC_MODE === "true";
