export const seventhFiveBlogArticles = [
  {
    "title": "Checking supplier payment changes",
    "summary": "A practical control for verifying changed supplier bank details, preserving the approval trail and reducing invoice-redirection risk without delaying legitimate payments.",
    "sections": [
      [
        "Why a changed instruction deserves a separate check",
        "A request to change supplier payment details can arrive in an ordinary invoice, an email thread, a portal notification or a message that appears to come from a familiar contact. The request may be genuine, but the consequences of accepting a false instruction can be immediate and difficult to reverse. Treat the change as a new financial instruction rather than a routine edit to an existing record. The supplier relationship, invoice number and familiar writing style do not independently prove that the sender controls the account receiving the money. A proportionate verification step protects both the organisation and the supplier whose identity may have been imitated. It also creates a clear record of why the payment team accepted or rejected the change."
      ],
      [
        "Separate the request from the verification",
        "Do not verify new bank details using only the phone number, reply address or link contained in the change request. Those details may be controlled by the same person who sent the request. Use a contact channel already held in an approved supplier record, a previously verified contract or another independently established source. If the supplier has a secure portal, navigate to it using the organisation's known bookmark or established address rather than a message link. The person making the verification call should ask the supplier to confirm the change, its effective date and the relevant account details through the approved process. Record the channel used and the person who confirmed the instruction."
      ],
      [
        "Build a reliable baseline supplier record",
        "A supplier master record should identify the legal or trading name, approved contact routes, payment currency, account details, record owner and date of the last independent review. Restrict editing rights to staff who need them, and keep payment approval separate from supplier-detail maintenance where practical. Store the source of each verified detail so a later reviewer can understand why it was trusted. A record copied forward from an old spreadsheet may be useful background, but it should not silently become the authoritative source. Define how changes are requested, checked, approved and applied. The process should work for new suppliers as well as amendments to long-standing relationships."
      ],
      [
        "Use separation of duties for material changes",
        "The person who receives a change request should not be the only person who verifies and approves it. A second authorised reviewer can check that the independent confirmation was completed, that the supplier record matches the approved evidence and that the payment system reflects the intended change. Smaller organisations may not have enough staff for a fully separate team. In that case, introduce a compensating review by a manager or owner who did not initiate the change, and record the reason for any exception. Do not allow urgency, seniority or an approaching payment deadline to erase the approval trail. A controlled delay is generally preferable to sending funds to an unverified destination."
      ],
      [
        "Recognise pressure and unusual patterns",
        "Be cautious when a request insists on secrecy, demands immediate payment, discourages a telephone check or claims that normal contacts are unavailable. Other warning signs include a new account in a different country, a sudden change in currency, altered invoice formatting, an unfamiliar sender domain or instructions to split a payment. None of these details alone proves fraud; legitimate suppliers sometimes reorganise their banking or use new service providers. The correct response is to pause the change and verify it using an independent route. Train staff to report unusual requests without being blamed for asking questions. A calm escalation path makes it more likely that concerns are raised before money moves."
      ],
      [
        "Preserve the decision record",
        "Keep the original request in its received form, including its date, sender information and attachments. Record the supplier identity, invoice or contract reference, the old and proposed payment details in an appropriately restricted system, and the source used for independent confirmation. Note who performed the check, who approved the change, when the master record was updated and which payments were affected. Avoid putting full bank details into broadly circulated email or public reports. Where a secure system can retain the sensitive values, use a masked reference in the review notes. Preserve relevant audit logs and versions so that a later reviewer can reconstruct the sequence without relying on recollection."
      ],
      [
        "Respond safely when the request cannot be verified",
        "If the supplier cannot be reached through an established channel, leave the existing verified details unchanged and escalate the payment decision to the designated owner. Do not treat silence as confirmation. Ask the supplier to use the agreed process or provide confirmation through a known portal. If a payment is already scheduled, follow the organisation's documented hold or exception procedure rather than improvising an informal workaround. Where there is evidence that an account or mailbox may be compromised, notify the appropriate security, finance and supplier contacts through trusted channels. The response should preserve evidence and limit further exposure while avoiding unsupported accusations against an individual or supplier."
      ],
      [
        "Review controls after an incident or near miss",
        "After a suspected diversion attempt, identify how the request entered the process, which checks were completed and where the control failed or worked. Review mailbox rules, supplier portal access and payment approval records only within authorised access and retention boundaries. Ask whether other suppliers received similar requests and whether any payment instructions were changed during the same period. Do not assume that a single suspicious message establishes a wider compromise. Record confirmed facts separately from hypotheses, assign owners to corrective actions and test whether the revised process can be followed under normal workload. A near miss is useful evidence that a control deserves attention even when no funds were lost."
      ],
      [
        "Make the process usable and measurable",
        "A policy that staff cannot follow under time pressure will be bypassed. Provide a short checklist, a named escalation contact and a standard record for verification and approval. Measure whether changes have an independent confirmation, whether approvals are complete and how long exceptions remain unresolved. Review access to supplier master data periodically and remove unnecessary editing privileges. Update contact details through a controlled process, not in response to an unverified message. The objective is not to make every payment difficult; it is to make a high-impact change traceable and independently confirmed. Clear ownership, proportionate checks and a preserved audit trail make that objective achievable."
      ],
      [
        "A defensible payment-control outcome",
        "A well-run supplier change process can show what was requested, how the request was verified, who authorised it and when the record changed. It should also show what happened when verification was unavailable. These records help finance teams explain a decision, support an internal review and provide accurate information to a bank or adviser if a payment is disputed. They do not guarantee that fraud will be prevented, and they cannot replace a bank's own controls or professional advice. They do, however, reduce dependence on informal trust and make exceptions visible. Keep the procedure current, test it with realistic scenarios and revise it when supplier systems or payment responsibilities change."
      ],
      [
        "A short verification checklist",
        "Before releasing a payment, confirm that the change request is preserved, the verification route came from an existing trusted record, the supplier contact independently confirmed the instruction and the required approver reviewed the evidence. Confirm that the master record was changed by an authorised person and that the payment file uses the approved details. If any step is incomplete, keep the previous verified instruction in place and escalate. After the payment, reconcile the transaction against the approved supplier record and retain the reference in the restricted finance system. This checklist should support the procedure, not replace judgement when warning signs or conflicting information arise. Review it with finance staff and test it against realistic supplier-change scenarios."
      ]
    ]
  },
  {
    "title": "Creating a remediation register",
    "summary": "How to turn security findings into accountable work with clear owners, deadlines, risk context and evidence that a fix has actually worked.",
    "sections": [
      [
        "Why findings need a management record",
        "A security assessment can identify weaknesses, but a report alone does not ensure that anyone fixes them. Findings may be spread across a technical report, email, ticket queue and meeting notes, leaving no reliable view of ownership or progress. A remediation register brings those records into one controlled view. It should help decision-makers answer practical questions: what is affected, why does it matter, who is accountable, what action is planned and what evidence will show completion? The register is not simply a list of vulnerabilities ranked by scanner severity. It is a management tool that connects technical observations to business impact, authorised decisions and verifiable outcomes."
      ],
      [
        "Write findings so that they can be acted on",
        "Each entry should describe the affected asset or process, the observed condition, the source of the finding and the date it was identified. Explain the plausible consequence in language that both technical staff and business owners can understand. Avoid vague labels such as 'security issue' without supporting detail. Include enough context for an assigned owner to locate the relevant system, but do not place passwords, private keys, personal data or exploitable sensitive details in a broadly accessible register. Link to the restricted source report where necessary. Distinguish a confirmed observation from a concern that still needs validation, and preserve the original finding rather than silently rewriting its meaning."
      ],
      [
        "Assign one accountable owner",
        "Every open item needs a named role or person responsible for coordinating the response. A team name alone can obscure accountability when several people assume another group will act. The owner may delegate technical work, but should remain responsible for tracking the decision, dependencies and evidence. Record the team that will implement the change separately from the person who accepts residual risk. If ownership is disputed, assign an interim decision-maker and an escalation date rather than leaving the item unowned. The register should make it easy to identify overdue actions and decisions waiting for management attention. Ownership must be realistic: an individual should have the authority and resources to move the work forward."
      ],
      [
        "Prioritise with business context",
        "Technical severity is an important input, not the only factor. Consider whether the affected asset is internet-facing, holds sensitive information, supports a critical service or has a known exposure path. Assess existing safeguards, exploitability evidence, potential impact and the time needed to reduce the risk. A lower-scored weakness in a critical business process may deserve earlier attention than a severe issue in an isolated test environment. Record the rationale for priority so that another reviewer can understand it later. Do not manufacture precision with an unexplained numerical score. If the evidence is incomplete, state the uncertainty and set a short validation task before making a final priority decision."
      ],
      [
        "Define actions and completion criteria",
        "An action should say what will change, who will do it and what result is expected. 'Improve security' is not a useful task. A stronger entry might specify that an exposed administrative route will be restricted to an approved access path, with the owner required to provide configuration evidence and a retest result. Completion criteria should be agreed before implementation. They may include a configuration comparison, a test demonstrating the original condition is no longer present, an access review or confirmation from a service owner. Avoid criteria that can be satisfied merely by closing a ticket. The register should distinguish work completed from work independently verified."
      ],
      [
        "Track dates, dependencies and exceptions",
        "Record the date raised, target date, next review date and actual closure date. Where remediation depends on a supplier, maintenance window, budget approval or application release, identify the dependency and its owner. Update target dates when circumstances change, but retain the previous date and the reason for the revision. A delayed item should not appear healthy simply because its deadline was repeatedly moved. If the organisation accepts a risk temporarily, record who approved the exception, why it is necessary, what compensating controls apply and when the decision expires. Risk acceptance is a management decision, not evidence that the underlying weakness has been fixed."
      ],
      [
        "Protect the register and its supporting evidence",
        "A remediation register can reveal system names, security gaps, owners and planned changes. Limit access according to business need and store detailed technical evidence in a more restricted location where appropriate. Keep a version history or audit log showing who changed status, priority, owner and target date. Use stable identifiers so that reports, tickets and retest results can be matched without copying sensitive detail into multiple places. Define retention in line with legal, contractual and organisational requirements. Avoid sending an unfiltered register to broad distribution lists or external parties. Create a separate summary for leadership that communicates risk and decisions without exposing unnecessary technical detail."
      ],
      [
        "Report progress without hiding uncertainty",
        "Useful reporting shows the number of open items by priority, age, accountable owner and status, but totals need context. A reduction in open findings may reflect genuine fixes, accepted risks, duplicate consolidation or administrative closure. Report these categories separately. Highlight items with no owner, overdue milestones, expired exceptions and fixes awaiting verification. Explain whether the register covers all relevant assessments or only a defined project. Where an issue cannot yet be reproduced, label it as under investigation rather than treating it as resolved. A concise management view should identify the decisions needed, the consequences of delay and the evidence that supports the current status."
      ],
      [
        "Verify closure and learn from recurring issues",
        "Before closing an item, compare the result with the agreed completion criteria. The person implementing a change may provide useful evidence, but higher-risk items should receive an independent check where proportionate. Record the test date, method, result and any limitations. If the original finding remains partly present, reopen or split the item so that the remaining work is visible. Review recurring themes across findings: unclear ownership, inconsistent baselines, excessive permissions or weak change control may indicate a broader process problem. Addressing the pattern can be more effective than repeatedly fixing individual symptoms. Keep the original report and closure evidence linked so the decision remains auditable."
      ],
      [
        "Keep the register useful over time",
        "A register should be reviewed at a defined cadence and whenever a major incident, system change or new assessment materially changes the risk picture. Remove duplicates carefully, preserve references to the records they replaced and archive closed items according to policy. Check that owners still hold the relevant roles and that accepted-risk decisions have not expired unnoticed. Use a consistent vocabulary for statuses, such as open, planned, in progress, awaiting verification, accepted and closed. A simple, maintained register is more valuable than a sophisticated dashboard with unreliable data. Its purpose is to turn findings into accountable action and to make the evidence for each decision easy to locate."
      ],
      [
        "Use the register in routine governance",
        "Review the register at a regular operational meeting and use it to resolve blockers, not merely to read out status colours. Ask owners to bring evidence for items marked complete and explain what changed since the previous review. Escalate repeated deadline extensions, dependencies without owners and exceptions approaching expiry. When a finding affects several systems, decide whether one coordinated action or separate asset-specific tasks will produce clearer accountability. Keep meeting decisions linked to the relevant register entries and update the record promptly. Periodically compare the register with assessment reports and ticketing systems to identify omissions. This routine makes the register a dependable management record rather than a snapshot prepared only for an audit."
      ]
    ]
  },
  {
    "title": "What a security exception should say",
    "summary": "A practical guide to documenting temporary departures from security policy, including justification, compensating controls, approval, expiry and review.",
    "sections": [
      [
        "Exceptions are decisions, not informal permissions",
        "Security policies cannot anticipate every operational circumstance. A legacy application may not support the required authentication method, a supplier may need a limited transition period or an urgent business process may depend on a configuration that differs from the standard. An exception records how an authorised decision-maker handles that conflict. It should not become an informal permission that exists only in a chat message or an engineer's memory. Without a written record, later teams may not know why the control was bypassed, who accepted the exposure or when the arrangement was meant to end. A disciplined exception process makes unusual decisions visible, bounded and reviewable."
      ],
      [
        "Describe the exact scope",
        "Identify the system, service, information, business process and environment covered by the request. State which policy requirement or control cannot currently be met and describe the specific departure being requested. Avoid broad wording such as 'temporary security waiver for the platform' if only one integration or account is affected. Record relevant asset identifiers and the accountable service owner. State what is explicitly excluded so the exception cannot be applied to unrelated systems by assumption. If the scope changes, require a review or a new request. Clear boundaries help technical teams implement compensating controls and help reviewers judge whether the requested exception is proportionate."
      ],
      [
        "Explain the business reason and alternatives",
        "The requester should explain why the standard control cannot be met, what business outcome depends on the exception and how long the constraint is expected to last. Attach relevant technical or supplier evidence where appropriate. The explanation should address alternatives considered, such as upgrading a component, changing a workflow, isolating a system or using a supported integration. Convenience alone is rarely a sufficient rationale for accepting material exposure. Equally, a genuine operational dependency should not be dismissed without understanding its consequences. A useful request allows the approver to compare the harm of delaying the business activity with the risk created by the proposed departure."
      ],
      [
        "Assess the risk in understandable terms",
        "Describe the threat or failure scenario that the normal control is intended to reduce, how the exception changes that exposure and which assets or people could be affected. Consider likelihood, impact, existing safeguards and uncertainty. Avoid copying a generic risk rating without explaining its basis. If a detailed assessment is not yet possible, record the assumptions and assign a validation action. The risk statement should be specific enough to support a decision, but should not disclose exploit instructions in a broadly accessible approval form. Link to restricted technical evidence when needed. Make clear that approval does not remove the underlying risk; it authorises a bounded response to it."
      ],
      [
        "Specify compensating controls",
        "A compensating control should reduce the relevant exposure in a way that can be checked. Examples may include network isolation, restricted administrative access, additional monitoring, manual approval, reduced data access or a documented shutdown procedure. State who will implement each measure, when it must be active and what evidence will demonstrate operation. Avoid vague promises such as 'monitor closely' without defining the alert owner, review frequency and escalation route. Compensating controls should address the actual risk created by the exception rather than simply adding unrelated security activity. If no effective measure is available, say so plainly and ensure the approver understands the residual exposure."
      ],
      [
        "Name the approver and acceptance authority",
        "The person requesting an exception should not approve their own request unless a formally defined governance arrangement explicitly permits it with an independent review. Identify the role authorised to accept the relevant level of risk and record the approval date and decision conditions. Technical specialists may advise on feasibility, but risk acceptance belongs to the designated business authority. If approval is conditional, list each condition and its owner. Record rejected requests and the reason for rejection as well as approvals; this helps teams understand consistent decision standards. An exception should not be treated as valid because a senior person was copied on an email or did not object."
      ],
      [
        "Set an expiry date and review trigger",
        "Every exception should have a defined end date or a clearly specified event that ends it, such as a system replacement or supplier remediation. Avoid open-ended wording such as 'until further notice'. Set a review date before expiry so the owner has time to implement a fix or request a fresh decision. Material changes should trigger an earlier review: a new internet connection, wider user population, different data set or change in threat conditions may invalidate the original assessment. At expiry, the exception should close, be replaced by a newly approved request or escalate to the appropriate authority. Silence should never renew an exception automatically."
      ],
      [
        "Keep evidence and status changes traceable",
        "Retain the original request, risk assessment, supporting evidence, approval, compensating-control checks and review outcomes in an access-controlled record. Record who changed the status, extended a date or altered the scope. If a control fails, document the event and escalate according to the agreed response plan. Keep sensitive system details out of general-purpose reports and link to restricted evidence instead. A register should show active, pending, expired, rejected and closed exceptions distinctly. This allows security and business leaders to see where temporary arrangements have accumulated and whether they remain justified. Retention should follow organisational, contractual and legal requirements."
      ],
      [
        "Review patterns and reduce exception debt",
        "A single exception may be reasonable; dozens of similar exceptions can indicate that the policy, technology or operating model needs attention. Review recurring causes such as unsupported software, supplier limitations, missing ownership or unrealistic control requirements. Group related requests for analysis without assuming that they share the same risk. Assign a programme owner when a common root cause requires investment or a planned migration. Track how long exceptions remain active and how often they are renewed. These measures can reveal where temporary decisions have become permanent dependencies. The goal is not to eliminate every exception, but to prevent undocumented and unmanaged departures from becoming the normal way of working."
      ],
      [
        "A complete exception supports a defensible decision",
        "A strong record states what is different, why it is necessary, what risk remains, which safeguards apply, who approved it and when it must be reconsidered. It gives implementers clear instructions and gives reviewers evidence to test. It also makes clear that acceptance is limited to the documented scope and does not grant permission to ignore unrelated controls. If the business cannot explain the exposure or name an accountable owner, the request is not ready for approval. Treat exceptions as controlled decisions with an end point, not as shortcuts around governance. That approach preserves operational flexibility while keeping responsibility visible."
      ],
      [
        "Do not let renewal become automatic",
        "A renewal request should explain what has changed since the original approval, whether compensating controls operated as intended and why the permanent fix remains incomplete. Reassess the current threat, business impact and scope rather than copying the previous risk statement. The original approver may have changed roles, so confirm that the new decision-maker has authority to accept the exposure. Where the risk has increased or the safeguards failed, consider rejecting the renewal and requiring a safer operating arrangement. Keep the old approval and the new decision linked but distinct. This creates a history of how the organisation's understanding evolved and prevents a temporary exception from surviving indefinitely through administrative repetition."
      ]
    ]
  },
  {
    "title": "Planning a security handover",
    "summary": "How to transfer security responsibilities during staff, supplier or system changes without losing asset ownership, access control, evidence or open-risk decisions.",
    "sections": [
      [
        "A handover is a security control",
        "When a team member leaves, a supplier changes, a service moves between departments or a system enters a new operating model, responsibility can become unclear. Accounts may remain active, alerts may have no owner and unresolved findings can disappear between teams. A security handover makes the transfer explicit. It records what is changing, who is authorised to accept responsibility and which risks or tasks remain open. The aim is not to produce a large document for its own sake. It is to ensure that the incoming owner can operate the service safely, understand its dependencies and find the evidence needed to make informed decisions from the first day."
      ],
      [
        "Define the transfer boundary",
        "Start by stating the service, systems, environments, data sets, supplier relationships and operational duties included in the handover. Identify what remains with the outgoing team and what is excluded from the transfer. Record the effective date and any overlap period during which both teams have defined responsibilities. Ambiguous phrases such as 'all IT responsibilities' can conceal important gaps. Use asset identifiers, service names and contract references where available. Confirm that the person transferring the service has authority to disclose the relevant records and that the receiving owner is authorised to accept them. If ownership is disputed, escalate it before access or operational control changes."
      ],
      [
        "Create an asset and dependency inventory",
        "List production and non-production assets, cloud accounts, domains, certificates, endpoints, integrations, data stores, backup arrangements and monitoring services relevant to the agreed scope. For each item, record its purpose, technical owner, business owner, environment and support route. Include dependencies that may not appear in the main inventory, such as a vendor-managed identity connection or a scheduled data export. Mark unknown or unverified entries clearly rather than treating them as complete. The inventory should point to authoritative records and be dated. It is a working baseline for the receiving team, not a substitute for validating that the listed assets still exist and are correctly configured."
      ],
      [
        "Transfer access without transferring secrets casually",
        "Identify the roles and access paths required by the incoming team, then grant them through approved identity and access management processes. Avoid sharing personal passwords, private keys or recovery codes in handover documents or ordinary email. Use managed secrets storage and rotate credentials when the transfer changes who can access them. Review privileged accounts, service identities, emergency access and third-party connections separately. Remove or adjust the outgoing team's access according to the approved transition plan, taking care not to disable an essential service account by mistake. Record approvals and completion evidence. The objective is continuity with least privilege, not a broad transfer of every permission the previous team possessed."
      ],
      [
        "Transfer monitoring and response duties",
        "For each important alert or control, identify who receives it, who assesses it, who can contain an issue and who makes business-impact decisions. Include escalation contacts, support hours, severity definitions and known gaps in monitoring coverage. Confirm that incoming staff can access the relevant dashboards and that notifications reach the right destinations. Test a low-risk notification or agreed exercise where appropriate rather than assuming that a configuration change worked. Document how incidents are handed over during the transition period and which team owns an event that begins before the formal transfer but continues afterward. Explicit ownership prevents alerts from being overlooked while teams debate responsibility."
      ],
      [
        "Carry forward open findings and accepted risks",
        "Provide a list of unresolved vulnerabilities, remediation tasks, security exceptions, audit actions, incidents and supplier issues within scope. Each item should include its source, current status, accountable owner, target date and next decision. Identify risk acceptances and their expiry dates; do not imply that an incoming team has approved them merely by receiving the handover pack. Ask the authorised business owner to confirm whether existing decisions remain valid. Highlight overdue work and dependencies that could affect service availability or confidentiality. Preserve links to original reports and tickets so that the new team can inspect the evidence rather than relying solely on a summary written by the outgoing team."
      ],
      [
        "Preserve records and explain their limitations",
        "Transfer policies, architecture diagrams, change records, access reviews, backup tests, incident chronologies, supplier agreements and relevant audit evidence through approved repositories. Identify the source, date, owner and version of important documents. Separate original records from working notes and summaries. Where records are missing, incomplete or unverified, state that limitation and assign a follow-up owner. Do not copy sensitive personal or customer information merely because it is available. Apply retention and access requirements, especially where the service handles regulated, confidential or client-owned data. A handover should give the receiving team enough context to operate responsibly without creating an unnecessary second repository of sensitive information."
      ],
      [
        "Use a staged acceptance process",
        "A useful handover has preparation, walkthrough, validation and acceptance stages. Before the meeting, share an inventory and open-action list through an approved channel. During the walkthrough, explain critical dependencies, normal operating procedures, emergency actions and known limitations. The receiving team should test its access, locate key records and confirm escalation routes. Record questions that remain unanswered, assign owners and set dates. Acceptance should be explicit and limited to the scope actually transferred. If essential information or access is missing, record conditional acceptance or escalate the gap rather than signing a statement that everything is complete."
      ],
      [
        "Manage the overlap and remove obsolete access",
        "Where possible, define a short transition period with named responsibilities for changes, incidents and approvals. Avoid a period in which both teams assume the other is monitoring the service. Set a specific date for removing temporary access and review any shared accounts that cannot be immediately retired. Confirm that vendor accounts, support identities and delegated permissions still have a valid business purpose. Preserve required audit logs before making changes that could affect their availability. After the transfer, review access and ownership against the new operating model. A completed handover should leave fewer ambiguous permissions, not simply a new group of people with inherited access."
      ],
      [
        "Close the handover with evidence",
        "The final record should identify the scope, effective date, outgoing and incoming owners, assets transferred, access changes, open risks, missing information and agreed follow-up actions. Record acceptance by the authorised receiving owner and any conditions that remain. Schedule a post-transfer review to check that monitoring, backups, support routes and escalation processes function as expected. If an incident or service failure occurs during the transition, preserve the relevant handover records as part of the chronology. A clear handover cannot remove every operational risk, but it can show who was responsible, what information was available and which issues were knowingly left open."
      ],
      [
        "Confirm practical readiness after transfer",
        "The receiving owner should confirm that routine work can be performed without relying on undocumented knowledge held by the outgoing team. That may include locating the authoritative inventory, accessing approved monitoring, finding the current escalation contacts and understanding how changes are authorised. Ask the receiving team to explain what it would do if a critical alert arrived or a supplier access request needed urgent review. Record any gaps as actions with owners and dates. Do not interpret a successful walkthrough as proof that every control is effective; it is evidence that the team understands the documented process. Follow up after the first operating cycle to check whether the arrangements work under normal conditions."
      ]
    ]
  },
  {
    "title": "Reviewing endpoint responsibilities",
    "summary": "Clarify who manages device security, updates, encryption, monitoring and incident response across employee-owned, company-managed and supplier-managed endpoints.",
    "sections": [
      [
        "Why endpoint ownership must be explicit",
        "Laptops, desktops, mobile devices and specialist workstations are common routes to business information and services. Their security depends on several activities: configuration, patching, endpoint protection, identity controls, backups, monitoring and incident response. In a small organisation, one person may coordinate many of these tasks; in a larger environment, responsibilities may be split across IT, security, suppliers and business teams. Problems arise when each party assumes another is checking device health or responding to alerts. An endpoint responsibility review maps the work to named owners and confirms how evidence is produced. It is especially important when devices are remote, shared, personally owned or managed by an external provider."
      ],
      [
        "Build a complete and realistic device inventory",
        "Start with a record of devices that access organisational accounts or data, not just equipment purchased by the central IT team. Include company-owned laptops, mobile devices, virtual desktops, shared workstations and approved personal devices where policy permits them. Record a stable asset identifier, assigned user or custodian, operating system, management status, business purpose and last check-in. Identify devices used by contractors and suppliers where the organisation has contractual or technical oversight. Mark stale records and unknown ownership for investigation. An inventory should distinguish a device that is missing from management telemetry from one that is confirmed retired. Avoid collecting unnecessary personal information about users or their private devices."
      ],
      [
        "Define who configures and maintains devices",
        "Document who selects supported operating-system versions, applies secure baselines, configures local privileges and approves software installation. Clarify who handles exceptions for specialist applications or equipment that cannot follow the standard build. Record how configuration changes are tested and approved before broad deployment. If a managed service provider performs the work, name the internal service owner who monitors delivery and resolves disputes. A contract stating that a supplier 'manages endpoints' may not explain whether it includes mobile devices, remote workers, replacement equipment or devices outside normal support hours. Translate broad contractual language into specific activities, coverage and evidence."
      ],
      [
        "Assign responsibility for updates and vulnerabilities",
        "Identify who monitors vendor security advisories, assesses applicability, schedules updates and handles devices that fail to install them. Define target timeframes according to risk, exposure and operational constraints rather than assuming every update can be applied identically. Critical production or specialist devices may require testing and a documented maintenance window, but delay should have an owner and review date. Record exceptions, compensating controls and the plan to return to a supported state. Confirm how update compliance is measured, how stale devices are identified and who follows up when a device stops reporting. A dashboard is only useful when its coverage and last-reporting dates are understood."
      ],
      [
        "Clarify encryption, identity and local access",
        "State who verifies that required device encryption is enabled, recovery information is protected and access is granted through approved identities. Define the process for local administrator rights, shared devices, privileged support sessions and emergency access. Personal accounts should not become an undocumented route around central management. Where devices are personally owned, explain which organisational controls apply, what information the organisation can inspect and how work data is separated or removed. Communicate these boundaries clearly to staff and contractors. The goal is to protect business information while respecting privacy and applicable employment or contractual obligations. Do not collect device contents simply because a device is enrolled in a management service."
      ],
      [
        "Make monitoring coverage and alert ownership visible",
        "Record which endpoint security and management tools are deployed, which device groups they cover and how frequently they report. Identify who reviews alerts, who investigates a suspected compromise and who can isolate a device under approved procedures. Define how alerts are escalated outside business hours and how a user can report a lost device or suspicious activity. A missing heartbeat may indicate connectivity trouble, device retirement or tampering; it should be investigated rather than automatically labelled an attack. Document known blind spots, such as unsupported operating systems or devices that cannot run the standard agent. Monitoring responsibility includes checking that the monitoring itself is working."
      ],
      [
        "Plan for loss, theft and suspected compromise",
        "A response procedure should tell staff how to report a lost or stolen device and what information to provide, without asking them to send passwords or recovery secrets. Identify who can revoke sessions, disable access, trigger remote lock or wipe where authorised, and preserve relevant logs. Consider the effect on personal information and evidence before taking action. For a suspected compromise, coordinate containment with business owners so that critical work is not disrupted unnecessarily. Record the decision, time, authority and result of each response action. If a device may contain evidence relevant to an investigation, follow the approved preservation process and seek specialist advice where necessary rather than experimenting with the device."
      ],
      [
        "Account for suppliers and shared responsibility",
        "When a supplier manages endpoints, define the boundary between its duties and the organisation's duties. Ask which device populations are covered, how exceptions are reported, what service levels apply and what evidence can be provided during an audit or incident. Confirm who owns the relationship, who can authorise emergency actions and how access is removed when the contract ends. Shared devices in workshops, reception areas or operational environments need a named custodian and a process for checking configuration between users. Supplier assurance should be based on documented controls and agreed evidence, not a general statement that the provider follows industry best practice."
      ],
      [
        "Measure health without overstating assurance",
        "Useful measures include inventory coverage, encryption status, update compliance, endpoint-agent health, stale check-ins, unresolved high-risk alerts and time to remove access after a device is retired. Define the population and measurement date behind each figure. A percentage can be misleading if unmanaged devices are absent from the denominator. Report unknowns and exclusions openly. Review trends with service owners and agree corrective actions for groups that repeatedly fall out of compliance. Do not treat a green dashboard as proof that every device is safe; it is evidence about the controls and telemetry included in that view. Independent checks and incident lessons help validate whether the measures reflect reality."
      ],
      [
        "Review responsibilities when the environment changes",
        "Revisit the responsibility map when the organisation adopts a new device platform, changes suppliers, introduces remote work, acquires another business or supports a new class of operational equipment. Confirm that ownership, contracts, monitoring and incident procedures still match the environment. Include the endpoint responsibilities in staff onboarding, supplier onboarding and service handover documentation. Retain the approval record and note unresolved gaps with owners and dates. A clear endpoint model does not require one team to do everything. It requires every important activity to have an accountable owner, a defined boundary and evidence that the work is being performed."
      ],
      [
        "Include lifecycle events in the responsibility map",
        "Document who is responsible when a device is issued, reassigned, repaired, lost, returned, retired or transferred to another owner. These lifecycle events often create gaps: a returned laptop may retain data, a replacement may not yet be enrolled, or a contractor's device may continue to access a service after the contract ends. Define the approval and evidence required at each stage. Include asset disposal and secure data removal in the process, using approved methods appropriate to the device and information classification. Confirm that asset records, identity permissions and management tools are updated together. A lifecycle view helps teams see endpoint security as an ongoing responsibility rather than a one-time deployment task."
      ]
    ]
  }
];
