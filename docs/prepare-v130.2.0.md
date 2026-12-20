# Verify a held Original with v130.2.0

**The Original outlives the app. Now the application outlives its host.**

Save [Offline Verifier](../apps/offline-verifier.html) and the signed Original. Disconnect, open the verifier, select the exact file and press **Verify**. Inspect the signature and carried history. Close the browser, open a new session and select the saved file again.

## What ran locally

Chrome and WebKit each opened five fresh contexts. Each engine verified a sealed text file, rejected an unsigned file, verified a PNG receipt and a sealed PDF, then verified the same text Original again. All ten checks recorded zero HTTP requests. Both engines blocked HTTP and HTTPS before navigation. Chrome also entered offline mode before file selection. The [browser receipt](../releases/evidence/v130.2.0-offline-runtime.json) records fixture and verifier digests, engine versions and results.

The [SDK handoff](releases/v130.2.0-conformance.md) uses separate browser profiles and two Crystal processes. Its peer transfer and local Kai setup belong to the SDK. The standalone verifier verifies the file the holder selects. [Read the handoff guide](offline-handoff.md).

## What the distribution contains

The [source inventory](../source-alignment.json) pins Receiz commit `c7736fe3ca74f70b13f12c4ad02592e6a5048b93`. All four public applications, five assets and thirteen release records match their committed source bytes without distribution edits. The [npm receipt](releases/v130.2.0-package-publication-evidence.json) compares all three published developer packages with their original archives.

Run `npm test`, `npm run lint`, `npm run build` and `npm run release:lock -- v130.2.0` in this repository. The local import uses the existing pre-tag preparation path. Normal qualification requires the exact matching source tag. CI, repository tags, hosted deployment and live verification remain separate.
