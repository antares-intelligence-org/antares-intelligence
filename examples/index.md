# Reference examples

Antares Core is a context broker that keeps current state and history. These examples show it working alongside tools that retain their own responsibilities. All use synthetic data, pinned releases, and local loopback services.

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

All four examples use the [Antares Core v0.1.0 preview](https://github.com/antares-intelligence-org/antares-core/releases/tag/v0.1.0).
