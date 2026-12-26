# Stage 19 plan: Cloud & DevOps

_Written 26 December 2026, before the lessons. Source of truth for structure: `content-src/curriculum.yaml` → `stage19`._

## Audience and approach

Riham can build, evaluate and operate AI applications (Stages 15 to 18). Stage 19 is about **where they run**: rented storage and computers, services that take work away, containers, a cluster that repairs itself, infrastructure as text, and GPUs that cost money every second.

Same lesson standard as Stage 18: 10 sections + quiz, 2–3 runnable examples, 3 auto-checked exercises, 6 quiz questions, one predict and one flow widget, ≤ 26 KB (aim: 20).

**Browser vs local.** Exercises rebuild the mechanism in plain Python (object store with conditions, policy evaluation, function pool, scheduler, reconciliation loop, plan graph, lock, autoscaler, failover). Time is simulated with a stated clock. One `norun` block per lesson shows the real tool: boto3 against moto (an imitation of AWS in memory), Dockerfiles built with Docker, Kubernetes files checked with kubeconform, workflows checked with actionlint, Terraform files planned and applied with OpenTofu. No cloud account is used, nothing is rented.

**Decided by Riham on 26 December 2026:** download the small set (`python:3.13-slim`, `alpine`, OpenTofu, kubeconform, actionlint, PyPI packages). No local cluster (kind), so Kubernetes files are checked, not run.

## Facts (checked 26 December 2026)

| Topic | Fact | Source |
|---|---|---|
| Versions used | Docker 29.10.2, OpenTofu 1.13.13, kubeconform 0.8.0, actionlint 1.7.12, boto3 1.45.8, moto 5.2.7 | installed |
| Current versions | Terraform 1.17.3, Kubernetes 1.38 (16 December 2026) | checkpoint-api.hashicorp.com, kubernetes.io |
| S3 | strong consistency after writes; `If-None-Match: *` and `If-Match` for conditional writes, 412 if refused; no minimum time for Standard, 30 days for Standard-IA, 90 for Glacier Instant and Flexible, 180 for Deep Archive; IA is billed for at least 128 KB per object | docs.aws.amazon.com |
| Lambda | **30 minutes** maximum (long known as 15), 90 for some calls on Managed Instances; 128 MB to 10,240 MB; 6 MB per request and answer, 200 MB streamed, 1 MB asynchronous; image up to 10 GB; 1,000 at the same time by default; 1,000 new environments per 10 s and function | docs.aws.amazon.com |
| EC2 Spot | notice two minutes before, best effort; a rebalance recommendation may come earlier | docs.aws.amazon.com |
| Capacity Blocks | reserve GPUs up to 8 weeks ahead, up to 64 machines per block | docs.aws.amazon.com |
| EKS | 14 months standard support, then 12 months extended for a surcharge; newest version offered: 1.37 | docs.aws.amazon.com |
| SageMaker AI | four ways to serve; serverless 1 to 6 GB memory; asynchronous up to 1 GB and one hour, can go to zero | docs.aws.amazon.com |
| Google | Vertex AI has been part of the "Gemini Enterprise Agent Platform" since 22 April 2026; the roadmap's name stays in the titles | docs.cloud.google.com |
| Cloud Run | GPUs (L4 24 GB, RTX PRO 6000 96 GB), instance-based billing, down to zero; SIGTERM, then SIGKILL | docs.cloud.google.com |
| Google Spot | up to 30 seconds' notice by default, 120 can be set | docs.cloud.google.com |
| Azure | Microsoft Foundry: global, data zone and geography-bound deployments; pay per token, provisioned (PTU) or batch (50% off, 24 hours); 429 when full, optional spillover | learn.microsoft.com |
| Kubernetes | Ingress API frozen, Gateway recommended; autoscaler: `ceil(copies × value / target)`, tolerance 0.1, 5 minutes stabilisation downwards; 1.38: resizing whole pods and partitionable devices are stable | kubernetes.io |
| GitHub Actions | 256 jobs per matrix, 6 hours per job on GitHub's runners; one waiting run per concurrency group by default, queueing can be switched on | docs.github.com |
| Terraform | S3 locking with `use_lockfile`, DynamoDB locking deprecated; `ephemeral` values since 1.10, write-only arguments since 1.11 | developer.hashicorp.com |
| GPU prices | H100 on demand about 2 to 7 dollars per hour depending on the provider (comparison sites, not official price lists) | thundercompute.com, nanobook.cc |

## Topic tree → lessons → modules

| Module | Roadmap leaf → lessons |
|---|---|
| `s19-m01` Renting Computers and Storage (6) | AWS: **S3** → l01 objects, conditions · l02 rights and costs · **EC2** → l03 machines · l04 spot · **Lambda** → l05 functions · l06 events |
| `s19-m02` Managed Services on Three Clouds (5) | AWS: **ECS & EKS** → l01 · **SageMaker Basics** → l02 · **Google Cloud & Vertex AI** → l03, l04 · **Microsoft Azure AI** → l05 |
| `s19-m03` Containers and Kubernetes (6) | **Docker** → l01 images · l02 processes · **Kubernetes** → l03 reconciliation · l04 scheduling · l05 updates · l06 network and settings |
| `s19-m04` Infrastructure as Text (6) | **GitHub Actions** → l01 matrix, concurrency · l02 reuse, runners · **CI/CD Pipelines** → l03 delivery by comparison · l04 previews · **Terraform** → l05 plan · l06 state |
| `s19-m05` GPUs, Load and Failure (5) | **GPU Cloud Infrastructure** → l01 choice and price · l02 interruptible training · **Deployment & Scaling** → l03 autoscaling · l04 slow starts · l05 regions |

Total: 28 lessons, 5 module exams (21 questions + 3 challenges each), `stage19-final` (40 + 4), 3 projects.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 19 adds |
|---|---|---|
| Layers, digests, canary, OIDC | `s18-m05-l02` | multi-stage builds, size, processes and signals, clusters |
| Jobs, caches, untrusted code in CI | `s18-m05-l01` | matrix, concurrency, reusable workflows, own runners |
| Draining, health | `s16-m04-l01`, `s17-m01-l01` | who sends the signals, and probes |
| Rolling updates, capacity | `s17-m05-l04`, `s16-m05-l03` | the controller behind it, autoscaling |
| Idempotency, leases, dead letters | `s17-m01-l04`, `s17-m03-l04`, `l05` | the same with managed queues and functions |
| Checkpoints | `s05-m03-l04`, `l05` | how often, with interruptions |
| Memory, price per token | `s16-m05-l01`, `l03` | choosing machines, commitments, spot |
| Consistency levels | `s09-m04-l05` | copies in several regions |

Left to later stages: secrets, supply chain and law in depth (20); designing whole platforms (21).

## Promises to honour

Object stores with a "latest" pointer, pre-emptible GPUs (`s05-m03-l04`, `s13-m01-l05`); cost from MFU (`s05-m03-l03`) and memory (`s05-m03-l01`); `accelerate launch` on a cluster (`s05-m05-l01`); interconnects (`s05-m05-l02`); hardware by bandwidth and precision (`s05-m05-l03`, `l04`); shared GPUs (`s05-m05-l05`); consistency in distributed databases (`s09-m04-l05`); renting and scaling automatically (`s16-m05-l03`).

## Projects (`content-src/projects-stage19.yaml`)

1. `s19-p1` The Cluster in a Notebook (after `s19-m03`)
2. `s19-p2` Everything from One Repository (after `s19-m04`)
3. `s19-final` Ready for a Bad Day (after `s19-m05`)
