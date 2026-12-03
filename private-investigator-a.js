export default [
  {
    a: "Record preservation",
    d: "How to preserve records at the start of a digital investigation: what to keep, how to stop evidence being lost and how to do it without altering the original.",
    i: "In the first hours of an investigation, the most valuable thing you can do is stop evidence disappearing. Emails expire, chat messages auto-delete, logs roll over and staff tidy files from habit. Preserving records means capturing what exists in a way that keeps it intact, defensible and limited to what you are entitled to hold.",
    s: [
      ["Act early and narrowly", "Identify the systems, accounts and devices likely to hold relevant material, and ask the people who control them to suspend routine deletion. Write a short preservation notice naming what must be kept and why. Avoid wide, vague instructions that sweep in unrelated personal information. A narrow, clear request is easier to follow and easier to justify if later challenged."],
      ["Preserve without changing", "Copy data in a way that leaves the original unchanged and record the method, date and person responsible. Where exports are used, keep the export in its native format and note any filters applied. Avoid opening, forwarding or reorganising items in the source system, since that can alter dates and metadata. If a device may need forensic examination, leave it switched off and seek specialist advice."],
      ["Record what you did and what you could not", "Keep a log of each step: what was preserved, from where, by whom and how it was stored. Note items that could not be preserved, such as messages already deleted, and the reason. This record becomes part of the evidence trail and helps explain any gaps. Confirm who is entitled to authorise access, particularly for personal accounts and devices."]
    ],
    c: ["List likely sources: accounts, devices, logs and paper", "Issue a clear, narrow preservation notice", "Copy without altering and record the method", "Keep a log of actions, dates and people", "Document what could not be preserved and why"],
    q: [["How quickly should records be preserved?", "As soon as an investigation is likely. Many systems delete data automatically, so delay can cost evidence permanently."], ["Can I preserve personal accounts?", "Only with proper authority or consent. Take advice before accessing anything that is not clearly the organisation’s own."]]
  },
  {
    a: "Evidence provenance",
    d: "Why evidence provenance matters in investigations: recording where each item came from, who handled it and how reliable it is, so findings withstand challenge.",
    i: "Two copies of the same email can carry very different weight depending on where they came from. Provenance is the documented story of an item: its origin, who has handled it and what has been done to it. Without it, even genuine evidence can be dismissed, while with it, ordinary material can become persuasive.",
    s: [
      ["What provenance records contain", "For each item note the source system or person, the date and method of collection, the form received and the collector’s name. Record whether it is an original, a copy or a summary, and what, if anything, was changed or redacted. If an item came from a third party, note their role and any interest they may have in the matter."],
      ["Weighing sources", "Items from systems of record, such as an email server or a payment platform, are usually more reliable than screenshots or summaries passed on informally. Material provided by an interested party deserves extra scrutiny. Where two items conflict, comparing their provenance often shows which is more trustworthy. Do not give equal weight to originals and secondary versions."],
      ["Keep the chain unbroken", "Store originals securely and use working copies. Log each transfer between people or systems. If an item is exported, converted or printed, say so. When provenance is missing, state this plainly and look for a better copy. Counsel and decision-makers will want to know how confident they can be, and a clear provenance record answers that question at a glance."]
    ],
    c: ["Record source, collector, date and method for each item", "Mark originals, copies and summaries", "Treat interested-party material with extra care", "Log every transfer and conversion", "State plainly when provenance is unknown"],
    q: [["Is a screenshot acceptable evidence?", "It can support a finding, but is weaker than the original record. Try to obtain the underlying data with its metadata."], ["What if I cannot establish where an item came from?", "Say so, treat it with caution and seek a better source before relying on it."]]
  },
  {
    a: "Incident chronologies",
    d: "How to build an incident chronology in an investigation: gathering events, ordering them reliably, citing sources and marking what is known and unknown.",
    i: "A chronology turns scattered facts into a story that can be tested. It shows the sequence of events, who did what and when, and where evidence is missing. A good one is accurate, sourced and easy to follow. A poor one repeats rumour, mixes time zones and hides uncertainty, which can lead investigators to the wrong conclusion.",
    s: [
      ["Collect events from reliable sources", "Draw from logs, emails, system records, documents and witness accounts. For each event note the time, what happened, who was involved and the source. Prefer system-generated records for timing, since they are less affected by memory. Include events that do not fit your working theory, because leaving them out biases the picture and weakens the final report."],
      ["Order and check", "Convert times to a single reference and keep the original value. Sort the events and look for impossible sequences, such as an action before its cause, or gaps where nothing is recorded. Cross-check events across independent sources. Where two sources disagree, record both and treat the disagreement as a question for further inquiry rather than choosing one."],
      ["Present it clearly", "Use a table with columns for time, event, source and confidence, followed by a one-page summary of the main phases. Mark inferred events differently from recorded ones. Keep the chronology updated and dated as new evidence arrives, retaining earlier versions. Readers should be able to follow any statement in your report back to a line in the chronology."]
    ],
    c: ["Record time, event, people and source for each entry", "Normalise times and keep originals", "Include events that do not fit your theory", "Mark inferred entries distinctly", "Version the chronology as evidence arrives"],
    q: [["How detailed should a chronology be?", "Detailed enough to show every event relevant to the questions, but with a short summary at the top so the main sequence is clear."], ["What if records conflict?", "Show both versions with their sources and flag the conflict for resolution."]]
  },
  {
    a: "Access review boundaries",
    d: "How to set boundaries for access reviews in investigations: what systems and accounts may be examined, who must authorise it and how to respect privacy law.",
    i: "Investigators often need to look at access records: who logged in, who opened a file, who changed a permission. Such reviews can be revealing but also intrusive. Setting boundaries before starting ensures the review stays lawful, proportionate and focused on the question, and that the findings can be relied upon.",
    s: [
      ["Decide what you are entitled to examine", "Identify the systems and data in scope and confirm who has authority to approve access to each. Company systems are generally within an employer’s remit, but policies, contracts and privacy law still apply. Personal accounts, private devices and communications of third parties need separate authority or consent. Take legal advice when in doubt."],
      ["Keep it proportionate", "Limit the review to the people, systems and date ranges needed to answer the question. Prefer logs and metadata before reading content, and read content only where necessary. Record why each step was justified. Consider the privacy interests of staff and others who appear in the records, and apply the principles of data protection law, such as minimisation and purpose limitation."],
      ["Document and protect the results", "Keep a record of who authorised the review, what was accessed, by whom and when. Restrict access to the findings to those who need them. Be careful with incidental discoveries of unrelated personal information, and agree in advance how they will be handled. Where findings could affect individuals, allow them an opportunity to respond before decisions are made."]
    ],
    c: ["Confirm authority for each system and account", "Exclude personal devices and accounts without consent", "Limit the review by person, system and date range", "Prefer metadata to content where possible", "Log authorisations and restrict access to findings"],
    q: [["Can an employer review staff email?", "Often within policy and law, but it must be justified, proportionate and transparent. Take advice before doing so."], ["What if I find unrelated personal information?", "Stop, minimise what you record and follow the pre-agreed process for incidental findings."]]
  },
  {
    a: "Disputed communications",
    d: "How to handle disputed communications in investigations: emails, messages and recordings that one party denies, and how to authenticate them fairly.",
    i: "Disputes often hinge on whether a message was sent, received or altered. One person produces an email, another says they never wrote it. Handling such disputes calmly means preserving the evidence, looking at its technical and contextual markers and avoiding accusations until the facts are better understood.",
    s: [
      ["Preserve and obtain the best version", "Ask for the native item rather than a screenshot or print-out, including headers or metadata. Preserve the same message from both ends if possible, such as the sender’s sent items and the recipient’s inbox. Note exactly how each version was obtained and by whom. Avoid forwarding the message, as forwarding changes it."],
      ["Test authenticity from several angles", "Check technical details: sender and recipient addresses, timestamps, message identifiers and the path the message took. Compare against other correspondence from the same sources. Look at context, such as replies, related events and consistency of style. Absence of a technical anomaly does not prove authenticity, nor does an anomaly prove forgery, so a specialist examiner may be needed."],
      ["Report fairly and carefully", "Describe what the evidence shows and what it does not. Present each party’s account and the supporting or conflicting material. Avoid concluding that someone fabricated a message unless there is strong evidence. Where authenticity cannot be established, say so, and consider what other evidence might help, such as server logs or independent witnesses."]
    ],
    c: ["Obtain native items with headers or metadata", "Preserve both sender and recipient copies", "Examine technical details and context together", "Consider specialist examination for key items", "Report limits and conflicts without accusation"],
    q: [["Can a screenshot be proven genuine?", "Not easily. It can be edited, so seek the original message and associated data."], ["What if both sides produce different versions?", "Record both with their sources and investigate the underlying systems and logs for the most reliable record."]]
  },
  {
    a: "Witness account reconciliation",
    d: "How to reconcile witness accounts in an investigation: recording statements fairly, comparing them and handling differences without leading anyone.",
    i: "Honest witnesses often remember events differently. Reconciling their accounts means recording each fairly, identifying where they agree and diverge and testing them against documents. The aim is not to make accounts match but to understand what the evidence can support and where uncertainty remains.",
    s: [
      ["Record accounts fairly", "Use open questions and let witnesses tell the story in their own words. Avoid leading questions or suggesting details. Record who was present, when and where the account was given, and whether it was written, recorded or summarised. Allow the witness to review and correct the record. Take care with vulnerable witnesses and follow any policies on support and fairness."],
      ["Compare and identify differences", "Set accounts side by side by topic or time. Note areas of agreement, which can be strong, and differences. Distinguish differences in detail from differences in substance. Consider reasons for divergence such as vantage point, stress, time elapsed or genuine misunderstanding, before suspecting dishonesty. Test each account against objective records such as logs, messages and documents."],
      ["Report with caution", "Explain which parts of an account are supported by documents and which rest only on recollection. Do not smooth over contradictions. If a conclusion depends on whom to believe, set out the reasons carefully, including factors such as consistency and corroboration. Where appropriate, give those affected an opportunity to respond to adverse findings and record their reply."]
    ],
    c: ["Use open, non-leading questions", "Record date, place, attendees and the format of each account", "Let witnesses review and correct their statements", "Compare accounts against objective records", "Explain how conflicts were weighed in the report"],
    q: [["Should witnesses see each other’s statements?", "Generally not, since it can influence recollections. Follow your procedure and take advice where unsure."], ["What if a witness changes their account?", "Record the change, the reason given and the surrounding circumstances, and test both versions against the evidence."]]
  },
  {
    a: "Case intake questions",
    d: "The case intake questions every investigator should ask: objectives, authority, records, risks and limits, so the investigation starts focused and lawful.",
    i: "The first conversation with a client shapes the whole investigation. Good intake questions clarify what the client wants to achieve, whether the work is lawful, what records exist and what could go wrong. They also help you decline or reshape work that is not appropriate, before time and money are wasted.",
    s: [
      ["Clarify the purpose and authority", "Ask what decision the investigation should inform, who will use the results and what outcome the client hopes for. Confirm the client’s authority to commission the work and to access the records involved. Ask whether legal proceedings or regulatory reporting are likely. Be alert to requests that would involve unlawful methods or monitoring of individuals without a legitimate basis."],
      ["Understand the facts and the records", "Ask for a short account of what happened, the people and organisations involved and the dates. Identify what records exist, who holds them and whether they are at risk of loss. Ask what has already been done, since earlier actions may have affected the evidence. Check for conflicts of interest and for anyone who must not be contacted."],
      ["Set limits and expectations", "Explain what the investigator can and cannot do, including that outcomes are not guaranteed. Agree scope, communication routes, confidentiality, data handling and a rough timescale. Note any urgent steps, such as preservation notices. Confirm the answers in writing, and record the information supplied and by whom, so that scope disputes can be resolved by reference to the original instruction."]
    ],
    c: ["Ask what decision the work must support", "Confirm the client’s authority over records and subjects", "Identify records, custodians and risks of loss", "Check for conflicts of interest and legal proceedings", "Confirm scope and limits in writing"],
    q: [["What if the client wants something unlawful?", "Decline that part, explain why and offer lawful alternatives. Do not proceed on the basis of assurances."], ["Why ask what has already been done?", "Earlier actions may have changed or destroyed evidence, and the investigator needs to know to assess reliability."]]
  },
  {
    a: "Document authenticity",
    d: "How to assess document authenticity in an investigation: checking provenance, metadata, content and consistency before relying on a record.",
    i: "Before a document is relied on, its authenticity should be considered. That does not mean assuming forgery, but recognising that documents can be altered, backdated or taken out of context. A structured approach checks where the document came from, whether its details are consistent and whether specialist examination is justified.",
    s: [
      ["Start with provenance and format", "Establish who provided the document, when and in what form. Prefer originals or native files to copies. Consider whether the format fits the claimed source, for example whether a purported bank statement has the layout, fonts and features that the bank normally uses. Compare with known genuine examples from the same source and period."],
      ["Examine content and metadata", "Look for internal consistency: dates, names, amounts, reference numbers and logos. Check that dates are possible, such as no mention of events after the document’s stated date. Electronic files carry metadata, such as creation and modification times and the software used, which can support or undermine the story. Treat metadata cautiously, as it can be changed or reset."],
      ["Know when to call an expert", "If a document is critical and its authenticity is disputed, a qualified document or digital forensic examiner can carry out analysis that goes beyond what a general investigator can do. Preserve the original and avoid handling it further. In your report, describe what you checked and what you could not, and avoid declaring a document genuine or forged without adequate basis."]
    ],
    c: ["Obtain the original or native file", "Compare format and layout with known genuine examples", "Check dates, names, amounts and references for consistency", "Read metadata with caution", "Instruct a specialist where authenticity is crucial"],
    q: [["Can metadata prove a document is genuine?", "No. It is useful context but can be changed. It should be considered alongside other evidence."], ["How do I describe an unverified document?", "Say it has not been authenticated, describe the checks made and avoid relying on it for key findings."]]
  },
  {
    a: "Sensitive information handling",
    d: "How to handle sensitive information in investigations: data minimisation, access controls, secure storage and sharing, in line with UK data protection law.",
    i: "Investigations routinely involve personal data, commercial secrets and confidential communications. Mishandling them can harm individuals, undermine the case and breach the law. Handling sensitive information well is about collecting only what is needed, protecting it properly and sharing it only with people who have a good reason to see it.",
    s: [
      ["Collect and keep only what you need", "Before gathering material, ask what question it helps answer. Avoid collecting entire mailboxes or devices when targeted searches will do. Record the lawful basis for processing personal data and apply data protection principles such as minimisation and storage limitation. Special category information, such as health data, calls for extra care and sometimes extra legal conditions."],
      ["Protect it in storage and transit", "Store case material in access-controlled, encrypted systems. Give access on a need-to-know basis and keep a record of who has it. Share material only through secure channels, not ordinary email attachments or consumer messaging apps. Label sensitive documents clearly, and keep personal details out of general summaries by using a separate restricted annex."],
      ["Plan for sharing, incidents and disposal", "Before sharing with a third party such as a solicitor or a regulator, confirm the purpose and the legal basis, and share only the necessary parts. Have a plan for a data breach, including who to notify and when. At the end of the matter, review what must be kept, apply retention rules and securely delete the rest, recording the decision."]
    ],
    c: ["Collect only data that answers the question", "Record the lawful basis and special category conditions", "Use encrypted, access-controlled storage", "Share by secure channels, with sensitive details in restricted annexes", "Apply retention rules and delete securely at the end"],
    q: [["Do data protection laws apply to private investigations?", "Yes, where personal data is processed. Take advice on the lawful basis, transparency and individual rights in your case."], ["Can I send case files by ordinary email?", "That is best avoided. Use encrypted transfer or a secure portal."]]
  },
  {
    a: "Lawful public-source research",
    d: "How to carry out lawful public-source research: what counts as open source, how to record it and where the legal and ethical limits lie in the UK.",
    i: "Public-source research uses information anyone can lawfully access, such as official registers, published articles, court listings and public social media. It is a valuable investigative tool, but being public does not mean everything is fair game. Researchers still need to respect the law, privacy and the limits of their authority.",
    s: [
      ["Know what counts as public and lawful", "Official registers, company filings, news archives, published court records and open websites are standard sources. Content behind a login, in a private group or obtained by deception is not truly public. Creating fake profiles to befriend a subject, or using another person’s credentials, can be unlawful and unethical. Stay within terms of use and the law."],
      ["Record what you find, properly", "Capture each item with its web address, the date and time of capture and the method used, such as a screenshot together with a saved copy of the page. Note the search terms and the sources checked, including those that produced nothing. Keep a record of the researcher’s identity and the purpose, so the process can be explained or repeated."],
      ["Apply proportionality and verify", "Gather only what relates to the question, and think about privacy even for public material, particularly about family members and unrelated third parties. Verify important findings from a second source, as online information is often wrong, outdated or about someone with the same name. Report the reliability of each item and the limits of what public sources can show."]
    ],
    c: ["Use official registers and genuinely public sources", "Never use deception, fake profiles or borrowed credentials", "Capture URL, date, time and method for every item", "Keep a record of searches including negative results", "Verify key findings with a second source"],
    q: [["Is anything posted on social media fair to use?", "Not automatically. Privacy settings, terms of use and data protection law still matter, so keep collection proportionate."], ["How do I avoid mixing up people with the same name?", "Corroborate using several identifiers, such as date of birth, address history or registry numbers, from independent sources."]]
  }
];
