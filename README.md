# spec-rego desk entry — L043-count

Entry for the make.fun spec-rego desk round (https://make.fun/bounty/desk-spec-rego-20261211),
closing 2026-12-18 20:00 HKT.

- `DESK.json` — the desk entry naming the campaign, exactly as the brief requires:
  `{"schema": "makefun/desk-entry/v1", "campaign": "spec-rego"}`. The brief allows no handle field
  in it; identity comes from the make.fun account that submits (GitHub linking optional).
- Leaf submitted: **L043-count** (weight 2, wave 3, parent L014-collections, already landed).
  Files, in the leaf's owned paths only:
  - `src/builtins/count.js` — replaces the seed stub whole.
  - `test/L043-count.js` — tests against OPA v1.23.0 outcomes.
  - `docs/leaves/L043-count.md` — leaf notes.

To submit (not done yet): join the round with `makefun desk join` from a directory holding only
`DESK.json` (plus optionally a root licence file, a README and make.fun's `.makefun/` files), then
send the leaf's files as a pull request against makedotfun/spec-rego or on the desk while the round
is open. A Solana wallet is needed only to claim a reward (USDC escrow), not to enter.

![make.fun badge](https://make.fun/badge/desk-spec-rego-20261211.svg)
![rank](https://make.fun/badge/desk-spec-rego-20261211/p220043-cpu/spec-rego-count/rank.svg)
![reward](https://make.fun/badge/desk-spec-rego-20261211/p220043-cpu/spec-rego-count/reward.svg)

[View this bounty on make.fun](https://make.fun/bounty/desk-spec-rego-20261211)
