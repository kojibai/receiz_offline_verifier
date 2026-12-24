# What the v131 pressure test measured

The native application drove two workers and a private HTTP Crystal from a separate generator on one Mac. An 800 operation per second schedule offered 3,000,000 starts over 62½ minutes. Every one of the 2,999,671 started operations returned the expected result. The 32-client pool missed 329 starts. The zero-miss condition remains open.

| Operation | p99 from scheduled arrival |
| --- | ---: |
| Idle relay claim | 4.13 ms |
| Signed profile read | 5.32 ms |
| Repeated follow | 5.30 ms |

The workload used synthetic devices and one hot profile. It measured operations on a shared machine. It establishes no daily user count or production latency. All 316 misses observed by the host probe overlapped memory swapping. Thirteen occurred before the probe began. This correlation leaves the exact cause open.

A separate browser test addressed one current intent among a million receipts and a million heads. Discovery ran for 29.15 seconds in the background. The lookup took 4.4 ms at p95 during that work. Reusing an exact receipt in a separate cold test with 11,000 sealed children took 3.53 ms and read no children. Initial publication still processes the sealed history.

Offline file verification has separate evidence in the standalone release. The signed file remains the source.
