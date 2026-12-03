import { guidance } from './guidance.js';
import { firstFiveBlogArticles } from './blog-first-five.js';
import { nextFiveBlogArticles } from './blog-next-five.js';
import { thirdFiveBlogArticles } from './blog-third-five.js';
import { fourthFiveBlogArticles } from './blog-fourth-five.js';
import { fifthFiveBlogArticles } from './blog-fifth-five.js';
import { sixthFiveBlogArticles } from './blog-sixth-five.js';
import { seventhFiveBlogArticles } from './blog-seventh-five.js';
import { eighthFiveBlogArticles } from './blog-eighth-five.js';
import { ninthFiveBlogArticles } from './blog-ninth-five.js';
import { tenthFiveBlogArticles } from './blog-tenth-five.js';
import { eleventhToFourteenthFiveBlogArticles } from './blog-eleventh-to-fourteenth-five.js';
import { fifteenthToEighteenthFiveBlogArticles } from './blog-fifteenth-to-eighteenth-five.js';
import { nineteenthToTwentySecondFiveBlogArticles } from './blog-nineteenth-to-twenty-second-five.js';
import { twentyThirdToTwentySixthFiveBlogArticles } from './blog-twenty-third-to-twenty-sixth-five.js';
import { twentySeventhToThirtySixthFiveBlogArticles } from './blog-twenty-seventh-to-thirty-sixth-five.js';
import { thirtySeventhToFortySixthFiveBlogArticles } from './blog-thirty-seventh-to-forty-sixth-five.js';
import { fortySeventhToSixtySixthFiveBlogArticles } from './blog-forty-seventh-to-sixty-sixth-five.js';
import { sixtySeventhToEightySixthFiveBlogArticles } from './blog-sixty-seventh-to-eighty-sixth-five.js';
import { eightySeventhToOneHundredSixthFiveBlogArticles } from './blog-eighty-seventh-to-one-hundred-sixth-five.js';
import { oneHundredSeventhToOneHundredTwentySixthFiveBlogArticles } from './blog-one-hundred-seventh-to-one-hundred-twenty-sixth-five.js';
import { oneHundredTwentySeventhToOneHundredFortySixthFiveBlogArticles } from './blog-one-hundred-twenty-seventh-to-one-hundred-forty-sixth-five.js';
import { privateInvestigatorFirstFiveArticles } from './private-investigator-first-five.js';
import { privateInvestigatorArticlesSixToOneHundredFive } from './private-investigator-six-to-one-hundred-five.js';
import { privateInvestigatorArticlesOneHundredSixToTwoHundredFive } from './private-investigator-106-to-205.js';
import { privateInvestigatorArticlesTwoHundredSixToThreeHundredFive } from './private-investigator-206-to-305.js';
import { privateInvestigatorArticlesThreeHundredSixToFourHundredFive } from './private-investigator-306-to-405.js';
import { privateInvestigatorArticlesFourHundredSixToFiveHundredFive } from './private-investigator-406-to-505.js';
import { newsFirstArticle } from './news-first-article.js';
import { newsSecondArticle } from './news-second-article.js';
import { newsThirdArticle } from './news-third-article.js';
import { newsFourthArticle } from './news-fourth-article.js';
import { newsFifthArticle } from './news-fifth-article.js';
import { newsSixthArticle } from './news-sixth-article.js';
import { newsSeventhArticle } from './news-seventh-article.js';
import { newsEighthArticle } from './news-eighth-article.js';
import { newsNinthArticle } from './news-ninth-article.js';
import { newsTenthArticle } from './news-tenth-article.js';
import { rewriteAssetTracingArticle } from './asset-tracing-content.js';

export const collections = [
  { slug: 'private-investigator', name: 'Private Investigator', icon: 'search', intro: 'Evidence-led digital investigations with clear boundaries, reliable documentation and defensible conclusions.', approach: 'We begin with a defined investigative question and identify records you are entitled to share. We document provenance and gaps so your team or counsel can distinguish corroborated findings from allegations.', outcome: 'An evidence inventory, a chronology and a report that separates facts from open questions.' },
  { slug: 'news', name: 'News', icon: 'news', intro: 'Security briefings on recurring risks, defensive decisions and investigation readiness. These are evergreen explainers, not breaking-news reports.', approach: 'We translate security developments into questions you can ask of your own controls, reports and service providers. Any technical verification stays within separately agreed written scope.', outcome: 'A short decision brief with priorities, owners and questions that need verification.' },
  { slug: 'hire-a-hacker', name: 'Hire A Hacker', icon: 'terminal', intro: 'How to commission authorised ethical hacking, define a safe scope and get findings your team can fix.', approach: 'We agree the assets, permissions, testing window, excluded activities and stop conditions before work. We focus on defensible observations, remediation and optional verification after fixes.', outcome: 'An agreed scope, a risk-ranked report and a practical remediation or retest plan.' },
  { slug: 'asset-tracing', name: 'Asset Tracing', icon: 'layers', intro: 'Lawful tracing guides for reconciling records, recording asset movements and briefing advisers.', approach: 'We organise client-provided records and lawful public sources into a timeline. We record identifiers and conflicting information without assuming that a reference proves someone owns or controls an asset.', outcome: 'A traceable record map and an evidence summary to support discussions with qualified advisers.' },
  { slug: 'crypto-investigations', name: 'Crypto Investigations', icon: 'coin', intro: 'Blockchain evidence, cryptocurrency tracing, fraud documentation and realistic recovery expectations.', approach: 'We compare public on-chain records with information you are authorised to provide. We use transaction references rather than passwords or seed phrases and document the difference between observed movements and attribution hypotheses.', outcome: 'A transaction chronology and documented observations. Tracing does not guarantee attribution or recovery.' },
];

const scenarios = `
Small businesses|limited response capacity and a single point of contact
Retail teams|order records and payment-provider handoffs
Charities|donor confidentiality and volunteer account access
Financial operations|approval trails and separation of duties
Manufacturers|uptime constraints and segmented operational systems
Logistics teams|third-party portals and shipment documentation
Healthcare organisations|sensitive records and business continuity
Schools|safeguarding obligations and restricted records
SaaS providers|customer tenancy and shared infrastructure
Professional practices|client confidentiality and privileged material
Property managers|payment instructions and contractor accounts
Creative agencies|temporary collaborators and client-owned assets
Online marketplaces|seller identity records and disputed orders
Membership organisations|member privacy and role changes
Hospitality teams|seasonal staff and separately managed payment systems
Remote-first teams|device custody and identity-provider logs
Startups|fast-changing ownership and informal approval processes
Acquisition teams|transfer documentation and newly inherited access
Procurement teams|supplier verification and exceptions to approval rules
Accountancy teams|reconciliation and retention of supporting records
Cloud operations|shared responsibility and administrative visibility
Customer support teams|identity checks and escalation transcripts
Legal operations|evidence provenance and review boundaries
Executive teams|decision authority and briefing requirements
Community organisations|limited budgets and proportionate record collection
`.trim().split('\n').map((line) => line.split('|'));

const angles = {
  'private-investigator': `Record preservation|Evidence provenance|Incident chronologies|Access review boundaries|Disputed communications|Witness account reconciliation|Case intake questions|Document authenticity|Sensitive information handling|Lawful public-source research|Duplicate evidence|Missing records|Chain of custody|Internal escalation|Cross-team handoffs|Investigation closure|Conflicting timestamps|Report readability|Third-party record requests|Separating fact from inference|Investigation scope changes`,
  news: `What access governance changes mean|Security review priorities|Reporting suspicious activity|Supplier assurance questions|Incident readiness briefings|Evidence retention trade-offs|Secure defaults to review|Monitoring coverage gaps|Identity lifecycle practices|Security ownership changes|Preparing an executive briefing|Assessing a vendor announcement|Handling an ambiguous alert|Measuring remediation progress|Reviewing new service exposure|Reducing unnecessary access|Lessons for response exercises|Planning a security budget|Preparing for a policy review|Understanding breach uncertainty`,
  'hire-a-hacker': `Scoping a vulnerability assessment|Authorising web application testing|Planning an endpoint review|Assessing network boundaries|Checking configuration baselines|Designing a consent-based awareness review|Planning a safe test window|Confirming asset ownership|Prioritising findings|Commissioning a retest|Getting permission for cloud systems|Defining stop conditions|Choosing a test environment|Setting reporting expectations|Protecting test data|Managing vendor exclusions|Reviewing privileged access|Comparing testing and threat modelling|Coordinating a remediation workshop|Estimating a testing engagement`,
  'asset-tracing': `Mapping ownership records|Reconstructing transfer timelines|Reconciling duplicate references|Reviewing ambiguous asset identifiers|Recording provenance|Organising asset registers|Preparing a counsel briefing|Documenting disputed instructions|Prioritising records for review|Flagging inconsistent dates|Reviewing payment references|Comparing authorised source records|Planning cross-border referrals|Documenting evidence gaps|Retaining original documents|Recording changes of control|Understanding attribution limits|Defining a tracing scope|Separating asset and payment trails|Preparing a tracing handover`,
  'crypto-investigations': `Recording transaction identifiers|Distinguishing assets and networks|Reconciling exchange statements|Reading timestamp differences|Documenting suspicious transfers|Preparing a provider report|Preserving wallet evidence safely|Understanding attribution limits|Distinguishing observed and inferred activity|Documenting disputed deposits|Checking duplicate transaction reports|Handling missing transaction references|Reviewing transaction fees in records|Organising a multi-network timeline|Capturing transfer confirmations|Recognising recovery scams|Understanding custodial handoffs|Preparing records for counsel|Scoping an on-chain review|Reporting the limits of recovery`,
};

const lenses = [
  ['Define the decision', 'Write down what outcome would change your next decision, who can authorise the work and which systems or records are excluded.'],
  ['Record the baseline', 'Keep a dated inventory of relevant accounts or records, their custodians and the policies that governed them at the time.'],
  ['Track the evidence', 'Keep originals separate from working copies and record when and from whom each item was received. Flag information that could not be independently checked.'],
  ['Coordinate the handoff', 'Identify a named owner for the next decision and agree what can be shared, with whom, and through which approved channel.'],
  ['Verify the outcome', 'Agree in advance what would count as enough supporting evidence or an effective fix. Record unresolved questions rather than closing them by assumption.'],
];

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z\d]+/g, '-').replace(/^-|-$/g, '');
}

