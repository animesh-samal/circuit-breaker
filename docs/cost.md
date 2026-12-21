# What the site costs, and the static copy

This page covers what the running site costs on AWS, how to see the real bill,
and how to switch to a copy of the site that costs close to nothing and looks the
same.

## What costs money

The cluster is one small server and a few things attached to it. Everything else
in Terraform is free or pennies at this size.

| Resource | About, per month |
| --- | --- |
| The server (EC2, `t3.micro` by default, `t3.small` if `terraform.tfvars` says so) | $8 to $16 |
| The public IPv4 address | $3.65 |
| The server's disk (20 GB) | $1.80 |
| ECR, DynamoDB, CloudWatch, the Terraform state bucket | under $1 together |
| **Total** | **about $13 to $22** |

These are estimates from public prices for Mumbai (`ap-south-1`), not a reading
of your bill. The site has run since mid-August, so before any credits that is
very roughly $50 to $90 so far.

The Cost panel on the Infrastructure page showed about $0.00 for December. That
panel adds up each service's cost *after* credits and free tier, so a server
covered by credits shows as nothing. It is not proof that nothing is being used.

## How to see the real bill

The AWS console is the only place that has it. As the account's owner:

1. Billing and Cost Management, then **Bills**. This lists charges by service
   for a month, before credits.
2. Billing and Cost Management, then **Credits**. If the account is on the free
   plan, this shows what is left and when it runs out.
3. Cost Explorer: group by service, and untick **Credit** under Charge type to
   see the gross figure.

If credits are covering it today, they do not last. Once they are gone, or the
free plan ends, the $13 to $22 a month becomes real.

## The static copy

The same site, built with `VITE_STATIC_MODE=true`, with nothing behind it: no
server, no cluster, no API, no AWS. It is plain files that GitHub Pages serves for
free.

What visitors see is the same pages, in the same design. Three things differ,
and each is stated on the page rather than hidden:

- **The Infrastructure page runs on a simulation.** Pods, metrics, spend and
  circuit breakers are modelled in the browser (`frontend/src/lib/demoApi.ts`).
  Every panel is labelled "demo data", the intro says there is no cluster, and
  the status badge says "simulated cluster". The deploy history is the exception:
  it is a copy of the real record up to v0.5.5.
- **The chaos button still works**, on the simulated pods: one goes, a
  replacement starts, and it is ready a few seconds later.
- **The admin panel is not available.** It needs a database and a bucket. Change
  the site by editing `frontend/src/content/profile.ts` and replacing
  `frontend/public/Animesh_Samal_CV.pdf`, then publish a release.

The labels are on purpose. The site's own rule, written at the top of
`backend/app/clients/mock.py`, is that fake telemetry must never be
indistinguishable from real telemetry. A recruiter who reads "live from
Kubernetes" and then finds there is no cluster is a worse outcome than a small
"demo data" tag.

The normal build is unchanged. Nothing from the simulation is in it.

## Switching over

Do these in order. The AWS site keeps working until step 5.

1. Merge the pull request that adds this, and publish a release as usual. The
   AWS release still runs, because nothing has switched yet.
2. In GitHub, Settings, then Pages: set **Source** to **GitHub Actions**.
3. Run the **Publish static site** workflow once by hand (Actions tab, then Run
   workflow). It builds the static copy and publishes it. Check it in the
   workflow's summary link.
4. In Settings, then Pages, set the **Custom domain** to `animesh.space`.
5. At the place that holds the domain's DNS, point it at GitHub Pages:

   - `animesh.space`: four `A` records, `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153`, and (optionally) four `AAAA` records,
     `2606:50c0:8000::153` to `2606:50c0:8003::153`.
   - `www`: a `CNAME` to `animesh-samal.github.io`.

   Check GitHub's current Pages documentation for these addresses before
   entering them. Remove the old `A` record that points at the server's IP.
6. Back in Pages, tick **Enforce HTTPS** once GitHub has issued the certificate.
   That can take from a few minutes to an hour, and the site may show a
   certificate warning until it does.
7. Set the repository variable `DEPLOY_TARGET` to `pages` (Settings, Secrets and
   variables, Actions, Variables). From now on a version tag publishes the static
   copy and no longer deploys to AWS.

Leave the AWS stack running for a day or two after step 5, so you can go back
instantly if something is wrong.

## Going back

Point the DNS records at the server's Elastic IP again, and set `DEPLOY_TARGET`
to `aws` (or delete it). If the stack has been destroyed, run `terraform apply`
in `terraform/envs/prod` first and publish a release.

## Turning the AWS stack off

Only after the static copy has been working for a day or two. This stops the
cost. Nothing in your code is touched.

1. Empty the container image repositories, because Terraform cannot delete a
   repository that still has images:

   ```
   aws ecr delete-repository --force --repository-name circuit-breaker/api --region ap-south-1
   aws ecr delete-repository --force --repository-name circuit-breaker/web --region ap-south-1
   ```

2. Destroy the stack. Read the plan: it should list the server, the address, the
   network, the registries, the tables, the alarms and the deploy role.

   ```
   cd terraform/envs/prod
   terraform destroy
   ```

3. Leave `terraform/bootstrap` (the state bucket) in place. It costs pennies and
   is what lets you rebuild later. To remove it as well, destroy it last, and
   remove its `prevent_destroy` first.
4. The next day, check **Bills** in the console. A running server, an address or
   a disk still on the list means something was missed.

The AWS Budget that emails you is part of the stack and goes with it. If you want
an alert on the account anyway, set one up in Billing and Cost Management, then
Budgets. It is free.
