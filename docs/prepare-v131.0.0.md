# Verify a held Original with v131.0.0

**The Original outlives the app. Now the application outlives its host.**

Save [Offline Verifier](../apps/offline-verifier.html) and your complete signed file. Disconnect, open the verifier, select your file and press **Verify**. Keep the Original with its history. A screenshot or a delivery receipt alone does not carry that history.

## What ran locally

Chrome and WebKit each opened five fresh contexts. Each verified a signed text file, rejected unsigned text, verified a PNG receipt and sealed PDF, and verified the first file again. Both engines blocked external requests. All ten checks recorded zero HTTP requests. Inspect the [browser measurements](../releases/evidence/v131.0.0-offline-runtime.json) and [source alignment](source-alignment.md).

The four standalone applications, five supporting assets and eight source release records come from the exact Receiz v131.0.0 tag. The tagged record describes the earlier candidate. The [npm receipt](../releases/evidence/v131.0.0-npm.json) records publication independently. All 1,514 installed files match the qualified local contents. The compressed archive hashes differ. The SDK handles application integration. A standalone verifier never acquires the holder’s signing rights.

These checks establish local file verification. Application deployment, fleet capacity and signed approval have separate evidence.
