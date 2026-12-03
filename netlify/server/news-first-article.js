export const newsFirstArticle = {
  slug: 'what-access-governance-changes-mean-for-small-businesses',
  title: 'What Access Governance Changes Mean for Small Businesses',
  summary: 'A practical guide to reviewing user permissions, supplier access, account changes and oversight without creating unnecessary complexity for a small organisation.',
  kind: 'News',
  sections: [
  [
    "What access governance means for a small business",
    [
      "Access governance is the set of decisions and controls that determine who can use an organisation’s systems, what they can do, and how that permission changes over time. For a small business, it is not an abstract compliance programme. It is the practical method for ensuring that the right people can complete their work without leaving unnecessary access in place. A new starter may need an email account, a finance role and access to a shared customer platform. They do not automatically need administrator rights, payroll exports or every historic project folder. Treating each permission as a deliberate business decision reduces accidental exposure and makes unusual activity easier to recognise.",
      "The subject deserves attention because small organisations often rely on informal arrangements. A colleague may share a password to solve an urgent problem, a contractor may retain access after a project ends, or an owner may create an account quickly without recording who approved it. These decisions can seem harmless when the team is small and everyone knows one another. They become harder to manage as staff, suppliers and cloud services multiply. Good governance replaces assumptions with a repeatable process: identify the person, understand the task, grant only the required access, record the approval and review whether the permission remains justified."
    ]
  ],
  [
    "Start with a reliable inventory",
    [
      "Begin with an inventory of the systems that matter to the business. Include email, file storage, accounting, payroll, customer relationship management, online shops, payment services, remote support tools, domain management and backup platforms. Record the business owner for each service, the method used to sign in, whether multi-factor authentication is available, and where account changes are requested. Do not attempt to collect passwords or recovery phrases in the inventory. The aim is to understand the access pathways and responsibilities, not to create another sensitive store of credentials.",
      "An inventory does not need to be perfect before it becomes useful. Start with services that hold customer information, money, commercially sensitive documents or administrative control over other systems. Ask department leads which tools they use, then compare those answers with invoices, browser bookmarks, device software lists and payment records. This can reveal services adopted by an individual team without central oversight. Record uncertainty openly. A system marked “owner to confirm” is safer than an invented answer that gives management false confidence. Set a date and named person to resolve each gap."
    ]
  ],
  [
    "Create roles that match real work",
    [
      "For every important system, define a small number of access roles that match real work. A finance employee may need to prepare invoices but not approve supplier bank-detail changes. A marketing contractor may need to publish campaign material but not export the entire customer database. A support agent may need to view a customer record while being prevented from changing payment settings. Roles should be understandable to managers and reviewed when processes change. Avoid creating a unique role for every individual unless there is a clear operational reason; excessive complexity encourages workarounds and makes reviews difficult.",
      "Least privilege means granting the minimum access needed for an approved task, for the period it is needed. It does not mean blocking staff from doing their jobs or making every request an obstacle course. A practical process explains how to request additional access, who can approve it, how quickly urgent requests are handled and when temporary permission expires. Where a task genuinely requires elevated rights, consider a time-limited grant and a record of the activity. Separate routine work from administration so that an ordinary account is not permanently equipped with powers that are rarely needed."
    ]
  ],
  [
    "Strengthen authentication and account ownership",
    [
      "Multi-factor authentication should be enabled for important services, especially email, finance, remote access, cloud administration and password management. Prefer methods resistant to common phishing attacks where the service supports them, and establish secure recovery arrangements before an incident occurs. A second factor is not a substitute for good account management: an account that remains active after a person leaves is still an unnecessary entry point. Equally, do not assume that a service is protected simply because a sign-in prompt appears. Check which accounts are enrolled, whether legacy authentication remains enabled and who can reset another user’s factors.",
      "Shared accounts deserve particular scrutiny. They make it difficult to determine which individual performed an action, complicate leaver processes and often lead to credentials being copied into messages or documents. Where possible, replace them with named accounts and role-based permissions. If a shared technical account is genuinely required for a device or integration, document its purpose, accountable owner, storage method, rotation process and permitted use. Restrict access to the smallest group and monitor its activity. A record that says “the team uses it” is not sufficient ownership; a named role must be responsible for its continued necessity."
    ]
  ],
  [
    "Manage joiners, movers and leavers",
    [
      "Joiner, mover and leaver processes are the operational backbone of access governance. When someone joins, the manager should request access based on their responsibilities rather than copying another employee’s entire permission set. When a person changes role, review both the access they need to add and the permissions they should lose. When employment or a supplier engagement ends, disable accounts promptly, revoke sessions and tokens where supported, recover business devices and transfer ownership of files or services. Include external identities, API credentials and accounts created with personal email addresses in the process.",
      "Timing matters during departures and urgent changes. A written checklist should identify who can instruct account suspension, who performs it and how completion is confirmed. Coordinate with the relevant manager and people team while respecting employment and legal obligations. Avoid deleting mailboxes or files automatically: records may be needed for continuity, legal hold or an agreed handover. Preserve them under controlled ownership and retention rules. For high-risk departures or suspected compromise, use a documented escalation route so that access can be restricted without improvising destructive actions or alerting an unauthorised person."
    ]
  ],
  [
    "Make access reviews meaningful",
    [
      "A useful access review asks whether each account is still needed, whether its role remains appropriate, whether privileged access is justified and whether the account belongs to a current person or approved service. Review high-impact systems more frequently than low-risk tools. The exact interval should reflect business exposure, contractual duties and the pace of staff or supplier change. A quarterly review may be sensible for finance and administration, while a small low-risk tool may be reviewed less often. The important point is to define a schedule, retain evidence of the decision and act on exceptions.",
      "Reviews should be more than a manager clicking “approve all”. Provide a readable list showing the user, role, last sign-in where available, privilege level, manager and system owner. Ask reviewers to confirm specific access, remove it or explain why a temporary exception remains necessary. Investigate accounts that have no clear owner, have not been used for a long period or have permissions inconsistent with the person’s role. Inactivity alone does not prove an account is obsolete; some emergency or seasonal accounts may be legitimate. Require an owner and a reason rather than relying on assumptions."
    ]
  ],
  [
    "Control supplier access",
    [
      "Supplier access needs its own controls because responsibility is shared across organisational boundaries. Before granting access, confirm the supplier’s identity, the business purpose, the named users, the systems involved and the period of work. Use individual accounts where possible, restrict the supplier to agreed resources and avoid giving broad tenant administration rights merely because they are convenient. Contract terms should address confidentiality, security responsibilities, incident notification, subcontractors and the return or deletion of information. When the engagement ends, confirm that accounts, tokens, remote support sessions and copied data have been dealt with.",
      "A supplier assurance conversation should be proportionate to the access being requested. A service that only receives a public contact form presents a different risk from a provider with administrative access to payroll or customer records. Ask how the supplier authenticates its staff, controls privileged access, logs relevant actions and notifies customers of incidents. Request evidence that is appropriate to the service rather than collecting certificates without understanding their scope. If a supplier cannot answer a basic question, record the gap, agree a mitigation or reconsider the access. Do not treat a signed contract as proof that technical controls work."
    ]
  ],
  [
    "Use logs and records to support decisions",
    [
      "Logging and monitoring help an organisation understand how access is being used. Prioritise events that can change the security posture: administrator role assignments, new authentication methods, password resets, unusual sign-ins, bulk exports, changes to payment details and creation of new accounts. Enable the logging options offered by critical services and understand how long records are retained. Decide who reviews alerts and how they distinguish a genuine issue from routine activity. A notification that nobody owns is not an effective control. A small, clearly assigned review process is better than an elaborate dashboard that is ignored.",
      "When suspicious activity is reported, preserve relevant information before making changes that could destroy context. Record the reporter’s account, the time and time zone, the affected service, the alert text and the actions already taken. Use an authorised administrator to review sign-in and audit records. If compromise is plausible, follow the incident plan to secure accounts, revoke sessions and protect other systems, while retaining evidence needed for investigation. Do not ask staff to forward passwords, authentication codes or recovery phrases. Escalate suspected financial fraud or exposure of regulated information through the organisation’s established channels."
    ]
  ],
  [
    "Document each access decision",
    [
      "Access governance also depends on how decisions are documented. Keep a concise record of the request, business reason, approver, account or role affected, date granted, expiry where relevant and the person who completed the change. Record removals and exceptions with the same care. The record should be accessible to authorised managers and auditors without exposing secrets. A ticketing system, controlled register or established identity platform can all work if ownership and retention are clear. Avoid maintaining competing spreadsheets that disagree about who has authority or which list is current."
    ]
  ]
]
};
