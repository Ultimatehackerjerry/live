export default [
  {
    a: "Assessing a vendor announcement",
    d: "How to assess a vendor security announcement: separating marketing from substance, checking whether you are affected and deciding what action to take.",
    i: "Vendors announce security fixes, incidents and new features constantly. Some matter a great deal to you, and most do not. Assessing an announcement means working out quickly whether it affects your systems, how serious it is and what you need to do, without either ignoring it or reacting to every headline.",
    s: [
      ["Establish what was actually announced", "Go to the vendor’s own security advisory or status page rather than relying on social media summaries. Note the products and versions affected, the severity the vendor assigns, whether the issue is already being exploited and what fix or workaround is available. Be careful with vague wording, and check whether details have been updated since first publication."],
      ["Check whether it affects you", "Compare the affected products and versions with your asset inventory. If you have no inventory, ask system owners directly. Consider how the product is exposed: an internet-facing system with a serious flaw is far more urgent than an internal one. Also check whether supplier-hosted services you use are affected, even if you do not run the software yourself."],
      ["Decide, act and record", "Choose a response proportionate to the risk: patch immediately, apply a workaround, schedule a fix or accept the risk for now. Assign an owner and a date. Where an incident at the vendor may have exposed your data, ask them for specifics and consider whether you have notification duties. Record what you decided and why, so that the decision can be explained later."]
    ],
    c: ["Read the vendor’s primary advisory", "Note affected versions, severity and exploitation status", "Match against your asset inventory", "Check supplier-hosted services as well as your own", "Record the decision, owner and date"],
    q: [["Should we patch everything immediately?", "Not always. Weigh severity, exposure and exploitation. Urgent flaws on exposed systems come first, others can follow the normal cycle."], ["What if the vendor is vague?", "Ask for details in writing and treat unclear statements cautiously until clarified."]]
  },
  {
    a: "Handling an ambiguous alert",
    d: "How to handle an ambiguous security alert: gathering context, avoiding both panic and dismissal, and deciding when to escalate to an incident.",
    i: "Many alerts are neither obviously harmless nor clearly malicious. A login from a new country could be a traveller or a thief. A file flagged by antivirus could be a false positive. Handling ambiguity well means gathering just enough context to make a sound decision quickly, and knowing when to escalate rather than keep guessing.",
    s: [
      ["Gather context fast", "Ask what the alert says, what asset and account are involved and what normal looks like for them. Check recent activity: other alerts, changes, travel or maintenance. Contact the user, if appropriate, through a different channel than the one that may be compromised. A short conversation often resolves a puzzling alert, while silence from the user may itself be informative."],
      ["Decide using risk, not certainty", "You rarely get certainty. Consider the potential impact if the worst explanation is true, and take proportionate protective steps while you investigate, such as forcing a password reset, revoking sessions or isolating a device. Avoid delaying action on high-value accounts while waiting for proof. Equally, avoid triggering a full incident response for a plainly benign event."],
      ["Record and learn", "Log what you found, what you did and the final conclusion, even for false alarms. Escalate and open an incident if evidence shows compromise or if you cannot rule it out for a critical system. Use the results to tune alert rules, removing noise and adding context. Review patterns of ambiguous alerts regularly, as they indicate where detection or documentation needs improvement."]
    ],
    c: ["Identify the asset, account and normal behaviour", "Check related activity and recent changes", "Contact the user through an independent channel", "Take proportionate protective steps while investigating", "Log the outcome and tune the alert"],
    q: [["When should an ambiguous alert become an incident?", "When evidence suggests compromise, or you cannot rule it out for a critical asset. Err towards escalation for high-value systems."], ["Is it acceptable to close a false alarm quickly?", "Yes, with a short record of the reasoning so the decision can be reviewed."]]
  },
  {
    a: "Measuring remediation progress",
    d: "How to measure remediation progress in security: meaningful metrics, avoiding misleading numbers and reporting whether risk is actually falling.",
    i: "Organisations spend time fixing security issues, but how do you know whether it is working? Counting closed tickets is easy and often misleading. Meaningful measurement shows whether risk is falling, whether fixes are fast enough and whether problems keep coming back. It also keeps leaders informed without drowning them in data.",
    s: [
      ["Choose measures that reflect risk", "Track the number of open high-priority findings, how long they stay open and the proportion fixed within the agreed deadline. Segment by system importance, since a backlog of low-risk items on test systems matters less than one critical flaw on a customer-facing service. Include findings that were accepted, with their review dates, so the picture is complete."],
      ["Beware of misleading numbers", "A big drop in open items might reflect better closing rules, not better security. Counting all findings equally rewards fixing many trivial issues over a few important ones. Closing items on the basis of a ticket update rather than verification overstates progress. State definitions clearly and verify a sample of closures by retesting."],
      ["Report, interpret and act", "Present trends over time with a short explanation, for example that high-priority items closed within deadline rose from sixty to eighty percent. Identify blockers, such as dependencies on other teams or lack of maintenance windows, and ask for help to remove them. Look for repeat findings, which point to root causes in processes or builds, and address those, not just each instance."]
    ],
    c: ["Track open high-priority findings and time to close", "Segment results by system importance", "Define closure and verify a sample by retesting", "Report trends with a short explanation", "Analyse repeat findings for root causes"],
    q: [["Is the number of closed tickets a good measure?", "Not on its own. Combine it with severity, deadlines met and verification of fixes."], ["How often should progress be reported?", "Monthly or quarterly for leadership, with more frequent tracking for the teams doing the work."]]
  },
  {
    a: "Reviewing new service exposure",
    d: "How to review new service exposure: checking what a new system or integration makes reachable, to whom and with what safeguards, before and after launch.",
    i: "Every new service, integration or cloud project can expose something: a new web address, an API, a storage bucket or a link to a supplier. If exposure is not reviewed, it often goes live with default settings that nobody chose. A lightweight review at the start and again after launch catches most problems at low cost.",
    s: [
      ["Ask the exposure questions early", "At design stage, ask what the new service will make reachable and from where, what data it handles, which accounts can reach it and what it connects to. Identify new internet-facing addresses, ports, interfaces and third-party links. Check that the design includes authentication, logging and a way to disable access quickly. Involve security before launch dates become fixed."],
      ["Verify the live configuration", "After deployment, check that reality matches the design. Review public addresses, cloud storage permissions, firewall rules and administrative interfaces. Confirm that test data and default accounts were removed and that monitoring covers the new service. Use scanning and configuration checking tools within your authorised scope, and record the results alongside the design review."],
      ["Keep the inventory and review current", "Add the service to the asset inventory with an owner. Set a review date, since services drift as they are changed. Include the service in vulnerability scanning and patching. When the service is retired, remove addresses, certificates and access, because forgotten services are a common source of exposure. Review the process to find whether exposure checks were done in time."]
    ],
    c: ["Ask what is reachable, from where and by whom", "Confirm authentication, logging and a quick disable option", "Check the live configuration against the design", "Add the service to the inventory with an owner", "Remove addresses and access when it is retired"],
    q: [["Who should review a new service?", "Security staff with the service owner and technical team, as early as possible in the project."], ["Why check again after launch?", "Configuration often changes between design and deployment, and the review should reflect what is really live."]]
  },
  {
    a: "Reducing unnecessary access",
    d: "How to reduce unnecessary access: finding excess permissions, applying least privilege without disrupting work and keeping access under control over time.",
    i: "People tend to accumulate access and rarely lose it. Over time, large numbers of staff can reach systems and data they no longer need, which widens the damage a single compromised account can cause. Reducing unnecessary access is one of the most effective security steps, provided it is done in a way that does not stop people working.",
    s: [
      ["Find where the excess is", "Start with the most sensitive systems and review who has access, using reports from directories and applications. Look for dormant accounts, former project members, broad group memberships and shared accounts. Compare against the person’s current role. Sort the findings by risk so that you tackle administrator rights and access to confidential data before low-value systems."],
      ["Remove carefully and communicate", "Ask managers and system owners to confirm what each person needs. Remove clearly unneeded access first, such as accounts of people who have left. For borderline cases, consider a staged approach: reduce access, tell the person and provide a quick route to restore it if needed. Communicate why the change is happening so it is not seen as arbitrary or punitive."],
      ["Keep it from growing back", "Introduce regular reviews on a schedule appropriate to the risk, with managers certifying that access is still required. Use roles and groups, so access follows the job rather than the individual. Give temporary access an expiry date. Track the reduction in numbers over time and watch for processes that keep recreating excess access, such as copying a colleague’s permissions."]
    ],
    c: ["Start with sensitive systems and administrator rights", "Look for dormant, shared and broad group access", "Ask managers to confirm what is genuinely needed", "Provide a fast route to restore access if wrongly removed", "Set expiry dates for temporary access"],
    q: [["Will removing access cause disruption?", "It can if rushed. A staged approach with confirmation from managers and a quick restore route keeps disruption low."], ["How often should access be reviewed?", "Quarterly for privileged and highly sensitive access, and at least annually for the rest."]]
  },
  {
    a: "Lessons for response exercises",
    d: "How to draw lessons from security response exercises: designing realistic scenarios, recording what happened and turning findings into improvements.",
    i: "An incident response exercise is only valuable if it changes something afterwards. Many organisations run a tabletop exercise, enjoy the discussion and then file the notes. Getting lasting benefit means choosing a realistic scenario, observing honestly how people respond and following through on the weaknesses revealed.",
    s: [
      ["Design a realistic exercise", "Choose a scenario based on your real risks, such as ransomware, a compromised supplier or a lost laptop with customer data. Involve people who would actually respond, including leadership, communications, legal and IT. Add realistic complications as the scenario unfolds, like unavailable systems or a journalist’s call. Set clear objectives, such as testing communication routes or decision-making speed."],
      ["Observe and record", "Appoint someone to take notes, not take part. Record timings, decisions, confusion over roles, and any assumptions that proved false. Note where people lacked information or authority. Avoid blaming individuals. The purpose is to find system weaknesses, not to assess people. Gather feedback from participants immediately, while the experience is fresh."],
      ["Turn lessons into action", "Within a couple of weeks, write a short report with the main findings and a list of improvements, each with an owner and a date. Update the plan, contact lists and training. Share the lessons beyond participants so the wider organisation benefits. Track completion, and repeat the exercise with a different scenario after a year, checking that previous weaknesses have been fixed."]
    ],
    c: ["Base the scenario on your own realistic risks", "Include leadership, legal, communications and IT", "Assign an observer to record decisions and timing", "Focus on system weaknesses, not blaming people", "Give each improvement an owner and a date"],
    q: [["How often should we run exercises?", "At least once a year, with extra sessions after major changes or real incidents."], ["Do exercises need technical simulation?", "Not necessarily. A discussion-based tabletop can reveal many weaknesses in roles and communication."]]
  },
  {
    a: "Planning a security budget",
    d: "How to plan a security budget: linking spend to risks, covering people and recurring costs, and presenting a case leaders can understand and approve.",
    i: "Security budgets are often set by guesswork or by what was spent last year. A better approach starts with risks and obligations, works out what is needed to manage them and presents choices with consequences. That gives leaders a basis for a decision, and gives the security function a defensible plan.",
    s: [
      ["Start from risks and commitments", "List the main risks, the existing controls and the gaps, together with legal, contractual and insurance requirements that the organisation must meet. Include planned business changes, such as new products or markets, which bring new demands. Estimate the cost of the gaps being exploited, even roughly, so the budget can be compared with the exposure."],
      ["Count the whole cost", "Include people, as skills are usually the biggest cost, along with licences, training, testing, monitoring, incident response retainers and supplier assurance. Remember recurring costs, since a tool bought once needs people and updates for years. Consider consolidating overlapping tools. Add a modest contingency for incidents and unplanned work, and be realistic about what can be delivered within the year."],
      ["Present options and track results", "Offer leaders options, for example a minimum, a recommended and an enhanced level, with the risk reduction and the trade-offs for each. Link each item to a risk or obligation. After approval, report on delivery and the effect on risk, not just spending. Use results to improve next year’s plan and to show where money made a measurable difference."]
    ],
    c: ["Link each item to a risk or obligation", "Include people, licences, testing and response retainers", "Account for recurring costs over several years", "Present minimum, recommended and enhanced options", "Report on delivery and risk reduction after approval"],
    q: [["How much should we spend on security?", "There is no single figure. It depends on your risks, sector and obligations. Start with needs and compare with similar organisations."], ["How do I justify spend to non-technical leaders?", "Express it in terms of business impact, regulatory duties and customer expectations, with options and clear consequences."]]
  },
  {
    a: "Preparing for a policy review",
    d: "How to prepare for a security policy review: checking relevance, aligning with practice, consulting stakeholders and keeping policies short enough to use.",
    i: "Security policies tend to grow longer and drift away from what people actually do. A periodic review is a chance to make them accurate, usable and aligned with current risks and law. Preparing properly means checking what is out of date, finding where practice differs from policy and deciding what should change.",
    s: [
      ["Gather evidence before editing", "Collect incidents, audit findings, exceptions granted and feedback from staff since the last review. Note changes in the business, technology, suppliers and regulation. Compare the policy with actual practice: where people routinely ignore a rule, either the rule or the practice needs attention. This evidence shows what to change and why, instead of relying on opinion."],
      ["Consult and simplify", "Talk to those who must follow the policy, such as IT, HR, managers and frontline staff. Ask what is unclear or impractical. Remove duplication and out-of-date references, and write in plain language. Keep top-level policies short, moving procedures and technical standards into separate documents that can be updated more easily. A policy that people can read in ten minutes is more likely to be followed."],
      ["Approve, publish and measure", "Obtain approval from the right level of leadership, record the version, date and owner, and set the next review date. Publish the policy where staff will find it and tell them what changed. Plan short training for significant changes. Afterwards, check whether the incidents or exceptions that triggered the review decrease, and record the outcome for the next cycle."]
    ],
    c: ["Collect incidents, exceptions and staff feedback", "Compare the policy with real practice", "Consult those who must follow it", "Keep policies short and move detail to standards", "Record version, owner, approval and next review date"],
    q: [["How often should policies be reviewed?", "At least annually, and after significant incidents, legal changes or major business changes."], ["Who should approve a security policy?", "A senior leader or committee with authority across the organisation, rather than the security team alone."]]
  },
  {
    a: "Understanding breach uncertainty",
    d: "Understanding breach uncertainty: how to communicate and decide when you do not yet know what was accessed, how far an incident spread or who is affected.",
    i: "At the start of a suspected breach, almost everything is uncertain. You may not know how the attacker got in, what they accessed or whether data left the building. Decisions still have to be made, and communications sent. Handling uncertainty well means acting proportionately, saying only what you know and updating as the picture clears.",
    s: [
      ["Separate known, unknown and assumed", "Maintain a simple list with three headings: what is confirmed by evidence, what is still unknown and what is being assumed for planning. Update it as the investigation progresses. This discipline prevents early guesses from hardening into statements of fact, and helps everyone see what the investigation still needs to establish."],
      ["Decide under uncertainty", "Take containment steps that are proportionate to the worst plausible case without waiting for proof, such as disabling affected accounts or isolating systems, while preserving evidence. Consider legal duties early. In the UK, personal data breaches that are likely to risk individuals’ rights may need to be reported to the regulator within seventy-two hours of becoming aware, so involve your data protection lead promptly."],
      ["Communicate honestly and update", "Tell customers, staff and regulators what has happened, what you know, what you do not yet know and what you are doing, in plain terms. Avoid speculation and avoid reassurance you cannot support. Commit to updates at set times and keep that commitment. Record decisions and the information on which they were based, as you may need to explain them afterwards."]
    ],
    c: ["Keep a list of known, unknown and assumed facts", "Take proportionate containment while preserving evidence", "Involve legal and data protection leads early", "Communicate what is known and what is not", "Promise and deliver regular updates"],
    q: [["Should we wait until we know everything before notifying?", "No. Legal deadlines and fairness to affected people mean you may need to notify with incomplete information, then update."], ["How should we word uncertain statements?", "State what is confirmed, what is under investigation and what you will do next, without speculation."]]
  }
];
