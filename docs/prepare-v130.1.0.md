# Receiz v130.1.0 offline qualification

**The recipient verifies the Original after the issuing application disappears.** Open the standalone HTML file, select the signed file and press Verify. The verifier reads the proof carried by the file, including its signature and verified history.

## What the browsers checked

Chrome and WebKit each opened the local verifier in five fresh contexts. Both verified the [sealed handoff example](https://github.com/kojibai/receiz/blob/c6ea3582dc32b06a935a253832f0a0694a062ae4/public/media/handoff/handoff-example.receized.txt), rejected an unsigned text file, verified a PNG receipt and a sealed PDF, then verified the first file again in a cold context.

Chrome entered offline mode before file selection. Both engines blocked HTTP and HTTPS before opening the verifier. The [browser receipt](../releases/evidence/v130.1.0-offline-runtime.json) records zero HTTP requests in all ten checks. It binds the verifier digest, fixture digests, engine versions and outcomes. These are local desktop browser results.

## Where signing happens

Offline Studio signs immediately while the enrolled device holds verified Kai continuity. If that continuity breaks, Studio retains submitted work as an unsealed draft in the same browser profile. On recovery the original signer checks its verified history before signing at the recovered pulse. A recipient needs the completed Original. The [conformance record](releases/v130.1.0-conformance.md) covers signing and recovery separately.

## What ships

The [alignment receipt](../source-alignment.json) pins Receiz commit `c6ea3582dc32b06a935a253832f0a0694a062ae4` and all 13 release records. The verifier and Studio match their upstream files byte for byte. Sports carries the release footer and worker version. Settlement carries distribution metadata. The importer keeps the v127 registry, historical receipts and governance authority intact.

## Compare the two revisions

The [Receiz v130.1.0 tag](https://github.com/kojibai/receiz/tree/v130.1.0) points to `51fd4cb8ee2c8bb6837791cd6f6ea3f3873baf4b`. Its immediate successor `c6ea3582dc32b06a935a253832f0a0694a062ae4` pins pnpm for the standalone Academy build, adds an isolation check and updates two documentation files. Every public application, asset and release record has the same bytes at both revisions.

The [offline verifier tag](https://github.com/kojibai/receiz_offline_verifier/tree/v130.1.0) points to `6d361a0608fc140f057a18cf9ae88a83062d22bc`. Its inventory retains the exact successor used to prepare the mirror. That tag's original comparison command expected both Receiz commits to coincide. Run the corrected check from the verifier's main branch with both Receiz revisions and its tag available locally.

```sh
node scripts/verify-v1301-tag.mjs /path/to/receiz
```

The check requires the exact published tag, the exact mirror commit, the direct parent relationship and the four named changes. It rejects any additional change. The original downloaded files, captured browser results and signed history remain intact.
