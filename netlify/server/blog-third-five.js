// Original long-form copy for blog articles 11–15.
export const thirdFiveBlogArticles = [
  {
    "slug": "preparing-for-a-web-application-review",
    "title": "Preparing for a web application review",
    "summary": "Prepare a controlled web application assessment with defined roles, test accounts, data safeguards and written approval.",
    "kind": "Field Notes",
    "sections": [
      [
        "Set the decision and boundaries",
        "A useful review begins with a business question, not a tool or a checklist. Identify the decision the work should support, such as whether a release is ready, whether an existing control is effective or which risks need remediation first. Name the person who can approve the work and the service owner who can explain normal operation. Written scope should identify the systems, environments, accounts and dates involved. It should also list excluded assets and activities so that nobody mistakes technical reachability for permission."
      ],
      [
        "Confirm authority and dependencies",
        "Confirm that the organisation controls the application or has documented authority from the relevant owner. Hosted platforms, payment providers, identity services and customer integrations may have separate terms or approval requirements. Record those dependencies and obtain any required supplier consent before testing. Define permitted techniques, rate limits, source addresses, test hours and emergency contacts. If production testing is contemplated, describe the safeguards and stop conditions in advance. A signed scope is an operational control: it helps prevent disruption and gives every participant a shared understanding of what is authorised."
      ],
      [
        "Map roles and user journeys",
        "Document the user roles that matter to the review, such as anonymous visitors, registered customers, support staff, managers and administrators. For each role, describe the legitimate tasks it performs and the data it should be able to view or change. Map important journeys including registration, authentication, password recovery, profile changes, checkout, file upload and account closure. Include exceptional paths such as locked accounts and failed payments. This context helps reviewers recognise when a behaviour is a security issue rather than an intentional feature."
      ],
      [
        "Prepare safe test identities and data",
        "Use dedicated test accounts with fictional data wherever possible. Create only the roles needed to verify the agreed journeys, and label the accounts so operational staff can recognise them. Do not use a real customer’s credentials or copy personal records into a test environment without a lawful, approved basis. Agree how test data will be created, protected and deleted. If a workflow requires a real external provider, obtain approval and use a controlled test mode where available. Keep secrets out of tickets, chat transcripts and ordinary report attachments."
      ],
      [
        "Agree test methods and safeguards",
        "The plan should explain the categories of checks permitted and the limits that apply to each. Define how the team will avoid destructive actions, excessive requests, unintended messages and changes to real transactions. Establish rate limits and a way to identify test traffic. Specify whether authenticated testing, configuration inspection or source review is included; do not assume one automatically includes the others. If a potentially serious weakness is found, pause the relevant activity, preserve minimal evidence and notify the agreed contact before attempting further validation."
      ],
      [
        "Coordinate with operations and suppliers",
        "Tell the people who need to know when the review will occur, what monitoring may observe and how they can distinguish authorised activity from a real incident. Keep distribution limited to avoid unnecessary disclosure of sensitive details. Confirm that the operations team can reach the test lead and that the test lead can reach someone with authority to stop the work. Where a supplier operates part of the application, agree the escalation route and ensure the supplier understands the approved window and permitted source systems."
      ],
      [
        "Record findings and protect evidence",
        "For each observation, record the affected component, the role and conditions required, the observed behaviour, the potential business impact and the evidence reference. Separate confirmed behaviour from a suspected explanation. Avoid collecting more data than needed to demonstrate the issue; redact tokens, personal details and unrelated records. Store original evidence in an access-controlled location and use sanitised copies for wider discussion. A concise reproduction description should help the application owner understand the issue without publishing instructions that would expose customers or systems."
      ],
      [
        "Turn the review into remediation",
        "A review is incomplete if findings have no accountable owner or closure criteria. Agree how severity will be assessed, who accepts risk and how urgent issues are escalated. Remediation items should describe the intended behaviour, not merely repeat a scanner label. Include a target date, dependencies and a verification method. After changes, retest only the relevant behaviour within renewed or continuing authorisation. Record unresolved limitations and any areas that were not assessed so decision-makers do not interpret a bounded review as a guarantee of security."
      ]
    ]
  },
  {
    "slug": "what-to-document-about-third-party-access",
    "title": "What to document about third-party access",
    "summary": "Create a reliable record of supplier identities, approved access, expiry dates and offboarding responsibilities.",
    "kind": "Field Notes",
    "sections": [
      [
        "Build a complete supplier register",
        "Start with a current list of organisations and individuals that can access systems or information on the organisation’s behalf. Include managed service providers, software vendors, support contractors, consultants, outsourced finance teams and temporary implementation partners. A purchase order alone may not reveal the technical access actually granted, so reconcile procurement records with identity directories, application administration pages, remote support tools and service-owner knowledge. Record the service relationship and the internal owner who is accountable for the supplier’s access."
      ],
      [
        "Describe the access rather than just the vendor",
        "For each relationship, record which systems, environments, data classes and actions are available. Distinguish read-only access from the ability to change configuration, create users, export records or approve transactions. Note whether access is direct, federated, group-based, shared or mediated through a supplier platform. If the supplier can access customer environments, document the boundary between the organisation’s tenant and the provider’s own infrastructure. Precise descriptions make reviews meaningful and prevent a generic label such as “support access” from hiding broad permissions."
      ],
      [
        "Identify the people and identities involved",
        "Where practical, require named individual accounts rather than a shared supplier login. Record the identity source, authentication method, group membership and accountable supplier contact. If a provider uses a pooled support model, ask how individual sessions are attributed and audited. Document service accounts and workload identities separately from human users, including their purpose and the application or automation that depends on them. Avoid storing passwords, private keys or recovery codes in the register. The register should explain control and accountability, not become a repository of secrets."
      ],
      [
        "Set approval, scope and expiry",
        "Supplier access should have an explicit business purpose, an approving internal owner, a defined permission level and a review or expiry date. Tie access to a contract, statement of work or approved request where appropriate. Ensure that renewal is a conscious decision rather than an automatic consequence of an old account remaining enabled. For urgent support, define an expedited approval route and a limited duration. Where access is continuous because a service requires it, document why it is necessary and what monitoring or compensating controls apply."
      ],
      [
        "Review actual access and changes",
        "A register is only useful when reconciled with the permissions that are actually active. Compare recorded supplier users and roles with current directory memberships, application assignments, cloud roles, remote access groups and audit records. Investigate mismatches instead of assuming that the register or technical system is always correct. Include inherited permissions and access granted through nested groups. Record the date and source of each verification, and assign discrepancies to an owner with a due date. A review should produce a clear decision for every material exception."
      ],
      [
        "Plan onboarding, changes and offboarding",
        "Supplier access changes over time as projects start, staff rotate and contracts are amended. Define how a new supplier identity is requested, verified, approved and provisioned. When a supplier contact changes, remove the former individual’s access and confirm that any replacement receives only the permissions required. At contract end, coordinate account disablement, token revocation, remote access removal and return or deletion of information under the agreement. Make one internal owner responsible for confirming completion across systems rather than relying solely on a supplier’s assurance."
      ],
      [
        "Protect records and audit supplier activity",
        "Limit access to the supplier register because it reveals business relationships and security dependencies. Keep change history so reviewers can see who approved a permission and when it changed. Monitor high-impact supplier actions, unusual access times and unexpected privilege changes in accordance with privacy, employment and contractual requirements. Logging should be proportionate and transparent. If a supplier reports an incident, preserve relevant records and use the agreed escalation route. Do not expose detailed access maps in public reports or general-purpose collaboration spaces."
      ],
      [
        "Measure and improve governance",
        "Useful measures include the proportion of supplier relationships with named internal owners, the number of overdue access reviews, the age of unowned accounts and the time taken to revoke access after a contract ends. Review recurring exceptions to find structural causes, such as unclear contracts, incomplete inventories or platforms that cannot support individual identities. Escalate material unresolved risks to the appropriate decision-maker. A mature process treats supplier access as part of the service lifecycle, not as a one-time checkbox at procurement."
      ]
    ]
  },
  {
    "slug": "choosing-evidence-for-a-board-briefing",
    "title": "Choosing evidence for a board briefing",
    "summary": "Turn technical findings into a decision-ready briefing that distinguishes verified facts, uncertainty and accountable actions.",
    "kind": "Field Notes",
    "sections": [
      [
        "Begin with the decision the board must make",
        "A board briefing should help directors make or oversee a decision. It is not a compressed technical report and should not be a catalogue of tool output. Start by stating whether the board is being asked to approve investment, accept a residual risk, change a policy, assign an executive owner or note an incident. If no decision is required, say what assurance the briefing provides and what remains outside its scope. This framing keeps the discussion focused on accountability and business consequences."
      ],
      [
        "Separate verified facts from interpretation",
        "Use clear labels for what was directly observed, what was reported by another party, what has been independently corroborated and what remains an inference. A confirmed configuration gap is different from a possible attack path; an alert is not proof of compromise. State the evidence date and the systems or business units involved. If sources disagree, describe the conflict rather than selecting the most convenient version. Directors need to understand confidence and uncertainty because both affect the decisions they can responsibly make."
      ],
      [
        "Explain business impact in plain language",
        "Translate technical issues into consequences that matter to the organisation: service interruption, unauthorised disclosure, fraud exposure, contractual obligations, regulatory reporting or loss of operational capacity. Avoid dramatic language that cannot be supported by evidence. Explain the conditions required for an impact to occur and the controls that may reduce its likelihood or severity. Where a finding affects a critical service, identify the service owner and any dependency on suppliers or shared infrastructure. Business context helps the board prioritise without pretending that every technical issue has the same significance."
      ],
      [
        "Show priority and rationale",
        "A useful priority is based on more than a scanner score. Consider exposure, exploitability, asset criticality, data sensitivity, existing safeguards, evidence quality and the time required to reduce risk. Explain why one issue is urgent and another can be scheduled. If a score is included, identify the scoring method and avoid presenting it as a precise prediction of loss. Show the few themes that require attention, and move detailed technical evidence into a controlled appendix for the people who need it."
      ],
      [
        "Describe actions, owners and deadlines",
        "Every material recommendation should have an accountable executive or service owner, a specific next action and a target date. Distinguish actions already completed from work planned or merely proposed. Identify dependencies such as supplier changes, maintenance windows, procurement decisions or legal review. If management proposes to accept risk, record who has authority to do so, the reason, compensating measures and the date the decision will be revisited. A list of recommendations without owners is not a governance plan."
      ],
      [
        "Make uncertainty and limitations visible",
        "State what the review did not cover, which evidence was unavailable and where conclusions depend on assumptions. Explain whether the work was a vulnerability scan, configuration review, penetration test, incident investigation or document review; these activities provide different kinds of assurance. Do not claim that an organisation is secure because no issue was found in a limited sample. Where more evidence is needed, state what would resolve the question, who should obtain it and how the result could change the decision."
      ],
      [
        "Use a concise, repeatable structure",
        "A practical briefing can include the decision required, a short situation summary, the principal verified observations, business implications, priority actions, accountable owners and unresolved questions. Use a small number of charts only when they clarify a trend or comparison. Define terms and avoid unexplained acronyms. Use consistent reporting periods and do not compare figures collected using different methods without explaining the difference. Put sensitive technical details in an appropriately restricted annex rather than the main board pack."
      ],
      [
        "Close the loop after the meeting",
        "Record the board’s decisions, conditions, assigned owners and requested follow-up. Update the risk register and remediation plan so that actions do not disappear after the meeting. At the next reporting point, show progress against the agreed measures, explain delays and identify any change in residual risk. If evidence changes the original assessment, correct the record and explain why. Good reporting is a cycle of evidence, decision, action and verification—not a one-off presentation designed to create reassurance."
      ]
    ]
  },
  {
    "slug": "where-threat-modelling-fits",
    "title": "Where threat modelling fits",
    "summary": "Use threat modelling to understand important assets, trust boundaries, likely misuse and proportionate safeguards before testing.",
    "kind": "Field Notes",
    "sections": [
      [
        "Understand the purpose of threat modelling",
        "Threat modelling is a structured way to think about how a system could be misused or fail, what assets matter and which safeguards are appropriate. It is most useful early in design, when architecture or process changes are being considered, but it can also help review an existing service or prepare a security assessment. It does not predict every attack or replace technical testing. Its value is that it makes assumptions and trust relationships explicit before teams commit to a design or control."
      ],
      [
        "Choose a system boundary and business objective",
        "Define the system or process being considered and the decision the model should support. The boundary might be a customer-facing application, an internal workflow, a cloud service or an integration between organisations. Identify what is deliberately outside the model and explain why. Record the business purpose, important users and operational constraints. A boundary that is too broad becomes unmanageable; one that is too narrow can hide the dependency where risk actually arises. Start small and expand when a concrete relationship requires it."
      ],
      [
        "Identify assets, actors and data flows",
        "List the information, capabilities and services that would matter if they were exposed, altered or unavailable. Identify people, applications, suppliers and automated processes that interact with them. Sketch how data moves between components, where it is stored and which identities can initiate actions. Include administrative and support paths, not only the normal customer journey. A simple diagram with clear labels is often more useful than a complicated architecture picture that nobody can maintain."
      ],
      [
        "Mark trust boundaries and assumptions",
        "A trust boundary is a point where control, identity, ownership or exposure changes. Examples include a browser-to-server connection, a transition from a corporate network to a supplier platform, or a service crossing from one cloud account to another. Ask what identity is verified, what data is trusted and which party is responsible for the control. Write assumptions down explicitly, including supplier capabilities and expected user behaviour. An assumption that cannot be verified should become a question or a tracked dependency, not an invisible fact."
      ],
      [
        "Consider realistic threat scenarios",
        "Explore how an unauthorised person, compromised account, careless user, malicious insider or failed integration could affect the system. Consider misuse of legitimate features as well as technical weaknesses. For each scenario, describe the asset, the actor, the path and the potential consequence. Keep scenarios grounded in the architecture and business context; an exhaustive list of imaginary attacks rarely helps prioritise work. Ask participants what could go wrong during normal operations, emergency changes and supplier handoffs."
      ],
      [
        "Evaluate existing safeguards and gaps",
        "For each meaningful scenario, identify preventive, detective and recovery controls. Consider identity checks, permission boundaries, input validation, encryption, logging, backup, approval workflows and incident escalation where relevant. Distinguish a control that is documented from one whose operation has been verified. Ask who owns it and what evidence demonstrates that it works. If a safeguard depends on a supplier or a manual process, include that dependency in the model and identify how failure would be noticed."
      ],
      [
        "Prioritise treatments proportionately",
        "Rank scenarios using business impact, likelihood indicators, exposure, existing safeguards and uncertainty. Avoid false precision when the available evidence cannot support numerical probabilities. Decide whether to avoid the risk, reduce it, transfer part of it through a contract or consciously accept the residual exposure. Assign an owner and an action for each treatment. Some actions may be design changes; others may be monitoring, training, supplier assurance or a documented operating procedure."
      ],
      [
        "Keep the model current and useful",
        "Threat models become stale when systems, suppliers, data flows and user roles change. Store the diagram, assumptions, scenarios and decisions with the design or service records. Revisit the model after material architecture changes, a significant incident or the introduction of a new integration. Use the model to guide testing by identifying high-value questions, but do not treat it as proof that those questions have been answered. A useful model is a living record that supports decisions and can be understood by the people responsible for the service."
      ]
    ]
  },
  {
    "slug": "deciding-what-to-log",
    "title": "Deciding what to log",
    "summary": "Choose security logs according to the decisions they must support, and define ownership, access and retention.",
    "kind": "Field Notes",
    "sections": [
      [
        "Start with the decisions logs must support",
        "Logging should begin with operational and security questions. A team may need to know who changed a privileged setting, whether a payment approval occurred, which service failed or whether an account was accessed after a reported departure. Write those questions before choosing events or buying a platform. If a log cannot help an owner detect, investigate or demonstrate an important event, collecting it may add cost without improving assurance. The purpose should guide event selection, access and retention."
      ],
      [
        "Identify critical systems and events",
        "Prioritise systems that support important services, sensitive information, privileged administration and external access. Identify events such as authentication outcomes, privilege changes, account lifecycle actions, configuration updates, data exports, security alerts and significant application errors. The exact events depend on the platform and risk. Avoid assuming that every product records the same fields or that enabling a feature means the resulting data is complete. Document known gaps and identify alternative evidence where appropriate."
      ],
      [
        "Make records attributable and consistent",
        "Useful events should include a reliable timestamp, system or service identifier, event type, outcome and an identity or process reference where appropriate. Preserve the source time zone and document clock synchronisation arrangements. Use consistent identifiers across systems where possible so investigators can correlate events without guessing. Distinguish an individual account from a service identity and record the context needed to understand automated actions. Never put passwords, access tokens, private keys or unnecessary sensitive data into logs."
      ],
      [
        "Protect integrity, availability and confidentiality",
        "Logs can be valuable evidence and sensitive operational information at the same time. Restrict who can read, export, change or delete them. Where the platform supports it, separate log administration from ordinary system administration and use protected or immutable storage for high-value records. Monitor failures in collection and alert when critical sources stop reporting. Protect exports and backups, and ensure that retention arrangements account for legal holds and relevant organisational requirements. A log that can be silently altered or routinely disappears may not support a reliable investigation."
      ],
      [
        "Set retention according to purpose",
        "Retention should reflect the reason the data is collected, applicable legal and contractual requirements, investigation needs, storage costs and privacy obligations. There is no single period suitable for every event type or organisation. Keep high-value security events long enough to support the defined response and assurance needs, but do not retain personal or sensitive data indefinitely without a valid basis. Document the retention schedule, deletion method, exceptions and approval process. Make sure archived data remains retrievable and readable for as long as it is required."
      ],
      [
        "Control access and respect privacy",
        "Define which roles may view different log categories and whether access is justified for routine operations, incident response, audit or legal review. Limit broad searches and exports, especially where records contain employee, customer or authentication information. Tell relevant stakeholders about monitoring in accordance with applicable policies and law. Use redaction or filtering when sharing evidence outside the operational team. Logging is not a reason to collect every possible detail about every person; it should be proportionate to a defined security or business purpose."
      ],
      [
        "Test coverage and response workflows",
        "Periodically confirm that critical events are generated, collected, timestamped and available to the people who need them. Test alerts with controlled scenarios and verify that the right team receives and understands them. Record expected response times, escalation contacts and the steps for preserving relevant records. Check that a failure in the logging pipeline is itself visible. A dashboard can look healthy while a particular source has stopped sending events, so validate coverage against the system inventory and service owner’s expectations."
      ],
      [
        "Measure quality, not just volume",
        "Useful measures include coverage of critical systems, collection delay, alert delivery success, unresolved source outages, access review completion and the proportion of important events with sufficient context. Large volumes do not demonstrate useful monitoring. Review false positives and missed events with the teams who investigate them, then tune collection and alert rules. When an incident occurs, capture lessons about missing timestamps, unclear identities or inaccessible archives. Use those lessons to improve the design rather than simply increasing data volume."
      ]
    ]
  }
];