const blogTopics = `
What written authorisation should cover|List the systems, owners, working hours and activities excluded from the agreement.
Reading a penetration test report|Ask for the affected asset, business impact, proposed owner and criteria for closure.
When a vulnerability scan falls short|Check whether the problem depends on business context, access rules or a process a scanner cannot see.
What to ask before a retest|Record which fixes shipped, whether the original scope still applies and how exceptions should be reported.
Choosing a safe test window|Identify maintenance conflicts and name someone who can halt the engagement.
Building a security asset inventory|Record the owner, service purpose, environment and last review date for each asset.
Checking inherited cloud access|Review administrator assignments, service accounts and unmanaged exceptions before accepting the handover.
Reviewing access after a member leaves|Tie account closure to a named owner and keep a record of the completion date.
Why least privilege helps teams|Compare a role’s permissions to the actions its users actually need to perform.
Running a configuration review|Compare the agreed baseline to documented settings and record exceptions separately from defects.
Preparing for a web application review|Gather role definitions, fictional test accounts and ownership approvals before sharing the scope.
What to document about third-party access|Identify vendors, access expiry, points of contact and offboarding responsibilities.
Choosing evidence for a board briefing|Use verified observations and distinguish remaining uncertainty from decisions that need immediate attention.
Where threat modelling fits|Start by mapping sensitive records, their users and the places where responsibilities change hands.
Deciding what to log|Identify which decisions require a reliable audit trail and name an owner for retention.
Making incident exercises useful|Choose one plausible scenario and record action owners instead of grading participants.
Keeping an incident chronology|Use consistent time zones and label estimates differently from recorded timestamps.
What to preserve after a suspicious payment|Retain original correspondence, payment references and the time you contacted your provider.
How to speak to your bank about a disputed transfer|Prepare the amount, date, reference and relevant correspondence for the provider’s approved channel.
Avoiding a second loss after a scam|Reject requests for seed phrases or additional payments tied to a guaranteed recovery.
Understanding transaction hashes|Treat a hash as a network-specific reference and record which chain it belongs to.
Why a wallet address is not an identity|Separate the public transaction reference from the evidence connecting an address to a person or organisation.
Preparing an exchange support request|Collect references from the exchange’s own records and use its independently verified support channel.
Handling a missing confirmation|Keep the expected amount, network and date together and avoid assuming that an unconfirmed record proves a loss.
Making sense of time zones in evidence|Preserve source timestamps and add a separate normalised time for comparison.
Keeping sensitive information out of public reports|Prepare a separate summary and leave personal details in restricted source records.
What chain of custody shows|Record who collected an item, where it was stored and each transfer of responsibility.
When to involve counsel|Identify confidentiality, jurisdiction or disclosure questions for a qualified professional before broadening the case.
Building a case file without overcollecting|Write down the question each requested record helps answer before collecting it.
Comparing two versions of a record|Keep both originals and note the origin of each before summarising differences.
Checking supplier payment changes|Verify new instructions via an independently established contact channel.
Creating a remediation register|Give every finding an owner, target date and a specific verification step.
What a security exception should say|Record the reason, accountable owner, compensating controls and expiry date.
Planning a security handover|List assets still without owners and risks requiring explicit acceptance.
Reviewing endpoint responsibilities|Clarify who deploys updates, checks coverage and responds when devices stop reporting.
Supporting a remote incident response|Agree on decision authority and use a communication channel unaffected by the incident.
How to scope a staff awareness review|Agree safeguards for consent, confidentiality and support for participants before the exercise.
Keeping contact notes safe|Avoid unnecessary account details and store notes where only the case team can access them.
Preparing a lawful asset trace|Gather the records you are entitled to disclose and define which asset or payment is in scope.
Comparing competing asset references|Record the identifiers, date and source of each match rather than declaring them equivalent.
Reading an investigation conclusion|Look for supporting observations, competing explanations and any caveats about missing material.
Why evidence provenance matters|Document how each record reached you and avoid assigning the same weight to originals and summaries.
Asking for defensible triage|Separate the urgent safety decisions from the questions that can wait for a full review.
Setting expectations for cryptocurrency recovery|Distinguish observing a transfer from having authority and a viable route to reverse or recover it.
Planning follow-up after containment|Identify what would demonstrate that controls have improved and what still needs independent review.
Handling security alerts with limited context|Preserve the initial report before deciding whether it represents known activity or a new issue.
Checking the boundaries of a consultant brief|Ask whether the organisation has authority over each asset and whether third parties are excluded.
Writing a fact-based executive summary|State what happened, what you can verify and what decision you need next.
Knowing when to close a case|Record unresolved questions, retention requirements and the reason further work is not proportionate.
Choosing an independent security partner|Ask for a written scope, a sample deliverable structure and realistic language about outcomes.
Preparing a secure supplier offboarding|Plan the end of a supplier relationship without leaving accounts, data copies or operational dependencies unmanaged.
Reviewing cloud audit log coverage|Determine whether cloud activity records can answer the operational and investigative questions your organisation may need to ask.
Documenting a suspected data exposure|Preserve the facts surrounding a possible disclosure while avoiding premature conclusions about scope or impact.
Building a proportionate incident evidence pack|Select the records needed to support decisions without collecting unrelated personal or business information.
Measuring whether security controls remain effective|Use repeatable evidence and accountable ownership to establish whether controls work beyond policy statements.
Managing access for temporary workers|Set clear approval, expiry and monitoring rules for contractors, seasonal staff and short-term collaborators.
Validating backup restoration evidence|Check that backup claims are supported by documented restoration tests, usable recovery points and assigned responsibilities.
Reviewing privileged service accounts|Understand non-human identities, their permissions, owners, secrets handling and retirement requirements.
Coordinating a multi-provider incident|Keep decisions, evidence and responsibilities aligned when several technology providers participate in one response.
Assessing data retention exceptions|Review whether exceptions to normal retention periods have a documented purpose, owner, authority and end date.
Creating a secure evidence transfer|Transfer investigation material with clear provenance, access restrictions, integrity checks and receipt confirmation.
Reviewing identity verification procedures|Assess whether identity checks are proportionate, consistently applied and resistant to predictable bypasses.
Preparing for a regulatory information request|Organise a controlled response process that preserves source records and routes legal interpretation to qualified advisers.
Managing security findings across teams|Turn technical observations into owned actions, realistic deadlines and verifiable closure decisions.
Checking the integrity of exported records|Assess whether exported files remain complete, attributable and understandable after leaving their source system.
Planning continuity for critical suppliers|Identify the services, dependencies and recovery arrangements that matter if an essential supplier becomes unavailable.
Reviewing remote access pathways|Map how staff and providers connect remotely, who approves those routes and how access is monitored and withdrawn.
Recording decisions during incident response|Create a reliable decision log that explains who decided what, when, on which information and with what follow-up.
Evaluating security awareness outcomes|Measure practical changes in staff behaviour and reporting quality rather than relying on attendance figures alone.
Preparing an annual security assurance review|Bring together control evidence, unresolved risks, supplier changes and improvement priorities for a structured yearly review.
Establishing ownership of security controls|Make control ownership explicit so reviews, exceptions and remediation do not fall between teams.
Reviewing administrator account recovery|Check whether privileged accounts can be recovered securely without creating an easy route around normal controls.
Preparing a practical phishing response|Coordinate reporting, containment and evidence preservation when a suspicious message reaches staff.
Assessing the security of file-sharing practices|Review how business files are shared, who can access them and when external permissions expire.
Managing software update exceptions|Document why updates are delayed, what exposure remains and when the exception must be reviewed.
Checking the security of new technology purchases|Bring security, privacy, operational and supplier questions into procurement before a service is adopted.
Reviewing access to customer support tools|Understand what support personnel can view or change and how sensitive actions are authorised.
Planning a secure system decommission|Retire services without losing required records or leaving data, credentials and network routes behind.
Assessing incident escalation thresholds|Define when an event needs management attention and how urgency is distinguished from uncertainty.
Keeping vulnerability exceptions under control|Track accepted vulnerabilities with clear rationale, compensating measures and expiry conditions.
Reviewing the use of shared mailboxes|Check ownership, delegated access, retention and monitoring for team email accounts.
Preparing a secure change approval record|Document the purpose, impact, testing, authority and rollback plan for material system changes.
Understanding data flow between business systems|Map where information originates, moves, is transformed and is accessed by other services.
Reviewing security for mobile devices|Assess enrolment, authentication, updates, data separation and response when a device is lost.
Creating a reliable supplier access register|Maintain a current record of external identities, approved purposes, system access and review dates.
Testing incident contact arrangements|Verify that escalation contacts and alternate communication methods work when normal channels fail.
Evaluating endpoint detection coverage|Check whether managed devices report consistently and whether alert ownership and response are clear.
Managing records after an employee departure|Coordinate account closure, device return, business record preservation and appropriate access transfer.
Reviewing the security of public-facing forms|Assess what information forms collect, where submissions go and how abuse or exposure is handled.
Preparing a measurable security improvement plan|Translate review findings into prioritised work with owners, milestones and evidence of progress.
Reviewing security responsibilities in a cloud contract|Clarify which cloud security duties belong to the customer, provider and any supporting supplier.
Preparing a controlled access recertification|Reconfirm that user access remains necessary, approved and appropriate to current responsibilities.
Assessing risks from browser extensions|Review extension permissions, provenance, deployment and ongoing oversight in managed environments.
Managing sensitive data in test environments|Prevent production information from spreading into development, demonstration and quality assurance systems.
Reviewing the security of application programming interfaces|Understand how APIs authenticate callers, authorise actions, limit use and expose useful audit evidence.
Planning a proportionate log retention policy|Set retention periods that support operational needs while respecting storage, privacy and legal constraints.
Checking whether incident lessons are implemented|Verify that agreed improvements change real processes rather than remaining as meeting notes.
Reviewing access to physical server areas|Connect physical entry controls, visitor records and operational responsibilities for sensitive equipment.
Managing secrets used by automated deployments|Control how deployment credentials are created, stored, rotated, accessed and retired.
Assessing risks in business process automation|Review automated decisions, service identities, exception handling and recovery when workflows fail.
Preparing a defensible security risk acceptance|Ensure risk decisions identify the exposure, authority, safeguards, expiry and conditions for reconsideration.
Reviewing data deletion requests and evidence|Coordinate authorised deletion while preserving records that must lawfully be retained.
Checking security monitoring handoffs|Make sure alerts move from detection to triage, ownership, escalation and documented closure.
Managing third-party software components|Track component provenance, versions, known issues and the process for responding to supplier updates.
Reviewing privileged changes to production systems|Check that sensitive production changes are authorised, attributable, tested and independently reviewed where appropriate.
Preparing a secure employee device return|Coordinate device recovery, business data handling, access removal and documented custody at departure.
Assessing resilience of identity services|Understand dependencies and fallback arrangements when authentication or identity infrastructure is unavailable.
Reviewing security requirements for new projects|Translate business context into testable security requirements, owners and acceptance evidence.
Managing evidence from security exercises|Preserve exercise records and decisions without confusing simulated events with actual incidents.
Building a practical security governance calendar|Schedule recurring decisions, control reviews and assurance tasks with clear owners and evidence.
Reviewing SaaS vendor security before adoption|Assess identity, data handling, integrations, resilience and contractual safeguards before approving a cloud service.
Designing a secure API lifecycle|Control API ownership, authentication, authorisation, secrets, monitoring, versioning and retirement from design to shutdown.
Managing application secrets safely|Reduce exposure of passwords, tokens, certificates and keys across development, deployment and operations.
Creating a practical data classification scheme|Connect information sensitivity to handling, access, retention, sharing and disposal decisions.
Reviewing network segmentation controls|Determine whether network boundaries meaningfully restrict access between users, workloads and sensitive services.
Strengthening DNS security and governance|Review domain ownership, resolver configuration, change control, protective monitoring and recovery.
Planning endpoint isolation during an incident|Define safe, authorised methods to contain compromised devices while preserving essential business operations.
Investigating suspicious mailbox activity|Use authorised audit records to assess unusual sign-ins, mailbox rules, forwarding and delegated access.
Assessing public cloud storage exposure|Identify unintended access to object stores, shared files, snapshots and exported datasets.
Controlling emergency privileged access|Make urgent administrator access accountable, limited, monitored and subject to prompt review.
Reviewing identity federation trust|Assess the security and operational impact of trust relationships between identity providers and applications.
Evaluating single sign-on deployment readiness|Confirm application access, recovery, session controls and account lifecycle remain reliable after SSO rollout.
Responding to multi-factor authentication fatigue|Review repeated authentication prompts and improve controls against approval manipulation.
Reviewing physical access to technical areas|Assess authorisation, visitor handling, access logs and safeguards for rooms containing critical technology.
Setting retention rules for security camera footage|Balance incident investigation needs, privacy, access controls and defensible deletion practices.
Assessing container and orchestration security|Review workload identity, image provenance, secrets, cluster permissions and runtime exposure.
Securing CI/CD pipeline permissions|Limit who can alter build workflows, access deployment credentials and promote software to production.
Reviewing software dependency risk|Understand how third-party packages enter products and how vulnerable or abandoned dependencies are handled.
Establishing a software bill of materials process|Create useful component inventories and connect them to release, vulnerability and supplier workflows.
Managing vulnerability disclosure from researchers|Provide a safe, clear process for receiving, validating and coordinating reports of security weaknesses.
Preparing for a ransomware recovery exercise|Test recovery decisions, dependencies, restoration evidence and business priorities without disrupting production.
Reviewing backup restoration test results|Determine whether restoration evidence proves critical services and information can be recovered within agreed objectives.
Managing database administrator access|Restrict powerful database permissions and ensure sensitive queries and changes are attributable.
Assessing database encryption and key controls|Review encryption coverage, key custody, access separation, backup handling and operational recovery.
Reviewing log integrity and tamper resistance|Establish whether important security records are complete, protected and usable for later investigation.
Improving time synchronisation for investigations|Reduce timestamp ambiguity across endpoints, cloud services, network devices and evidence sources.
Assessing security monitoring coverage|Check whether monitoring detects meaningful events across critical assets and operational pathways.
Reviewing security alert triage quality|Determine whether alerts are prioritised consistently and escalated with sufficient context.
Managing security operations handovers|Keep incident context, open alerts, risks and response responsibilities intact across shifts and teams.
Preparing a cloud incident evidence checklist|Identify relevant cloud control-plane, identity, workload and provider records before an incident occurs.
Reviewing cloud account ownership and separation|Ensure subscriptions, projects and accounts have clear owners and appropriate boundaries.
Assessing cloud configuration drift|Detect and govern changes between approved cloud baselines and live resource settings.
Securing cloud control-plane administration|Limit and monitor permissions that can alter cloud identity, networking, logging and core resources.
Reviewing cloud workload identity|Replace unnecessary long-lived credentials with controlled identities and scoped workload permissions.
Managing cross-account cloud access|Make access between cloud accounts explicit, restricted and reviewable.
Assessing SaaS data export controls|Understand who can export business data, where exports are stored and how copies are governed.
Reviewing secure file transfer arrangements|Ensure sensitive files move through approved channels with appropriate access, integrity and retention controls.
Managing removable media exceptions|Control authorised use of portable storage where business or technical needs make it necessary.
Assessing mobile application permissions|Review the data and device capabilities granted to business mobile applications.
Reviewing mobile device offboarding|Ensure organisational data, accounts, certificates and management profiles are removed when devices leave service.
Managing certificate lifecycle and expiry|Prevent service outages and trust failures caused by expired, misissued or unmanaged certificates.
Reviewing public key infrastructure operations|Assess certificate issuance, trust anchors, administrator separation, audit and recovery procedures.
Assessing secure email authentication|Review SPF, DKIM and DMARC configuration and how domain authentication failures are handled.
Reviewing domain registrar security|Protect domain ownership and DNS administration against account compromise and unauthorised changes.
Preparing a defensible data deletion process|Show that information is removed from active systems and residual copies are understood and governed.
Assessing data minimisation in business workflows|Reduce unnecessary collection, copying and retention while preserving legitimate operational needs.
Reviewing privacy and security incident coordination|Clarify how security teams, privacy specialists, legal advisers and business owners work together.
Managing security risks in business process automation|Ensure automated workflows use approved identities, validated inputs, bounded actions and traceable outcomes.
Reviewing robotic process automation access|Prevent bots from accumulating excessive permissions or using unmanaged credentials.
Assessing AI service data handling|Understand what information an AI service receives, retains, shares or uses through connected features.
Reviewing security controls for mergers and acquisitions|Assess technology, access, data and operational risks before and after an organisational transaction.
Preparing a secure data migration plan|Control the movement, validation, access and retirement of information during system migration.
Assessing the security of managed service providers|Review delegated administration, monitoring, subcontractors and evidence across managed services.
Managing cryptographic key ownership and recovery|Establish clear ownership, access safeguards, backup and recovery for business encryption keys.
Reviewing account provisioning workflows|Check that new accounts receive approved access and that changes are traceable and timely.
Evaluating the security of collaboration platforms|Review sharing settings, guest access, retention, integrations and oversight of collaboration services.
Preparing a controlled forensic acquisition|Plan authorised collection so relevant digital material is preserved, documented and handled consistently.
Reviewing security incident notification clauses|Check whether supplier contracts define practical notification triggers, contacts, timing and cooperation.
Assessing risks from unsupported technology|Identify unsupported systems, business dependencies, compensating safeguards and a realistic retirement plan.
Managing data transfers across jurisdictions|Map international data flows and coordinate security, privacy and legal review of transfer arrangements.
Reviewing access to backup repositories|Ensure backup data and administration are separated, restricted, monitored and recoverable.
Preparing a secure release management process|Connect release approvals, testing, deployment evidence, rollback and post-release monitoring.
Assessing the quality of vulnerability scan results|Validate scope, asset coverage, false positives, severity context and remediation decisions.
Reviewing business email forwarding rules|Identify unauthorised forwarding, risky mailbox rules and gaps in oversight of message routing.
Managing security risks in mergers of IT environments|Plan identity, network, endpoint and data integration without creating unmanaged trust paths.
Preparing an evidence-based supplier exit|Confirm access removal, data return, deletion evidence, transition support and residual dependencies.
Reviewing security controls for remote support|Ensure remote assistance is approved, attributable, time-limited and appropriately monitored.
Assessing the integrity of software release artifacts|Verify provenance, build identity, signing, storage and deployment of released software.
Managing security exceptions for legacy systems|Document unavoidable weaknesses, compensating measures, accountable acceptance and retirement milestones.
Preparing a practical cyber incident communications plan|Define audiences, approval paths, factual updates and coordination during a disruptive cyber event.
Reviewing security architecture decisions|Evaluate trust boundaries, critical dependencies, failure modes and evidence that the approved design is implemented.
Managing threat intelligence responsibly|Assess source quality, relevance, handling restrictions and how intelligence becomes a proportionate defensive action.
Improving data loss prevention governance|Define sensitive data use cases, policy ownership, alert handling, exceptions and measures of operational effectiveness.
Reviewing firewall rule lifecycle|Ensure network rules have business owners, justified purposes, review dates and controlled removal.
Assessing wireless network security|Review authentication, segmentation, guest access, device onboarding, monitoring and configuration ownership.
Managing VPN security and posture checks|Evaluate remote access identity, device health, session controls, exception handling and ongoing review.
Reviewing external attack surface ownership|Identify internet-facing assets, accountable owners, change paths and processes for resolving unknown exposure.
Preventing domain and DNS account takeover|Protect registrar access, recovery channels, DNS changes, approval evidence and emergency response.
Governing security testing in production|Set safe limits, approval authority, monitoring, stop conditions and evidence handling for production tests.
Reviewing secure code review practices|Check review coverage, reviewer independence, risk-based depth, exception records and remediation evidence.
Assessing application security testing coverage|Connect static, dynamic and dependency testing to application risk, release decisions and verified fixes.
Managing test data masking and synthetic data|Reduce exposure of real personal and business information in development, testing and demonstrations.
Reviewing patch deployment evidence|Verify asset coverage, deployment status, failed updates, exceptions and validation after remediation.
Managing endpoint configuration baselines|Define secure settings, approved deviations, drift detection, ownership and repeatable compliance evidence.
Reviewing device compliance enforcement|Check how non-compliant endpoints are identified, restricted, remediated and returned to service.
Assessing network egress controls|Understand permitted outbound destinations, monitoring, exceptions and safeguards against unauthorised data movement.
Reviewing secure remote administration|Ensure administrative connections are approved, strongly authenticated, attributable, limited and monitored.
Managing privileged session recording|Define when sessions are recorded, who can review them, how records are protected and how privacy is respected.
Reviewing identity lifecycle automation|Validate joiner, mover and leaver events, exception paths, reconciliation and failure notifications.
Managing guest and external user accounts|Set sponsor ownership, purpose, expiry, access boundaries and periodic confirmation for external identities.
Reviewing directory synchronisation security|Assess source authority, connector privileges, filtering, change monitoring and recovery from synchronisation errors.
Controlling service account lifecycle|Assign owners, document dependencies, restrict permissions, rotate credentials and retire unused identities.
Reviewing secrets in infrastructure as code|Prevent credentials entering repositories, plans, state files, logs and deployment artifacts.
Managing artifact registry permissions|Restrict publishing, deletion, promotion and retrieval while preserving traceability for software artifacts.
Assessing package repository trust|Review upstream sources, package integrity, namespace risks, retention and response to compromised components.
Reviewing software release signing|Verify signing authority, key protection, build provenance, verification steps and release exception handling.
Managing change freeze exceptions|Record business necessity, risk review, approval, compensating controls and post-change validation.
Reviewing production rollback readiness|Confirm rollback criteria, dependencies, decision authority, tested procedures and data consistency safeguards.
Assessing business continuity test quality|Determine whether exercises test realistic dependencies, recovery objectives, communications and corrective actions.
Reviewing crisis management decision records|Capture authority, information available, options considered, decisions, communications and subsequent review.
Measuring security control performance|Choose meaningful measures that show coverage, operation, exceptions, trends and accountable improvement.
Preparing control owner attestations|Make attestations evidence-based, time-bounded and explicit about exceptions, limitations and review responsibility.
Improving risk acceptance workflows|Ensure risk decisions have appropriate authority, clear rationale, safeguards, expiry and reconsideration triggers.
Managing insider risk governance|Coordinate proportionate safeguards, confidentiality, access controls and specialist review without presuming misconduct.
Reviewing phishing report handling|Assess intake, triage, user feedback, evidence preservation and escalation for reported suspicious messages.
Assessing data subject request security|Protect identity verification, case access, record collection, disclosure approval and secure delivery.
Reviewing secure logging standards|Define event coverage, sensitive-data exclusions, access restrictions, retention and reliable time sources.
Managing vulnerability prioritisation|Combine technical severity, exposure, asset importance, exploit context and remediation feasibility.
Verifying penetration test remediation|Map each finding to a fix, retest evidence, residual risk and an authorised closure decision.
Reviewing security architecture exceptions|Document design deviations, affected boundaries, compensating safeguards, approval and review conditions.
Assessing cloud region resilience|Understand regional dependencies, data recovery, failover authority, provider limits and tested continuity.
Managing immutable backup controls|Verify protection against alteration, deletion, unauthorised administration and premature expiry.
Reviewing SaaS tenant administrator roles|Identify powerful roles, assigned people, emergency access, monitoring and recurring recertification.
Assessing supplier subcontractor chains|Understand which subcontractors handle services or data and how assurance and notification duties flow down.
Reviewing asset disposal certificates|Check whether disposal records identify the asset, sanitisation method, provider, date and verification.
Managing certificate renewal operations|Assign certificate owners, monitor expiry, protect private keys and test renewal and revocation procedures.
Reviewing cryptographic key custody|Separate key administration from data access and verify authorised use, backup, recovery and rotation.
Assessing secure collaboration guest sharing|Review invitations, external domains, link settings, sensitive workspaces, expiry and owner accountability.
Preparing security requirements for procurement|Translate business use, data sensitivity, integration and exit needs into testable supplier requirements.
Reviewing incident recovery communications|Coordinate accurate updates, audience approvals, operational instructions and correction of uncertain information.
Reviewing zero trust architecture implementation|Verify that access decisions are explicit, context-aware and consistently enforced across users, devices, workloads and services.
Assessing identity threat detection coverage|Review signals, detection logic, response ownership and evidence that suspicious identity activity is investigated.
Managing privileged identity management controls|Evaluate elevation approval, time limits, credential protection, monitoring and emergency access governance.
Reviewing conditional access policy design|Check policy intent, coverage, exclusions, test results and safeguards against unintended lockouts.
Securing authentication recovery processes|Assess identity proofing, recovery channels, approval steps and protection against social engineering.
Reviewing passwordless authentication readiness|Evaluate supported methods, device trust, fallback routes, user support and recovery safeguards.
Assessing phishing-resistant authentication coverage|Identify high-risk accounts and services, measure strong authentication adoption and track remaining exposure.
Managing machine identity and workload credentials|Inventory non-human identities, establish ownership, limit permissions and control credential rotation.
Reviewing API authentication and authorisation|Verify caller identity, permission scope, token handling, expiry, revocation and server-side enforcement.
Assessing API rate limiting and abuse controls|Review quotas, anomaly detection, resource protections and response to abusive or automated requests.
Managing API version retirement securely|Plan deprecation, client notification, access removal, data migration and evidence that obsolete endpoints are disabled.
Reviewing web application session management|Assess session creation, renewal, expiry, invalidation, cookie protections and handling of concurrent sessions.
Assessing web application security headers|Verify browser security headers, policy consistency, deployment coverage and compatibility testing.
Reviewing cross-origin resource sharing settings|Check allowed origins, credentials, methods, headers and the business need for each cross-origin relationship.
Managing file upload security controls|Assess type validation, size limits, storage isolation, malware scanning, access control and safe retrieval.
Reviewing application error handling|Ensure errors avoid leaking secrets or internal details while retaining useful diagnostic evidence for authorised teams.
Assessing database query security|Review parameterisation, input handling, privilege boundaries, stored procedures and evidence from application testing.
Managing database backup encryption|Verify encryption scope, key ownership, restore compatibility, access restrictions and protection of exported copies.
Reviewing database activity monitoring|Assess privileged and sensitive activity coverage, alert quality, retention and access to monitoring records.
Securing data warehouse access|Review role design, row and column restrictions, exports, service identities and controls over analytical datasets.
Assessing business intelligence sharing|Check workspace permissions, external sharing, embedded reports, refresh identities and sensitive output controls.
Reviewing data lake security boundaries|Map ingestion, storage, processing and consumption permissions across datasets and analytical workloads.
Managing data lineage and provenance records|Document source systems, transformations, ownership and limitations so information can be traced through its lifecycle.
Assessing data quality risks in security decisions|Identify inaccurate, stale or incomplete records that could distort access, fraud or incident decisions.
Reviewing data retention automation|Verify retention triggers, legal holds, deletion exceptions, system coverage and evidence of completed disposal.
Managing secure deletion across replicas|Account for caches, replicas, snapshots, exports and backups when verifying a deletion request or retention expiry.
Assessing data anonymisation and pseudonymisation|Evaluate re-identification risk, key separation, utility trade-offs and controls over transformed datasets.
Reviewing privacy-enhancing technology controls|Assess design assumptions, access, key management, residual risk and independent validation of privacy techniques.
Managing sensitive data discovery tools|Review scan coverage, classification accuracy, false positives, permissions and remediation ownership.
Assessing data access governance|Confirm data owners, approved purposes, role assignments, recertification and oversight of exceptional access.
Reviewing records management system security|Assess role separation, audit history, retention settings, export controls and integrity of official records.
Securing electronic signatures and approval records|Verify signer identity, intent, document integrity, timestamps, authority and retention of supporting evidence.
Reviewing document management sharing controls|Check external links, guest permissions, version history, downloads, watermarking and owner accountability.
Assessing secure print and scan workflows|Review release authentication, stored jobs, scan destinations, address books and disposal of printed records.
Managing removable media encryption|Set approved device rules, encryption requirements, exception handling, inventory and lost-media response.
Reviewing endpoint data protection controls|Assess local storage, clipboard, printing, removable media and other paths for sensitive information.
Assessing browser security configuration|Review managed settings, extension controls, isolation, update status and protections for business sessions.
Managing browser extension risk|Inventory extensions, validate publisher and permissions, restrict installation and remove unnecessary components.
Reviewing software allowlisting policy|Assess application control coverage, approval routes, update handling and bypass monitoring.
Assessing endpoint attack surface reduction|Review policy deployment, exclusions, compatibility, alerting and evidence that protections remain active.
Managing endpoint local administrator rights|Identify local administrators, justify exceptions, monitor elevation and remove standing access where possible.
Reviewing mobile application protection policies|Assess data separation, app restrictions, copy and paste controls, encryption and managed access.
Securing bring-your-own-device arrangements|Define eligibility, minimum safeguards, privacy boundaries, support duties and secure removal of business data.
Reviewing mobile threat defence integration|Validate device signals, policy actions, alert routing, exception handling and operational ownership.
Assessing IoT device inventory and ownership|Identify connected devices, business purpose, network placement, update support and accountable service owners.
Securing operational technology remote access|Review engineering access, vendor sessions, safety constraints, approvals, monitoring and emergency procedures.
Assessing industrial network segmentation|Map zones and conduits, validate permitted flows, document exceptions and coordinate testing with operational owners.
Reviewing OT asset change management|Control firmware, logic and configuration changes with safety review, backups, approvals and rollback planning.
Managing vulnerability disclosure intake|Provide a safe reporting route, triage submissions, coordinate remediation and communicate responsibly with researchers.
Reviewing coordinated vulnerability disclosure|Assess policy clarity, response timelines, disclosure coordination, legal review and evidence of consistent handling.
Assessing exploit intelligence prioritisation|Combine credible exploit information with asset exposure, business impact and available mitigation options.
Managing emergency security patch decisions|Define decision authority, accelerated testing, deployment safeguards, exception recording and post-change review.
Reviewing patch management for network devices|Verify supported versions, maintenance windows, configuration backups, rollout evidence and recovery arrangements.
Assessing firmware security governance|Track firmware provenance, update support, signing, deployment approvals and rollback limitations.
Managing secure boot and platform integrity|Verify trust anchors, measured boot evidence, configuration controls and response to integrity failures.
Reviewing hardware security module operations|Assess role separation, key ceremony records, backup, physical safeguards and recovery testing.
Managing certificate authority security|Review issuance authority, enrolment, revocation, audit records, key protection and separation of duties.
Assessing certificate transparency monitoring|Check monitored domains, alert ownership, response procedures and handling of unexpected certificate issuance.
Reviewing TLS configuration across services|Evaluate protocol versions, cipher choices, certificate validation, renewal and consistency across endpoints.
Managing secrets rotation at scale|Set rotation ownership, dependency mapping, automation safeguards, failure handling and proof of completed changes.
Reviewing cloud key management policies|Assess key creation, permissions, rotation, separation, logging, deletion and recovery responsibilities.
Assessing cloud network security groups|Review inbound and outbound rules, public exposure, ownership, drift and recurring recertification.
Managing cloud firewall policy governance|Coordinate rule requests, approvals, testing, change tracking, emergency changes and expiry of temporary access.
Reviewing cloud workload protection coverage|Measure account, region and workload coverage, policy health, alert routing and unresolved exclusions.
Assessing cloud container image provenance|Verify trusted registries, image signatures, build source, vulnerability status and deployment admission rules.
Managing Kubernetes role-based access control|Review cluster roles, namespace boundaries, service accounts, bindings and privileged workload access.
Reviewing Kubernetes admission controls|Assess policy coverage, bypass routes, exception approval and evidence that unsafe workloads are blocked.
Securing container runtime configuration|Review runtime privileges, capabilities, host mounts, isolation, monitoring and secure defaults.
Assessing infrastructure as code review controls|Verify peer review, policy checks, state protection, secret scanning and approval before production changes.
Managing cloud landing zone governance|Define account structure, identity boundaries, logging, network patterns, policy baselines and exception authority.
Reviewing cloud resource tagging and ownership|Check required metadata, accountable owners, cost and risk attribution, and handling of untagged resources.
Assessing cloud security posture findings|Validate asset scope, finding accuracy, severity context, remediation ownership and closure evidence.
Managing cloud configuration drift response|Detect material changes, distinguish authorised updates, restore intended state and document accepted deviations.
Reviewing cloud disaster recovery design|Assess recovery dependencies, replicated data, identity access, provider constraints and realistic restoration tests.
Assessing multi-cloud identity boundaries|Map trust relationships, federated roles, shared credentials and controls preventing unintended cross-environment access.
Managing cloud administrator break-glass access|Protect emergency identities, test access, alert on use, preserve records and review after every activation.
Reviewing cloud audit log retention|Confirm event sources, account coverage, central collection, access protection and retention aligned to investigation needs.
Assessing cloud data residency controls|Verify service region settings, replication paths, support access and evidence for contractual data location commitments.
Managing cloud egress and transfer costs securely|Review outbound pathways, transfer destinations, approvals, monitoring and risks created by unmanaged exports.
Reviewing third-party security assurance reports|Check report period, scope, exclusions, exceptions, complementary controls and relevance to the service being used.
Assessing supplier security remediation plans|Evaluate finding ownership, deadlines, interim safeguards, evidence and escalation for overdue commitments.
Managing supplier security incident exercises|Test notification, evidence sharing, decision rights, communications and coordinated recovery with critical providers.
Reviewing supplier access recertification|Verify sponsor confirmation, account scope, review cadence, revocation evidence and treatment of inactive access.
Assessing fourth-party technology dependencies|Identify nested providers, critical dependencies, concentration risk and visibility of material service changes.
Managing supplier security performance metrics|Use measurable coverage, incident, remediation and assurance indicators with clear owners and limitations.
Reviewing contract security schedule changes|Assess changes to access, data use, incident duties, subcontracting, audit rights and service exit terms.
Preparing a secure supplier transition|Coordinate data transfer, identity changes, system access, operational continuity and verification of the new arrangement.
Assessing outsourced security operations|Review delegated authority, alert ownership, escalation, evidence access, service measures and retained internal accountability.
Reviewing managed detection and response scope|Confirm monitored assets, exclusions, response permissions, service hours, escalation paths and reporting obligations.
Managing security monitoring service changes|Control changes to data sources, detection logic, retention, integrations and operational responsibility.
Assessing security alert fatigue|Measure alert volume, duplication, missed signals, analyst workload and the effect of tuning on detection coverage.
Reviewing detection engineering quality|Evaluate rule purpose, data dependencies, test cases, false positives, version control and periodic validation.
Managing threat hunting governance|Set hypotheses, authorised data access, privacy safeguards, documentation standards and escalation criteria.
Assessing security operations playbook coverage|Check whether procedures cover realistic alerts, decision authority, evidence, containment and recovery handoffs.
Reviewing incident severity classification|Test criteria against business impact, affected data, service disruption, uncertainty and escalation requirements.
Managing incident evidence preservation|Define collection priorities, source integrity, access, transfer, retention and coordination with response actions.
Assessing incident containment decisions|Record authority, options, operational impact, evidence needs, dependencies and criteria for lifting containment.
Reviewing incident eradication verification|Confirm root cause treatment, persistence checks, credential resets, system rebuilds and evidence of clean operation.
Managing incident recovery acceptance|Set recovery criteria, business owner approval, residual risk recording and enhanced monitoring after restoration.
Assessing post-incident review effectiveness|Determine whether lessons have owners, measurable actions, deadlines and evidence of sustained improvement.
Reviewing enterprise security architecture principles|A practical review of reviewing enterprise security architecture principles, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing security architecture decision records|A practical review of managing security architecture decision records, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing system trust boundary diagrams|A practical review of assessing system trust boundary diagrams, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing network traffic flow documentation|A practical review of reviewing network traffic flow documentation, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing secure network architecture changes|A practical review of managing secure network architecture changes, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing network access control deployment|A practical review of assessing network access control deployment, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing wireless network security|A practical review of reviewing wireless network security, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing remote access security standards|A practical review of managing remote access security standards, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing VPN configuration and oversight|A practical review of assessing vpn configuration and oversight, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing network egress filtering|A practical review of reviewing network egress filtering, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing DNS filtering policy|A practical review of managing dns filtering policy, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing DNS zone and registrar change controls|A practical review of reviewing dns zone and registrar change controls, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing domain takeover prevention|A practical review of assessing domain takeover prevention, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing internet-facing asset discovery|A practical review of managing internet-facing asset discovery, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing attack surface management results|A practical review of reviewing attack surface management results, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing external attack surface changes|A practical review of assessing external attack surface changes, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing security testing authorisation|A practical review of managing security testing authorisation, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing penetration test scope and rules|A practical review of reviewing penetration test scope and rules, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing penetration test remediation evidence|A practical review of assessing penetration test remediation evidence, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing vulnerability scan credentials safely|A practical review of managing vulnerability scan credentials safely, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing authenticated vulnerability scanning|A practical review of reviewing authenticated vulnerability scanning, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing software composition analysis coverage|A practical review of assessing software composition analysis coverage, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing open source software approval|A practical review of managing open source software approval, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing software licence compliance risks|A practical review of reviewing software licence compliance risks, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Securing source code repository administration|A practical review of securing source code repository administration, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing code review independence|A practical review of managing code review independence, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing secure coding standard adoption|A practical review of assessing secure coding standard adoption, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing static application security testing|A practical review of reviewing static application security testing, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing dynamic application security testing|A practical review of managing dynamic application security testing, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing software fuzz testing governance|A practical review of assessing software fuzz testing governance, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing secure software release approvals|A practical review of managing secure software release approvals, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing build system isolation|A practical review of reviewing build system isolation, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Securing build pipeline dependencies|A practical review of securing build pipeline dependencies, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing software artifact signing|A practical review of assessing software artifact signing, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing artifact repository access|A practical review of managing artifact repository access, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing release provenance attestations|A practical review of reviewing release provenance attestations, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing software update distribution security|A practical review of assessing software update distribution security, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing emergency software rollback|A practical review of managing emergency software rollback, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing production change segregation|A practical review of reviewing production change segregation, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing test environment data protection|A practical review of assessing test environment data protection, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing non-production environment security|A practical review of managing non-production environment security, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing development secrets scanning|A practical review of reviewing development secrets scanning, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing exposed credential response|A practical review of managing exposed credential response, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing secret storage architecture|A practical review of assessing secret storage architecture, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing service-to-service authentication|A practical review of reviewing service-to-service authentication, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing service mesh security controls|A practical review of managing service mesh security controls, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing microservice authorisation boundaries|A practical review of reviewing microservice authorisation boundaries, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing event streaming platform security|A practical review of assessing event streaming platform security, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing message queue access controls|A practical review of managing message queue access controls, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing integration platform governance|A practical review of reviewing integration platform governance, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing webhook security|A practical review of assessing webhook security, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing secure file exchange with partners|A practical review of managing secure file exchange with partners, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing managed file transfer controls|A practical review of reviewing managed file transfer controls, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing email gateway protection|A practical review of assessing email gateway protection, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing email forwarding restrictions|A practical review of managing email forwarding restrictions, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing email domain authentication|A practical review of reviewing email domain authentication, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing collaboration platform security|A practical review of assessing collaboration platform security, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing meeting platform access|A practical review of managing meeting platform access, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing enterprise messaging retention|A practical review of reviewing enterprise messaging retention, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing collaboration guest accounts|A practical review of assessing collaboration guest accounts, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing enterprise search permissions|A practical review of managing enterprise search permissions, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing endpoint configuration baselines|A practical review of reviewing endpoint configuration baselines, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing endpoint patch compliance|A practical review of assessing endpoint patch compliance, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing endpoint encryption recovery keys|A practical review of managing endpoint encryption recovery keys, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing endpoint security agent health|A practical review of reviewing endpoint security agent health, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing endpoint isolation readiness|A practical review of assessing endpoint isolation readiness, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing endpoint replacement securely|A practical review of managing endpoint replacement securely, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing secure device disposal evidence|A practical review of reviewing secure device disposal evidence, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing hardware asset lifecycle controls|A practical review of assessing hardware asset lifecycle controls, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing lost or stolen device response|A practical review of managing lost or stolen device response, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing physical security access reviews|A practical review of reviewing physical security access reviews, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing data centre visitor controls|A practical review of assessing data centre visitor controls, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing secure equipment room access|A practical review of managing secure equipment room access, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing environmental monitoring for server rooms|A practical review of reviewing environmental monitoring for server rooms, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing power resilience for critical systems|A practical review of assessing power resilience for critical systems, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing secure backup administration|A practical review of managing secure backup administration, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing immutable backup configuration|A practical review of reviewing immutable backup configuration, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing backup coverage against business needs|A practical review of assessing backup coverage against business needs, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing backup failure escalation|A practical review of managing backup failure escalation, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing disaster recovery dependency maps|A practical review of reviewing disaster recovery dependency maps, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing recovery time objective evidence|A practical review of assessing recovery time objective evidence, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing recovery point objective validation|A practical review of managing recovery point objective validation, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing crisis communications security|A practical review of reviewing crisis communications security, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing crisis management decision logs|A practical review of assessing crisis management decision logs, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing business continuity technology workarounds|A practical review of managing business continuity technology workarounds, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing business impact analysis assumptions|A practical review of reviewing business impact analysis assumptions, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing critical service resilience|A practical review of assessing critical service resilience, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing technology single points of failure|A practical review of managing technology single points of failure, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing resilience testing programmes|A practical review of reviewing resilience testing programmes, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing failover test results|A practical review of assessing failover test results, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing capacity and availability risks|A practical review of managing capacity and availability risks, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing service level security commitments|A practical review of reviewing service level security commitments, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing security control key performance indicators|A practical review of assessing security control key performance indicators, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing security control testing calendars|A practical review of managing security control testing calendars, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing internal audit security action plans|A practical review of reviewing internal audit security action plans, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing control self-assessment quality|A practical review of assessing control self-assessment quality, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing security risk workshops|A practical review of managing security risk workshops, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing risk treatment plan effectiveness|A practical review of reviewing risk treatment plan effectiveness, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing technology risk acceptance|A practical review of assessing technology risk acceptance, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing security policy lifecycle|A practical review of managing security policy lifecycle, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Designing security architecture decision records|A practical guide to designing security architecture decision records, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Validating threat intelligence before action|A practical guide to validating threat intelligence before action, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing cyber crisis decision authority|A practical guide to managing cyber crisis decision authority, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Preparing business email compromise controls|A practical guide to preparing business email compromise controls, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Investigating authorised payment instruction changes|A practical guide to investigating authorised payment instruction changes, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Securing remote technical support sessions|A practical guide to securing remote technical support sessions, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Preventing unauthorised data exfiltration|A practical guide to preventing unauthorised data exfiltration, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing security during mergers and acquisitions|A practical guide to reviewing security during mergers and acquisitions, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Isolating unsupported legacy technology|A practical guide to isolating unsupported legacy technology, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Automating identity governance reviews|A practical guide to automating identity governance reviews, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Planning cryptographic agility across systems|A practical guide to planning cryptographic agility across systems, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing post-quantum cryptography readiness|A practical guide to assessing post-quantum cryptography readiness, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Strengthening cloud resilience objectives|A practical guide to strengthening cloud resilience objectives, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Securing software build provenance|A practical guide to securing software build provenance, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing code-signing certificate governance|A practical guide to managing code-signing certificate governance, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Preparing for privacy incident notification|A practical guide to preparing for privacy incident notification, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Establishing forensic readiness for critical systems|A practical guide to establishing forensic readiness for critical systems, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing security testing in production|A practical guide to reviewing security testing in production, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing security risks in mergers integration|A practical guide to managing security risks in mergers integration, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing cyber insurance evidence requirements|A practical guide to assessing cyber insurance evidence requirements, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Securing customer identity proofing workflows|A practical guide to securing customer identity proofing workflows, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing account takeover detection controls|A practical guide to reviewing account takeover detection controls, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing fraud signals across payment channels|A practical guide to managing fraud signals across payment channels, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Investigating suspicious changes to beneficiary details|A practical guide to investigating suspicious changes to beneficiary details, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Strengthening payment approval segregation|A practical guide to strengthening payment approval segregation, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing transaction monitoring alert quality|A practical guide to reviewing transaction monitoring alert quality, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing digital evidence from mobile devices|A practical guide to managing digital evidence from mobile devices, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Preserving volatile evidence during response|A practical guide to preserving volatile evidence during response, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing forensic workstation security|A practical guide to assessing forensic workstation security, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing evidence acquisition authorisation|A practical guide to reviewing evidence acquisition authorisation, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing cross-border evidence handling|A practical guide to managing cross-border evidence handling, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Preparing expert findings for legal review|A practical guide to preparing expert findings for legal review, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing investigation conflict-of-interest controls|A practical guide to reviewing investigation conflict-of-interest controls, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Establishing quality assurance for investigation reports|A practical guide to establishing quality assurance for investigation reports, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing corrections to issued investigation reports|A practical guide to managing corrections to issued investigation reports, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing source reliability in open-source research|A practical guide to assessing source reliability in open-source research, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Documenting limitations in public-record searches|A practical guide to documenting limitations in public-record searches, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing lawful research boundaries|A practical guide to reviewing lawful research boundaries, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing personal data in investigative case files|A practical guide to managing personal data in investigative case files, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Securing case management platform access|A practical guide to securing case management platform access, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing evidence retention schedules|A practical guide to reviewing evidence retention schedules, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing legal holds for digital records|A practical guide to managing legal holds for digital records, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing secure destruction certificates|A practical guide to assessing secure destruction certificates, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing archive access monitoring|A practical guide to reviewing archive access monitoring, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing evidential copies and working copies|A practical guide to managing evidential copies and working copies, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Securing privileged vendor support access|A practical guide to securing privileged vendor support access, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing third-party remote administration tools|A practical guide to reviewing third-party remote administration tools, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing supplier incident notification readiness|A practical guide to assessing supplier incident notification readiness, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing subcontractor access dependencies|A practical guide to managing subcontractor access dependencies, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing supplier data return and deletion|A practical guide to reviewing supplier data return and deletion, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Strengthening business continuity for identity services|A practical guide to strengthening business continuity for identity services, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing recovery dependencies for critical applications|A practical guide to assessing recovery dependencies for critical applications, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing cyber recovery time objectives|A practical guide to reviewing cyber recovery time objectives, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Testing restoration of identity and directory services|A practical guide to testing restoration of identity and directory services, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing clean-room recovery environments|A practical guide to managing clean-room recovery environments, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing immutable backup governance|A practical guide to reviewing immutable backup governance, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing backup administrator separation|A practical guide to assessing backup administrator separation, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing recovery credential protection|A practical guide to managing recovery credential protection, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Testing recovery against destructive malware|A practical guide to testing recovery against destructive malware, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing recovery evidence and sign-off|A practical guide to reviewing recovery evidence and sign-off, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Securing enterprise messaging integrations|A practical guide to securing enterprise messaging integrations, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing collaboration platform guest access|A practical guide to reviewing collaboration platform guest access, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing external sharing in project workspaces|A practical guide to managing external sharing in project workspaces, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing meeting recording retention controls|A practical guide to assessing meeting recording retention controls, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Securing workflow automation connectors|A practical guide to securing workflow automation connectors, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing low-code platform permissions|A practical guide to reviewing low-code platform permissions, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing citizen developer security controls|A practical guide to managing citizen developer security controls, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing business automation audit trails|A practical guide to assessing business automation audit trails, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Securing robotic process credentials|A practical guide to securing robotic process credentials, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing AI agent permission boundaries|A practical guide to reviewing ai agent permission boundaries, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing AI model supplier security|A practical guide to assessing ai model supplier security, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing sensitive prompts and context data|A practical guide to managing sensitive prompts and context data, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing AI output validation controls|A practical guide to reviewing ai output validation controls, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Securing retrieval augmented generation sources|A practical guide to securing retrieval augmented generation sources, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing data leakage through AI integrations|A practical guide to assessing data leakage through ai integrations, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing machine learning model access|A practical guide to reviewing machine learning model access, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing model artifact provenance|A practical guide to managing model artifact provenance, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing AI service logging and retention|A practical guide to assessing ai service logging and retention, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing automated decision oversight|A practical guide to reviewing automated decision oversight, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Preparing AI security incident response|A practical guide to preparing ai security incident response, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Securing enterprise certificate inventories|A practical guide to securing enterprise certificate inventories, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing cryptographic key escrow governance|A practical guide to managing cryptographic key escrow governance, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing key compromise response procedures|A practical guide to reviewing key compromise response procedures, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing hardware root of trust coverage|A practical guide to assessing hardware root of trust coverage, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing secure configuration baselines|A practical guide to managing secure configuration baselines, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing network egress monitoring|A practical guide to reviewing network egress monitoring, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing east-west traffic visibility|A practical guide to assessing east-west traffic visibility, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing DNS change security approvals|A practical guide to managing dns change security approvals, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Securing network management interfaces|A practical guide to securing network management interfaces, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing firewall rule recertification|A practical guide to reviewing firewall rule recertification, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing segmentation exceptions for business needs|A practical guide to assessing segmentation exceptions for business needs, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing secure connectivity for partners|A practical guide to managing secure connectivity for partners, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing wireless network guest isolation|A practical guide to reviewing wireless network guest isolation, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Securing remote access for operational sites|A practical guide to securing remote access for operational sites, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing network device configuration backups|A practical guide to assessing network device configuration backups, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing security metrics for executive decisions|A practical guide to reviewing security metrics for executive decisions, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Building a risk-based control testing calendar|A practical guide to building a risk-based control testing calendar, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Managing overdue security remediation|A practical guide to managing overdue security remediation, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing control owner evidence quality|A practical guide to assessing control owner evidence quality, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Reviewing security governance committee decisions|A practical guide to reviewing security governance committee decisions, covering ownership, scope, operating evidence, risk decisions, remediation and verification across the relevant technology and business processes.
Assessing security architecture review boards|A practical, evidence-led guide to assessing security architecture review boards, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing technical debt with security implications|A practical, evidence-led guide to managing technical debt with security implications, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing security requirements for new services|A practical, evidence-led guide to reviewing security requirements for new services, covering scope, ownership, evidence, risk decisions, remediation and verification.
Validating security assumptions in system designs|A practical, evidence-led guide to validating security assumptions in system designs, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing secure architecture exceptions|A practical, evidence-led guide to managing secure architecture exceptions, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing trust boundaries in distributed systems|A practical, evidence-led guide to assessing trust boundaries in distributed systems, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing service-to-service authorisation|A practical, evidence-led guide to reviewing service-to-service authorisation, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing event-driven architecture security|A practical, evidence-led guide to managing event-driven architecture security, covering scope, ownership, evidence, risk decisions, remediation and verification.
Securing message queues and streaming platforms|A practical, evidence-led guide to securing message queues and streaming platforms, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing microservices ingress and egress controls|A practical, evidence-led guide to assessing microservices ingress and egress controls, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing enterprise secrets discovery coverage|A practical, evidence-led guide to reviewing enterprise secrets discovery coverage, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing credentials embedded in scripts|A practical, evidence-led guide to managing credentials embedded in scripts, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing token lifetime and revocation design|A practical, evidence-led guide to assessing token lifetime and revocation design, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing delegated authorisation grants|A practical, evidence-led guide to reviewing delegated authorisation grants, covering scope, ownership, evidence, risk decisions, remediation and verification.
Securing service account lifecycle automation|A practical, evidence-led guide to securing service account lifecycle automation, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing identity proofing for high-risk changes|A practical, evidence-led guide to assessing identity proofing for high-risk changes, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing privileged session recording controls|A practical, evidence-led guide to reviewing privileged session recording controls, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing just-in-time access approvals|A practical, evidence-led guide to managing just-in-time access approvals, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing access certification campaign quality|A practical, evidence-led guide to assessing access certification campaign quality, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing dormant identity detection|A practical, evidence-led guide to reviewing dormant identity detection, covering scope, ownership, evidence, risk decisions, remediation and verification.
Securing enterprise file transfer gateways|A practical, evidence-led guide to securing enterprise file transfer gateways, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing content disarm and reconstruction controls|A practical, evidence-led guide to assessing content disarm and reconstruction controls, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing data loss prevention policy tuning|A practical, evidence-led guide to reviewing data loss prevention policy tuning, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing endpoint data transfer exceptions|A practical, evidence-led guide to managing endpoint data transfer exceptions, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing insider risk alert governance|A practical, evidence-led guide to assessing insider risk alert governance, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing secure collaboration with external counsel|A practical, evidence-led guide to reviewing secure collaboration with external counsel, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing confidential board information|A practical, evidence-led guide to managing confidential board information, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing information barriers between teams|A practical, evidence-led guide to assessing information barriers between teams, covering scope, ownership, evidence, risk decisions, remediation and verification.
Securing customer data used in support diagnostics|A practical, evidence-led guide to securing customer data used in support diagnostics, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing production data in test environments|A practical, evidence-led guide to reviewing production data in test environments, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing software release approval evidence|A practical, evidence-led guide to assessing software release approval evidence, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing emergency code deployment controls|A practical, evidence-led guide to managing emergency code deployment controls, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing build runner isolation|A practical, evidence-led guide to reviewing build runner isolation, covering scope, ownership, evidence, risk decisions, remediation and verification.
Securing artifact repositories and registries|A practical, evidence-led guide to securing artifact repositories and registries, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing package signing verification|A practical, evidence-led guide to assessing package signing verification, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing open-source licence and security intake|A practical, evidence-led guide to reviewing open-source licence and security intake, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing dependency update service accounts|A practical, evidence-led guide to managing dependency update service accounts, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing malicious package response readiness|A practical, evidence-led guide to assessing malicious package response readiness, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing software repository branch protection|A practical, evidence-led guide to reviewing software repository branch protection, covering scope, ownership, evidence, risk decisions, remediation and verification.
Securing developer workstation administration|A practical, evidence-led guide to securing developer workstation administration, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing web application business logic abuse|A practical, evidence-led guide to assessing web application business logic abuse, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing anti-automation and bot controls|A practical, evidence-led guide to reviewing anti-automation and bot controls, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing account recovery fraud scenarios|A practical, evidence-led guide to managing account recovery fraud scenarios, covering scope, ownership, evidence, risk decisions, remediation and verification.
Securing customer notification preference changes|A practical, evidence-led guide to securing customer notification preference changes, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing checkout and payment workflow integrity|A practical, evidence-led guide to assessing checkout and payment workflow integrity, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing payment processor integration security|A practical, evidence-led guide to reviewing payment processor integration security, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing webhook authentication and replay protection|A practical, evidence-led guide to managing webhook authentication and replay protection, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing reconciliation control failures|A practical, evidence-led guide to assessing reconciliation control failures, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing refund and chargeback access|A practical, evidence-led guide to reviewing refund and chargeback access, covering scope, ownership, evidence, risk decisions, remediation and verification.
Securing financial operations reporting exports|A practical, evidence-led guide to securing financial operations reporting exports, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing cloud control tower governance|A practical, evidence-led guide to assessing cloud control tower governance, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing cloud organisation policy exceptions|A practical, evidence-led guide to reviewing cloud organisation policy exceptions, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing cloud subscription ownership changes|A practical, evidence-led guide to managing cloud subscription ownership changes, covering scope, ownership, evidence, risk decisions, remediation and verification.
Securing cloud metadata service access|A practical, evidence-led guide to securing cloud metadata service access, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing serverless function permission scope|A practical, evidence-led guide to assessing serverless function permission scope, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing cloud-native workload isolation|A practical, evidence-led guide to reviewing cloud-native workload isolation, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing ephemeral compute evidence collection|A practical, evidence-led guide to managing ephemeral compute evidence collection, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing cloud backup vault separation|A practical, evidence-led guide to assessing cloud backup vault separation, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing cloud storage lifecycle policies|A practical, evidence-led guide to reviewing cloud storage lifecycle policies, covering scope, ownership, evidence, risk decisions, remediation and verification.
Securing cross-region replication arrangements|A practical, evidence-led guide to securing cross-region replication arrangements, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing network access control effectiveness|A practical, evidence-led guide to assessing network access control effectiveness, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing zero trust network policy exceptions|A practical, evidence-led guide to reviewing zero trust network policy exceptions, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing remote access device posture checks|A practical, evidence-led guide to managing remote access device posture checks, covering scope, ownership, evidence, risk decisions, remediation and verification.
Securing administrative network jump hosts|A practical, evidence-led guide to securing administrative network jump hosts, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing network discovery data quality|A practical, evidence-led guide to assessing network discovery data quality, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing wireless infrastructure change controls|A practical, evidence-led guide to reviewing wireless infrastructure change controls, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing network address translation evidence|A practical, evidence-led guide to managing network address translation evidence, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing internet exposure monitoring|A practical, evidence-led guide to assessing internet exposure monitoring, covering scope, ownership, evidence, risk decisions, remediation and verification.
Securing network time services|A practical, evidence-led guide to securing network time services, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing network service decommissioning|A practical, evidence-led guide to reviewing network service decommissioning, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing security operations data quality|A practical, evidence-led guide to assessing security operations data quality, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing alert enrichment source reliability|A practical, evidence-led guide to reviewing alert enrichment source reliability, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing detection rule change approvals|A practical, evidence-led guide to managing detection rule change approvals, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing security orchestration permissions|A practical, evidence-led guide to assessing security orchestration permissions, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing automated response safeguards|A practical, evidence-led guide to reviewing automated response safeguards, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing threat intelligence sharing agreements|A practical, evidence-led guide to managing threat intelligence sharing agreements, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing threat actor attribution confidence|A practical, evidence-led guide to assessing threat actor attribution confidence, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing intelligence collection requirements|A practical, evidence-led guide to reviewing intelligence collection requirements, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing indicators of compromise lifecycle|A practical, evidence-led guide to managing indicators of compromise lifecycle, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing threat hunting hypothesis quality|A practical, evidence-led guide to assessing threat hunting hypothesis quality, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing cyber tabletop exercise realism|A practical, evidence-led guide to reviewing cyber tabletop exercise realism, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing executive crisis communications approval|A practical, evidence-led guide to managing executive crisis communications approval, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing business impact analysis assumptions|A practical, evidence-led guide to assessing business impact analysis assumptions, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing cyber recovery decision logs|A practical, evidence-led guide to reviewing cyber recovery decision logs, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing crisis escalation across jurisdictions|A practical, evidence-led guide to managing crisis escalation across jurisdictions, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing evidence integrity in cloud investigations|A practical, evidence-led guide to assessing evidence integrity in cloud investigations, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing forensic collection from SaaS platforms|A practical, evidence-led guide to reviewing forensic collection from saas platforms, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing investigation access to employee devices|A practical, evidence-led guide to managing investigation access to employee devices, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing forensic timeline reconstruction limits|A practical, evidence-led guide to assessing forensic timeline reconstruction limits, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing chain of custody for exported data|A practical, evidence-led guide to reviewing chain of custody for exported data, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing sensitive investigation findings disclosure|A practical, evidence-led guide to managing sensitive investigation findings disclosure, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing investigation report reproducibility|A practical, evidence-led guide to assessing investigation report reproducibility, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing independent technical peer review|A practical, evidence-led guide to reviewing independent technical peer review, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing conflicts in third-party investigations|A practical, evidence-led guide to managing conflicts in third-party investigations, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing investigation closure quality|A practical, evidence-led guide to assessing investigation closure quality, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing cyber risk appetite statements|A practical, evidence-led guide to reviewing cyber risk appetite statements, covering scope, ownership, evidence, risk decisions, remediation and verification.
Managing risk indicators and escalation thresholds|A practical, evidence-led guide to managing risk indicators and escalation thresholds, covering scope, ownership, evidence, risk decisions, remediation and verification.
Assessing security control ownership transitions|A practical, evidence-led guide to assessing security control ownership transitions, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing governance evidence for auditors|A practical, evidence-led guide to reviewing governance evidence for auditors, covering scope, ownership, evidence, risk decisions, remediation and verification.
Measuring remediation sustainability over time|A practical, evidence-led guide to measuring remediation sustainability over time, covering scope, ownership, evidence, risk decisions, remediation and verification.
Reviewing security architecture for mergers|An evidence-led guide to reviewing security architecture for mergers, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing cyber risk in business acquisitions|An evidence-led guide to assessing cyber risk in business acquisitions, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing technology integration security milestones|An evidence-led guide to managing technology integration security milestones, covering scope, accountability, validation, risk decisions, remediation and governance.
Securing data migration during organisational change|An evidence-led guide to securing data migration during organisational change, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing identity consolidation after acquisition|An evidence-led guide to reviewing identity consolidation after acquisition, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing security controls in divestitures|An evidence-led guide to assessing security controls in divestitures, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing secure separation of shared services|An evidence-led guide to managing secure separation of shared services, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing transitional service agreement access|An evidence-led guide to reviewing transitional service agreement access, covering scope, accountability, validation, risk decisions, remediation and governance.
Securing business-critical carve-out environments|An evidence-led guide to securing business-critical carve-out environments, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing inherited technology vulnerabilities|An evidence-led guide to assessing inherited technology vulnerabilities, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing security during data centre migration|An evidence-led guide to managing security during data centre migration, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing application portfolio risk rationalisation|An evidence-led guide to reviewing application portfolio risk rationalisation, covering scope, accountability, validation, risk decisions, remediation and governance.
Securing legacy platform replacement programmes|An evidence-led guide to securing legacy platform replacement programmes, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing infrastructure migration rollback plans|An evidence-led guide to assessing infrastructure migration rollback plans, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing security acceptance for platform cutovers|An evidence-led guide to managing security acceptance for platform cutovers, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing enterprise network architecture principles|An evidence-led guide to reviewing enterprise network architecture principles, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing resilience of internet edge services|An evidence-led guide to assessing resilience of internet edge services, covering scope, accountability, validation, risk decisions, remediation and governance.
Securing domain name and DNS registrar changes|An evidence-led guide to securing domain name and dns registrar changes, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing public certificate transparency findings|An evidence-led guide to managing public certificate transparency findings, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing external attack surface ownership|An evidence-led guide to reviewing external attack surface ownership, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing exposed development and staging systems|An evidence-led guide to assessing exposed development and staging systems, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing unauthorised cloud resource discovery|An evidence-led guide to managing unauthorised cloud resource discovery, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing security of public code repositories|An evidence-led guide to reviewing security of public code repositories, covering scope, accountability, validation, risk decisions, remediation and governance.
Securing software demonstration environments|An evidence-led guide to securing software demonstration environments, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing sandbox isolation for untrusted files|An evidence-led guide to assessing sandbox isolation for untrusted files, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing secure data exchange with regulators|An evidence-led guide to managing secure data exchange with regulators, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing secure evidence disclosure procedures|An evidence-led guide to reviewing secure evidence disclosure procedures, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing information request authenticity|An evidence-led guide to assessing information request authenticity, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing sensitive records in legal proceedings|An evidence-led guide to managing sensitive records in legal proceedings, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing litigation support technology access|An evidence-led guide to reviewing litigation support technology access, covering scope, accountability, validation, risk decisions, remediation and governance.
Securing confidential investigation workspaces|An evidence-led guide to securing confidential investigation workspaces, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing access to privileged legal documents|An evidence-led guide to assessing access to privileged legal documents, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing secure transfer to external experts|An evidence-led guide to managing secure transfer to external experts, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing disclosure logs and recipient tracking|An evidence-led guide to reviewing disclosure logs and recipient tracking, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing redaction quality before publication|An evidence-led guide to assessing redaction quality before publication, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing security risks in public disclosures|An evidence-led guide to managing security risks in public disclosures, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing customer notification accuracy after incidents|An evidence-led guide to reviewing customer notification accuracy after incidents, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing breach notification decision evidence|An evidence-led guide to assessing breach notification decision evidence, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing regulator communication approval workflows|An evidence-led guide to managing regulator communication approval workflows, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing incident facts before public statements|An evidence-led guide to reviewing incident facts before public statements, covering scope, accountability, validation, risk decisions, remediation and governance.
Securing crisis communications distribution lists|An evidence-led guide to securing crisis communications distribution lists, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing cyber event impact on safety systems|An evidence-led guide to assessing cyber event impact on safety systems, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing security for connected building systems|An evidence-led guide to managing security for connected building systems, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing building management network segmentation|An evidence-led guide to reviewing building management network segmentation, covering scope, accountability, validation, risk decisions, remediation and governance.
Securing physical security system integrations|An evidence-led guide to securing physical security system integrations, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing access control system resilience|An evidence-led guide to assessing access control system resilience, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing security of visitor management platforms|An evidence-led guide to managing security of visitor management platforms, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing alarm monitoring supplier access|An evidence-led guide to reviewing alarm monitoring supplier access, covering scope, accountability, validation, risk decisions, remediation and governance.
Securing facilities maintenance remote access|An evidence-led guide to securing facilities maintenance remote access, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing physical access audit trail quality|An evidence-led guide to assessing physical access audit trail quality, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing secure disposal of IT equipment|An evidence-led guide to reviewing secure disposal of it equipment, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing media sanitisation verification|An evidence-led guide to managing media sanitisation verification, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing data destruction service providers|An evidence-led guide to assessing data destruction service providers, covering scope, accountability, validation, risk decisions, remediation and governance.
Securing hardware asset return logistics|An evidence-led guide to securing hardware asset return logistics, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing equipment chain of custody|An evidence-led guide to reviewing equipment chain of custody, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing lost device response decisions|An evidence-led guide to managing lost device response decisions, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing endpoint telemetry privacy controls|An evidence-led guide to assessing endpoint telemetry privacy controls, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing employee monitoring governance|An evidence-led guide to reviewing employee monitoring governance, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing lawful security monitoring boundaries|An evidence-led guide to managing lawful security monitoring boundaries, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing security awareness programme effectiveness|An evidence-led guide to assessing security awareness programme effectiveness, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing role-based security training design|An evidence-led guide to reviewing role-based security training design, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing training completion exceptions|An evidence-led guide to managing training completion exceptions, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing security knowledge retention|An evidence-led guide to assessing security knowledge retention, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing simulation exercise measurement|An evidence-led guide to reviewing simulation exercise measurement, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing security communications during change|An evidence-led guide to managing security communications during change, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing security culture survey limitations|An evidence-led guide to assessing security culture survey limitations, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing security champions programme governance|An evidence-led guide to reviewing security champions programme governance, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing security policy exception approvals|An evidence-led guide to managing security policy exception approvals, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing policy control mapping quality|An evidence-led guide to assessing policy control mapping quality, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing control framework crosswalks|An evidence-led guide to reviewing control framework crosswalks, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing overlapping compliance obligations|An evidence-led guide to managing overlapping compliance obligations, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing evidence reuse across assurance reviews|An evidence-led guide to assessing evidence reuse across assurance reviews, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing audit finding root cause quality|An evidence-led guide to reviewing audit finding root cause quality, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing repeat audit observations|An evidence-led guide to managing repeat audit observations, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing corrective action effectiveness|An evidence-led guide to assessing corrective action effectiveness, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing internal audit technology dependencies|An evidence-led guide to reviewing internal audit technology dependencies, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing independent assurance provider access|An evidence-led guide to managing independent assurance provider access, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing security testing independence|An evidence-led guide to assessing security testing independence, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing penetration test scope exclusions|An evidence-led guide to reviewing penetration test scope exclusions, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing remediation after penetration testing|An evidence-led guide to managing remediation after penetration testing, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing red team rules of engagement|An evidence-led guide to assessing red team rules of engagement, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing purple team exercise outcomes|An evidence-led guide to reviewing purple team exercise outcomes, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing vulnerability scanning coverage gaps|An evidence-led guide to managing vulnerability scanning coverage gaps, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing authenticated scanning credentials|An evidence-led guide to assessing authenticated scanning credentials, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing security testing in cloud environments|An evidence-led guide to reviewing security testing in cloud environments, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing test data confidentiality|An evidence-led guide to managing test data confidentiality, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing application security test coverage|An evidence-led guide to assessing application security test coverage, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing secure code review sampling|An evidence-led guide to reviewing secure code review sampling, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing threat modelling workshop outcomes|An evidence-led guide to managing threat modelling workshop outcomes, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing security design review turnaround|An evidence-led guide to assessing security design review turnaround, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing security architecture waiver renewals|An evidence-led guide to reviewing security architecture waiver renewals, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing security requirements traceability|An evidence-led guide to managing security requirements traceability, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing security acceptance criteria|An evidence-led guide to assessing security acceptance criteria, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing system go-live security readiness|An evidence-led guide to reviewing system go-live security readiness, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing post-launch security stabilisation|An evidence-led guide to managing post-launch security stabilisation, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing operational handover completeness|An evidence-led guide to assessing operational handover completeness, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing security support model maturity|An evidence-led guide to reviewing security support model maturity, covering scope, accountability, validation, risk decisions, remediation and governance.
Managing security knowledge transfer to operations|An evidence-led guide to managing security knowledge transfer to operations, covering scope, accountability, validation, risk decisions, remediation and governance.
Assessing runbook accuracy during incidents|An evidence-led guide to assessing runbook accuracy during incidents, covering scope, accountability, validation, risk decisions, remediation and governance.
Reviewing operational security maintenance windows|An evidence-led guide to reviewing operational security maintenance windows, covering scope, accountability, validation, risk decisions, remediation and governance.
`.trim().split('\n').map((line) => line.split('|'));

