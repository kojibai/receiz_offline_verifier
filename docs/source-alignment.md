# Current standalone source alignment

Receiz commit `aca579ade6c6e5e69ffb74a952284625d99300cb` supplies release `131.0.0`. The release book contains 8 files with aggregate SHA-256 `8f04b5a2888c189e7fa5f5e521a639b88902aaa09255c5f6e10ddee0ee65bee7`.

The importer preserves all source inputs under source-inputs/v131.0.0/ and checks each application, asset and release record against its source. Canonical verifier and Studio are byte-identical. Any explicitly selected Sports release-footer/worker epoch or settlement distribution-meta adjustment is enumerated and reproducible. Verification and Settlement JavaScript stay intact. Historical records, source-alignment receipt and inherited v127 law remain intact.

The [local qualification record](prepare-v131.0.0.md) separates file verification from tag and deployment status. CI checks the distribution without publishing it.

## Current governance authority

The main implementation uses the designated Receiz identity to seal governance and release attestations locally. Carried source, exact membership, predecessor and Kai succession are verified offline. GitHub and a public keyring cannot replace that source or independently rotate authority. Historical Ed25519/HMAC records remain historical evidence.

The implemented main-repository commands are `governance:sign-artifacts`, `governance:verify-artifact-signature`, `release:attest` and `release:verify-attestation`. They are not commands implemented by this static repository. The main implementation requires build, conformance and approval evidence before release attestation; this synchronization does not claim those gates ran. Private identity files and signer secrets are excluded.

The versioned governance standards preserved here describe their archived boundary. For current operation, follow this source-aligned description and the current [governance documentation](https://docs.receiz.com). Public audit disclosure belongs in [reality-grade-infrastructure](https://github.com/kojibai/reality-grade-infrastructure); this repository retains the offline applications and product release history.
