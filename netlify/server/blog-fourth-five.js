// Original long-form copy for blog articles 16–20.
export const fourthFiveBlogArticles = [
  {
    "slug": "making-incident-exercises-useful",
    "title": "Making incident exercises useful",
    "summary": "Design practical incident simulations that test decision-making, communications, evidence handling and recovery without creating unnecessary operational risk.",
    "kind": "Field Notes",
    "sections": [
      [
        "Start with a decision the exercise should test",
        "An incident exercise is most useful when it answers a real organisational question. Decide whether the purpose is to test escalation, executive decision authority, supplier coordination, customer communications, evidence preservation or recovery. Avoid trying to test every capability in one session. A narrow objective makes it easier to create a realistic scenario and judge the result. Identify the policy, plan or assumption being tested, then write down what successful performance would look like. For example, success may mean that the correct incident lead is appointed, a critical service owner is reached and a decision is recorded within an agreed period. The exercise should test the process, not embarrass participants or reward people for guessing what the facilitator wants."
      ],
      [
        "Choose a scenario grounded in the service",
        "Build the scenario around a plausible event affecting a service the organisation actually depends on. It might involve an unavailable identity provider, suspicious administrator activity, a supplier notification, an unexpected data export or a disruption to a customer-facing application. Use the asset inventory and recent operational experience to keep the scenario credible. Avoid dramatic details that distract from the objective or imply facts that the exercise cannot establish. Define the initial information available to participants and release additional facts only when they take an action or ask an appropriate question. This allows the facilitator to observe how people work with uncertainty rather than handing them a complete incident narrative."
      ],
      [
        "Set boundaries and protect live operations",
        "State clearly that the activity is a simulation and identify the systems, people and channels that are out of scope. Do not generate real malicious traffic, alter production data, send messages to customers or contact external authorities as part of a tabletop exercise. Use fictional names, synthetic records and a dedicated exercise communication channel. Tell the service desk and relevant managers how to recognise the exercise, while limiting advance knowledge among participants if surprise is part of the objective. Establish a pause phrase and a facilitator who can stop the session if a real incident occurs. These controls prevent a training activity from being confused with live response."
      ],
      [
        "Give participants clear roles",
        "Invite people who hold the responsibilities that would matter during a real event: incident coordination, technical operations, security, legal or privacy advice, communications, business continuity and supplier management. Do not assume that a person’s job title gives them authority to make every decision. Confirm who can isolate a service, approve customer notices, contact a supplier or accept a temporary risk. If an essential role is absent, record the gap rather than silently assigning its authority to someone else. Participants should understand whether they are acting in their normal role or observing. A facilitator, note-taker and exercise controller should be separate where practical so that discussion and evidence are both captured."
      ],
      [
        "Use injects to reveal decisions",
        "An inject is a new piece of information introduced during the exercise. Each inject should have a purpose and connect to the scenario: an alert with incomplete context, a supplier update, a report from customer support or a recovery estimate. Avoid flooding participants with messages. Give them time to discuss what they know, what they do not know and what they need to verify. The facilitator should ask which action they would take, who approves it and what evidence would be recorded. If the group makes an assumption, ask what would confirm it. This technique exposes unclear procedures and hidden dependencies more effectively than simply asking participants whether they understand the incident plan."
      ],
      [
        "Observe behaviour without turning it into a contest",
        "Record observable actions, decision points, elapsed time and information requests. Note whether the right people were contacted, whether the decision-maker was clear and whether participants distinguished verified facts from assumptions. Do not score individuals on confidence or speed alone. A cautious decision may be appropriate when evidence is incomplete, while a fast action may create avoidable harm. Use neutral notes such as “the team could not identify who owned the supplier escalation” rather than personal criticism. Tell participants how observations will be used and keep the purpose focused on improving organisational capability. Psychological safety encourages people to disclose where the plan is confusing or unrealistic."
      ],
      [
        "Debrief while the scenario is fresh",
        "Hold a structured debrief soon after the exercise. Ask what participants expected to happen, what actually happened in the simulation, what helped and what slowed them down. Compare the observed decisions with the objective and the relevant policy. Invite different roles to explain their perspective, especially where handoffs were unclear. Distinguish a knowledge gap from a process defect, unavailable tool, missing authority or unrealistic assumption. Do not treat every deviation as a failure: sometimes the written plan is outdated and the participant’s alternative was sensible. Capture examples and supporting notes while memories are fresh, then circulate a concise factual summary for correction."
      ],
      [
        "Turn observations into owned actions",
        "Each improvement should have a named owner, a practical action, a due date and a way to verify completion. “Improve communication” is too vague; “publish an out-of-hours supplier escalation contact and test it with the service owner” is actionable. Separate urgent safety issues from longer-term improvements. If a policy change is required, identify who can approve it. If the action depends on a vendor, record the internal owner responsible for following up. Track actions through the organisation’s normal risk or improvement process rather than leaving them in workshop notes. Where management accepts a gap temporarily, document the reason, compensating measures and review date."
      ],
      [
        "Retest and keep the exercise proportionate",
        "A later exercise should verify whether important actions changed the outcome. It does not need to repeat every detail of the original scenario; it can focus on the failed handoff or decision. Keep a record of the date, participants, scope, objective and open actions so results can be compared over time. Choose a frequency based on service criticality, organisational change and lessons from incidents. A small team may gain more from a short focused discussion than a complex simulation requiring weeks of preparation. The measure of value is improved readiness: people know who decides, where reliable information comes from and how to act safely when the next real event occurs."
      ]
    ]
  },
  {
    "slug": "keeping-an-incident-chronology",
    "title": "Keeping an incident chronology",
    "summary": "Build a reliable, reviewable incident timeline by preserving source timestamps, separating estimates from facts and documenting every correction.",
    "kind": "Field Notes",
    "sections": [
      [
        "Explain what a chronology is for",
        "An incident chronology is a structured record of events and decisions in the order they are understood to have occurred. It helps responders reconstruct what happened, identify gaps, coordinate handoffs and explain the response to management or advisers. It is not simply a transcript of chat messages. A useful timeline distinguishes the time an event occurred from the time someone noticed, reported, recorded or acted on it. Those moments may differ substantially. Decide who will maintain the chronology and what questions it must answer, such as when a service first became unavailable, when a privileged account was disabled or when a supplier confirmed an issue."
      ],
      [
        "Preserve the original timestamp",
        "Record the timestamp exactly as it appears in the source, including its time zone or offset where available. Do not overwrite an original value to make it match another system. Add a separate normalised time column for comparison, and document the reference time zone used. If the source omits a zone, label it as unknown rather than assuming local time. Daylight-saving changes, device settings and server configuration can all create apparent differences. Preserving the original makes it possible for another reviewer to repeat the conversion and understand why two records initially appeared out of sequence."
      ],
      [
        "Separate event time from reporting time",
        "For each important item, capture when the underlying event is believed to have happened and when the organisation learned about it. A monitoring alert may be generated after a system event; a customer may report a problem hours after first noticing it; a support ticket may be entered later still. Keep these as separate fields where the distinction matters. If a person gives an approximate time from memory, label it as an estimate and record who supplied it. This avoids turning a later recollection into a precise technical fact and helps investigators identify delays in detection or escalation."
      ],
      [
        "Use a consistent entry structure",
        "A practical entry includes a unique reference, source, original timestamp, normalised timestamp, concise event description, confidence or status, recorder and any linked evidence identifier. Use neutral language and describe what the record shows rather than asserting a cause. For example, “identity log records a successful sign-in for account A” is more defensible than “attacker entered the system” unless attribution is supported by other evidence. Include decisions and actions as well as technical events: who approved isolation, when a supplier was contacted and what information was communicated. Consistency makes the chronology easier to filter, review and update."
      ],
      [
        "Track provenance and preserve source material",
        "Every significant entry should point to the underlying record, such as an alert identifier, ticket, email, system export or interview note. Preserve original material in an approved evidence location and use a reference in the working chronology rather than copying sensitive content into every row. Record who supplied the item, when it was received and whether it is an original, export, screenshot or summary. If the source changes or is replaced, retain the earlier version where policy and law permit and explain the change. A timeline without traceable sources can look authoritative while concealing that several entries came from the same unverified account."
      ],
      [
        "Handle conflicts without forcing a neat story",
        "Different sources may disagree because clocks are unsynchronised, records are delayed, people remember events differently or the systems describe different stages of a process. Do not choose one timestamp simply because it makes the sequence easier to read. Record the conflict, list the competing sources and explain what additional evidence could resolve it. Where a range is more honest than a single time, show the range. Keep hypotheses separate from confirmed entries. This preserves uncertainty for later analysis and prevents the chronology from becoming a narrative that overstates what the organisation knows."
      ],
      [
        "Control access and corrections",
        "Incident timelines can contain personal data, security details and confidential business information. Store them in an approved restricted location and share only the level of detail each audience needs. Maintain a change history showing who amended an entry, when and why. Correct mistakes transparently: retain the original value in the audit history, enter the corrected value and cite the reason or new source. Do not silently delete an inconvenient entry. If a chronology is prepared for legal, regulatory or contractual purposes, consult the appropriate internal specialists about retention, disclosure and privilege before circulating it widely."
      ],
      [
        "Review the sequence with relevant owners",
        "Ask technical, business and supplier owners to check entries that concern their systems or decisions. A review should confirm factual accuracy, not invite retrospective rewriting to make the response appear better. Mark disputed entries and unresolved questions. Check that the chronology includes key periods before detection, during containment and after recovery, while avoiding unsupported assumptions about what happened outside available visibility. A second reviewer can identify duplicated events, inconsistent zones and gaps in the evidence references. Record the date and scope of the review so readers know which version they are using."
      ],
      [
        "Use the chronology to improve response",
        "Once the immediate response is stable, analyse the timeline for delays, missing records, unclear authority and repeated handoff problems. Distinguish the time an event occurred from the time the team could reasonably have known about it. This helps identify whether improvement belongs in monitoring, staffing, supplier notification, escalation or decision policy. Preserve the final chronology under the organisation’s retention rules and keep a separate list of open questions. A good timeline does not claim to explain everything; it provides a transparent foundation from which the organisation can make better decisions and verify later findings."
      ]
    ]
  },
  {
    "slug": "what-to-preserve-after-a-suspicious-payment",
    "title": "What to preserve after a suspicious payment",
    "summary": "Preserve payment references, original communications and a clear timeline while contacting the bank or payment provider through verified channels.",
    "kind": "Field Notes",
    "sections": [
      [
        "Act promptly and use the provider’s trusted route",
        "If a payment appears unauthorised or was sent after deceptive instructions, contact the bank, card issuer or payment provider as soon as possible using a number or channel independently obtained from its official website, card or account documentation. Do not rely on a phone number, link or reply address contained only in the suspicious message. Explain whether the payment is pending, completed or unknown, and ask what immediate protective steps are available. The provider may be able to attempt a recall, raise a dispute, secure an account or advise on next steps, but outcomes depend on payment method, timing and applicable rules. Do not delay the initial report while assembling a perfect evidence pack."
      ],
      [
        "Preserve the payment record",
        "Keep the transaction confirmation or statement entry in its original form. Record the date, amount, currency, payment method, reference or transaction identifier, recipient details displayed by the provider and the account from which funds were sent. If the provider shows a status such as pending, reversed or completed, capture that status and the time it was displayed. Avoid editing screenshots or annotating the original. If you need to highlight a detail for a report, create a separate working copy and retain the unaltered source. Do not assume that a displayed recipient name proves who ultimately controlled the receiving account."
      ],
      [
        "Keep the communication that led to payment",
        "Preserve emails, text messages, invoices, letters, call logs and relevant chat records that influenced the decision. Retain full message context, sender details, dates and attachments where possible; a cropped excerpt may omit a warning or earlier instruction that changes the meaning. Export messages using the service’s normal method if available and keep original files. Do not forward sensitive material to unknown addresses or upload it to public file-sharing services. If a phone call was involved, write a contemporaneous note identifying the number shown, approximate time, claimed identity and what was requested. Do not secretly record conversations where doing so may be unlawful."
      ],
      [
        "Document how the instruction was verified",
        "Write down whether the payment instruction was expected, who appeared to send it and how the recipient or account details were checked. Note whether a known contact was reached through an independently established number or whether verification relied on replying to the same message. Preserve any approval record, purchase order, invoice version or internal payment request. If an employee followed an established process, record the steps without assigning blame. The aim is to reconstruct the control path and identify whether an address change, impersonation or compromised mailbox influenced the transaction."
      ],
      [
        "Create a short factual chronology",
        "List the key events in order: receipt of the instruction, any verification, payment approval, transfer, discovery of the concern and contact with the provider. Keep exact source timestamps and time zones where available. Mark recollections as approximate and separate the time a message was sent from the time it was read. Record the names or roles of people who made decisions and the reference numbers given by the provider. This chronology can help the bank or investigator understand urgency and identify what evidence may still be available. Avoid speculating about the identity or location of a suspected person."
      ],
      [
        "Protect accounts and related access",
        "Follow the provider’s advice about securing online banking, payment cards, email accounts and business payment workflows. If email compromise is suspected, use a trusted device and established recovery process to secure the account, review forwarding rules and revoke sessions or credentials as appropriate. Do not share passwords, one-time codes, recovery phrases or full card details with someone who contacts you unexpectedly. If the payment involved cryptocurrency, preserve public transaction references and wallet records, but never disclose a seed phrase or private key to a tracing service or recovery claimant."
      ],
      [
        "Report through appropriate channels",
        "Ask the financial provider how to obtain a case or dispute reference and what documents it requires. For a business payment, notify the internal finance, security or fraud contact according to policy. Depending on the jurisdiction and circumstances, a report to law enforcement or a relevant fraud-reporting body may also be appropriate. Record when each report was made and retain the reference supplied. Avoid making public accusations or contacting a suspected recipient directly; that can create safety, privacy or evidence risks. Where legal or regulatory deadlines may apply, seek qualified advice promptly."
      ],
      [
        "Organise evidence without overcollecting",
        "Create a restricted case folder with a simple index linking each item to the question it helps answer. Keep original files, working notes and provider correspondence in clearly separated folders. Limit access to people who need it to handle the matter. Do not collect unrelated customer, employee or family information merely because it is available. Record gaps explicitly, such as a missing invoice attachment or unavailable call recording. If an adviser requests additional material, confirm the purpose and secure transfer method before sending it."
      ],
      [
        "Be alert to follow-on recovery fraud",
        "After a payment loss, people may be approached by callers or websites claiming they can recover funds for an advance fee, tax payment or wallet connection. Treat guarantees of recovery as a serious warning sign. Verify any professional or provider independently and do not install remote-access software at an unsolicited caller’s request. A legitimate investigation cannot promise that funds will be returned simply because a transaction can be traced. Continue communicating with the original financial provider through its verified channel and keep a record of any new contact related to the incident."
      ]
    ]
  },
  {
    "slug": "how-to-speak-to-your-bank-about-a-disputed-transfer",
    "title": "How to speak to your bank about a disputed transfer",
    "summary": "Prepare a concise, evidence-led report for your bank, ask for a case reference and keep a record of instructions and deadlines.",
    "kind": "Field Notes",
    "sections": [
      [
        "Prepare the essential facts first",
        "Before contacting the bank, write a short summary containing the account or card involved, payment date, amount, currency, recipient details shown, transaction reference and why you dispute the transfer. State whether you authorised the payment, whether you were deceived into making it or whether you do not recognise it. These distinctions may affect how the provider handles the case. If the status is unclear, say so rather than guessing. Keep the summary factual and concise; a clear first report helps the bank route the issue to the right team and reduces the chance that an important detail is lost in a long narrative."
      ],
      [
        "Use an independently verified contact channel",
        "Find the bank’s contact route through its official app, the number printed on your card or its website typed into your browser. Do not use contact information supplied only in the suspicious message, search advertisement or an unexpected call. If you receive a callback, ask for a reference and end the call if uncertain, then call the bank using the trusted number. Never disclose a password, one-time passcode or full security credential to someone who contacts you. A genuine bank may ask identity-verification questions, but you should remain in control of how you initiate contact."
      ],
      [
        "Explain the payment circumstances accurately",
        "Describe what happened in chronological order and distinguish an unauthorised transaction from a payment you personally approved after being misled. Explain how the payment instruction arrived, what checks were made and when the concern was discovered. Avoid embellishing facts or labelling a person as a criminal when you cannot establish that. If you are unsure whether a payment was authorised, explain exactly what you did and what you understood at the time. Accurate information is more useful than using a legal or technical label that may not fit the circumstances."
      ],
      [
        "Ask the bank what immediate action is possible",
        "Ask whether the payment can be stopped, recalled, traced or disputed under the provider’s process, and whether linked cards, online access or payees should be secured. The available options vary by payment rail, timing and jurisdiction, so do not assume a recall is guaranteed. Ask whether the bank needs to contact the receiving institution and whether you should avoid contacting the recipient. If multiple payments are involved, identify each separately. Follow the provider’s security advice and ask for clear instructions about any account changes or replacement cards."
      ],
      [
        "Request a case reference and next steps",
        "Before ending the interaction, ask for the case or complaint reference, the team handling it, what evidence is required and how to submit it securely. Ask when you should expect an update and how to report additional information. If the bank gives a deadline or asks you to complete a form, record the date and the exact requirement. If the matter is treated as a complaint as well as a payment dispute, ask how those processes relate and whether they have separate reference numbers. Keep a note of the time, channel and outcome of every contact."
      ],
      [
        "Submit supporting evidence in an organised way",
        "Provide copies of the transaction record, relevant invoice or payment request, original communications and a short chronology if requested. Label files clearly and explain what each item demonstrates. Do not alter original messages or statements; use separate annotations where needed. Use only the secure upload route or address confirmed by the bank. If evidence contains unrelated personal or business information, ask whether a redacted copy is acceptable and retain the original securely. Keep a copy of what you submit and note the submission date."
      ],
      [
        "Escalate unresolved questions appropriately",
        "If the bank’s response is unclear, ask which fact or document is missing and what rule or process governs the next step. Correct factual misunderstandings promptly and keep the correspondence. If you disagree with the outcome, ask about the formal complaint route and any applicable independent dispute-resolution body or regulator in your jurisdiction. Eligibility and time limits vary, so verify them with an official source or qualified adviser. Avoid relying on social-media posts or a third party promising to overturn the decision for a fee."
      ],
      [
        "Protect yourself while the case is open",
        "Continue to monitor account activity through the provider’s trusted app or website and follow advice about changing credentials or replacing payment instruments. If email or business systems may have been compromised, notify the relevant administrator and secure those systems as well. Tell colleagues who approve payments to verify any changed instructions using an established contact method. Do not share case details widely or post account references publicly. If someone contacts you claiming to be from the bank, verify the contact independently before discussing the case."
      ],
      [
        "Keep expectations realistic and records complete",
        "A bank’s ability to recover funds or provide reimbursement depends on the payment type, facts, applicable rules and investigation. A transaction reference or evidence that money moved does not itself establish who controlled the receiving account. Keep a dated record of all updates, decisions and requested actions, including any reasons given for an outcome. If the case remains unresolved, seek advice from an appropriate consumer, legal or financial professional. The goal is to give the provider accurate information, preserve your options and avoid further loss while the matter is assessed."
      ]
    ]
  },
  {
    "slug": "avoiding-a-second-loss-after-a-scam",
    "title": "Avoiding a second loss after a scam",
    "summary": "Recognise recovery fraud, secure exposed accounts and avoid further payments or disclosure to unverified recovery claimants.",
    "kind": "Field Notes",
    "sections": [
      [
        "Understand why follow-on fraud happens",
        "People who have already lost money may be contacted again by someone claiming to be able to retrieve it. The caller may pose as a recovery specialist, law enforcement contact, regulator, exchange employee or lawyer. They may know details of the original incident because information has been shared publicly, sold or obtained through compromised accounts. The promise is often emotionally compelling: funds are supposedly located and can be returned after one final fee, tax payment or wallet connection. Treat unsolicited contact about a previous loss as unverified until independently established. A person knowing your case details does not prove that they are legitimate."
      ],
      [
        "Recognise guarantees and advance-fee demands",
        "A promise to recover all funds, a demand for an upfront release fee or pressure to act immediately are serious warning signs. Fraudsters may describe fabricated taxes, blockchain charges, court deposits or compliance certificates. They may provide convincing-looking documents and claim that payment must be made in cryptocurrency or gift cards. Do not send more money to unlock a supposed refund. Ask for the organisation’s legal name, professional registration where relevant and written terms, then verify those details using independent official sources. A real professional should be willing to explain limits, costs and the basis for any claim without pressuring you."
      ],
      [
        "Do not surrender credentials or remote control",
        "Never give a caller your password, one-time code, recovery phrase, private key or full payment security details. Do not scan a QR code or connect a wallet merely because a stranger says it is required to receive funds. Be cautious about installing remote-access tools or allowing screen sharing. These actions can let another person control accounts, approve transactions or view private information. If you have already shared credentials or installed software, stop interacting with the claimant and use a trusted device to contact the relevant provider. Ask the provider how to revoke sessions, secure the account and assess possible exposure."
      ],
      [
        "Secure the accounts connected to the original loss",
        "Consider whether the scam involved email, messaging, online banking, a marketplace, a cryptocurrency exchange or a business payment process. Use each provider’s official recovery and security procedures. Change compromised passwords from a trusted device, enable multifactor authentication where supported, review active sessions and check recovery email addresses and phone numbers. For business accounts, notify the administrator and follow the organisation’s incident process. Do not make hurried changes based on instructions from the person claiming to recover funds. Verify every step through the service’s own documentation or support channel."
      ],
      [
        "Preserve new contact and payment attempts",
        "Keep messages, email headers where available, phone numbers, website addresses, payment requests and transaction references associated with the recovery approach. Record the date, time and what the person claimed. Do not engage in prolonged conversation to gather more information or click links to test whether they work. Save the material safely and report it through the appropriate platform or authority. If a further payment was made, contact the relevant bank or provider promptly and explain that it relates to a suspected recovery scam. Keep this second event separate in the chronology while linking it to the original case."
      ],
      [
        "Verify any professional independently",
        "If you choose to seek help, identify the provider through a source independent of the unsolicited contact. Check the organisation’s official registration, physical and legal identity, relevant professional credentials and complaint route. Contact it using details from its official register or established website, not the phone number or link supplied by the claimant. Ask for a written engagement agreement that explains scope, methods, fees, data handling, conflicts and limits. Be wary of fabricated regulator endorsements, copied logos and testimonials that cannot be verified. Independent verification is essential before sharing sensitive case information."
      ],
      [
        "Understand what tracing can and cannot establish",
        "Public transaction records may show that digital assets moved between addresses at particular times. They do not automatically identify the person controlling an address, prove why a transfer occurred or create a mechanism to reverse it. Exchanges and other service providers may have their own legal and operational processes for handling reports, but a private investigator cannot promise access to customer records or compel a provider to return funds. Be cautious when a claimant uses technical language to imply certainty. Ask what evidence supports each conclusion and which steps require a bank, exchange, law enforcement body or court."
      ],
      [
        "Report through established channels",
        "Continue with the bank, payment provider, exchange or platform involved in the original incident using its verified support route. Depending on the location and facts, report the matter to the appropriate fraud-reporting body or law enforcement agency. Keep report references and copies of submissions. If the scam affected a business, notify internal finance, security, legal or privacy contacts according to policy. Do not pay a supposed official to register a report or accelerate an investigation. If you are uncertain which authority is appropriate, consult an official government source or qualified adviser."
      ],
      [
        "Make a safer plan for further assistance",
        "Before sharing records with any adviser, define the question you need answered and disclose only the material necessary for that purpose. Keep credentials and secret recovery material out of the case file. Ask how originals will be stored, who can access them, how long they will be retained and how they will be securely returned or deleted. Agree fees and milestones in writing and avoid arrangements based on guaranteed recovery. A responsible adviser will explain uncertainty, recommend proportionate next steps and accept that some losses cannot be reversed. Protecting yourself from another loss is more important than pursuing an unrealistic promise."
      ]
    ]
  }
];