export const library = new Map(collections.map((group) => [group.slug,
  angles[group.slug].split('|').flatMap((angle, angleIndex) => scenarios.map(([scenario, risk], scenarioIndex) => {
    const [heading, action] = lenses[(angleIndex + scenarioIndex) % lenses.length];
    if (group.slug === 'news' && angleIndex === 0 && scenarioIndex === 0) return newsFirstArticle;
    if (group.slug === 'news' && angleIndex === 0 && scenarioIndex === 1) return newsSecondArticle;
    if (group.slug === 'news' && angleIndex === 0 && scenarioIndex === 2) return newsThirdArticle;
    if (group.slug === 'news' && angleIndex === 0 && scenarioIndex === 3) return newsFourthArticle;
    if (group.slug === 'news' && angleIndex === 0 && scenarioIndex === 4) return newsFifthArticle;
    if (group.slug === 'news' && angleIndex === 0 && scenarioIndex === 5) return newsSixthArticle;
    if (group.slug === 'news' && angleIndex === 0 && scenarioIndex === 6) return newsSeventhArticle;
    if (group.slug === 'news' && angleIndex === 0 && scenarioIndex === 7) return newsEighthArticle;
    if (group.slug === 'news' && angleIndex === 0 && scenarioIndex === 8) return newsNinthArticle;
    if (group.slug === 'news' && angleIndex === 0 && scenarioIndex === 9) return newsTenthArticle;
    if (group.slug === 'private-investigator' && angleIndex === 0 && scenarioIndex < privateInvestigatorFirstFiveArticles.length) return privateInvestigatorFirstFiveArticles[scenarioIndex];
    const privateInvestigatorPosition = angleIndex * scenarios.length + scenarioIndex;
    if (group.slug === 'private-investigator' && privateInvestigatorPosition >= 5 && privateInvestigatorPosition < 105) return privateInvestigatorArticlesSixToOneHundredFive[privateInvestigatorPosition - 5];
    if (group.slug === 'private-investigator' && privateInvestigatorPosition >= 105 && privateInvestigatorPosition < 205) return privateInvestigatorArticlesOneHundredSixToTwoHundredFive[privateInvestigatorPosition - 105];
    if (group.slug === 'private-investigator' && privateInvestigatorPosition >= 205 && privateInvestigatorPosition < 305) return privateInvestigatorArticlesTwoHundredSixToThreeHundredFive[privateInvestigatorPosition - 205];
    if (group.slug === 'private-investigator' && privateInvestigatorPosition >= 305 && privateInvestigatorPosition < 405) return privateInvestigatorArticlesThreeHundredSixToFourHundredFive[privateInvestigatorPosition - 305];
    if (group.slug === 'private-investigator' && privateInvestigatorPosition >= 405 && privateInvestigatorPosition < 505) return privateInvestigatorArticlesFourHundredSixToFiveHundredFive[privateInvestigatorPosition - 405];
    const firstStep = guidance[group.slug].trim().split('\n')[angleIndex];
    const title = `${angle} for ${scenario.toLowerCase()}`;
    return { slug: slugify(title), title, summary: `A practical look at ${risk} when ${scenario.toLowerCase()} need to make an informed decision.`, description: `${angle} guidance for ${scenario.toLowerCase()}, with practical steps for ownership, authorisation, risk decisions and follow-through.`, topic: angle, publishedAt: '2026-12-02', featured: group.slug === 'hire-a-hacker' && angleIndex === 0 && scenarioIndex < 3, kind: group.name, sections: [
      ['The issue to address', `For ${scenario.toLowerCase()}, this topic needs to account for ${risk}. ${firstStep}`],
      [heading, action],
      ['How we can assist', `${group.approach} For this engagement, ask your internal owner to identify how ${risk} could affect what we are allowed to review.`],
      ['Why choose us', `We agree the boundaries up front, work from evidence and explain where certainty ends. What you can expect: ${group.outcome}`],
    ] };
  }))]));


