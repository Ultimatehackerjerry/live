export default [
  {
    a: "What access governance changes mean",
    d: "What changes to access governance mean for your organisation: reading announcements about identity and permissions and deciding what, if anything, to change.",
    i: "Access governance covers who can reach which systems and data, and how that is approved and reviewed. When a regulator, supplier or industry body announces changes to expectations in this area, organisations need to work out what it means for them. The useful question is not whether the news is alarming, but what it changes about your own controls and evidence.",
    s: [
      ["Read the change in context", "Start with the source. Is it a legal requirement, a regulator’s guidance, a framework update or a supplier’s product change? Each carries a different weight. Identify exactly what changed, from when and who it applies to. Many headlines overstate the effect, so read the primary document rather than commentary, and note whether the change is mandatory, recommended or optional."],
      ["Compare it with how access works today", "Map the change onto your current practice: how access is requested, approved, reviewed and removed. Look for differences, such as a more frequent review expectation or stronger evidence for approvals. Involve the system owners and HR, since joiners, movers and leavers drive most access problems. Focus first on privileged and sensitive systems, where tighter governance matters most."],
      ["Decide, document and communicate", "Decide whether to act now, plan for later or accept the current position, and record the reasoning with an owner and date. Update policies and procedures where needed, and tell the staff affected in plain terms. Keep the evidence you will need to show compliance, such as review records. Revisit the decision if further guidance clarifies the original announcement."]
    ],
    c: ["Identify whether the change is mandatory or advisory", "Read the primary source, not only commentary", "Map the change against current joiner, mover and leaver processes", "Prioritise privileged and sensitive systems", "Record the decision, owner and review date"],
    q: [["Do we need to act on every access announcement?", "No. Assess relevance and obligation first. Record a decision either way so that you can explain it later."], ["Who should be involved in the assessment?", "System owners, HR, IT and whoever is responsible for compliance. Access problems cross team boundaries."]]
  },
  {
    a: "Security review priorities",
    d: "How to set security review priorities: choosing what to examine first using risk, change and evidence, so limited time targets the areas that matter most.",
    i: "No organisation can review everything at once. Setting priorities means deciding which systems, processes and suppliers deserve attention first. A sensible order is based on what would hurt most if it failed, what has changed recently and where evidence of control is weakest, rather than on what is fashionable or loudest in the news.",
    s: [
      ["Start with what matters most", "List the assets and services the organisation depends on, such as customer data, payment systems, core applications and key suppliers. Consider the impact of loss, disruption or exposure for each. A short, honest ranking agreed with business owners is more valuable than an elaborate scoring model. Review it when the business changes, since priorities shift with new products and customers."],
      ["Add change and weak evidence", "Raise the priority of anything that changed recently, such as a new system, a migration or a reorganisation, because change introduces errors. Also prioritise areas where you cannot show that controls work, for example access reviews that were never done or backups that were never tested. Lack of evidence is a risk in itself, even if nothing has gone wrong yet."],
      ["Plan, schedule and revisit", "Turn the ranking into a rolling plan, with a small number of reviews each quarter and room for urgent items. Assign owners and expected outputs, such as a short list of actions. Report results in simple terms to leadership. After each cycle, adjust the ranking using what you learned, and record what was deferred and why."]
    ],
    c: ["List critical assets and agree impact with owners", "Raise priority for recent changes", "Treat missing evidence of control as a risk", "Schedule a small number of reviews each quarter", "Record deferred items and the reasons"],
    q: [["How many areas should we review at once?", "A handful at a time is realistic for most teams. Depth and follow-through matter more than breadth."], ["Should we follow what is in the news?", "News can prompt a check, but your own risks and changes should drive the order."]]
  },
  {
    a: "Reporting suspicious activity",
    d: "How to make reporting suspicious activity easy and effective: clear routes, protection for staff who report, triage and feedback that builds trust.",
    i: "Many incidents are first noticed by ordinary staff: an odd email, a login alert, an unexpected request. Whether they report it depends on whether they know how, believe it will be welcomed and trust they will not be blamed. A simple, well-publicised reporting route turns individual observations into early warning for the organisation.",
    s: [
      ["Make reporting simple and obvious", "Provide one memorable route, such as a dedicated mailbox, a button in the email client or a phone number, and publicise it in induction, intranet pages and reminders. Accept reports in plain language without requiring technical detail. Include an out-of-hours option for serious concerns. Staff who need to search for the process usually give up and do nothing."],
      ["Protect and encourage the reporter", "Make clear that reporting in good faith is always welcome, even if the report turns out to be harmless, and that mistakes made before reporting will not lead to punishment. People who clicked a bad link are among the most important to hear from, since speed matters. Where reports relate to colleagues’ conduct, point to the right whistleblowing or HR route."],
      ["Triage, respond and close the loop", "Acknowledge every report quickly, assess it using a simple severity guide and escalate serious ones through your incident process. Tell the reporter what happened where possible, even briefly, because feedback encourages future reports. Track numbers and types of reports, as a rise can indicate a campaign against you or improved awareness. Use the learning to refine training."]
    ],
    c: ["Provide one memorable reporting route", "Offer an out-of-hours option", "Reassure staff that good-faith reports are welcome", "Acknowledge reports quickly and triage by severity", "Give feedback to reporters and track trends"],
    q: [["What if most reports are false alarms?", "That is normal and healthy. A high volume of harmless reports is better than silence about real incidents."], ["Should reporting be anonymous?", "Allowing it can help for sensitive concerns, but named reporting lets you ask follow-up questions."]]
  },
  {
    a: "Supplier assurance questions",
    d: "Which supplier assurance questions to ask about security: evidence to request, answers to be wary of and how to match diligence to the risk each supplier poses.",
    i: "Your security depends partly on your suppliers, from cloud platforms to payroll providers. Assurance questionnaires try to measure that risk, but long generic lists often produce long generic answers. Asking fewer, sharper questions, matched to what the supplier does for you, gives you better information and a fairer burden on them.",
    s: [
      ["Match depth to risk", "Group suppliers by what they access and how critical they are. A supplier hosting customer data deserves detailed questions, while one providing office supplies needs almost none. For high-risk suppliers, ask about certifications and independent test results, how they handle incidents, where data is stored, who can access it and what happens at the end of the contract."],
      ["Ask for evidence, not reassurance", "A yes to a question like do you encrypt data is of limited use. Ask how, request a summary of recent independent assessments and ask when they last tested incident response. Look for specific answers with dates and owners. Vague, copied or defensive responses are themselves informative, as is a supplier who answers openly about weaknesses and fixes."],
      ["Follow through after the answers", "Record the answers and any gaps, and decide what to do about them: accept, require a fix by a date, add a contractual commitment or choose another provider. Ensure contracts include incident notification duties and audit rights proportionate to the risk. Review key suppliers annually and after any incident or major change, and keep an inventory showing who supplies what."]
    ],
    c: ["Group suppliers by access and criticality", "Ask for specific evidence, not yes-or-no answers", "Check incident notification and data location", "Record gaps and agree actions with dates", "Review key suppliers annually and after incidents"],
    q: [["Is a security certificate enough?", "It is helpful but check its scope and date. It may not cover the service you actually use."], ["What if a supplier refuses to answer?", "Consider the risk it poses and whether alternatives exist. Record the refusal and your decision."]]
  },
  {
    a: "Incident readiness briefings",
    d: "How to run an incident readiness briefing: what leaders and staff need to know, who does what in the first hours and how to keep the briefing practical.",
    i: "When an incident starts, there is no time to work out who decides what. A readiness briefing prepares the people who will be involved by explaining roles, first steps and contact routes before they are needed. Short, regular briefings do more good than a long plan that nobody has read.",
    s: [
      ["Cover the essentials", "Explain how an incident is declared, who leads, who makes decisions about shutting down systems or notifying others and how the team communicates when normal tools are unavailable. Include contact details, held offline, for the response team, key suppliers, insurers and advisers. Spell out the first hour: contain, preserve evidence, call the right people and start a log."],
      ["Tailor to the audience", "Executives need to understand decision points, regulatory timescales and what information to expect. Technical staff need the detailed steps and tools. All staff need to know how to report a problem and what to avoid, such as deleting messages or wiping devices. Use real scenarios from your own business, so people see how the plan applies to them."],
      ["Keep it alive", "Hold the briefing at least annually and after significant changes in people, systems or suppliers. Follow it with a short exercise to test what people remember. Update contact lists, which date quickly. Record attendance and changes agreed. Treat the briefing as part of an ongoing cycle with the plan itself, not a one-off event."]
    ],
    c: ["Explain how incidents are declared and who decides", "Provide offline contact details for the response team", "Brief executives, technical staff and all staff separately", "Use realistic scenarios from your own business", "Repeat annually and after major changes"],
    q: [["How long should a briefing last?", "Thirty to sixty minutes is usually enough for leaders. Short reminders can reach the wider workforce."], ["Do we need a briefing if we have a plan?", "Yes. A plan nobody knows is of little use when pressure is high."]]
  },
  {
    a: "Evidence retention trade-offs",
    d: "Evidence retention trade-offs in security: how long to keep logs and records, balancing investigation needs against cost, privacy and legal limits.",
    i: "Logs and records are essential for investigating incidents, but keeping everything forever is costly, risky and sometimes unlawful. Retention is a trade-off between the ability to look back, the cost of storage, the privacy of the individuals recorded and legal duties. Making the trade-off deliberately is better than inheriting whatever the systems default to.",
    s: [
      ["Understand what each side needs", "Investigators prefer long retention, because intrusions are often discovered months after they began. Privacy and data protection principles favour keeping personal data no longer than necessary. Finance teams care about storage cost. Legal advisers may need records for contracts, tax or regulators. Ask each group what they need and why, before settling on a period."],
      ["Set periods by type of record", "Different records justify different periods. Security logs showing access to critical systems might be kept longer than routine web traffic logs. Keep sensitive logs that contain personal data for the shortest period consistent with their purpose, and restrict who can search them. Record the reasoning in a retention schedule, with an owner and a review date."],
      ["Implement, monitor and handle holds", "Configure systems to match the schedule, as defaults vary widely and some logs overwrite themselves within days. Monitor that logs are actually being collected and protected from tampering. Establish a process for legal holds, so that when an investigation or dispute arises, relevant records are preserved despite normal deletion cycles. Review the schedule yearly."]
    ],
    c: ["Consult security, legal, privacy and finance", "Set different retention periods for different log types", "Record reasoning in a retention schedule", "Check system defaults against the schedule", "Define a legal hold process"],
    q: [["How long should security logs be kept?", "There is no universal answer. Ninety days to a year is common for many logs, with longer for critical systems if justified."], ["Can logs containing personal data be kept indefinitely?", "Generally not. Keep them only as long as necessary for a defined purpose."]]
  },
  {
    a: "Secure defaults to review",
    d: "Which secure defaults to review in your systems: factory settings, sharing options, admin accounts and logging that are often left unchanged after setup.",
    i: "Many security problems start with settings nobody changed. Software and services ship with defaults chosen for ease of use, not for your risk. Reviewing defaults is cheap, quick and often more effective than buying new tools. The aim is to find the settings that matter and make a conscious decision about each.",
    s: [
      ["Know where defaults hide", "Common areas include default administrator accounts and passwords on devices, public sharing options in document and storage services, open management interfaces, unnecessary services enabled by default and permissive guest access. Cloud services often allow broad sharing at the start, and newly created resources may be reachable from the internet until restricted. Check each new system, not just the main ones."],
      ["Review what matters first", "Prioritise settings that affect authentication, who can see or share data and what is exposed to the internet. Confirm that multi-factor authentication is on for administrators and remote access, and that logging is enabled and retained. Compare configurations to the vendor’s hardening guidance or a recognised benchmark. Document each deliberate deviation, with the reason and an owner."],
      ["Make good defaults the norm", "Build secure settings into your standard build for new devices and cloud resources, so that they start safe. Use configuration management or policy tools to detect drift, and review after upgrades, which sometimes reset options. Include a defaults check in the process for onboarding any new supplier or system, so the review does not rely on memory."]
    ],
    c: ["Change default accounts and passwords on devices", "Check public sharing settings in storage and document tools", "Enable multi-factor authentication for administrators and remote access", "Confirm logging is on and retained", "Build secure settings into standard builds"],
    q: [["Are vendor defaults always insecure?", "No, and they are improving, but they are designed for broad use, not your specific risks. Always review."], ["How do I catch settings that change after updates?", "Use automated configuration checks and review key settings after major upgrades."]]
  },
  {
    a: "Monitoring coverage gaps",
    d: "How to find monitoring coverage gaps: checking which systems, accounts and networks send logs, and fixing blind spots before an incident exposes them.",
    i: "Monitoring only helps if it can see the right things. Gaps appear when a system is never connected to logging, an agent stops working or a new cloud account is created without being added. An attacker who finds a blind spot can operate there unnoticed. Finding gaps before an incident is far cheaper than discovering them during one.",
    s: [
      ["Compare what exists with what is monitored", "Start from your asset inventory and list each system, account, application and network segment. Beside each, record whether it sends logs to your monitoring tools and what kinds of events are captured. Missing items are your gaps. Check that the data is arriving now, not just that a connection was configured at some point, since many collectors fail silently."],
      ["Test detection, not just collection", "Having logs is different from detecting problems. For important scenarios, such as a new administrator being created or a login from an unusual place, check that an alert would actually fire and that someone would see it. A controlled, authorised test can confirm this. Also check time synchronisation, because poorly timed logs are hard to use in investigations."],
      ["Prioritise and track fixes", "Rank gaps by the importance of the asset and the likelihood of attack. Fix the ones around critical systems and identity services first. Assign owners and dates, and add a monitoring check to the process for creating new systems and accounts. Report coverage as a percentage over time, and review it regularly so that new gaps do not accumulate unnoticed."]
    ],
    c: ["Compare the asset inventory with log sources", "Verify that logs are arriving now", "Test that key alerts fire and reach a person", "Check time synchronisation across systems", "Add monitoring to the process for new systems"],
    q: [["How do I know if a log source has stopped?", "Set alerts for logs that go quiet for longer than expected, and review a list of sources regularly."], ["Is more logging always better?", "Not necessarily. Collect what supports detection and investigation, within cost and privacy limits."]]
  },
  {
    a: "Identity lifecycle practices",
    d: "Good identity lifecycle practices: managing joiners, movers and leavers so accounts and access are created, changed and removed on time.",
    i: "Every account has a life: it is created when someone joins, changed when they move and should be removed when they leave. Failures at any stage cause security problems, from new starters with too little access to leavers who keep theirs for months. Good lifecycle practice makes these transitions routine and traceable.",
    s: [
      ["Joiners: right access from day one", "Base initial access on role, using standard bundles of permissions rather than copying a colleague’s account. Require approval from the line manager and, for sensitive systems, from the system owner. Enforce multi-factor authentication at setup. Record what was granted and why. Delays encourage workarounds such as sharing logins, so make the process quick for standard roles."],
      ["Movers: remove what is no longer needed", "When someone changes role, access tends to accumulate. Trigger a review, ideally from HR changes, and remove permissions that belong to the old job. Ask the new manager to confirm what is needed. This is the stage most organisations handle worst, resulting in long-serving staff with excessive access gathered over many years."],
      ["Leavers: prompt and complete removal", "Link account disabling to HR leaving dates, and include all systems, not just the main directory. Recover devices, revoke tokens and remote access, transfer ownership of shared data and review email forwarding. Check periodically for dormant accounts and for accounts with no matching person. Report on how quickly leavers lose access, and investigate delays."]
    ],
    c: ["Use role-based access bundles for joiners", "Trigger access reviews when roles change", "Link account removal to HR leaving dates", "Cover every system, token and remote access route", "Check regularly for dormant and orphaned accounts"],
    q: [["How quickly should leaver access be removed?", "On the last working day at the latest, and immediately in cases involving risk or dismissal."], ["Who should own the process?", "IT and HR jointly, with managers accountable for accurate requests and approvals."]]
  },
  {
    a: "Security ownership changes",
    d: "Managing security ownership changes: what to do when a security lead leaves or responsibilities move, so controls, knowledge and accountability are not lost.",
    i: "When the person responsible for security leaves, or responsibilities move between teams, important things can quietly fall through the gaps. Passwords, supplier relationships, undocumented processes and unfinished projects all depend on individuals. A planned handover keeps controls working and makes sure someone is clearly accountable at every moment.",
    s: [
      ["Inventory what the role actually does", "List recurring tasks such as reviewing alerts, managing certificates, approving access, supplier assessments and reporting to the board. Include informal duties that exist only in someone’s habits. Identify systems they administer and credentials they hold. This inventory shows what must be handed over and what might otherwise be forgotten until it fails."],
      ["Hand over knowledge and access", "Transfer ownership of accounts, keys and admin rights in a controlled way, rotating shared credentials the outgoing person knew. Document procedures, supplier contacts, open risks and in-flight projects. Arrange handover meetings and, where possible, an overlap period. Update contact lists, the incident plan and any external registrations that name the individual."],
      ["Confirm accountability afterwards", "Make sure leadership knows who now owns each area, and tell staff and suppliers. If the role will be vacant, name an interim owner, and consider external support. After a few weeks, check that routine tasks are happening and that nothing was missed. Record the changes, since regulators and auditors often ask who was responsible at a given time."]
    ],
    c: ["List formal and informal duties of the role", "Transfer accounts and rotate credentials the person knew", "Document procedures, contacts and open risks", "Name an interim owner if the post is vacant", "Check after a few weeks that routine tasks continue"],
    q: [["What is the biggest risk when a security lead leaves?", "Lost knowledge and unclear ownership, so tasks and risks are forgotten. Handover planning reduces this."], ["Should credentials be changed after a departure?", "Yes, for anything the person knew or could access, including shared and service accounts."]]
  },
  {
    a: "Preparing an executive briefing",
    d: "How to prepare an executive security briefing: choosing what to say, framing risk in business terms and asking leaders for the decisions you need.",
    i: "Executives do not need technical detail, but they do need to understand risks, choices and consequences well enough to decide. A good briefing is short, clear and ends with a request. A poor one confuses leaders with jargon, or reassures them falsely, and leaves the security team without support when it matters.",
    s: [
      ["Start with the purpose and the audience", "Decide what you want the briefing to achieve: awareness, a decision, a budget, or approval of a risk. Find out what the executives already know and care about, such as customers, revenue, regulation or reputation. Frame the content around those interests. Three or four messages are the most that people remember, so cut everything that does not support them."],
      ["Explain risk in business terms", "Describe what could happen, how likely it is and what it would cost in operational, financial and reputational terms. Use plain examples, not technical labels. Show where you are now, where you want to be and the options to get there, with costs and trade-offs. Be honest about uncertainty and avoid both alarmism and false comfort, since credibility is your main asset."],
      ["Make a clear ask and follow up", "End with specific decisions needed, such as approving a project, accepting a named risk or assigning an owner. Provide a one-page summary for later reference. Record decisions and actions in the minutes. Follow up with progress updates in a consistent format, so leaders see the effect of their decisions over time."]
    ],
    c: ["Decide the single purpose of the briefing", "Limit the message to three or four points", "Describe risks in business terms with plain examples", "Be honest about uncertainty", "End with specific decisions and record them"],
    q: [["How long should an executive briefing be?", "Ten to fifteen minutes plus questions, backed by a one-page summary."], ["Should I include technical metrics?", "Only those that illustrate a business point. Keep detailed metrics in an appendix."]]
  }
];
