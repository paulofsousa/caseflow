export const tickets = [
  {
    id: "T-104",
    subject: "Duplicate invoice after retry",
    message:
      "A retry produced two invoice entries for one order. Can you remove the second one?",
    kind: "Billing",
    facts: [
      ["Source order", "One confirmed order"],
      ["Delivery log", "Two attempts with the same event key"],
      ["Ledger", "Two entries, payment state unknown"],
    ],
    next: "Reconcile the payment state before any reversal. Require finance approval.",
  },
  {
    id: "T-105",
    subject: "Inbox stopped updating",
    message: "New messages stopped appearing after we changed the connection.",
    kind: "Integration",
    facts: [
      ["Connection", "New channel selected"],
      ["Delivery log", "Events delivered to previous channel"],
      ["Routing", "Stored mapping still points to previous channel"],
    ],
    next: "Ask the workspace admin to confirm the intended channel before remapping.",
  },
  {
    id: "T-106",
    subject: "Export my contact list",
    message: "Where can I find the CSV export for my own contacts?",
    kind: "How-to",
    facts: [
      ["Permissions", "Export permitted for owned contacts"],
      ["Help center", "Contacts → My contacts → Export CSV"],
    ],
    next: "Open Contacts, select My contacts, then choose Export CSV. Only owned records are included.",
  },
];
export function decision(ticket, checked) {
  const evidence = ticket.facts.filter((_, i) => checked.includes(i));
  const done = evidence.length === ticket.facts.length;
  const self = ticket.kind === "How-to";
  return {
    evidence,
    ready: done,
    owner: self
      ? "L1 support"
      : ticket.kind === "Billing"
        ? "Finance review"
        : "L2 integrations",
    status: !done ? "Checking" : self ? "Reply ready" : "Escalate",
    text: done
      ? ticket.next
      : "Collect all required evidence before preparing a response.",
  };
}
export function packet(ticket, checked) {
  const d = decision(ticket, checked);
  if (!d.ready) throw Error("Incomplete evidence");
  return {
    caseId: ticket.id,
    request: ticket.message,
    owner: d.owner,
    evidence: d.evidence,
    recommendation: d.text,
    automaticWrite: false,
  };
}