function cryptoLongFormArticle(item, index) {
  const parts = item.title.split(' for ');
  const subject = parts[0];
  const audience = parts.slice(1).join(' for ') || 'investigative teams';
  const context = item.summary;
  const sections = [
    ['Define the investigative question', `A reliable review of ${subject.toLowerCase()} starts with a question that can be answered from identified records. For ${audience}, define the event, relevant period, asset or service, decision-maker and intended use of the findings. Avoid a broad instruction to “trace everything”. A useful question might ask whether a supplied transaction reference appears on a specified network, whether a provider statement reconciles with an on-chain event, or which records are still missing. Do not build the question around an assumed suspect or a predetermined conclusion. Record the authorised scope, exclusions and approval contact before collecting material. If the question changes, document who approved the change and why it is proportionate.`],
    ['Preserve original records', `Keep original exports, statements, emails, messages and screenshots unchanged. Make working copies for highlighting or comparison, and record the source, collection date, collector, file name, format and any conversion. A screenshot can show what an account holder saw, but it may omit context available in a complete provider export. Label client-supplied material as client-supplied until independently checked. Maintain a register that links each finding to its source record. Never request a seed phrase, private key, password, recovery code or one-time authentication code. Those secrets are not investigative evidence and exposing them can put funds and accounts at immediate risk. Use approved storage, restrict access and record every transfer of custody.`],
    ['Understand the limits of blockchain records', `A public blockchain may show that a transaction was included in a network history and expose fields such as a transaction identifier, block reference, timestamp, address, asset amount and network fee. The available fields differ by protocol and asset. A ledger does not, by itself, establish the legal identity of an address controller, the purpose of a payment, the relationship between two parties or whether a person acted dishonestly. Treat chain data as a technical record of protocol activity. Treat statements about people, ownership, intent and criminal conduct as separate claims requiring independent corroboration. Record the network name every time a transaction identifier is cited; identifiers from different networks must not be treated as interchangeable.`],
    ['Create a reproducible transaction chronology', `Build a table with the network, transaction identifier, block or confirmation reference, timestamp, input and output roles, asset, amount and fee where those fields are available. Retain the timestamp exactly as supplied by the source and add a separate normalised time for comparison. Identify whether a time came from a block, exchange statement, device display or witness account. Do not silently convert time zones, round amounts or combine assets with different denominations. If a fiat valuation is useful, record the pricing source, quote currency and valuation time and label the result an estimate. A chronology should let another reviewer repeat the lookup and understand why two events were treated as related.`],
    ['Separate observations from attribution', `Use wording that matches the evidence. “The transaction output was sent to address X” may be a supported observation. “Address X belongs to a named person” is an attribution claim that needs additional evidence. A wallet label, explorer annotation or commercial analytics tag can be a lead, but record its source, date and confidence rather than presenting it as proof. Do not infer identity or intent from transaction proximity alone. Consider whether an address is custodial, shared, generated for a one-time deposit or controlled through a service. Where the evidence does not establish control, say so directly and identify what independent records could help resolve the question.`],
    ['Reconcile exchange and custodian records', `Where an exchange or custodian is involved, compare public network data with records the account holder is authorised to obtain. Relevant material may include deposit and withdrawal histories, internal reference numbers, account statements, fee entries, status messages and provider correspondence. An internal withdrawal request can occur before a network transaction is broadcast or confirmed. A provider may batch withdrawals or use omnibus addresses, so a displayed address does not necessarily represent a unique personal wallet. Record differences between provider and network timestamps, and do not assume that a matching amount proves a match. Ask the provider or qualified adviser what further records can lawfully be requested.`],
    ['Test alternative explanations and record gaps', `A careful investigation actively tests competing explanations. A transfer may be delayed, replaced, batched, bridged, routed through a service or displayed differently by separate providers. Similar amounts are not enough to prove that two records describe the same movement. Maintain a discrepancy log with the issue, records compared, plausible explanations, current status and next action. Identify missing periods, unavailable provider records and uncertainty about the asset or network. If the evidence cannot resolve a point, classify it as unresolved. This is a meaningful finding: it tells the client what is known, what is not known and what further material would be needed.`],
    ['Keep the work lawful and proportionate', `Collect only material relevant to the agreed question that the client is entitled to provide or obtain. Public availability does not remove privacy, contractual or legal duties. Do not access another person's exchange account, email, device or wallet without appropriate authority; do not impersonate a provider, bypass account controls or pressure an intermediary to disclose restricted information. Requests should be made by the account holder or through an authorised legal process. Limit circulation of personal information, use approved transfer channels and agree retention periods. If the matter may involve litigation, law enforcement, regulatory reporting or cross-border disclosure, obtain advice from a qualified professional before expanding the work.`],
    ['Prepare a report that can be checked', `State the scope, methods, sources, date range, assumptions, limitations and findings. Include network names and transaction identifiers so another reviewer can locate the public records. Distinguish direct observations, client statements, third-party records and analytical hypotheses. Explain tools and material transformations without treating a proprietary score as proof. A useful report contains an executive summary, chronology, evidence register, discrepancy log, unresolved questions and proposed next steps. Keep sensitive source records in a restricted appendix or controlled repository. The reader should be able to understand both what the review established and what it did not establish.`],
    ['Set realistic recovery expectations', `Tracing and recovery are different activities. A transaction history may help describe where value moved, but it does not reverse a confirmed blockchain transfer. Recovery can depend on whether assets remain with an intermediary, the provider's procedures, jurisdiction, available legal authority and the quality of supporting evidence. No investigator can guarantee that funds will be returned or that an address controller will be identified. Be alert to follow-on recovery scams: guaranteed outcomes, advance fees, requests for wallet credentials and demands for additional cryptocurrency are serious warning signs. Verify any professional independently and preserve unsolicited communications as potential evidence.`],
    ['Turn findings into practical next steps', `Link each recommendation to a finding and to an action the client is authorised to take. Possible steps include obtaining a complete provider statement, preserving original communications, correcting an inaccurate transaction reference, asking counsel about a formal records request or reporting suspected fraud through an appropriate institution. Assign an owner and deadline, state what information is still needed and avoid unnecessary public disclosure of addresses or personal details. If new material changes an interpretation, update the chronology while retaining the earlier version and its audit trail. A careful handover is more valuable than an expansive theory that cannot be tested.`],
    ['Practical checklist for the case owner', `Before closing the review of ${subject.toLowerCase()}, confirm that the question and authorised scope are documented; original files are preserved; every transaction reference includes its network; source timestamps remain available; and observations are separated from attribution. Check that gaps, alternative explanations, methods and limitations appear in the report. Confirm that no credentials were requested or stored, personal information is shared only with authorised recipients, and each proposed next step has an accountable owner. For ${audience}, the evidence should be sufficient to support a proportionate decision, not a promise of identity attribution or recovery.`]
  ];
  const variations = [
    `For ${audience}, the practical test is whether a second reviewer can follow the record trail without relying on undocumented judgment. Each important statement should point to a source, and each source should have a known origin and collection date. Where that cannot be done, qualify the statement and explain the limitation.`,
    `The review should also ask what evidence would contradict the current explanation. Looking only for material that supports an initial suspicion creates confirmation bias. Compare the expected sequence with the records actually available, identify missing intervals and keep alternative explanations visible until the evidence reasonably narrows them.`,
    `A controlled evidence register reduces confusion when several people contribute. Record who supplied each item, which version is authoritative, where the original is held and who may access it. Do not let working annotations overwrite the original record or become detached from the source they describe.`,
    `When a third party holds relevant material, distinguish a request the account holder can make from one that requires legal authority. Keep the request and response, note stated retention limits and time zones, and do not describe a provider as confirming a fact it has not addressed.`
  ];
  const enriched = sections.map(([heading, paragraph], i) => [heading, [paragraph, variations[(index+i)%variations.length]]]);
  enriched.push(['Questions to resolve before relying on the findings', [
    `Does each transaction reference identify the correct network and asset? Is the timestamp a network time, a provider event time or a user-interface display? Is the amount gross or net of fees? Does a provider record describe an internal ledger event or an on-chain transfer? These distinctions can change how a chronology should be read. For ${audience}, write down the answer or mark the point as unresolved rather than silently assuming equivalence.`,
    `Does the material support only a movement of value, or does it also support a conclusion about control, identity or intent? What independent source would corroborate that conclusion? Could a custodial service, shared address, batching process or cross-network bridge explain the observed pattern? Record the alternatives considered and why any were accepted or rejected.`
  ]]);
  const description = `An evidence-led guide to ${subject.toLowerCase()} for ${audience}, with practical steps for lawful record handling, transaction analysis, attribution limits and reporting.`;
  return { ...item, summary: description, sections: enriched };
}

