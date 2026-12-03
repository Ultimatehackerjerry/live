export const newsFifthArticle = {
  "slug": "what-access-governance-changes-mean-for-manufacturers",
  "title": "What Access Governance Changes Mean for Manufacturers",
  "summary": "How manufacturers can govern employee, contractor, supplier and operational-technology access while protecting production, quality records and critical systems.",
  "kind": "News",
  "sections": [
    [
      "Manufacturing access is an operational control",
      [
        "Manufacturing access is not simply an office account-management problem. Production depends on people, machines, software, suppliers and contractors working together across shifts and sites. An operator may record output, a supervisor may release a batch, and an engineer may change equipment settings. Each role needs enough access to complete its work, but not unrestricted access to every system connected to the plant.",
        "Excessive permissions can affect more than confidential information. An account may alter a production recipe, change a quality record, interrupt a line or expose designs and process knowledge. Controls that are too restrictive can also delay maintenance and dispatch. Effective governance therefore balances operational continuity with clear approval, limited permissions and evidence of who used them.",
        "Start by mapping systems that support production and the decisions they enable. Include enterprise applications, operational technology, engineering workstations, planning tools, identity platforms, cloud services and remote support gateways. For each system, record its owner, the processes that depend on it, the types of accounts it contains and the potential impact of misuse or unavailability."
      ]
    ],
    [
      "Understand identities, roles and real responsibilities",
      [
        "Manufacturers may employ permanent staff, agency workers, seasonal teams, apprentices, specialist contractors, equipment vendors and visiting engineers. Their identities may be recorded in different systems by human resources, procurement, plant management and IT. Build a consistent record for each person or service identity, including its sponsor, organisation, work location, status and expected end date when applicable.",
        "Job titles alone do not define access needs. Two operators with the same title may work on different lines or handle different product classes. Define roles around actual duties and process boundaries. Distinguish, for example, between recording a quality result, approving a batch and changing the equipment configuration that produced it. This makes permissions easier to explain and reduces broad grants based on convenience.",
        "Use standard roles for common work, then document exceptions rather than hiding them in informal group membership. Each exception should have a business reason, a named approver, a defined scope and a review point. If the same exception is repeatedly requested, examine whether the role model is incomplete. The catalogue should make normal access predictable while keeping unusual capabilities visible."
      ]
    ],
    [
      "Separate sensitive duties and approvals",
      [
        "Segregation of duties matters wherever one person could initiate and approve a consequential action. In finance, consider supplier creation, payment approval and reconciliation. In production, consider whether one account can change a process parameter and independently approve the resulting quality record. Identify conflicting combinations from real workflows rather than relying on generic lists of technical permissions.",
        "Smaller plants may not have enough staff to separate every responsibility. A compensating control can reduce the risk when a conflict is unavoidable. An independent supervisor might review the transaction, a quality manager might inspect the change log, or a second authorised engineer might confirm a configuration change. The check must be timely, recorded and performed by someone able to understand the activity.",
        "Make conflicts understandable to business reviewers. Describe permissions as capabilities, such as releasing product, changing recipes, editing supplier details or administering remote access, rather than presenting unexplained system group names. If an exception is approved, document why it is necessary, which compensating control applies, who performs that check and when the arrangement will be reconsidered."
      ]
    ],
    [
      "Govern supplier and remote engineering access",
      [
        "Equipment suppliers and engineering partners often need remote access to diagnose faults, maintain machinery or install updates. A commercial relationship should not automatically create a permanent account with broad network reach. Require an internal sponsor, a stated purpose, approved systems, an agreed access method and a time limit. Use individual identities wherever possible so that activity can be attributed to a person.",
        "Remote sessions should pass through controlled entry points with strong authentication and appropriate logging. Limit each connection to the equipment or environment required for the task, and enable it for the agreed service window. Sensitive sessions may require an employee to approve or supervise the work. Disable access when the task ends, the contract expires or the sponsor can no longer confirm the need.",
        "Supplier agreements should address account ownership, subcontractors, authentication, incident notification, session records and credential removal. Ask how the supplier manages its support staff and how it reports personnel changes. The manufacturer remains accountable for its own production environment. It should be able to identify which external parties can connect, why access exists and how that connection is controlled."
      ]
    ],
    [
      "Protect operational technology without disrupting it",
      [
        "Operational technology may include programmable controllers, supervisory systems, industrial workstations, building controls and specialist equipment interfaces. These environments can have long service lives and availability requirements unlike ordinary office IT. Applying a standard identity policy without understanding operational constraints can create disruption. Consult system owners and engineers before changing authentication, accounts or network paths.",
        "Inventory accounts on operational systems, including local users, vendor identities, service accounts and emergency credentials. Identify which accounts are interactive, which can change configurations and which support automated processes. Remove unknown or obsolete accounts only after checking dependencies and planning a safe change window. A dormant account may be unnecessary, but it may also support a recovery procedure that needs to be tested.",
        "Where older equipment cannot support modern controls, reduce exposure around it. Restrict network paths, use managed jump hosts, limit physical access, monitor sessions and store credentials in an approved vault. Document the technical limitation, compensating safeguards and a realistic remediation plan. Avoid unsupported changes that could damage equipment, interrupt safe operation or invalidate supplier support."
      ]
    ],
    [
      "Make access changes reliable throughout the workforce lifecycle",
      [
        "When someone joins, grant access through an approved role profile and confirm site-specific requirements with the manager. When a person transfers between departments, lines or locations, review existing permissions as well as adding new ones. A move should remove access that no longer supports the person's responsibilities; it should not simply accumulate another layer of rights on top of old ones.",
        "Leaver processes need coordination between human resources, line managers, IT, plant operations and supplier managers. Define who communicates the departure, disables accounts, retrieves tokens and badges, transfers ownership of records and checks external services. Include engineering tools, cloud consoles, remote access, locally managed equipment accounts and shared credentials in the process.",
        "Urgent departures and contract endings need a route that works outside normal office hours. Identify systems where delay creates material exposure and agree who can authorise rapid action. Retain evidence of the request, approval and completion, including any justified exception. Test the process periodically with sample cases; a written procedure does not prove that digital and physical access are both removed."
      ]
    ],
    [
      "Review privileged, service and changing access",
      [
        "Privileged accounts can change users, configurations, production data, security settings and audit records. Identify who holds these rights, which systems they cover and whether continuous access is necessary. Where supported, separate everyday and administrative accounts, require stronger authentication and provide elevated access for an approved task. Review emergency accounts separately and test their safeguards without weakening their availability.",
        "Service accounts and machine identities are easy to overlook because they do not belong to an employee. Each should have a documented owner, purpose, system dependency and credential-management method. Avoid shared secrets passed between teams or embedded in undocumented scripts. Plan credential rotation with application owners so that a security improvement does not unexpectedly interrupt production integrations.",
        "Connect access governance to change management. A new production application, supplier connection or equipment upgrade may introduce permissions that were not present in the original design. Record those permissions in the change request, check that they are limited to intended users and confirm that activity can be monitored. After implementation, close temporary installation and testing rights that are no longer needed."
      ]
    ],
    [
      "Monitor exceptions and measure improvement",
      [
        "Approval records show what an account was allowed to do; monitoring helps establish what happened. Collect relevant logs from identity services, remote gateways, engineering systems and business applications where feasible. Prioritise unusual administrative activity, unexpected access to sensitive settings, repeated failed logins and use of dormant or emergency accounts. Focus on events that can lead to a meaningful investigation rather than collecting noise without ownership.",
        "An alert is a reason to assess context, not proof of misconduct. An engineer may connect outside normal hours because a line has stopped, while an account change may be part of an approved project. Define who validates alerts, which records they consult and when activity is escalated. Preserve relevant evidence, document decisions and avoid assumptions based on a person's role or a single event.",
        "Measure control effectiveness with indicators such as accounts without owners, overdue reviews, privileged rights without current justification, supplier accounts past their approved end date and leaver actions completed within agreed service levels. Assign owners for the identity process, key systems and business approvals. Begin with one site or high-impact process, resolve the most significant gaps, learn from exceptions and expand the approach as part of normal operational management."
      ]
    ],
    [
      "Put governance into the production rhythm",
      [
        "Access reviews are more useful when they follow the operating calendar instead of arriving as an unexpected administrative demand. Coordinate review windows with maintenance shutdowns, seasonal peaks, planned equipment upgrades and supplier contract renewals. This gives managers a realistic opportunity to confirm access without asking them to approve permissions they do not understand or interrupting a critical production period.",
        "Use short, focused review lists that explain the person, system, business capability, last meaningful use where available and the consequence of removal. Ask the reviewer to confirm, change or revoke access and provide a reason for exceptions. Route uncertain decisions to the system owner rather than treating silence as approval. Record completion and follow up unresolved items until a named person accepts responsibility.",
        "Governance should also be revisited after acquisitions, site openings, production-line changes and outsourcing decisions. These events can introduce inherited accounts, duplicated roles and supplier connections that were never designed for the current environment. A structured transition review helps identify those permissions before they become part of the new organisation's normal operating pattern."
      ]
    ]
  ]
};
