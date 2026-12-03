export const newsFourthArticle = {
  slug: 'what-access-governance-changes-mean-for-financial-operations',
  title: 'What Access Governance Changes Mean for Financial Operations',
  summary: 'How finance teams can govern banking, payroll, supplier, accounting and payment-system permissions while keeping approvals accountable and daily operations moving.',
  kind: 'News',
  sections: [
  [
    "Financial operations depend on connected access",
    [
      "Financial operations depend on reliable access to payment platforms, accounting software, banking portals, payroll services, expense tools and records that support reporting. A small change to one account can affect cash movement, month-end close, supplier payments or the ability to explain a transaction later. Access governance is the practical discipline of deciding who may use each system, what they may do, why that access is needed and when it should end. It is not simply an IT directory exercise. It is part of financial control."
    ]
  ],
  [
    "The purpose is not to slow work",
    [
      "A sound approach should protect financial authority while allowing legitimate work to continue. Staff need timely access to complete reconciliations, approve invoices, process payroll and respond to suppliers. Controls that are confusing or slow often encourage workarounds, shared credentials or informal approval through chat messages. The objective is to make the approved route clear, proportionate and easier to follow than an improvised alternative. That requires understanding real workflows before changing permissions."
    ]
  ],
  [
    "Map the systems and the money",
    [
      "Start by listing the systems that can initiate, approve, record or influence a financial transaction. Include online banking, payment processors, accounting ledgers, payroll, procurement, expense management, invoicing, tax services, finance email accounts and cloud storage containing supporting records. Note integrations and service accounts as well as interactive user accounts. A reporting tool may not move money directly, but it can expose sensitive forecasts or supplier details and should not be overlooked."
    ]
  ],
  [
    "Describe each role in practical terms",
    [
      "For every system, identify the tasks performed by finance staff, budget holders, executives, administrators, external accountants and temporary workers. Avoid relying only on job titles: two people with the same title may have different responsibilities, while a person outside finance may legitimately approve a specific budget. Record the business reason for each permission, the relevant process owner and the consequence if the permission is misused or unavailable."
    ]
  ],
  [
    "Separate preparation from approval",
    [
      "Where the platform supports it, separate the person who creates a payment from the person who authorises it. Apply the same principle to supplier bank-detail changes, payroll amendments, refunds and journal adjustments. The precise division should reflect transaction value, organisational size and available staffing. In a small team, full separation may not be possible for every task; compensating review, independent reconciliation and documented exception approval can reduce the resulting risk."
    ]
  ],
  [
    "Make permission levels understandable",
    [
      "Translate system roles into plain descriptions that a manager can verify. Terms such as administrator, editor or finance user may conceal broad capabilities. Confirm whether a role can add beneficiaries, change bank details, export personal data, alter approval limits, create users, delete records or disable audit logging. Ask the application owner or vendor for clarification where the interface does not make these capabilities clear. Do not assume that a familiar label means a narrow permission."
    ]
  ],
  [
    "Treat privileged access as exceptional",
    [
      "Administrative access can change the control environment itself. A privileged user may create accounts, reset authentication, alter workflows or change the evidence available to reviewers. Keep the number of permanent administrators small, assign named accounts and require stronger authentication. Where supported, use time-limited elevation for maintenance rather than leaving broad rights in place. Record who approved the elevation, what task required it and when it was removed."
    ]
  ],
  [
    "Protect banking and payment authority",
    [
      "Banking permissions deserve a separate review because they can enable direct movement of funds. Compare online banking users and limits with current delegated authorities, mandates and internal approval policies. Confirm who can create beneficiaries, release payments, amend limits and administer users. Remove access that no longer matches a person's responsibilities, and verify changes through the bank's established process rather than relying solely on an internal spreadsheet."
    ]
  ],
  [
    "Review supplier and payroll changes",
    [
      "Fraudulent requests often exploit the ordinary process for changing supplier bank details or employee payment information. Access governance cannot determine whether every request is genuine, but it can ensure that sensitive changes are restricted, attributable and independently checked. Limit who can edit these records, require verification through a trusted channel already on file and preserve evidence of the review. A message containing a new telephone number should not become the verification route."
    ]
  ],
  [
    "Use individual accounts and strong sign-in",
    [
      "Shared finance credentials make it difficult to determine who performed an action and complicate investigations. Use a named account for each person and prohibit password sharing, including informal sharing during holidays or busy periods. Enable multi-factor authentication, prioritising banking, payroll, administrator and email accounts. Where available, prefer phishing-resistant methods for high-impact users. Provide a documented emergency process so that urgent work does not become a reason to circulate credentials."
    ]
  ],
  [
    "Control integrations and service identities",
    [
      "Financial platforms commonly exchange data through integrations, application tokens and service accounts. These identities may remain active after a project or supplier relationship ends. Maintain an inventory showing the system owner, purpose, permissions, credential location, renewal date and process for revocation. Grant only the access required for the integration, restrict where credentials can be used when supported and rotate them after suspected exposure or relevant personnel changes."
    ]
  ],
  [
    "Make joiner, mover and leaver changes reliable",
    [
      "Access should change when a person joins, changes duties, takes an extended absence or leaves. Link finance-system updates to an authoritative staff or contractor process rather than relying on informal reminders. A departure checklist should cover banking, payroll, expense tools, email, cloud files, password managers, remote access and vendor portals. For role changes, remove obsolete permissions as well as adding new ones; accumulated access is a common source of unnecessary authority."
    ]
  ],
  [
    "Set a review cycle that people can complete",
    [
      "A review is useful only if reviewers understand what they are being asked to approve. Provide each manager with a concise list of named users, role descriptions, last relevant activity where available and the business purpose recorded for access. Ask them to confirm, change or remove each entitlement, not simply to approve the whole list. Schedule reviews according to risk: high-impact payment and administrator access merits more frequent attention than low-risk read-only access."
    ]
  ],
  [
    "Investigate dormant and unusual accounts",
    [
      "An account with no recent activity may be obsolete, but inactivity alone does not prove that it is safe to remove. It may support an annual audit, a rarely used approval or a contingency process. Check ownership and business need before disabling it. Conversely, recent activity does not automatically justify continued access. Look for unexpected privilege changes, logins inconsistent with the person's role and accounts that remain active after a contract or assignment has ended."
    ]
  ],
  [
    "Keep evidence without collecting everything",
    [
      "Retain enough information to show who approved access, what was granted, when it changed and who checked it. Useful evidence may include access requests, approval records, system exports, change tickets and review outcomes. Store records in a controlled location with a clear retention period and restricted editing rights. Avoid copying large volumes of financial or personal data into review documents when a permission identifier and a link to the authoritative record will suffice."
    ]
  ],
  [
    "Plan for exceptions and urgent work",
    [
      "Financial teams face deadlines, staff absence and system outages. A workable policy explains how temporary access is requested, who can authorise it, what limits apply and how it is reviewed afterwards. Emergency access should be attributable and monitored, with a defined expiry or prompt revocation step. Record the reason for an exception and whether a later control improvement could prevent the same pressure from recurring."
    ]
  ],
  [
    "Coordinate with external accountants and providers",
    [
      "External accountants, payroll bureaus, payment partners and software support teams may need access for defined tasks. Use named external identities where possible, document the engagement owner and scope, and set an end date or review trigger. Avoid giving a provider a permanent administrator account simply because it is convenient during onboarding. Confirm how the provider protects credentials, reports personnel changes and returns or deletes access when the engagement ends."
    ]
  ],
  [
    "Prepare for incidents and investigations",
    [
      "If a financial account is suspected of compromise, the organisation should know who can suspend access, contact the bank or platform, preserve relevant logs and coordinate internal decisions. Keep recovery contacts and escalation routes current, but do not store passwords in the incident plan. Define how to distinguish containment from evidence preservation: disabling an account may be urgent, while deleting it or clearing its activity history could damage the investigation."
    ]
  ],
  [
    "Measure whether controls are working",
    [
      "Useful measures include the proportion of privileged accounts with named owners, overdue access reviews, leaver accounts disabled within the target period, unresolved exceptions and integrations without a confirmed business owner. Interpret these figures alongside operational context. A falling count of overdue reviews is encouraging only if reviewers are making meaningful decisions. Track recurring causes, such as unclear ownership or slow vendor offboarding, and assign improvements to accountable people."
    ]
  ],
  [
    "Build a proportionate improvement plan",
    [
      "Do not attempt to redesign every finance permission at once. Begin with the systems that can move money, alter payee details, change payroll or administer identities. Confirm owners, remove clearly obsolete accounts and strengthen authentication. Then document role definitions, improve approval separation and bring integrations into the review process. Agree milestones that fit the finance calendar, and avoid major permission changes immediately before critical reporting or payment deadlines unless a risk requires urgent action."
    ]
  ],
  [
    "Keep governance connected to daily finance work",
    [
      "Access governance is most effective when it is part of onboarding, procurement, monthly close, supplier maintenance, payroll changes and contract management. A control that exists only in a policy document will be missed when the team is busy. Use clear request routes, short instructions and reminders tied to real events. Invite finance users to report permissions that obstruct legitimate work, then adjust the design without weakening essential checks."
    ]
  ],
  [
    "Questions leaders should ask",
    [
      "Leaders do not need to inspect every permission themselves, but they should be able to ask who owns each critical platform, who can release funds, how supplier changes are verified and how quickly access is removed after departure. They should also ask which exceptions remain open, whether external access is reviewed and whether the organisation can reconstruct important account changes. Clear answers indicate that control ownership is understood rather than assumed."
    ]
  ],
  [
    "A practical standard for financial operations",
    [
      "A mature arrangement is not defined by the number of policies or tools purchased. It is defined by whether access matches current responsibilities, sensitive actions receive appropriate oversight, exceptions are visible and evidence can be retrieved when needed. Review the arrangement when systems, roles, providers or payment processes change. By treating permissions as part of financial governance, financial operations teams can reduce avoidable exposure while preserving the speed and reliability that the organisation depends on."
    ]
  ]
]
};
