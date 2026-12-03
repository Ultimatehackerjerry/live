export const newsSeventhArticle = {
  "slug": "what-access-governance-changes-mean-for-healthcare-organisations",
  "title": "What Access Governance Changes Mean for Healthcare Organisations",
  "summary": "How healthcare organisations can govern clinician, administrator, contractor and supplier access while protecting patient information and maintaining dependable services.",
  "kind": "News",
  "sections": [
    [
      "Why healthcare access needs clear boundaries",
      [
        "Healthcare organisations depend on information systems to coordinate care, manage appointments, process referrals, maintain records, support diagnostics and run essential services. Access is needed by clinicians, administrators, reception teams, technicians, researchers, contractors and suppliers. These groups do not share identical responsibilities. A sound access model gives each person the information and functions needed for their work while limiting unnecessary exposure of patient, workforce and operational data.",
        "Poorly governed permissions can create risks in several directions. A user may see records unrelated to their duties, change information without authority, retain access after leaving a department or use a supplier account that was never properly closed. Overly restrictive controls can also impede legitimate work, especially when teams provide cover across shifts or locations. The objective is not simply to minimise access; it is to make access appropriate, explainable and dependable.",
        "Begin by identifying the systems and services that hold or process sensitive information. These may include electronic patient record platforms, appointment systems, laboratory and imaging applications, pharmacy systems, workforce tools, finance applications, identity services, cloud platforms and supplier support channels. Record each system's owner, user groups, data types, operational dependencies and the consequences of inappropriate access or interruption."
      ]
    ],
    [
      "Define identities and roles around real duties",
      [
        "Healthcare workforces are diverse and change frequently. In addition to permanent staff, organisations may rely on agency workers, locums, students, volunteers, visiting specialists, researchers, facilities contractors and technology providers. Maintain reliable identity records that show the person's employer or affiliation, sponsor, role, location, status and expected end date where relevant. Avoid using a generic team identity as a substitute for knowing which individual performed an action.",
        "Job titles are not enough to determine permissions. A clinician's access may depend on their specialty, care setting, assigned patients and responsibilities. A receptionist may need demographic and appointment functions without broad clinical access. A finance analyst may need billing information but not the ability to alter clinical notes. Define roles around actual tasks, service boundaries and approved workflows, then document legitimate exceptions with a named owner and review date.",
        "Where staff work across departments or sites, make the scope explicit. A person providing temporary cover may need additional access for a defined period, but that should not silently become permanent. Transfers should trigger a review of existing permissions, not just a new grant. Role catalogues should be understandable to managers and system owners, so that they can confirm what a permission enables rather than approving unfamiliar technical group names."
      ]
    ],
    [
      "Protect patient information and confidentiality",
      [
        "Patient information should be available to people who need it for an authorised purpose, not to everyone who happens to work in the same organisation. Review access by role, service, location and workflow. Where systems support it, use contextual controls to limit records to assigned patients, active episodes or legitimate care relationships. Avoid broad access simply because a person might occasionally need to help another team.",
        "Some situations require urgent access outside normal workflows. Emergency or break-glass mechanisms can support continuity when ordinary permissions are insufficient, but they need clear conditions, strong identification, logging and retrospective review. Define who can use the mechanism, what explanation is required and who checks the activity. The existence of an emergency function should not become a routine workaround for incomplete role design.",
        "Confidentiality controls extend beyond the main clinical record. Consider downloaded reports, shared drives, messaging systems, printed lists, exported appointment data and information sent to external partners. Review who can export or share information and whether the destination is appropriate. When access is withdrawn, consider associated shared links, local copies and delegated access arrangements as well as the central application account."
      ]
    ],
    [
      "Separate clinical, administrative and technical powers",
      [
        "Permissions should reflect the difference between viewing information, recording it, validating it and administering the system. A person who enters a result may not be the person who verifies it; a staff member who schedules an appointment may not need authority to amend clinical documentation. Identify sensitive combinations of capabilities and decide where independent review or approval is required.",
        "Healthcare organisations may face staffing pressures that make complete separation impractical. Compensating controls can help, provided they are specific and evidenced. A second authorised professional might verify a high-impact change, a manager might review an exception report, or a system owner might check privileged activity. The reviewer should have sufficient expertise and independence to recognise an error or inappropriate action.",
        "Technical administrators require access to maintain platforms, but their operational duties should be clearly separated from clinical decision-making. Use individual privileged accounts, stronger authentication and controlled elevation where supported. Limit access to production data unless it is necessary for an approved support task. Record the reason, scope and duration of exceptional access, and ensure that audit records cannot be casually altered by the same account being monitored."
      ]
    ],
    [
      "Manage suppliers, research partners and remote support",
      [
        "External organisations may provide hosted software, diagnostic equipment, infrastructure, records processing, research services, maintenance and specialist support. Each relationship should have an internal sponsor and a documented access purpose. Identify which data and systems the supplier can reach, whether subcontractors are involved, how identities are verified and when access should end. Contract approval alone does not establish that every technical permission is appropriate.",
        "Remote support should use approved connection methods, strong authentication and logging where supported. Grant the supplier access to the relevant system or environment for the time needed, rather than leaving a broad account enabled indefinitely. Sensitive sessions may require an internal contact to authorise or supervise activity. Review supplier personnel changes and confirm that accounts are removed when individuals leave the provider or the service ends.",
        "Research and data-sharing arrangements need particular clarity about purpose and scope. Distinguish access to identifiable records from approved datasets or extracts, and ensure that the permissions match the authorised work. Record who approved the arrangement, what information is available, which systems are involved and how access will be reviewed. If the project, partner or data purpose changes, reassess the access rather than assuming the original approval covers the new use."
      ]
    ],
    [
      "Make joiner, mover and leaver processes reliable",
      [
        "New starters should receive access through an approved process that connects workforce records, manager approval and system provisioning. Confirm the person's role, location, training or onboarding requirements where relevant, and any time-limited status. Avoid creating accounts from informal requests that do not identify a responsible manager. Temporary staff and locums need a clear sponsor and an expiry point, even when their start date is arranged quickly.",
        "Transfers between wards, clinics, departments or administrative functions should prompt a review of existing access. Remove permissions that no longer match the person's duties while adding the new role's requirements. If someone provides temporary cover, record the additional scope and end date. A periodic reconciliation between workforce records and active accounts can identify mismatches that individual managers may not notice.",
        "Leaver processes should cover employees, agency staff, students, volunteers, contractors and supplier personnel. Coordinate account disabling with return of badges, devices, tokens and keys, and check external portals and locally administered systems. Define an urgent process for immediate departures and ensure it works outside standard office hours. Retain evidence of requests, approvals and completion so that unresolved access is visible and assigned rather than silently forgotten."
      ]
    ],
    [
      "Review privileged accounts, service identities and alerts",
      [
        "Privileged access can create users, change configurations, alter security settings and reach large volumes of information. Maintain an inventory of administrative accounts, their owners, systems and justifications. Where possible, separate everyday use from administration and require stronger authentication. Use controlled elevation for tasks that do not require permanent rights, and review emergency accounts to ensure that their availability is protected without allowing routine misuse.",
        "Service identities support integrations, scheduled jobs, devices and automated workflows. Each should have an accountable owner, documented purpose, system dependencies and a managed credential. Avoid shared passwords or secrets stored in accessible scripts. Coordinate credential changes with application and service owners, because an unplanned rotation can interrupt an important interface. Remove obsolete service identities only after confirming that no active process depends on them.",
        "Monitoring should focus on meaningful events, such as unusual privileged activity, unexpected access to sensitive records, repeated failed logins, bulk exports and use of emergency permissions. An alert is a signal to investigate, not proof of inappropriate behaviour. Define who reviews the event, which records are preserved and when it should be escalated. Repeated exceptions can reveal missing roles, weak processes or training needs."
      ]
    ],
    [
      "Build accountability into routine governance",
      [
        "Access reviews work best when reviewers receive concise, meaningful information. Show the individual or service identity, role, system, business capability, sponsor and any relevant expiry or recent-use information. Ask reviewers to confirm, change or revoke access and to explain exceptions. Route technical questions to system owners rather than expecting clinical or administrative managers to infer the effect of obscure permission labels.",
        "Measure outcomes that reveal whether the process is effective. Useful indicators include accounts without an owner, overdue reviews, temporary identities past their end date, privileged permissions without current justification and leaver actions completed within the agreed service level. Track unresolved exceptions and confirm that revoked permissions were actually removed. Avoid treating a high completion rate as proof of quality if reviewers simply approve every item.",
        "Assign clear responsibility for identity administration, each critical application, role approval and supplier relationships. Provide deputies for essential decisions and an escalation route when ownership is disputed. Start with high-impact systems and the most sensitive access paths, then extend the review to other services. Revisit the model after organisational changes, new clinical services, acquisitions or technology migrations. Sustainable governance is part of service management, not a one-off audit exercise."
      ]
    ]
  ]
};
