# From a delivery photo to proof in your customer’s hands

**Submit once. Keep the signed Original. Verify it anywhere.**

A driver delivers a package outside coverage. The customer wants proof of delivery. The driver keeps working even through a restart. The customer checks the finished file independently.

## On the driver’s device

1. Open [Offline Studio](../apps/offline-record-seal.html). Complete first enrollment online. Keep the same browser profile and the same Studio file until every pending submission finishes.
2. Add the photo and note, then tap Seal. With verified Kai continuity, Studio signs immediately, including offline.
3. If Studio says **Still unsealed**, keep the browser data and the source photo. The draft belongs to that device, identity and enrolled signer. Close and reopen the same tool if needed. To withdraw the submission before signing starts, choose **Cancel pending seal**.
4. Restore connectivity with Studio open or reopen it after reconnecting. The signer checks its verified history and completes the seal automatically at the recovered pulse. The signature records the time of sealing. The time of the earlier tap remains unknown.
5. Choose **Save signed original**. Give the customer the exact saved file. Confirm that the copy verifies before choosing **Remove local copy**.

## On the customer’s device

Open [Offline Verifier](../apps/offline-verifier.html), select the Original and press **Verify**. Inspect the signature and the history inside that file. Keep the Original with the delivery record. A screenshot of a result leaves the customer without the signed bytes.

## If something interrupts the handoff

| What you see | What to do |
| --- | --- |
| A draft disappears after switching identities | Return to the same browser profile, tool, identity and enrolled signer. |
| The device reports a storage failure | Keep the page open and retain the source. Save a completed Original immediately. |
| Studio asks for review | Check saved Originals before submitting again. An uncertain signature or conflicting history stops automatic signing. |
| The recipient sees an unsigned file | Send the downloaded signed Original. A draft and the source photo remain separate from the proof. |

Clearing browser data or ending a private session risks losing pending work. Signed Originals already saved outside the browser retain their proof.

## Carry a public Ledger between devices

The SDK’s **examples/kai-peer.html** exchanges public Ledger Originals and standalone KaiSigils over a direct connection. Compare the pairing codes and approve sharing on both screens. Close the first device. The receiving device keeps its own verified history. Export the exact files before removing browser storage. Private keys and unsealed submissions stay on the original device.

[Inspect the browser results](prepare-v130.2.0.md) · [Review the v130.1 recovery tests](releases/v130.1.0-conformance.md) · [Build a custom integration](releases/v130.2.0-migration.md)
