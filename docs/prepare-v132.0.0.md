# The Memory of Civilization

**Platforms change. Humanity keeps its memory.**

A new custodian can check a signed Original after its first host closes. Save [Offline Verifier](../apps/offline-verifier.html) with the complete file, disconnect, reopen the reader and select **Verify**. Keep the Original and its carried history together.

## What the local tests established

Chrome 159 and WebKit 26.5 each opened five fresh contexts. Both verified signed text, rejected unsigned text, verified a PNG receipt and a sealed PDF, then reopened and verified the first signed file again. All ten checks recorded zero HTTP requests. Review the [browser results](../releases/evidence/v132.0.0-offline-runtime.json).

Both engines blocked HTTP, HTTPS and service workers from launch. Chrome also emulated an offline connection. WebKit’s offline emulator blocked local file navigation or returned a file I/O error before verification. The successful WebKit run used request blocking alone so local files stayed readable.

Run `node scripts/replay-v1320.cjs /path/to/receiz` with the tagged commit available in that checkout, its installed Playwright Core, Chrome and WebKit. Replay checks the file digests and outcomes without altering the receipt.

The [source alignment](source-alignment.md) binds four standalone applications, five supporting assets and 13 release records to [Receiz v132.0.0](https://github.com/kojibai/receiz/releases/tag/v132.0.0). The [npm receipt](../releases/evidence/v132.0.0-npm.json) confirms exact archive matches and 1,566 matching installed files across the SDK, MCP server and AI Skills. The v127 registry remains unchanged.

These checks cover local verification. Hosted availability, deployment, real device coverage and owner approval require their own evidence.
