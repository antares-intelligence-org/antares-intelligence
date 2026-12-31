# Reference examples

Antares Core is a context broker that keeps current state and history. These examples show it working alongside tools that retain their own responsibilities. Both use synthetic data, pinned releases, and local loopback services.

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

Both examples use the [Antares Core v0.1.0 preview](https://github.com/antares-intelligence-org/antares-core/releases/tag/v0.1.0).
