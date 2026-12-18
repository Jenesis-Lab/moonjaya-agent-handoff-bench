# Agent Handoff Bench

A standalone synthetic benchmark for one question: when a person takes over from an agent, can an outdated action still change the result?

Run with Node.js 20 or later. No installation, API key, network access, or real desktop session required.

```sh
node benchmark.cjs
```

The fixture checks queue clearing, blocked commits during pause, explicit handback, stale acknowledgments, obsolete actions after handback, single commits, and invalidation even when the editor revision has not changed. A failed assertion exits nonzero.

The timing field is the 95th percentile of **batches of 1,000 synthetic cycles** on the current machine, including allocation, planning, enqueueing, pausing, and assertions. It is not user-facing latency or a competitor comparison. The serial trusted fixture does not authenticate actions, prove concurrency guarantees, cancel external writes, or control devices. It is not Moonjaya app code.

MIT licensed; see [LICENSE](LICENSE).
