# Standalone v130.0.0 qualification

The [application tag](https://github.com/kojibai/receiz/tree/v130.0.0) resolves to `7621ae640d67770e8616e23145d3217f79f13b65`. The importer checked the exact source tree and 13 release records. Offline Verifier and Studio retain their original bytes. Sports carries the release footer and worker epoch. Settlement carries distribution metadata. The [alignment receipt](../source-alignment.json) enumerates every adjustment.

The [offline browser evidence](../releases/evidence/v130.0.0-offline-runtime.json) records fresh contexts, a Record, a sealed file, a rejected unsigned file and another cold Record verification. Chrome passed in offline mode. WebKit blocked local reads in offline emulation and passed with HTTP and HTTPS blocked independently. Neither successful run made an HTTP request. These local runs establish no hosted rollout or physical iPhone result.

The importer captures its initial state in `source-alignment.pending.json`. The separate browser receipt above records subsequent local qualification. Local tests, lint, build and release lock passed. Hosted qualification remains pending.
