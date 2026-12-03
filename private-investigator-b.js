export default [
  {
    a: "Duplicate evidence",
    d: "How to handle duplicate evidence in investigations: identifying copies, avoiding false corroboration and keeping a clean, deduplicated evidence set.",
    i: "In large investigations the same email, document or image often turns up many times: in several mailboxes, on backups and in forwarded chains. Treating each copy as separate evidence can create a false impression of corroboration and bloat the review. Handling duplicates properly saves time and protects the integrity of your conclusions.",
    s: [
      ["Why duplication is a problem", "Ten copies of one email do not prove it ten times over. If reviewers count them as independent confirmations, conclusions look stronger than they are. Duplicates also waste effort, since the same item is reviewed repeatedly and may receive inconsistent treatment. Near-duplicates, such as slightly different drafts, are harder to spot and can be more important than exact copies."],
      ["Identify and group", "Use file hashes to find exact duplicates, and comparison tools to find near-duplicates and different versions. Group them under one master item and keep a record of where each copy was found. The location of a copy can itself be evidence: that a person had a document in their mailbox suggests they received it, though not necessarily that they read it."],
      ["Keep independence clear", "When describing corroboration, distinguish truly independent sources from copies of one source. Identify the earliest known version and how others derive from it. Do not delete duplicates from the evidence set, but classify them. If a later version differs from an earlier one, preserve both and note the changes. A deduplicated view makes review faster, while the complete set remains available."]
    ],
    c: ["Use hashes for exact duplicates and tools for near-duplicates", "Group copies under one master item", "Record where each copy was found", "Separate copies from independent corroboration", "Preserve all versions and note differences"],
    q: [["Should duplicates be deleted?", "No. Group and label them. Their locations and differences can be informative, and deletion removes the audit trail."], ["Does finding a copy prove someone read it?", "No. It shows the item reached a location, not that the person opened or understood it."]]
  },
  {
    a: "Missing records",
    d: "How to deal with missing records in investigations: working out what should exist, why it may be absent and how to report gaps without speculation.",
    i: "Every investigation meets records that should exist but do not: logs that were not kept, messages deleted, files that cannot be found. A missing record is a finding in itself, but not necessarily a sign of wrongdoing. Handling absence carefully means establishing what should exist, why it might not and what that means for your conclusions.",
    s: [
      ["Establish what should exist", "Work out from policies, systems and normal practice which records would be expected. Ask custodians what their systems keep and for how long, since retention periods explain many absences. Compare with other records that refer to the missing item, such as a reply to a message that is not in the mailbox. These references show that something existed even if you cannot see it."],
      ["Consider the possible explanations", "Records may be missing because of routine deletion, system failure, migration, a misfiled paper copy or because they were never created. Occasionally they have been removed deliberately. Look at the pattern: random gaps suggest technical causes, whereas targeted gaps around a key period may need further inquiry. Avoid leaping to the conclusion that anything is concealed."],
      ["Report gaps and seek alternatives", "Describe each gap exactly, with the expected content, the custodian asked and their explanation. Look for alternative sources: backups, recipients’ copies, third-party logs and system audit trails. If nothing can be recovered, state the effect on your conclusions. Findings that depend on missing material should be expressed as provisional, and the report should not fill the gap with assumption."]
    ],
    c: ["Identify which records should exist and why", "Check retention periods with custodians", "Look for references to the missing item elsewhere", "Search backups, recipients and third-party sources", "Record gaps and their effect on findings"],
    q: [["Does a missing record mean someone deleted it?", "Not necessarily. Technical limits, retention policies and human error are common. Look for evidence before suggesting deliberate removal."], ["Can deleted data always be recovered?", "No. Recovery depends on the system and how quickly action is taken. A specialist can advise."]]
  },
  {
    a: "Chain of custody",
    d: "What chain of custody shows in an investigation: recording who collected, stored and transferred each item so evidence can be trusted and defended.",
    i: "Chain of custody is the documented trail of who has had control of an item of evidence from collection to presentation. Its purpose is to show that the item is what it is claimed to be and has not been altered. Even simple investigations benefit from a lightweight version of this discipline.",
    s: [
      ["What the record should include", "Record the item description and reference, the date, time and place of collection, who collected it and how, and where it was stored. Each transfer adds an entry: who handed it over, who received it, when and why. For digital items include hash values taken at collection, so that later copies can be checked against the original."],
      ["Practical handling", "Use sealed, labelled containers for physical items and access-controlled storage for digital ones. Limit the number of people who handle evidence and keep working copies separate from originals. Avoid opening or testing items without recording it. If something unexpected happens, such as a seal breaking, write it down at once with the circumstances, instead of trying to hide it."],
      ["Using the chain in practice", "A complete chain lets you answer difficult questions: who had it, when and what could have changed. Where the chain has gaps, acknowledge them and explain what other evidence supports the item’s integrity. Provide the chain record to counsel with the item. Keep it up to date and stored with the file, because reconstructing it from memory later is difficult."]
    ],
    c: ["Record collection details and the collector", "Take hash values for digital items at collection", "Log each transfer with date, people and reason", "Store originals securely and limit handling", "Document any breach or irregularity immediately"],
    q: [["Is chain of custody only for court cases?", "It is most important there, but it is good practice for any investigation that may be scrutinised."], ["What if the chain has a gap?", "Disclose it, explain the circumstances and rely on other evidence to show the item’s integrity."]]
  },
  {
    a: "Internal escalation",
    d: "How to design internal escalation in an investigation: who needs to know what, when to involve legal, HR or the board, and how to keep matters confidential.",
    i: "An investigation sometimes uncovers something serious that cannot wait for the final report: a safety risk, a possible crime or a regulatory duty to report. Internal escalation defines who is told, how quickly and in what form. Having the route agreed beforehand avoids panic and prevents sensitive information spreading too widely.",
    s: [
      ["Agree triggers and recipients", "Decide in advance which findings require immediate escalation. Typical triggers include risk to people, ongoing loss, evidence of serious wrongdoing, involvement of senior staff and regulatory reporting duties. Name the people who must be told, such as the sponsor, legal counsel and HR, and an alternative if one of them is conflicted or implicated."],
      ["Keep escalation controlled", "Share the minimum necessary, in writing where possible, through secure channels. Describe what is known, what is not and what action is needed. Avoid circulating names or speculation. Keep a record of who was told, when and what they were told. Where staff are likely to be affected, coordinate with HR so that fairness and employment procedures are followed."],
      ["Act on the escalation", "Escalation is only useful if someone decides what to do. Record decisions, including any decision to take no action and why. Consider urgent protective steps such as suspending access, preserving evidence or reporting to authorities. Review the escalation procedure after the matter, because lessons about delays or confusion will improve the next investigation."]
    ],
    c: ["Define triggers for immediate escalation", "Name recipients and alternates for conflicts", "Share the minimum necessary through secure channels", "Record who was told, when and what", "Record the decision taken and the reasons"],
    q: [["What if the person I would escalate to is involved?", "Use a pre-agreed alternate, such as another director or the audit committee, and do not inform the implicated person."], ["Should every finding be escalated?", "No. Reserve it for matters that meet agreed triggers. Routine findings go in the final report."]]
  },
  {
    a: "Cross-team handoffs",
    d: "How to manage cross-team handoffs in investigations: passing work between IT, legal, HR and investigators without losing evidence, context or confidentiality.",
    i: "Investigations rarely stay inside one team. IT collects data, HR deals with people issues, legal advises and investigators analyse. Each handoff is a risk: evidence can be altered, context lost and confidential information shared more widely than intended. A little structure at each transfer prevents most of these problems.",
    s: [
      ["Make each handoff explicit", "State what is being handed over, why, to whom and by when. Confirm acceptance. Use a short written note and not a passing conversation. Record the items transferred with references and hashes where relevant. Identify a single accountable person at each stage, so that responsibility never falls between teams, and say who to contact with questions."],
      ["Protect context and confidentiality", "The receiving team needs the background that makes the material meaningful: the question being asked, what has been done and any limits on use. Equally, they should receive only what they need. Remind recipients of confidentiality and data handling requirements, and check that permissions on shared folders and systems match the intended audience."],
      ["Keep a shared record", "Maintain a central case log showing the status of each task, who holds it and where evidence is stored. Review it at agreed intervals. When a handoff reveals an error or gap, record it and correct it. At the end, confirm that all material has been returned or archived, and that no copies remain in personal or unapproved locations."]
    ],
    c: ["Write a short note for each handoff", "Name one accountable person per stage", "Pass on context and limits of use", "Check access permissions match the audience", "Maintain a central case log and confirm final return"],
    q: [["Why not let teams share freely?", "Wide, informal sharing risks altering evidence, breaching confidentiality and creating unclear responsibility."], ["What should a handoff note contain?", "What is handed over, the purpose, instructions, restrictions, the contact person and the date."]]
  },
  {
    a: "Investigation closure",
    d: "How to close an investigation properly: final reporting, decisions, remaining questions, retention and lessons learned, so nothing is left open by accident.",
    i: "Investigations often fade away instead of ending. Closing one properly means recording the outcome, the reasons and any unresolved questions, and making sure the material is handled lawfully afterwards. A good closure protects the organisation if the matter resurfaces, and provides a record that stands up to later scrutiny.",
    s: [
      ["Confirm the outcome and the reasons", "Record what the investigation found, what decisions were made and by whom. State the basis for closing, whether the questions were answered, the evidence ran out or further work was judged disproportionate. Include any limits on the findings, such as records that could not be obtained. Share the outcome with those who need to know and no one else."],
      ["Record what remains open", "List unresolved questions, recommended actions and who owns them. Note what new evidence could justify reopening. If external action is pending, such as a legal claim or regulatory report, record the dates and responsible people. This avoids the common problem of recommendations that nobody follows up."],
      ["Handle the material and learn", "Apply the agreed retention rules: keep what must be kept, restrict access and securely delete the rest, recording the decision. Return any borrowed items. Hold a short review of what worked and what did not, including delays, evidence problems and communication. Feed lessons back into procedures, because they are the main lasting benefit of an investigation."]
    ],
    c: ["Record findings, decisions and who made them", "State the reason for closure and any limits", "List unresolved questions with owners", "Apply retention rules and delete securely", "Hold a lessons-learned review"],
    q: [["When is it right to close an investigation?", "When the questions are answered, or further work would be disproportionate. Record the reasoning either way."], ["Can a closed investigation be reopened?", "Yes, if significant new evidence emerges. A clear closure record makes that decision easier."]]
  },
  {
    a: "Conflicting timestamps",
    d: "How to deal with conflicting timestamps in investigations: clocks, time zones, delays and logging differences that distort the order of events.",
    i: "Timestamps from different systems rarely agree perfectly. One server may run a few minutes fast, another logs in local time and a mobile app records when a message was displayed rather than sent. If these differences are not understood, a timeline can show events in the wrong order and lead to false conclusions.",
    s: [
      ["Understand each clock", "For every source, find out what the timestamp represents: creation, sending, delivery, receipt or display. Establish the time zone and whether the source adjusts for daylight saving. Ask system owners about clock synchronisation. Many systems synchronise to a time server, but some drift, especially devices that have been offline or had their settings changed manually."],
      ["Normalise and test", "Convert timestamps to a common reference and keep the original value. Where possible, test the offset by comparing events recorded in two systems, such as a message sent from one and logged by another. An offset of a consistent number of seconds or minutes suggests clock drift. Apply corrections only where supported and note the evidence for each adjustment."],
      ["Report uncertainty honestly", "State the margin of error for any critical sequence. If two events happened within the uncertainty margin, say that their order cannot be established from the timestamps alone. Look for other evidence, such as dependencies between events, that determines the sequence. Avoid presenting an exact order when the data cannot support it."]
    ],
    c: ["Identify what each timestamp represents", "Confirm time zones and daylight saving handling", "Normalise times and keep originals", "Test offsets using events recorded by two systems", "Report the margin of error for critical sequences"],
    q: [["Which system’s clock should I trust?", "Neither blindly. Consider synchronisation and compare against other systems. Trusted time servers are generally more reliable."], ["Can I adjust timestamps to line them up?", "Only when evidence supports the adjustment, and keep both original and adjusted values with an explanation."]]
  },
  {
    a: "Report readability",
    d: "How to write a readable investigation report: structure, plain language, evidence references and clear conclusions that busy decision-makers can act on.",
    i: "An investigation report is only useful if the people who must act on it can understand it. Many reports fail not because the work was poor but because the findings are buried in jargon, long narrative and unexplained detail. Readability is part of quality: it affects whether conclusions are understood, trusted and used.",
    s: [
      ["Structure for the reader", "Open with a summary of the question, the main findings, the conclusions and any recommended actions, in a page or less. Follow with the method and scope, then findings in logical order, then detailed annexes. Use headings, short paragraphs and numbered paragraphs for easy reference. Put technical detail and long tables in appendices so the main text flows."],
      ["Write clearly and precisely", "Use plain language and explain technical terms the first time they appear. Use consistent names for people, systems and events. Be specific about dates and sources. Distinguish clearly between what was observed, what was reported by others and what is inferred, and state how confident you are. Avoid exaggeration and loaded words that suggest conclusions the evidence does not support."],
      ["Make claims checkable", "Link each significant statement to its evidence with a reference such as an exhibit number. Include a short section on limitations and unresolved questions. Ask someone unfamiliar with the case to read a draft and tell you what they understood. Fix anything unclear. Finally, check names, dates and figures for accuracy, since small errors undermine confidence in the whole report."]
    ],
    c: ["Begin with a one-page summary", "Use headings and numbered paragraphs", "Use plain language and consistent terms", "Reference evidence for every key statement", "Have someone unfamiliar read and test a draft"],
    q: [["How long should a report be?", "As long as needed but no longer. A clear summary plus well-organised annexes works for most matters."], ["Should reports include opinions?", "Only if properly based and clearly labelled. Keep facts, inferences and opinions distinct."]]
  },
  {
    a: "Third-party record requests",
    d: "How to make third-party record requests in an investigation: who to ask, what authority you need, how to word the request and what to expect in return.",
    i: "Much of the evidence in an investigation sits with others: banks, platforms, landlords, suppliers or former employers. Obtaining it requires a lawful basis, a clear request and realistic expectations. Poorly worded or unauthorised requests are usually refused and can create legal problems, while well-prepared ones are often answered.",
    s: [
      ["Check your authority first", "Work out why the third party should provide the records and what legal route applies. Options include the consent of the person the records relate to, a data subject access request made by that person, a contractual right, a request through solicitors or a court order. Do not pretend to be someone else or use false pretences. That is unlawful and discredits the evidence."],
      ["Make a precise, proportionate request", "Identify the record custodian, such as the relevant department or data protection contact. Describe exactly what you want, the date range and the format, and give enough identifying details for them to locate it. Explain who you are and the purpose, to the extent appropriate. Ask only for what is necessary and offer a secure way to deliver it."],
      ["Manage the response", "Record the date of the request and follow up if there is no reply. Expect refusals, redactions and delays, and ask for reasons. Where the provider refuses, consider alternative routes with legal advice. Check what you receive for completeness and authenticity, store it with its provenance and note any limitations. Keep records of all communications with the third party."]
    ],
    c: ["Establish a lawful basis for the request", "Never use pretexts or false identities", "Identify the right custodian and describe records precisely", "Offer a secure delivery method", "Log requests, responses and reasons for refusal"],
    q: [["Will a bank or platform give me records about someone else?", "Usually not without consent or legal process. Privacy duties prevent disclosure to unauthorised requesters."], ["How long do requests take?", "Weeks or more in many cases. Ask about expected timescales and plan the investigation accordingly."]]
  },
  {
    a: "Separating fact from inference",
    d: "How to separate fact from inference in investigations: labelling observations, assumptions and conclusions so decisions rest on solid ground.",
    i: "Investigations depend on reasoning, and reasoning goes beyond the raw facts. The danger is that inferences gradually harden into assumed facts as they are repeated. Keeping the two distinct, and labelling each, helps investigators avoid error and helps readers decide how much weight to give each statement.",
    s: [
      ["Define the categories", "A fact is something directly supported by a record or observation, such as a log entry showing a login at a given time. An inference is a conclusion drawn from facts, such as that the account holder was the person who logged in. An assumption is something taken as true without evidence. All three have a place, but they need different labels and different levels of caution."],
      ["Label as you work", "In notes and drafts mark each statement as fact, inference or assumption, and record the evidence behind it. Write inferences in tentative terms and note alternative explanations. For example, a login from a particular device suggests but does not prove who was using it. When an assumption is needed to proceed, record it and seek evidence to test it."],
      ["Test and review", "Ask what evidence would contradict each inference and look for it. Invite a colleague to challenge the reasoning. Ensure the final report keeps the distinctions, and that conclusions are expressed with the strength the evidence deserves. Where decisions will affect people, this care is especially important, because errors of attribution can cause real harm."]
    ],
    c: ["Define facts, inferences and assumptions at the start", "Label each statement and cite its evidence", "Record alternative explanations", "Seek evidence that could disprove each inference", "Have the reasoning independently challenged"],
    q: [["Is it wrong to draw inferences?", "No. Inference is a normal part of investigation, but it should be labelled and tested, not presented as established fact."], ["How do I stop assumptions hardening into facts?", "Keep a visible list of assumptions in the case file and review it regularly, closing each one with evidence or removing it."]]
  }
];