const cryptoFirstHundred = library.get('crypto-investigations').slice(0, 100).map(cryptoLongFormArticle);
library.set('crypto-investigations', [...cryptoFirstHundred, ...library.get('crypto-investigations').slice(100)]);

const cryptoSecondHundred = library.get('crypto-investigations').slice(100, 200).map((item, index) => {
  const article = cryptoLongFormArticle(item, index + 100);
  const title = item.title.toLowerCase();
  const audience = item.title.split(' for ').slice(1).join(' for ') || 'investigative teams';
  const focusedSections = [
    ['Scope and authority for this review', `Before reviewing ${title}, identify the person or organisation authorising the work, the records they are entitled to provide and any third-party systems that are outside scope. Record the relevant date range and the purpose of the review. A request to investigate a concern does not itself confer authority to enter an account, obtain restricted provider data or access a wallet. If the authority is unclear, pause collection and ask the client to resolve it through the appropriate account holder, provider or qualified adviser.`],
    ['Build a source-to-finding map', `Create a simple map connecting each important conclusion to the record that supports it. Include the source owner, original file or reference, date received, verification status and any transformation applied. For ${audience}, this map makes it easier to distinguish a direct network observation from a statement supplied by a customer, an exchange export or an interpretation made during analysis. If a source cannot be checked, label it accordingly and do not let it silently become the foundation for a stronger claim.`],
    ['Check consistency before drawing conclusions', `Compare identifiers, network names, asset units, timestamps and amounts across the available records. Small differences may reflect fees, rounding, local time display, internal provider processing or an entirely separate event. Preserve the raw values and document any normalisation in a separate field. Where two records cannot be reconciled, record the discrepancy and the evidence needed to resolve it. Consistency checks should make the analysis repeatable, not create an appearance of certainty that the source material does not support.`],
    ['Document decisions and unresolved points', `For every material decision, note who made it, when it was made, what evidence was available and whether the decision was provisional. Maintain an open-questions list for missing statements, unclear custody, uncertain attribution and records that may be held by a third party. Assign each question an owner and a proportionate next action. A well-documented unresolved issue is more useful than a confident answer based on an assumption.`]
  ];
  article.sections = [...article.sections, ...focusedSections];
  article.description = article.summary;
  article.publishedAt = item.publishedAt || '2026-12-02';
  article.featured = index < 5;
  return article;
});
library.set('crypto-investigations', [
  ...library.get('crypto-investigations').slice(0, 100),
  ...cryptoSecondHundred,
  ...library.get('crypto-investigations').slice(200)
]);


