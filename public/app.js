import { tickets, decision, packet } from "./engine.js";
const app = document.querySelector("#app");
let active = 0,
  checks,
  packets;
function reset() {
  active = 0;
  checks = [[0], [], []];
  packets = {};
  render();
}
function render() {
  const t = tickets[active],
    ids = checks[active],
    d = decision(t, ids);
  app.innerHTML = `<div class="grid"><section class="card">
 <div class="row"><h2>Support desk</h2><span class="pill">${Object.keys(packets).length} / 3 prepared</span></div>
 <div class="tools gap">${tickets.map((ticket, i) => `<button data-pick="${i}" aria-pressed="${active === i}">${ticket.kind} ${packets[i] ? "✓" : ""}</button>`).join("")}</div>
 <div class="note"><small>${t.id} · Customer request</small><h2 style="margin:6px 0">${t.subject}</h2><p>${t.message}</p></div>
 <div class="row gap"><h3>Evidence checklist</h3><small>${ids.length} of ${t.facts.length} checked</small></div>
 <div class="list">${t.facts.map(([k, v], i) => `<button data-check="${i}" aria-pressed="${ids.includes(i)}">${ids.includes(i) ? "✓" : "＋"} &nbsp; ${k}<span style="font-weight:400;display:block;margin-left:24px">${ids.includes(i) ? v : "Inspect finding"}</span></button>`).join("")}</div></section>
 <aside class="card"><div aria-live="polite"><div class="label">Decision</div><div class="number">${packets[active] ? "Prepared" : d.status}</div></div><div class="row"><small>Assigned to</small><strong>${d.owner}</strong></div><hr>
 <div><div class="label">Recommended action</div><p>${d.text}</p></div>
 <div class="note"><strong>Read-only by design</strong><p>No messages, ledger changes or account edits. A person must act on the recommendation.</p></div>
 <button class="main" id="prepare" ${d.ready ? "" : "disabled"}>${packets[active] ? "Download evidence JSON" : d.owner === "L1 support" ? "Prepare reply" : "Prepare handoff →"}</button>
 <p class="muted">Decisions use explicit rules, not a live AI service. Toggle any finding to invalidate a prepared response.</p></aside></div>`;
}
app.onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.pick !== undefined) active = +b.dataset.pick;
  if (b.dataset.check !== undefined) {
    const i = +b.dataset.check,
      ids = checks[active];
    checks[active] = ids.includes(i) ? ids.filter((x) => x !== i) : [...ids, i];
    delete packets[active];
  }
  if (b.id === "prepare") {
    if (packets[active]) {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(
        new Blob([JSON.stringify(packets[active], null, 2)], {
          type: "application/json",
        }),
      );
      a.download = tickets[active].id + ".json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } else packets[active] = packet(tickets[active], checks[active]);
  }
  render();
};
document.querySelector("#reset").onclick = reset;
reset();
