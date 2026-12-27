# Caseflow

**Evidence-based escalations for CRM support**

[Open the interactive demo](https://pf-caseflow.vercel.app/) · [Decision logic](public/engine.js) · [Regression tests](engine.test.js)

A duplicate invoice report can trigger a costly mistake if an agent reverses a payment before checking what actually happened. A channel mapping issue and an ordinary help request need very different responses.

## Try it in one minute

1. Open **Billing** and inspect the two remaining findings. The delivery log shows a retry. The payment state is still unknown.
2. Choose **Prepare handoff**, then download the JSON. Finance owns the decision. Remove a finding and the previous packet becomes unavailable.
3. Switch to **How-to** and check both facts. The support agent can prepare an answer without involving finance.

[![Evidence-based escalations for CRM support](docs/cover.png)](https://pf-caseflow.vercel.app/)

## Engineering decision

Ticket and explicit category → required fact set → completeness check → owner and next action → review packet.

A deterministic policy keeps actions separate from suggested language. A future classifier could suggest a category, but a human should confirm sensitive cases. Evidence is keyed by checklist position within the ticket. Repeated checks cannot impersonate a second fact.

## Run and verify

Use Node.js 22 or newer for the tests and Python 3 for a local static server. No install, API key or database is needed.

```sh
git clone https://github.com/paulofsousa/caseflow.git
cd caseflow
npm test
npm start
```

Visit [localhost on port 8080](http://127.0.0.1:8080/). The browser loads native JavaScript modules. Serve the public folder over HTTP rather than opening the HTML file directly.

### Six behaviors covered by the test suite

- never send an incomplete handoff
- duplicate facts cannot pass the gate
- billing requires finance
- routing is an integration issue
- self service can remain with L1
- no automatic side effects

## Deployment and scope

The site is static. Deploy the contents of `public/` with the supplied `vercel.json`. GitHub Actions runs the tests on pushes and pull requests. Deployment is independent of that check.

All tickets and logs are invented. No live AI, billing integration or messaging runs here. A real service needs stable evidence identifiers, access control, durable audit events and authorization at the write boundary. Removing a finding cannot recall a previously downloaded file.

This is an independent portfolio implementation of an engineering problem encountered in professional work. All example inputs are synthetic. No client source code, confidential data or performance claims are included.