const cryptoThirdHundred = library.get('crypto-investigations').slice(200, 300).map((item, index) => {
  const article = cryptoLongFormArticle(item, index + 200);
  const subject = item.title.split(' for ')[0].toLowerCase();
  const audience = item.title.split(' for ').slice(1).join(' for ') || 'case owners';
  const caseSections = [
    ['Establish the record baseline', `For ${subject}, first establish what records should exist, who holds them and which period they cover. Make an inventory before interpreting individual entries. Include the source system, account or wallet context where lawfully available, export date, time zone and any known retention limits. For ${audience}, this baseline helps reveal whether the file set is complete enough to support the question being asked. An empty period is not automatically evidence that no activity occurred; it may indicate an incomplete export, a retention gap or a different record source.`],
    ['Validate identifiers and data formats', `Check that transaction references, network names, asset tickers, decimal precision and account references have been transcribed correctly. Preserve the original value exactly as received, then use a separate normalised field for sorting or comparison. Do not assume that an identical ticker always identifies the same token or that a shortened address is sufficient to identify a destination. Note the explorer or provider used for each verification and the date you checked it. If a source has changed or become unavailable, retain the earlier capture and record that limitation.`],
    ['Consider custody and service-provider roles', `Determine whether the records describe a self-hosted wallet, an exchange account, a payment processor, a broker, a custodian or another intermediary. These arrangements can create separate internal and public-ledger events. A provider may allocate a deposit to an account after a transaction is confirmed, while a withdrawal may be queued or batched before it appears on-chain. Explain which event each record represents. Do not treat an address label or service cluster as proof that a particular customer controlled every address associated with it.`],
    ['Record confidence without overstating it', `Use clear categories such as directly observed, supported by a supplied record, corroborated by an independent source, provisional or unresolved. Explain the reason for the category and what could change it. Avoid invented numerical confidence scores unless a documented and validated method supports them. A concise explanation of evidence strength is more transparent than a precise-looking score whose meaning the reader cannot reproduce. For ${audience}, the report should make it possible to distinguish a verified transaction event from a hypothesis about who initiated it.`],
    ['Plan a controlled review handover', `At handover, provide the scope, evidence register, chronology, discrepancy log, report version and list of outstanding questions. Identify restricted records and the person responsible for access decisions. Explain any retention or deletion date that applies to working copies. The receiving team should know which conclusions are safe to rely on, which require further corroboration and which actions need legal or provider involvement. Record acknowledgement of receipt so that responsibility for the next step is clear.`]
  ];
  article.sections = [...article.sections, ...caseSections];
  article.description = article.summary;
  article.publishedAt = item.publishedAt || '2026-12-02';
  article.featured = index < 5;
  return article;
});
library.set('crypto-investigations', [
  ...library.get('crypto-investigations').slice(0, 200),
  ...cryptoThirdHundred,
  ...library.get('crypto-investigations').slice(300)
]);


const cryptoFourthHundred = library.get('crypto-investigations').slice(300, 400).map((item, index) => {
  const article = cryptoLongFormArticle(item, index + 300);
  const subject = item.title.split(' for ')[0].toLowerCase();
  const audience = item.title.split(' for ').slice(1).join(' for ') || 'case owners';
  const batchFourSections = [
    ['Define cross-chain boundaries', `When ${subject} involves more than one blockchain, treat each network as a separate evidence environment before attempting to connect activity. Record the network, native asset, token contract where applicable, transaction identifier and the exact event being discussed. A bridge deposit, validator action, relayer event and destination-chain credit may be related, but they are not interchangeable records. Build a timeline that shows the source-chain event, the bridge or service process and the destination-chain event, while marking any missing link. Do not infer that two transfers belong to the same person merely because their amounts or timing are similar. For ${audience}, a clear boundary prevents a plausible technical connection from becoming an unsupported identity claim.`],
    ['Reconcile amounts, fees and valuation', `Keep the amount transferred, network fee, service fee, token quantity and fiat valuation in separate fields. Record the asset and unit for every figure, including decimal precision and the valuation timestamp. A displayed fiat estimate may depend on the price source, market, timezone and conversion method used by a platform. It should not be presented as the amount received by a person unless the underlying records support that conclusion. Where records disagree, preserve both values, identify their sources and explain whether the difference could result from fees, rounding, exchange rates, batching or timing. Never silently overwrite an original amount with a calculated figure. This makes later review reproducible and helps ${audience} understand which numbers are observed and which are derived.`],
    ['Structure requests to exchanges and providers', `Before contacting an exchange, custodian or other service provider, identify the lawful basis, authorised requester, relevant account or identifier, date range and specific records sought. Requests should be narrow enough to be actionable and broad enough to capture the relevant event sequence. Depending on the provider and applicable law, useful records may include account registration details, login history, deposit and withdrawal ledgers, order history, internal transfer records and correspondence. Do not assume that a public blockchain address maps directly to a customer account. Preserve the request, proof of authority, delivery method, response and any stated limitations. If a provider cannot locate records, document the exact search scope rather than treating the response as proof that the activity did not occur.`],
    ['Separate automated alerts from evidence', `Blockchain analytics platforms and monitoring systems can help prioritise review, but an alert is a lead rather than a final finding. Record the product, version or report date, rule or threshold that generated the alert and the underlying transactions it references. Check whether the alert depends on attribution labels, clustering assumptions, exposure thresholds or third-party data. Seek independent corroboration where a conclusion could materially affect a person or organisation. Explain false-positive risks, indirect exposure and the limits of attribution. A useful report distinguishes the platform output from the analyst's interpretation and from facts independently established by source records. This distinction protects ${audience} from relying on a risk label as if it were proof of conduct or identity.`],
    ['Turn findings into proportionate decisions', `A sound investigation should connect each proposed action to a stated objective and an identified evidence basis. Separate urgent preservation steps from decisions that restrict access, accuse a person or disclose sensitive information. Identify who has authority to approve each step, what additional corroboration is required and when the decision should be reviewed. Where uncertainty remains, state it plainly and choose a reversible, proportionate response where possible. Include alternative explanations and the evidence that would support or weaken them. The final record should let another reviewer trace the path from source material to observation, interpretation and recommendation without having to rely on undocumented assumptions. For ${audience}, this creates an accountable handover and a defensible basis for the next decision.`]
  ];
  article.sections = [...article.sections, ...batchFourSections];
  article.description = article.summary;
  article.publishedAt = item.publishedAt || '2026-12-02';
  article.featured = index < 5;
  return article;
});
library.set('crypto-investigations', [
  ...library.get('crypto-investigations').slice(0, 300),
  ...cryptoFourthHundred,
  ...library.get('crypto-investigations').slice(400)
]);


// Apply consistent, unique editorial metadata to every generated collection record.
for (const [collectionSlug, items] of library) {
  const group = collections.find((entry) => entry.slug === collectionSlug);
  items.forEach((item, index) => {
    item.kind = item.kind || group?.name || collectionSlug;
    item.topic = item.topic || item.title;
    item.summary = item.summary || `${item.title}: practical guidance, decision points and next steps for ${group?.name || collectionSlug}.`;
    item.description = `${item.title} — ${item.summary} Learn the scope, evidence, responsibilities and practical next steps.`.slice(0, 300);
    item.publishedAt = item.publishedAt || '2026-12-02';
    item.featured = index < 3;
  });
}


// First five Hire A Hacker guides: dedicated long-form, audience-specific editorial.
const hireAFirstFive = [
  {
    audience: 'small businesses', focus: 'limited response capacity and a single point of contact',
    detail: 'A small company may have one person coordinating its website, supplier relationships, employee devices and customer support. The assessment must fit around that reality: identify a primary contact and a deputy, agree how urgent questions will be handled, and avoid creating a reporting process that assumes a full-time security department.',
    priority: 'continuity of the services that generate revenue and support customers',
    example: 'a company website, its customer login, the cloud identity tenant and the managed service provider responsible for hosting',
    risk: 'a test that interrupts a booking, sales or customer-support workflow can create immediate operational cost even when the underlying weakness is real',
    evidence: 'a current asset list, hosting and supplier agreements, named system owners, an approved test window and a short escalation contact sheet',
    outcome: 'a concise set of prioritised findings, each with a named owner, a realistic action and a verification method'
  },
  {
    audience: 'retail teams', focus: 'order records and payment-provider handoffs',
    detail: 'Retail environments often connect storefronts, inventory tools, fulfilment services, customer accounts and payment providers. These components may be operated by different organisations, and a merchant may control its own configuration without owning the provider infrastructure. The scope should map those handoffs and identify exactly which party can authorise each test.',
    priority: 'protecting checkout availability, order integrity and the confidentiality of customer information',
    example: 'the merchant-controlled storefront, staff administration portal, inventory integration and a sandbox payment workflow approved by the payment provider',
    risk: 'an uncoordinated test can disrupt checkout, generate confusing test orders or touch a third-party payment environment outside the merchant’s authority',
    evidence: 'a system ownership map, payment-provider testing instructions, fictional customer accounts, a sandbox plan and a list of operational contacts',
    outcome: 'a risk-ranked report that distinguishes merchant-controlled weaknesses from provider dependencies and assigns the right party to each action'
  },
  {
    audience: 'charities', focus: 'donor confidentiality and volunteer account access',
    detail: 'Charities may rely on a small paid team, trustees, volunteers and external fundraising platforms. Access can change frequently as people join short campaigns or leave after an event. The assessment should recognise safeguarding responsibilities, donor expectations and the need to avoid collecting personal information that is not required to test a control.',
    priority: 'maintaining donor trust while protecting fundraising, casework and volunteer systems',
    example: 'the charity-owned website, donation administration roles, volunteer collaboration space and the identity controls protecting staff accounts',
    risk: 'a broad test may expose donor records or create anxiety among volunteers if the purpose, safeguards and communication plan are not explained',
    evidence: 'data-flow notes, role definitions, account lifecycle procedures, platform contracts and an approved set of synthetic test records',
    outcome: 'a practical improvement plan that separates urgent access corrections from longer-term governance and supplier questions'
  },
  {
    audience: 'financial operations teams', focus: 'approval trails and separation of duties',
    detail: 'Financial workflows depend on clear authority, reliable audit records and separation between people who request, approve and execute sensitive changes. A technical assessment should not bypass financial controls or create live transactions. It should verify the security boundaries around authorised workflows using test records and pre-agreed scenarios.',
    priority: 'preserving the integrity of approvals, payment instructions and records used for reconciliation',
    example: 'the internal finance portal, role-based approval configuration, reporting interface and a non-production workflow using synthetic payment data',
    risk: 'an ill-defined test could trigger a real payment, alter an approval record or make an ordinary control look like a security failure',
    evidence: 'a process map, role matrix, change approvals, audit-log retention details and written confirmation that test transactions are disabled or isolated',
    outcome: 'findings mapped to control owners, with clear separation between technical defects, process weaknesses and accepted business risks'
  },
  {
    audience: 'manufacturers', focus: 'uptime constraints and segmented operational systems',
    detail: 'Manufacturing environments may combine office technology with production networks, specialist equipment and systems that have strict availability or safety requirements. A test of business IT must not be assumed to include operational technology. Asset owners and plant operations staff need to approve boundaries, and any production-system review requires a separate safety-led plan.',
    priority: 'protecting production availability, personnel safety and the integrity of operational information',
    example: 'the corporate website, office identity services, approved engineering workstations and a separately identified production environment that remains excluded unless explicitly authorised',
    risk: 'active probing of fragile or safety-related equipment can cause disruption, invalidate vendor support or affect a production process',
    evidence: 'network diagrams, asset criticality ratings, vendor restrictions, maintenance calendars, safety contacts and written exclusions for production systems',
    outcome: 'a staged assessment plan that keeps production boundaries explicit and gives engineering, IT and management separate actions'
  }
  ,
  {
    audience: 'healthcare organisations', focus: 'sensitive patient information, clinical availability and continuity of care',
    detail: 'Healthcare environments combine clinical applications, identity services, diagnostic systems, appointment platforms and suppliers that may process sensitive records. The scope must distinguish systems owned by the organisation from hosted services and connected clinical equipment. Clinical leadership, privacy staff, IT owners and the relevant supplier should agree what can be tested, when it can be tested and what must remain untouched.',
    priority: 'patient safety, continuity of care and confidentiality of health information',
    example: 'the public website, staff identity tenant, patient-facing appointment portal and a non-production clinical application populated with synthetic records',
    risk: 'an intrusive check could interrupt access to clinical information, expose sensitive patient records or affect a supplier-managed system beyond the organisation’s authority',
    evidence: 'data-flow diagrams, system-owner approvals, supplier testing terms, clinical change windows, privacy requirements and synthetic test accounts',
    outcome: 'a carefully bounded assessment plan with clinical escalation contacts, explicit data safeguards and findings assigned to the correct service owners'
  },
  {
    audience: 'schools', focus: 'safeguarding obligations, student privacy and term-time availability',
    detail: 'Schools and education providers often depend on learning platforms, student information systems, staff accounts, parent portals and specialist safeguarding tools. Access may be shared across employees, temporary staff, contractors and authorised guardians. The assessment should use synthetic student records, respect safeguarding procedures and avoid testing that could disrupt teaching, examinations or essential communications.',
    priority: 'student safeguarding, confidentiality of education records and dependable access to teaching services',
    example: 'the school-owned website, staff identity controls, a test learning-management environment and a parent portal configured with fictional family accounts',
    risk: 'poorly coordinated testing could expose student information, trigger safeguarding escalations or interrupt lessons and examination administration',
    evidence: 'system inventories, role and guardian-access matrices, safeguarding escalation procedures, supplier permissions and the academic calendar',
    outcome: 'a school-specific scope that protects student data, identifies who can approve each system and schedules checks around critical education activities'
  },
  {
    audience: 'SaaS providers', focus: 'customer tenancy boundaries, shared infrastructure and service availability',
    detail: 'A software-as-a-service provider operates a product in which customer data and permissions may share application code, infrastructure and operational tooling. Testing must establish tenant boundaries and verify that test identities cannot access another customer’s information. The provider should identify cloud and platform responsibilities, obtain any required provider approval and use dedicated test tenants populated with synthetic data.',
    priority: 'tenant isolation, protection of customer information and reliable service operation',
    example: 'the provider-owned application, dedicated test tenants, administrative control plane and approved staging environment, with cloud-provider infrastructure excluded unless separately authorised',
    risk: 'an unclear test boundary could cross tenant isolation, expose another customer’s data or trigger provider controls against shared production infrastructure',
    evidence: 'architecture and data-flow diagrams, tenant test plans, cloud-provider policies, staging parity notes, role matrices and written approval from service owners',
    outcome: 'a repeatable assessment scope that tests agreed tenant controls without crossing customer boundaries or implying authority over the underlying cloud provider'
  },
  {
    audience: 'professional practices', focus: 'client confidentiality, privileged material and matter-based access',
    detail: 'Professional practices may hold confidential client files, privileged communications, financial records and matter-specific collaboration spaces. Access often depends on engagement teams, external counsel, consultants and document-management providers. The assessment should test permissions with fictional matters and designated test users, while preserving confidentiality and keeping actual client content outside proof material.',
    priority: 'client confidentiality, integrity of matter records and controlled access to privileged information',
    example: 'the practice-owned website, staff identity platform, document-management test workspace and a fictional client portal with no live matter files',
    risk: 'testing with real client documents or uncontrolled accounts could disclose confidential material, compromise privilege or create uncertainty about who accessed a matter',
    evidence: 'matter-access policies, role assignments, supplier agreements, retention rules, written client or provider approvals where needed and synthetic document sets',
    outcome: 'a defensible report that separates technical access weaknesses from matter-governance issues and protects confidential client information throughout testing'
  },
  {
    audience: 'property managers', focus: 'tenant privacy, payment instructions and contractor account access',
    detail: 'Property managers coordinate tenant portals, maintenance contractors, building systems, rent records and payment instructions across multiple owners and service providers. The organisation may administer a platform without owning every connected building system or supplier account. Scope each property, portal and provider relationship separately, and use fictional tenant and payment records for validation.',
    priority: 'tenant privacy, accurate payment administration and continuity of essential property services',
    example: 'the management company’s website, staff identity tenant, a test resident portal and a sandbox maintenance-request workflow',
    risk: 'an uncoordinated assessment could expose tenant records, generate misleading payment changes or interfere with building systems controlled by landlords or contractors',
    evidence: 'property and platform ownership schedules, contractor permissions, payment workflow maps, role lists, building-system exclusions and approved test records',
    outcome: 'a property-by-property scope that identifies authorised systems, protects tenant information and assigns remediation to the responsible manager or supplier'
  }
];

