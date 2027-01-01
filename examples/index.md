# Reference examples

Antares Core is a context broker that keeps current state and history. These examples show it working alongside tools that retain their own responsibilities. All use synthetic data, pinned releases, and local loopback services.

## Example catalog

Six runnable examples, all experimental and versioned 0.1.0-preview in the [antares-core-examples repository](https://github.com/antares-intelligence-org/antares-core-examples).

| Example | Status | Version | Source |
|---|---|---|---|
| OpenRig to Antares Core evidence | experimental | 0.1.0-preview | [examples/openrig](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/openrig) |
| Caveman context compression evidence | experimental | 0.1.0-preview | [examples/caveman](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/caveman) |
| OpenTelemetry evidence store | experimental | 0.1.0-preview | [examples/opentelemetry](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/opentelemetry) |
| OpenStudyBuilder metadata portability | experimental | 0.1.0-preview | [examples/osb-metadata](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/osb-metadata) |
| Trigger.dev SDK evidence receipts | experimental | 0.1.0-preview | [examples/trigger-dev](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/trigger-dev) |
| Temporal history progressive disclosure | experimental | 0.1.0-preview | [examples/temporal](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/temporal) |

## OpenRig and Antares Core

- **Problem:** A queue closure is not proof of a successful outcome, authenticated teammate, or complete history.
- **Experiment:** Released OpenRig 0.8.4, three scripted queue transitions, 24 retained telemetry receipts, a two-clock cutoff, and a separate restart control showing one gap. Canonical Antares Core entity content remained unchanged after replay.
- [Watch the recorded proof](https://antares-intelligence.org/examples/media/openrig.mp4)
- [Run the example](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/openrig)
- [Inspect the run evidence](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/openrig/evidence)

Two synthetic terminal seats, not authenticated live agents. History completeness is unknown.

## Caveman and Antares Core

- **Problem:** Repeated tool reads consume context. A changed result may be hidden when context is compressed or incorrectly classified as a duplicate.
- **Experiment:** Released Caveman bin-v5.1.0 and Antares Core v0.1.0; synthetic 164,053 bytes compressed to 565 bytes, recovered exactly, and then deleted. Six linked metadata receipts and both availability states persisted after restart. A separate [issue #1743](https://github.com/JuliusBrussee/caveman/issues/1743) witness reproduced the changed-sibling deduplication bug and tested a separate application-side guard.
- [Watch the recorded proof](https://antares-intelligence.org/examples/media/caveman.mp4)
- [Run the example](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/caveman)
- [Read the independent issue witness](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/caveman/issue-1743)

No model calls, no Caveman proxy patch, no claim about measured billing or model-quality equivalence. No promise of audit acceptance or regulatory compliance. Retention and authorization policies apply.

## OpenTelemetry and Antares Core

- **Problem:** A successful span does not by itself establish whether an application state changed. Trace sampling or missing telemetry can remove part of the operational history.
- **Experiment:** Real OpenTelemetry SDK 1.46.2 and Collector 0.167.0. Two successful tool spans, one proposed and one executed change; actual before/after digests distinguish the outcomes. One deliberately unsampled trace has a retained metadata receipt, while an intentionally omitted terminal receipt is unknown. Seven initial receipts survive restart; conflicting identity returns HTTP 400, an unavailable broker returns HTTP 503, explicit resubmission yields eight final receipts. No raw payloads or model calls.
- [Watch the recorded proof](https://antares-intelligence.org/examples/media/opentelemetry.mp4)
- [Run the example](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/opentelemetry)
- [Inspect the run evidence](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/opentelemetry/evidence)

Application-declared observations, not cryptographic attestation, complete history, automatic delivery, or regulatory compliance. Related [OpenTelemetry discussion #402](https://github.com/open-telemetry/semantic-conventions-genai/issues/402).

## OpenStudyBuilder and Antares Core

- **Problem:** Downstream consumers need the exact terminology they relied on before a correction.
- **Experiment:** 10 actual OSB v2.13.0 source-query checks against a minimal synthetic Neo4j Community graph, followed by 12 live Antares Core replay checks from the captured rows. Exact prior/current records, nulls, filters, pagination, replay and restart readback.
- [Watch the recorded proof](https://antares-intelligence.org/examples/media/osb-metadata.mp4)
- [Run the example](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/osb-metadata)
- [Inspect the capture and live replay evidence](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/osb-metadata/evidence)

Public reproduction replays captured synthetic rows; it does not rerun native OSB, replace Neo4j, prove writes or regulatory compliance, or imply endorsement.

## Trigger.dev and Antares Core

- **Problem:** A retry is not proof of a second action.
- **Experiment:** Trigger.dev handles retrying work. Antares Core can retain selected application observations that distinguish a repeated callback from a second mutation. 16 runtime assertions and five negative controls passed after a fresh public dependency install. A unique operation key caused the second callback to apply no additional mutation. Six metadata receipts survived a broker restart. Conflicting delivery was refused, and absent terminal evidence remained unknown despite a separately observed local mutation.
- [Watch the 55-second walkthrough](https://antares-intelligence.org/examples/media/trigger-dev.mp4)
- [Run the example](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/trigger-dev)
- [Inspect the evidence](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/trigger-dev/evidence)

Synthetic native SDK retry helper, not actual hosted or self-hosted scheduler execution. Not signed receipts, platform attestation, complete coverage, exactly-once semantics, or cross-store atomicity.

## Temporal and Antares Core

- **Problem:** See the business outcome and the evidence behind it.
- **Experiment:** Temporal keeps native Event History. A separate projection can focus attention on business-level events and reveal detail as needed while keeping failed auxiliary work visible. Two completed native workflows: one approved synthetic local effect and one declined. All 52 rendered native event details and five separate receipt details match source artifacts; 19 browser drill-down links tested. Two successful auxiliary activities collapsed by default and two handled failures stayed visible. Five exact Antares Core receipts survived restart; native history remained unchanged.
- [Watch the 51-second walkthrough](https://antares-intelligence.org/examples/media/temporal.mp4)
- [Run the example](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/temporal)
- [Inspect the evidence](https://github.com/antares-intelligence-org/antares-core-examples/tree/main/examples/temporal/evidence)

Completed synthetic histories only. Not native Temporal UI integration, live monitoring, an approval system, signed evidence, cross-store atomicity or production compliance.

All six examples use the [Antares Core v0.1.0 preview](https://github.com/antares-intelligence-org/antares-core/releases/tag/v0.1.0).
