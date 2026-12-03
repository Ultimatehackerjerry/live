export const newsSecondArticle = {
  slug: 'what-access-governance-changes-mean-for-retail-teams',
  title: 'What Access Governance Changes Mean for Retail Teams',
  summary: 'How retailers can manage staff, supplier and multi-site permissions while protecting payment systems, customer information and day-to-day trading.',
  kind: 'News',
  sections: [
  [
    "Why access governance matters in retail",
    [
      "Retail teams depend on connected systems for tills, payment terminals, stock control, customer service, staff scheduling, delivery and online sales. Access governance determines which employees, managers and suppliers can use those systems and what actions they may perform. A sales assistant may need to process transactions and check availability; a store manager may approve defined refunds or adjust a rota. Neither role automatically needs payroll records, bulk customer exports or central administration. Clear permissions protect trading operations while allowing staff to serve customers efficiently.",
      "Retail makes access difficult because work is distributed across branches, shifts and seasonal teams. Temporary workers join quickly, employees transfer between stores, and technicians may need remote access to repair equipment. Shared tills and hurried handovers can encourage generic logins or passwords passed between colleagues. Those shortcuts obscure who performed an action and can leave access active after a person departs. A workable model recognises the pace of retail but keeps identity, permission and accountability connected.",
      "Start by mapping the systems used to operate the business. Include point-of-sale platforms, payment services, inventory and warehouse tools, e-commerce administration, loyalty programmes, customer support, staff scheduling, finance, email, cloud storage, CCTV management and remote maintenance. Record the business owner, user groups, information held and likely impact if access is misused or unavailable. Include services used by franchisees, fulfilment partners and suppliers. The inventory should describe access pathways and ownership, not collect passwords, card data or authentication secrets."
    ]
  ],
  [
    "Map systems and business dependencies",
    [
      "Prioritise services according to their ability to affect money, customer information, stock integrity or continuity. An account that can alter settlement details or issue high-value refunds deserves more scrutiny than one that views a public product catalogue. Consider dependencies too: a compromised email account may reset passwords for several retail services, while an e-commerce administrator may export customer records or change payment settings. Mapping these connections helps managers avoid treating each application as an isolated risk.",
      "Build roles around actual tasks. A sales assistant may process transactions, check availability and initiate permitted returns. A supervisor may authorise exceptions within a defined value. A stock controller may adjust inventory after a count. A merchandising manager may update product descriptions but not access payroll. Central finance staff may reconcile settlements without changing shop-floor accounts. Write role descriptions in plain language and validate them with people who understand the workflow. Permissions should match responsibility, not job title alone.",
      "Keep high-impact actions separate where practical. The person entering a supplier bank-detail change should not be the only person approving it. Refund limits can reflect role and transaction value, with unusual exceptions routed to a manager. Bulk customer exports, gift-card adjustments, price overrides and payment configuration should be restricted and logged. Separation does not require a large corporate structure: a second approver or periodic independent check can provide useful oversight in a smaller retailer."
    ]
  ],
  [
    "Set permissions around retail roles",
    [
      "Individual accounts are preferable to generic staff logins because they make actions attributable. Where a shared till workflow is unavoidable, check whether the platform supports staff identification, quick user switching or supervisor approval. Avoid embedding a permanent manager password in a shared terminal. If a technical device account must be shared, document its purpose, owner, permitted locations, credential storage and rotation process. Limit its privileges and monitor its use. Convenience should not remove the ability to reconstruct a transaction or administrative change.",
      "Multi-factor authentication should protect remote access and administrative accounts, particularly e-commerce, email, finance, cloud administration and supplier portals. Use phishing-resistant methods where supported and establish recovery procedures before an account is locked. Teach managers that an unexpected approval prompt is not a routine inconvenience to accept. Verify unusual requests through a known channel, especially messages asking for a new administrator or changes to settlement details. Authentication controls work best when staff understand the behaviour expected of them.",
      "Seasonal recruitment needs a defined joiner process. Before a worker starts, a manager should request access based on location, duties and employment period. Assign an individual identity, provide only the systems required and set an end date for temporary permissions. Do not copy the account of a permanent employee with apparently similar duties; it may contain accumulated access. If a seasonal worker transfers branch or takes on supervisory duties, review existing permissions rather than simply adding new ones."
    ]
  ],
  [
    "Protect identities and manage staff changes",
    [
      "When staff change role, leave or finish a temporary contract, access should be adjusted promptly across relevant services. The checklist may cover tills, scheduling, stock systems, email, customer platforms, remote access, facilities portals and supplier applications. Revoke active sessions and tokens where supported, recover company devices and transfer ownership of business records. Do not automatically delete mailboxes or files; retain or transfer them under approved business and legal requirements. Assign a person to confirm completion rather than assuming a request was actioned.",
      "Supplier access is a frequent blind spot. Payment terminal support, managed IT providers, e-commerce developers, delivery platforms and equipment vendors may need remote access. Establish named individuals, purpose, systems, access window and authorising manager before enabling it. Prefer supplier-specific accounts with multi-factor authentication and time-limited access. Do not leave remote support enabled merely because it might be useful later. Require suppliers to notify the retailer when personnel change and confirm access removal when work ends.",
      "Multi-site and franchise arrangements add another layer. Decide which permissions belong to a local store and which remain central. A store manager may manage local staff and routine refunds but should not alter group-wide payment configuration or export customer data for every branch. Central administrators should not use powerful accounts for everyday tasks on shop-floor devices. Document responsibilities between brand owner, franchisee and technology provider so access requests do not fall between organisations."
    ]
  ],
  [
    "Control supplier and multi-site access",
    [
      "Reviews should reflect the pace and impact of retail operations. Review privileged accounts and access to payment, customer and e-commerce systems regularly. Trigger additional reviews after a store opening, closure, acquisition, role change or supplier transition. Give managers a readable list of users, roles, branch assignments and elevated permissions. Ask them to confirm each permission, request removal or explain a time-limited exception. Avoid blanket approvals: reviewers need enough context to understand why access is appropriate.",
      "Monitoring should focus on events that matter to the business. Useful records may include administrator changes, unusual sign-ins, repeated authentication failures, refund overrides, bulk exports, settlement-detail changes, new payment devices and remote support sessions. Establish who receives alerts and what response is expected. A suspicious refund pattern may require transaction review; an unfamiliar administrator sign-in may need immediate escalation. Retain logs long enough to support operational investigation and applicable obligations.",
      "When an incident is suspected, preserve facts and follow an agreed response route. Record the time, location, affected account or terminal, reported behaviour and steps already taken. Never ask staff to send passwords, card details or one-time codes. An authorised responder can review logs, secure accounts, revoke sessions and isolate affected equipment where appropriate. Record containment actions so investigators can distinguish original activity from response changes. Escalate possible payment fraud, customer-data exposure or safety implications through the proper channels."
    ]
  ],
  [
    "Review and monitor important activity",
    [
      "Govern access to customer and workforce information as carefully as payment systems. Loyalty and e-commerce platforms may contain contact details, purchase histories and preferences. Staff should see only what is needed to resolve a customer request; bulk exports and marketing-list changes should be restricted. Workforce systems may contain sensitive employment information and should not be available to every supervisor. Define permitted uses, retention rules and approval for extracts. Give campaign agencies and analytics providers only the data required for their agreed work.",
      "A simple access register can capture the request, business reason, named user, role, location, approver, date granted, expiry and completion evidence. Keep it in a controlled system accessible to authorised administrators and reviewers. Never put passwords, cardholder data or recovery codes in the register. Link approvals to service tickets where possible so a reviewer can trace the decision. Record exceptions with an owner and review date. If a system lacks a useful audit trail, document the limitation and consider compensating checks.",
      "Measure progress through practical indicators: critical systems with named owners, privileged accounts by service, overdue reviews, temporary accounts past their end date, supplier accounts without a current sponsor and leaver actions completed on time. Look for patterns by branch or platform. A rise in shared accounts may mean sign-in is too slow; overdue reviews may indicate unclear responsibility. Use measures to find process weaknesses, not to penalise staff for making legitimate requests or reporting problems."
    ]
  ],
  [
    "Build evidence and measure improvement",
    [
      "Avoid common implementation errors. Do not impose one permission model on every branch without understanding local workflows. Do not disable accounts before checking whether they support an integration or essential process. Do not treat a supplier certificate as proof that every access path is controlled. Avoid launching a review during peak trading without allocating time and support. Most importantly, do not rely on a policy that staff cannot follow at the till or during a handover. Test controls in the real operating environment.",
      "A practical improvement programme can begin with payment administration, e-commerce, email, finance and remote support. Identify owners, list privileged accounts, enable strong authentication and remove obsolete access after checking dependencies. Next, define branch and central roles, formalise seasonal-worker and leaver steps, and set supplier rules. Then introduce scheduled reviews, meaningful logging and short scenario exercises for store managers. Give every action an owner and target date, and report unresolved risks to the person accountable for retail operations.",
      "Test the arrangements with realistic scenarios. Ask what happens when a seasonal employee finishes unexpectedly, a supervisor transfers branches, a terminal technician needs urgent support or a manager receives a request to change settlement details. Follow each scenario from request through approval, implementation and evidence. Check whether the right person can act quickly, unnecessary access is removed and activity can later be reconstructed. Record delays and unclear handoffs. A short exercise can expose gaps that a lengthy policy review may overlook."
    ]
  ]
]
};