function hireAFirstFiveArticle(item, index) {
  const profile = hireAFirstFive[index];
  const title = item.title;
  const audience = profile.audience;
  const sections = [
    ['Why a precise scope matters', [
      `A vulnerability assessment is a structured review of defined technology assets and the controls protecting them. It is not permission to explore every system connected to an organisation. For ${audience}, the useful starting point is a business question: what decision should the assessment help the organisation make? That may be whether a recently changed service has obvious weaknesses, whether access controls match current responsibilities, or whether a supplier-managed component creates an exposure that needs contractual attention. A clear question keeps the work proportionate and makes the final report easier to act on.`,
      profile.detail
    ]],
    ['Set the business objective and success criteria', [
      `Write the objective in terms that a business owner can recognise. “Assess the security of the customer portal before its next release” is more useful than “hack the network”. Define what a successful engagement will produce: an inventory of in-scope assets, verified observations, an explanation of business impact, a prioritised remediation register and, if requested, a retest plan. Decide what is outside the objective. A vulnerability assessment does not automatically include a full penetration test, source-code review, social engineering exercise, compliance certification or incident investigation. If those activities are needed, scope and authorise them separately.`,
      `Agree acceptance criteria before testing begins. For example, decide how the assessor should report an issue that is suspected but cannot be safely validated, how duplicate findings will be grouped, and what evidence is sufficient to close a remediation item. Success should not be measured by the number of vulnerabilities found. A concise report that identifies a small number of material issues and gives the organisation a reliable route to fix them can be more valuable than a large list of low-context scanner output.`
    ]],
    ['Build an asset and ownership register', [
      `List each proposed asset with its business purpose, technical owner, hosting location or provider, environment, criticality and authorisation status. Include domains, applications, APIs, cloud accounts, endpoints or network ranges only when they are relevant to the objective. Record whether the asset is production, staging, development or a supplier-operated service. A hostname appearing in a company document does not prove that the company owns the underlying infrastructure. Confirm control through contracts, provider consoles, asset registers or written statements from the responsible owner.`,
      `For this audience, the initial scope should explicitly account for ${profile.focus}. Treat ${profile.example} as examples to discuss with the asset owners, not as an assumption that every component is authorised. Identify the party who can approve testing of each item. If an asset is jointly managed, hosted by a supplier or connected to a partner service, record the approval needed from that party before including it.`
    ]],
    ['Separate owned systems from third-party services', [
      `Modern organisations depend on hosting companies, cloud platforms, payment processors, software vendors and managed service providers. A contract for a service rarely grants unlimited permission to test the provider’s wider infrastructure. Identify the customer-controlled configuration and the provider-controlled components, then review the provider’s published testing policy and contract terms. Obtain explicit written approval where required. If approval is not available, exclude the third-party system and document the dependency as a limitation or a separate assurance question.`,
      `Do not test another tenant, shared platform, supplier portal or external address merely because it appears in a trace, configuration file or network diagram. Do not assume that a supplier’s verbal reassurance replaces written authority. Where a vendor offers its own assurance report or testing programme, record the report date, scope and exclusions, and decide whether it addresses the organisation’s actual concern.`
    ]],
    ['Record assumptions and exclusions', [
      `Write down assumptions that could affect the meaning of the results: whether a system is production or test, whether an address is managed by the organisation, which provider operates a component, and whether a control is shared with another party. An assumption is not an approval. If an owner cannot confirm a fact, mark it as unverified and keep the related asset outside active testing until the authority and operational impact are clear. This prevents an incomplete inventory from quietly becoming an expanded scope.`,
      `For ${audience}, explicitly record the limits created by ${profile.focus}. Note any asset that depends on an external provider, any information that must not be accessed, and any time when testing would be inappropriate. These exclusions should appear in the rules of engagement and in the final report, so readers understand both the boundaries that protected the organisation and the questions that remain for a later review.`
    ]],
    ['Define permitted methods and prohibited activity', [
      `The rules of engagement should state the techniques permitted, the systems on which they may be used, and the evidence that may be collected. They should also list prohibited actions. A safe assessment normally avoids destructive testing, denial-of-service activity, persistence, covert access, data extraction beyond agreed proof, password spraying against real users and attempts to access unrelated accounts. If authenticated testing is required, use dedicated test identities with limited privileges and an agreed expiry date. Never use employee passwords or personal accounts as convenient test material.`,
      `Agree how the assessor will demonstrate a finding without exposing sensitive information. A minimal proof may be enough to establish that a control is missing; downloading a database or opening real customer records is not an acceptable substitute for careful validation. Where a weakness could expose confidential data, stop at the least intrusive evidence that supports the conclusion and notify the named contact through the agreed channel.`
    ]],
    ['Protect availability and choose a safe test window', [
      `Identify business-critical periods, maintenance freezes, release dates, seasonal peaks and dependencies that cannot tolerate interruption. Agree a test window with a start time, end time, time zone and named person who can pause the work. Define how the assessor should behave if an application slows down, an alert is triggered, a supplier raises a concern or an unexpected system appears in scope. A stop request must be clear, immediate and respected. The organisation should not need to debate commercial consequences while an operational issue is unfolding.`,
      `The test window should include enough time for the owner to observe normal service and respond to questions. Consider whether monitoring teams, help desks and suppliers need advance notice or a controlled notification. Avoid giving unnecessary detail to people who do not need it, but do not create an undisclosed exercise that causes responders to mistake authorised activity for a real incident. Record the agreed notification plan and the person responsible for communicating any change.`
    ]],
    ['Prepare test data and access safely', [
      `Use synthetic records wherever possible. Create test accounts that represent the roles being assessed without containing real personal information, live payment details or confidential business material. Give each account the minimum access needed for the agreed checks and record who approved it. Store credentials in an approved secret-sharing mechanism, never in ordinary email or a public issue tracker. Agree how credentials will be rotated or disabled when the engagement ends. If production access is unavoidable, document the reason, restrictions and additional safeguards before it is used.`,
      `Decide how evidence will be captured, encrypted, transferred, retained and deleted. Screenshots, request samples, configuration exports and logs can contain personal data or security-sensitive details. Define who may see the raw evidence and what may appear in the final report. Keep a record of transfers and do not place confidential evidence in public repositories, shared demonstration environments or unapproved collaboration tools.`
    ]],
    ['Agree communication, escalation and stop conditions', [
      `Name one accountable business contact and one technical contact, with deputies for absence. Provide an approved channel for routine questions and a separate urgent route for suspected impact. Set expectations for response times during the test window. The assessor should know who can approve a scope change, who can authorise a pause and who receives an urgent notification. A project manager who cannot make technical or operational decisions should not be the only escalation contact.`,
      `Write stop conditions in observable terms. Examples include unexpected service degradation, contact with data outside the agreed test set, discovery of a system not listed in the scope, a third-party objection or uncertainty about ownership. State what the assessor should do immediately, what evidence may safely be retained and who decides whether work can resume. Restarting after a pause should require an explicit confirmation, not an assumption that silence means approval.`
    ]],
    ['Understand the assessment approach and its limits', [
      `A vulnerability assessment may combine asset discovery within the authorised range, configuration review, version and patch checks, controlled validation and manual analysis of relevant application or infrastructure controls. Automated tools can identify patterns efficiently, but they can also produce false positives, miss business-logic weaknesses and misinterpret unusual configurations. Manual review adds context but is still bounded by the agreed access, time and methods. Ask the assessor to explain which checks were performed, which were not possible and why.`,
      `The final report should distinguish confirmed findings from indicators that need further validation. It should identify the affected asset, evidence, conditions required to reproduce the issue, likely impact and recommended fix. It should not claim that a system is completely secure because no issue was found during a limited review. A point-in-time assessment is a sample of exposure under defined conditions, not a guarantee against future attacks or undiscovered weaknesses.`
    ]],
    ['Prioritise findings by business risk', [
      `Severity labels are useful for triage, but they are not a substitute for business context. Consider exploitability, exposure, privileges required, affected information, operational consequence, compensating controls and the likelihood that the weakness is reachable in the organisation’s actual environment. A technically serious issue on an isolated test service may need a different response from a moderate weakness on a public-facing system used by customers. Ask the assessor to explain the rationale and assumptions behind each rating.`,
      `Turn the report into an action register. Each item should have an owner, target date, proposed treatment, dependency and closure evidence. Separate urgent containment from permanent remediation and accepted risk. If a fix depends on a supplier, assign an internal owner to manage the request rather than leaving the item in an unowned queue. Record who can formally accept residual risk and when that decision must be reviewed.`
    ]],
    ['Coordinate remediation without losing evidence', [
      `Do not edit the original assessment evidence when preparing a fix. Keep the report version, relevant logs and supporting records in a controlled location. For each change, record what was changed, who approved it, when it was deployed and which environment was affected. If a configuration adjustment is made under time pressure, preserve the change record and arrange a later review. Remediation should address the underlying cause where practical, not only suppress the symptom that made a scanner alert disappear.`,
      `Where a weakness cannot be fixed immediately, document the reason, interim safeguards, accountable risk owner and expiry date. An exception should not become permanent merely because a ticket remains open. Review whether the exposure has changed, whether the compensating control is operating and whether a planned supplier or platform change offers a durable solution. Revisit accepted risks when the service, threat environment or business impact changes.`
    ]],
    ['Plan an independent retest', [
      `A retest should verify the specific remediation claims rather than repeat the original engagement without a plan. Identify the findings to revisit, the relevant assets, the version or configuration changed and the evidence that would demonstrate closure. Confirm that the original authorisation still applies and that the test window and third-party approvals remain valid. If the system has materially changed, update the scope before testing. A retest may confirm that a particular weakness is no longer observable under the agreed conditions; it cannot certify that no related or unrelated weakness remains.`,
      `Record outcomes as fixed, partially fixed, not fixed, unable to verify or no longer applicable, with a short explanation. Preserve the link to the original finding so management can see the history. If the fix introduces a new issue or exposes a dependency, create a separate finding rather than hiding it in a closure note. Close the work only when the evidence, owner and residual risk are clear.`
    ]],
    ['What a useful final report should contain', [
      `Request an executive summary, scope and exclusions, dates and methods, affected assets, findings with evidence, risk rationale, remediation guidance and limitations. Include a short description of what could not be tested and why. The report should be understandable to both technical staff and decision-makers: technical detail must be sufficient to support a fix, while the summary should explain business consequence without sensational language. Ask for a readout meeting so owners can clarify priorities and agree the next actions.`,
      `For ${audience}, the report should specifically address ${profile.priority}. It should identify whether any issue affects that priority, what evidence supports the conclusion and what remains uncertain. A finding should never be inflated to make the engagement appear more valuable, and a limitation should never be hidden to make the result look cleaner. Honest qualification is a sign of a useful assessment.`
    ]],
    ['Practical checklist before signing off', [
      `Before work begins, confirm the objective, asset inventory, ownership evidence, written approvals, exclusions, permitted methods, test identities, data handling rules, window, escalation contacts and stop conditions. Confirm who can approve changes and how a scope amendment is recorded. Make sure the assessor understands which environments are critical and which third-party services must remain untouched. If any answer is unclear, pause and resolve it rather than relying on an informal assumption.`,
      `At closure, confirm that temporary accounts are disabled, credentials are rotated where required, evidence has been transferred through the approved channel, and retention or deletion responsibilities are documented. Make sure every finding has an owner and a next action. The engagement is complete when the organisation understands what was examined, what was not examined, what the evidence supports and who is responsible for the remaining decisions.`
    ]],
    ['Tailoring the scope to the organisation', [
      `A proportionate assessment should reflect the organisation’s actual size, dependencies and ability to respond. A small team may need a tightly focused first engagement and a later review of additional systems. A complex environment may need separate work packages for public applications, identity services and internal infrastructure. The scope should be broad enough to answer the stated question but narrow enough to keep authorisation, safety and remediation manageable. Revisit it whenever ownership, architecture or business priorities change.`,
      `${profile.detail} The assessment should not assume that the organisation has unlimited staff, uninterrupted maintenance windows or a dedicated security operations function. Agree a realistic pace, make responsibilities explicit and ensure that the findings can be acted on with the resources available.`
    ]],
    ['Next steps for the service owner', [
      `The next useful step is to nominate the person accountable for the assessment and ask each proposed asset owner to confirm control, purpose and approval requirements. Collect the minimum documentation needed to map the environment, then hold a short scoping meeting to agree objectives, exclusions, timing and communications. Do not send passwords, private keys, recovery phrases or unrestricted customer data as part of the initial enquiry. The assessor should explain how any necessary test access and evidence will be handled before those materials are shared.`,
      `A well-scoped engagement gives ${audience} a defensible basis for improving security without confusing technical testing with unrestricted access. It makes the limits visible, protects the people and services affected by the work, and turns findings into accountable decisions. The value lies not in dramatic claims, but in a clear record of what was authorised, what was observed and what should happen next.`
    ]]
  ];
  const summary = `A practical guide to scoping an authorised vulnerability assessment for ${audience}, covering asset ownership, safe testing boundaries, evidence handling, business continuity and remediation priorities.`;
  const publishableSections = sections.filter(([heading]) => !['Why a precise scope matters', 'Agree communication, escalation and stop conditions', 'Understand the assessment approach and its limits', 'Coordinate remediation without losing evidence', 'Practical checklist before signing off', 'Tailoring the scope to the organisation', 'Next steps for the service owner'].includes(heading));
  return { ...item, summary, description: `Learn how ${audience} can scope an authorised vulnerability assessment, protect ${profile.priority}, confirm ownership and turn verified findings into manageable remediation actions.`, sections: publishableSections };
}
library.set('hire-a-hacker', library.get('hire-a-hacker').map((item, index) => index < hireAFirstFive.length ? hireAFirstFiveArticle(item, index) : item));


const cryptoFifthHundred = library.get('crypto-investigations').slice(400, 500).map((item, index) => {
  const article = cryptoLongFormArticle(item, index + 400);
  const subject = item.title.split(' for ')[0].toLowerCase();
  const audience = item.title.split(' for ').slice(1).join(' for ') || 'case owners';
  const batchFiveSections = [
    ['Preserve volatile digital records', `For ${subject}, identify records that may change or disappear before beginning detailed interpretation. Capture the source, access date and time, timezone, account or transaction context and collection method. Retain the original export or capture without editing it; perform filtering and annotation on working copies. Note when a source is dynamic and may later change. Do not bypass access controls or collect material outside the approved scope. This gives ${audience} a clear record of what was available at the time of review.`],
    ['Build a reproducible transaction chronology', `A chronology should distinguish event time, record-creation time, collection time and the time zone used by each source. Blockchain timestamps, exchange ledger entries, email headers and analyst notes may describe different moments. Preserve original timestamps and add a normalised comparison field only when the conversion method is documented. Account for clock drift, delayed posting, batching and confirmation time. Link every entry to its source record and transaction identifier. If records conflict, show the discrepancy and explain what further evidence could resolve it. A reproducible chronology helps ${audience} test a proposed sequence rather than simply accept a narrative.`],
    ['Assess attribution and alternative explanations', `Attribution requires more than a transaction match or service label. Consider whether an address is controlled by an individual, shared service, custodian, smart contract, exchange or automated process. Examine the provenance and date of any attribution label, its methodology and independent support. Consider alternatives such as common service infrastructure, pooled funds, internal transfers, automated routing or unrelated users interacting with the same contract. State what the evidence establishes, suggests and leaves unknown. Do not name a person or organisation as controller unless the evidence supports that specific claim. For ${audience}, transparent alternatives reduce the risk of turning technical proximity into an unjustified identity conclusion.`],
    ['Document gaps, conflicts and limitations', `Maintain a gap register identifying the expected record, whether it was obtained, the source approached, the response and the effect of its absence. Keep conflicting values side by side and note whether differences may arise from fees, conversion rates, timestamps, provider processing or data quality. Distinguish an unavailable source from a source that was searched and returned no result. Record limitations of tools, public explorers, clustering systems and provider responses. Explain which conclusions are unaffected and which should remain provisional. This gives ${audience} a realistic view of the investigation's boundaries and prevents uncertainty from disappearing in the final summary.`],
    ['Prepare a clear, reviewable final report', `Organise the report around the question, scope, methods, source register, chronology, findings, limitations and recommended next steps. Use plain language for technical concepts and define network-specific terms. For each material finding, cite the supporting record and distinguish direct observation from interpretation. Include unresolved questions and assumptions another reviewer should test. Avoid sensational wording, unsupported certainty and unnecessary personal data. Version the report, record its approval status and retain a clear link between each statement and its evidence. The result should allow ${audience} to understand both the value and limits of the work and decide what further action is justified.`]
  ];
  article.sections = [...article.sections, ...batchFiveSections];
  article.description = article.summary;
  article.publishedAt = item.publishedAt || '2026-12-02';
  article.featured = index < 5;
  return article;
});
library.set('crypto-investigations', [
  ...library.get('crypto-investigations').slice(0, 400),
  ...cryptoFifthHundred,
  ...library.get('crypto-investigations').slice(500)
]);


function assetTracingLongFormArticle(item, index) {
  const parts = item.title.split(' for ');
  const subject = parts[0];
  const audience = parts.slice(1).join(' for ') || 'asset review teams';
  const scenario = item.summary || item.title;
  const sections = [
    ['Define the asset-tracing question', `A useful review of ${subject.toLowerCase()} begins with a specific question, not an assumption about where an asset went or who controls it. For ${audience}, identify the asset or right being examined, the relevant event, the period, the decision the work must support and the person authorised to approve the scope. Clarify whether the review concerns ownership records, a transfer, a payment, possession, a contractual entitlement or a chain of documents. These are related but different questions and may require different sources. Record what is expressly outside scope, including restricted accounts, private devices, unrelated people and records that the client is not entitled to provide. If new issues emerge, document the change and obtain approval before expanding collection. A clear question makes the review proportionate and helps later readers understand what the findings can and cannot establish.`],
    ['Create an asset and interest inventory', `Start with an inventory that describes each relevant asset or claimed interest without treating an entry in a spreadsheet as proof of ownership. Depending on the matter, the inventory may include property references, company interests, equipment identifiers, payment references, account statements, contract schedules, inventory records or other identifiers lawfully supplied by the client. Record the source, date, currency or unit, location where relevant, named custodian and the basis on which the item is considered relevant. Separate legal title, beneficial interest, possession, operational control and a payment connection. Those concepts can point to different people or entities. Where a field is unknown, mark it as unknown rather than filling it with an assumption. For ${audience}, a structured inventory provides a stable starting point for comparison and makes missing information visible early.`],
    ['Preserve source records and provenance', `Keep original documents and exports unchanged. Create working copies for annotation, sorting, translation or comparison, and maintain a record of who supplied each item, when it was received, the original format and any conversion performed. For paper records, note whether the item was supplied as an original, certified copy, scan or photograph. For electronic records, preserve available metadata and avoid resaving the only copy through software that may alter timestamps or embedded information. A screenshot can help explain what a user saw, but it may omit surrounding context or metadata; record that limitation. Store material only in approved locations with access limited to people who need it. Do not request passwords, seed phrases or unrestricted account access. This provenance record allows ${audience} to trace each later observation back to the material actually reviewed.`],
    ['Reconstruct movements as separate events', `Build a chronology that records each movement or change as a distinct event. A sale, instruction, payment, settlement, delivery, registration update and change in possession may occur at different times and may be documented by different parties. Capture the date as shown in the source, the time zone if known, the date collected and the source reference. Do not silently convert an approximate date into an exact timestamp. Distinguish the date an instruction was issued from the date a transfer was processed, recorded or completed. Where a sequence is inferred from several records, label it as a proposed sequence and show which links are directly supported. Note gaps and conflicting dates rather than forcing a single tidy narrative. A careful chronology helps ${audience} compare accounts, identify follow-up questions and avoid confusing administrative processing with the underlying event.`],
    ['Reconcile identifiers and duplicate references', `Identifiers may be incomplete, reused, mistyped or formatted differently across records. Preserve each identifier exactly as it appears in the source, then create a separate normalised field for searching and matching. Record the method used to normalise it and do not discard leading zeroes, prefixes, punctuation or jurisdictional markers without checking their meaning. Similar names, addresses, account suffixes or payment references do not necessarily identify the same asset or person. When a possible duplicate is found, compare independent attributes such as dates, amounts, issuing authority, document context and custodian. Record both matches and mismatches. Avoid merging records solely because a search tool returns similar text. For ${audience}, a duplicate-resolution log makes matching decisions transparent and allows another reviewer to reproduce or challenge them.`],
    ['Compare independent sources carefully', `A stronger picture often comes from comparing records created for different purposes, such as a contract, registry extract, invoice, bank statement, delivery record or correspondence. First identify what each source is designed to prove and who created or maintains it. A registry may show a recorded legal interest at a particular date; an invoice may show a demand for payment; a bank entry may show that funds moved; none automatically proves every part of a wider ownership or control claim. Record the source date, coverage period, limitations and any reason to question completeness. Where possible, seek corroboration from an independent source rather than repeating the same information copied across several documents. Explain whether sources genuinely corroborate one another or merely repeat a common origin. This distinction helps ${audience} avoid overstating the strength of a conclusion.`],
    ['Separate fact, inference and unresolved claims', `Use explicit categories in working notes and reports. A fact is a point directly shown by a reliable record within its scope; an inference is an interpretation drawn from one or more facts; an allegation or client account is a claim that may require corroboration; an unresolved issue is one for which the available material is insufficient. Attribute statements to their source and use careful language such as “the supplied statement records” or “the documents are consistent with” where appropriate. Avoid saying that a person owns, concealed, transferred or controlled an asset unless the evidence supports that precise proposition. Consider alternative explanations, including shared ownership, agency, custody, trust arrangements, administrative delay or clerical error. For ${audience}, this discipline makes the report more useful to advisers because it shows both the evidence and the reasoning applied to it.`],
    ['Record gaps, conflicts and limits', `Maintain a gap register listing the record expected, why it matters, whether it was requested, who holds it if known, the response and the effect of its absence. Keep conflicting figures or dates side by side and identify possible causes such as currency conversion, fees, rounding, different reporting periods or later corrections. Distinguish a source that was unavailable from a source that was searched and returned no result. Record jurisdictional, language, access, retention and verification limits. Do not imply that a lack of public information proves that an asset or interest does not exist. Where the evidence cannot resolve a point, say so and identify what additional record or qualified advice may be needed. A visible limitations section helps ${audience} make proportionate decisions without mistaking an incomplete record for a definitive answer.`],
    ['Prepare a practical adviser handover', `A handover should include the agreed question and scope, an asset inventory, source register, chronology, identifier-matching log, gap register, key findings and unresolved questions. For every material finding, point to the record that supports it and distinguish direct observation from interpretation. Include the collection date and version of the report so that later updates can be compared. Share only information the recipient is authorised to receive and use an approved secure channel. Identify who owns the next action, whether a qualified lawyer, accountant, regulated professional or relevant authority should be consulted, and which decisions remain outside the reviewer's role. Do not promise recovery, enforcement, a particular legal outcome or access to restricted information. For ${audience}, a clear handover turns scattered records into a reviewable evidence package while preserving appropriate professional boundaries.`],
    ['Use findings to guide proportionate next steps', `Recommendations should follow from the evidence and the decision the review was commissioned to support. Separate preservation of relevant records from steps that could affect another person's rights, reputation or access to property. Identify actions that require legal advice, formal authority, provider procedures or court processes, and do not encourage self-help, deception, unauthorised access or confrontation. Where uncertainty remains, recommend a targeted way to resolve it rather than presenting speculation as a conclusion. Set an owner and review date for each follow-up action, and record what would count as sufficient verification. The result should be a measured account of what is known, what is not known and what can responsibly happen next. This gives ${audience} a defensible basis for further professional review without implying that tracing itself guarantees recovery.`]
  ];
  const description = `An evidence-led guide to ${subject.toLowerCase()} for ${audience}, covering asset records, provenance, movement timelines, identifier checks, attribution limits and practical reporting.`;
  return { ...item, summary: description, description, topic: subject, sections };
}

const assetTracingFirstHundred = library.get('asset-tracing').slice(0, 100).map(assetTracingLongFormArticle);
library.set('asset-tracing', [
  ...assetTracingFirstHundred,
  ...library.get('asset-tracing').slice(100)
]);


const assetTracingSecondHundred = library.get('asset-tracing').slice(100, 200).map((item,index) => {
  const article = assetTracingLongFormArticle(item,index+100);
  const audience = item.audience || item.scenario || 'the review team';
  const subject = item.topic || item.title;
  article.sections.push(
    { heading: 'Check source authority and jurisdiction', body: `For ${subject}, a record should be assessed in the context of the body that created or maintains it. Record the issuing organisation, the relevant register or system, the jurisdiction, the date accessed and any reference number. A search result or copied extract may help locate evidence, but it should not silently replace the underlying record. Where the source is an official register, note what the register actually records and what it does not establish. Different jurisdictions may use similar labels for different legal concepts, so preserve the source terminology and obtain qualified advice before treating entries as equivalent. This source check helps ${audience} distinguish an authoritative record from an informal summary.` },
    { heading: 'Distinguish legal title from beneficial interest', body: `An asset-tracing review should avoid treating every connection with an asset as ownership. Legal title, beneficial interest, control, possession, management authority and an economic entitlement can belong to different people or entities. Record each claimed relationship separately, identify the document or statement supporting it, and mark the status as confirmed, disputed or unverified. A director, signatory, agent, nominee or service provider may appear in records without being the beneficial owner. Equally, a person who benefits economically may not appear as the registered holder. For ${audience}, this distinction prevents a name match from becoming an unsupported conclusion.` },
    { heading: 'Keep payment trails separate from asset movements', body: `Money used to acquire, maintain or transfer an asset can provide useful context, but a payment is not itself proof that title changed. Build a payment schedule with payer, payee, amount, currency, date, account reference, stated purpose and source document. Build a separate asset-event schedule for acquisition, registration, transfer, encumbrance, sale or change of control. Link the schedules only where reliable identifiers or contemporaneous documents support the connection. Explain unexplained timing differences, intermediary accounts, reversals and partial payments rather than forcing them into a single narrative. This approach gives ${audience} a clearer view of what the records demonstrate and where further evidence is needed.` },
    { heading: 'Verify disputed instructions before relying on them', body: `Instructions may be relevant to a transfer or transaction, but their existence, authenticity, authority and implementation are separate questions. Preserve the original message or document, its metadata where available, the channel through which it arrived, and the response or execution record. Identify who issued the instruction, what authority they appeared to rely on, whether approval was required, and whether the action actually occurred. If an instruction is disputed, retain competing versions and record the precise point of disagreement. Do not infer consent, fraud or authority from a document's appearance alone. ${audience} should route authenticity and legal questions to appropriately qualified professionals.` },
    { heading: 'Prepare cross-border records for careful referral', body: `Where assets, entities, counterparties or records span borders, capture the country and relevant jurisdiction for each item rather than using a single broad location label. Note local terminology, date and number formats, currency, translation status, registry source and any restrictions on access or onward disclosure. Keep the original-language document alongside any translation and identify who prepared the translation. A referral pack should explain the question requiring local advice without assuming that a procedure or ownership concept transfers unchanged between jurisdictions. For ${audience}, a concise jurisdiction schedule can help advisers identify which records require local verification and which questions should be answered before further steps are taken.` }
  );
  article.description = `${item.title}: a practical guide to source verification, ownership distinctions and defensible asset-tracing records.`;
  article.summary = `Explains how ${audience.toLowerCase()} can assess ${subject.toLowerCase()}, separate evidence types, document uncertainty and prepare a reliable review handover.`;
  return article;
});
library.set('asset-tracing', [
  ...library.get('asset-tracing').slice(0,100),
  ...assetTracingSecondHundred,
  ...library.get('asset-tracing').slice(200)
]);


const assetTracingThirdHundred = library.get('asset-tracing').slice(200, 300).map((item,index) => {
  const article = assetTracingLongFormArticle(item,index+200);
  const audience = item.audience || item.scenario || 'the review team';
  const subject = item.topic || item.title;
  article.sections.push(
    { heading: 'Build a reliable chronology from dated evidence', body: `A chronology should show what happened, when it happened, how the date was established and which source supports the entry. For ${subject}, distinguish the date a document was created, the date it was signed, the date it was sent, the date it was received and the effective date of a transaction. These may differ materially. Preserve the original date format and record any conversion, time zone or calendar assumption. Where a date is approximate or inferred, label it clearly and explain the basis. Avoid placing uncertain events in a falsely precise sequence. This gives ${audience} a chronology that can be checked and revised without obscuring uncertainty.` },
    { heading: 'Assess changes of control without assuming a transfer', body: `A change in practical control can be relevant even where the registered owner remains unchanged. Record the specific indicator relied on, such as a change in authorised signatories, management rights, voting arrangements, custody, access credentials or contractual decision-making power. Identify the relevant date and source, and distinguish an observed change from an interpretation about its legal effect. A new contact person or administrator does not automatically establish a transfer of ownership or beneficial interest. For ${audience}, documenting the precise nature of the change helps advisers decide whether additional corporate, contractual or operational records are needed.` },
    { heading: 'Test asset identifiers against independent attributes', body: `Names and reference numbers can be reused, mistyped or changed. Before linking two records, compare additional attributes appropriate to the asset: registration details, serial or model numbers, location, dimensions, account metadata, transaction references, counterparties or dated descriptions. Record both matching and conflicting attributes. A strong match should be supported by more than a shared generic name, while a mismatch should not be hidden simply because the overall story appears plausible. Keep the original identifier and any normalised version so the transformation can be reproduced. This method helps ${audience} reduce mistaken identity and avoid merging distinct assets into one record.` },
    { heading: 'Document encumbrances and competing claims', body: `An asset's apparent value or availability may be affected by security interests, liens, leases, options, retention-of-title terms, litigation claims or other restrictions. Record each possible encumbrance separately, including the source, date, parties, stated scope, status and any release or variation located. Do not assume that a historical entry remains effective, or that an informal statement proves a claim has been discharged. Equally, do not describe an asset as unencumbered merely because one search returned no result. For ${audience}, a carefully qualified encumbrance schedule highlights issues that require registry checks or specialist legal review.` },
    { heading: 'Record negative searches and their limits', body: `A search that returns no result is evidence about the search performed, not necessarily proof that an asset, person or interest does not exist. Record the database or register searched, search terms and variants, date and time, filters, geographic scope, access limitations and any result reference. Note whether the source is comprehensive, current and searchable for the relevant period. A negative result may reflect spelling variation, historic records, jurisdictional boundaries, indexing delays or restricted access. ${audience} should preserve enough detail for another reviewer to repeat the search and understand what it could not establish.` }
  );
  article.description = `${item.title}: a structured approach to chronology, control changes, asset identification and competing claims.`;
  article.summary = `Shows how ${audience.toLowerCase()} can test dated records, verify asset identifiers, document restrictions and explain the limits of negative searches.`;
  return article;
});
library.set('asset-tracing', [
  ...library.get('asset-tracing').slice(0,200),
  ...assetTracingThirdHundred,
  ...library.get('asset-tracing').slice(300)
]);


const assetTracingFourthHundred = library.get('asset-tracing').slice(300, 400).map((item,index) => {
  const article = assetTracingLongFormArticle(item,index+300);
  const audience = item.audience || item.scenario || 'the review team';
  const subject = item.topic || item.title;
  article.sections.push(
    { heading: 'Separate asset records from payment records', body: `For ${subject}, an asset movement and a payment connected with that movement are related but distinct events. Record the asset's custody, location, registration or control separately from the money's payer, payee, account, value date and reference. A payment may relate to a deposit, loan, fee, refund, purchase price or unrelated obligation; proximity in time alone does not establish its purpose. Link the records only where an invoice, contract, instruction, ledger entry or other reliable source supports the connection. This separation helps ${audience} avoid treating a financial entry as conclusive proof that a particular asset changed hands.` },
    { heading: 'Verify instructions and authority before relying on them', body: `An instruction to transfer, sell, release or re-register an asset should be assessed for authenticity, scope and authority. Preserve the original instruction and its delivery context, identify the person or system that issued it, and compare the signatory or approver with the authority records effective at that time. Check whether approval limits, joint-signature rules, delegated powers or subsequent amendments applied. A familiar email address or copied signature is not, by itself, proof of authority. Where the instruction is disputed, record the competing accounts without choosing one prematurely. ${audience} can then refer the specific authority question for appropriate legal or compliance review.` },
    { heading: 'Trace custody and location as separate dimensions', body: `Physical possession, operational custody, registered title and beneficial interest may sit with different parties. Build a custody schedule that records who held or controlled the asset, the location or system in which it was recorded, the period involved and the evidence for each change. For movable property, distinguish a delivery note from proof of receipt or continued possession. For digital or account-based assets, distinguish access permissions from ownership evidence. Note temporary storage, agents, custodians and subcontractors where supported. This gives ${audience} a clearer view of the asset's path without assuming that every custodian became an owner.` },
    { heading: 'Assess cross-border records with jurisdictional care', body: `When records span countries, identify the jurisdiction governing the register, contract, entity or transaction rather than assuming one country's rules answer every question. Record the original language, issuing authority, document date, retrieval method and any translation used. Keep the source document alongside a translation and flag terms that may not have an exact equivalent. Check whether names, dates, currencies, address formats and company identifiers have been normalised, preserving the originals for comparison. A record found in one jurisdiction may be incomplete or have a different evidential meaning elsewhere. ${audience} should route questions about recognition, disclosure, limitation periods and formal requests to qualified local advisers.` },
    { heading: 'Maintain a defensible chain of handling', body: `For every important record, note who obtained it, when and how it was received, whether it is an original or copy, where it is stored and whether any conversion or annotation was made. Preserve file names, metadata and available verification information before creating working copies. Restrict access to people with a defined role and keep a log of exports or changes where proportionate. If a record is supplied by a third party, identify that source and any limits on permitted use. These handling notes allow ${audience} to explain how the material entered the review and help a later adviser assess whether further authentication is required.` }
  );
  article.description = `${item.title}: practical guidance on payment links, authorised instructions, custody, cross-border records and evidence handling.`;
  article.summary = `Explains how ${audience.toLowerCase()} can distinguish payment and asset trails, test authority, map custody and preserve records for cross-border review.`;
  return article;
});
library.set('asset-tracing', [
  ...library.get('asset-tracing').slice(0,300),
  ...assetTracingFourthHundred,
  ...library.get('asset-tracing').slice(400)
]);


const assetTracingFifthHundred = library.get('asset-tracing').slice(400, 500).map((item,index) => {
  const article = assetTracingLongFormArticle(item,index+400);
  const audience = item.audience || item.scenario || 'the review team';
  const subject = item.topic || item.title;
  article.sections.push(
    { heading: 'Turn evidence gaps into specific review questions', body: `For ${subject}, an evidence gap should be described precisely rather than treated as a general weakness. Identify the proposition that needs support, the record or source that is missing, the reason it matters, the steps already taken to locate it and any practical barrier to obtaining it. Distinguish a document that never existed from one that may exist but has not yet been located, one that is inaccessible, and one that has been requested but not received. Set out what alternative evidence might address the question and what it cannot establish. This helps ${audience} prioritise further enquiries in proportion to their likely value.` },
    { heading: 'Set retention and review controls for source material', body: `Preserve relevant records in a way that protects their integrity and makes later retrieval practical. Identify the authoritative source copy where possible, retain received originals and maintain working copies for annotation or analysis. Apply an agreed naming convention, record version history and keep a simple index linking each item to its source, date, custodian and review purpose. Retention periods, legal holds, privacy obligations and contractual restrictions may differ across record types and jurisdictions; confirm the applicable requirements with the responsible adviser. Avoid collecting unrelated personal or confidential information merely because it is available. These controls allow ${audience} to keep a proportionate, auditable evidence set.` },
    { heading: 'Prioritise enquiries by relevance and proportionality', body: `Not every unresolved issue deserves the same level of effort. Rank potential enquiries by how directly they address the tracing question, the reliability of the likely source, the urgency of preserving material, the cost and time involved, and the risk of disturbing evidence or breaching a restriction. Separate immediate preservation steps from later verification and optional background research. Record why an enquiry is proposed, who will approve it, who is responsible for carrying it out and what result would change the assessment. A proportionate plan helps ${audience} avoid repetitive searches and keeps the work focused on decisions that can realistically be informed by the available evidence.` },
    { heading: 'Prepare findings that distinguish evidence from assessment', body: `A clear report should let a reader trace each material statement back to its supporting record. Present the question and scope, explain the sources and methods used, summarise the chronology and identify relevant assets, interests, movements and restrictions. Mark direct documentary facts separately from calculations, interpretations, assumptions and unresolved assertions. Where sources conflict, describe the conflict and the reason no conclusion has been reached. State the limits of searches and any important missing material. Avoid overstating certainty or using labels such as confirmed, owned or transferred unless the evidence and appropriate legal analysis support them. This structure gives ${audience} and their advisers a reliable basis for next decisions.` },
    { heading: 'Create an accountable handover and follow-up plan', body: `A handover should identify the person receiving the work, the decisions still required, the records supplied, access arrangements, outstanding requests, deadlines and any preservation concerns. Include a concise issue log with an owner and next action for each unresolved point. Explain which findings are time-sensitive and which depend on specialist advice, formal registry extracts, forensic examination or cross-border process. Confirm that sensitive material is shared only through an approved channel and that the recipient understands any restrictions on use. Set a review date and define what new information would trigger an update. For ${audience}, an accountable handover prevents important caveats and follow-up tasks from being lost when responsibility changes.` }
  );
  article.description = `${item.title}: guidance on evidence gaps, source retention, proportionate enquiries, reporting and accountable handover.`;
  article.summary = `Shows how ${audience.toLowerCase()} can prioritise missing evidence, preserve source records, report uncertainty and hand over tracing work with clear next steps.`;
  return article;
});
library.set('asset-tracing', [
  ...library.get('asset-tracing').slice(0,400),
  ...assetTracingFifthHundred
]);

// Replace the repeated generated Asset Tracing template across all 500 guides.
library.set('asset-tracing', library.get('asset-tracing').map(rewriteAssetTracingArticle));

export const blog = blogTopics.map(([title, action], position) => {
  // Keep the established slugs while serving individually researched long-form copy.
  if (position < firstFiveBlogArticles.length) return firstFiveBlogArticles[position];
  if (position >= 5 && position < 10) return nextFiveBlogArticles[position - 5];
  if (position >= 10 && position < 15) return thirdFiveBlogArticles[position - 10];
  if (position >= 15 && position < 20) return fourthFiveBlogArticles[position - 15];
  if (position >= 20 && position < 25) return fifthFiveBlogArticles[position - 20];
  if (position >= 25 && position < 30) return sixthFiveBlogArticles[position - 25];
  if (position >= 30 && position < 35) return seventhFiveBlogArticles[position - 30];
  if (position >= 35 && position < 40) return eighthFiveBlogArticles[position - 35];
  if (position >= 40 && position < 45) return ninthFiveBlogArticles[position - 40];
  if (position >= 45 && position < 50) return tenthFiveBlogArticles[position - 45];
  if (position >= 50 && position < 70) return eleventhToFourteenthFiveBlogArticles[position - 50];
  if (position >= 70 && position < 90) return fifteenthToEighteenthFiveBlogArticles[position - 70];
  if (position >= 90 && position < 110) return nineteenthToTwentySecondFiveBlogArticles[position - 90];
  if (position >= 110 && position < 130) return twentyThirdToTwentySixthFiveBlogArticles[position - 110];
  if (position >= 130 && position < 180) return twentySeventhToThirtySixthFiveBlogArticles[position - 130];
  if (position >= 180 && position < 230) return thirtySeventhToFortySixthFiveBlogArticles[position - 180];
  if (position >= 230 && position < 330) return fortySeventhToSixtySixthFiveBlogArticles[position - 230];
  if (position >= 330 && position < 430) return sixtySeventhToEightySixthFiveBlogArticles[position - 330];
  if (position >= 430 && position < 530) return eightySeventhToOneHundredSixthFiveBlogArticles[position - 430];
  if (position >= 530 && position < 630) return oneHundredSeventhToOneHundredTwentySixthFiveBlogArticles[position - 530];
  if (position >= 630 && position < 730) return oneHundredTwentySeventhToOneHundredFortySixthFiveBlogArticles[position - 630];
  const group = collections[[17, 18, 30, 37, 38, 39].includes(position) ? 3 : ([19, 20, 21, 22, 23, 43].includes(position) ? 4 : ([16, 24, 25, 26, 27, 28, 29, 35, 40, 41, 42, 45, 47, 48].includes(position) ? 0 : 2))];
  return { slug: slugify(title), title, summary: action, kind: 'Field Notes', sections: [
    ['Start here', action],
    ['What to bring to a review', 'Bring the records you are allowed to share, the decision you need to make and the name of the person responsible for approving any work. Leave credentials and unrelated personal records out of initial discussions.'],
    ['How we can help', group.approach],
    ['What to expect', group.outcome],
  ] };
});

// Give every blog entry the same discoverability metadata as collection articles.
blog.forEach((item, index) => {
  item.kind = item.kind || 'Field Notes';
  item.topic = item.topic || item.title;
  item.summary = item.summary || item.title;
  item.description = `${item.title} — ${item.summary} Practical context, evidence considerations and clear next steps.`.slice(0, 300);
  item.publishedAt = item.publishedAt || '2026-12-02';
  item.featured = index < 3;
});

