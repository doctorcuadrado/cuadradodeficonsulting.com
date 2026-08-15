# Security architecture decision

## Decision

Separate the public website from every system that creates, receives, maintains or transmits ePHI. GitHub Pages remains a static public channel and cannot become the client portal. Sensitive intake begins only after a verified handoff to a separately procured HIPAA-eligible environment with executed BAAs.

## Context and constraints

- The current deployment is static GitHub Pages and cannot provide authenticated user records, server-side authorization, audit trails, secure deletion or organization-controlled response headers.
- The services may involve identifiable genetic and health information. HHS states that individually identifiable genetic information is health information protected by the Privacy Rule when held by a regulated entity.
- Formspree publicly documents encryption and SOC 2 Type II, but its public security materials reviewed on 2026-08-15 did not establish HIPAA eligibility or availability of an executed BAA. It is therefore not authorized for wellness intake.
- Email may be used only for scheduling/minimum-necessary communications under the approved communications policy. No clinical or genetic content may be solicited through the public site.

## Components

| Component | Data allowed | Required controls | Status |
|---|---|---|---|
| Public GitHub Pages site | Public content and generic business contact | HTTPS, restrictive CSP where host supports it, no trackers on wellness pages, no ePHI fields, automated scans | Implemented baseline |
| Business mailbox | Scheduling and minimum-necessary contact only until approved | Vendor due diligence, BAA if ePHI is handled, MFA, conditional access, retention, audit logs | Evidence required |
| Secure intake/client portal | ePHI after consent and identity verification | Executed BAA, unique accounts, MFA, least privilege, encryption, audit logs, timeout, backups, export controls | Not selected; blocked from go-live |
| Laboratory/genetic vendor | Sample and genetic data within approved scope | CLIA/CAP claims verified, BAA/data-use terms, breach duties, deletion/return, subcontractor controls | Evidence required |
| Endpoint devices | ePHI only on managed devices when necessary | Full-disk encryption, MDM, screen lock, patching, EDR, remote wipe, no shared accounts | Evidence required |
| Public blockchain | Public verification artifact only | No PHI, identifiers, linkable hashes or reversible references | Prohibited for ePHI |

## Data flow

1. Visitor reads public content without an account or third-party wellness tracker.
2. Visitor requests coordination and is warned not to provide health/genetic information.
3. Authorized workforce verifies identity and communication preference using minimum necessary information.
4. If intake is appropriate, the workforce sends a one-time invitation to the approved secure portal.
5. Intake, consent, results, consultation notes and communications remain in the secure environment.
6. Access, exports, amendments and deletion/disposal actions produce audit evidence.

## Security requirements for the portal procurement

- BAA executed before production use and a current list of HIPAA-eligible services.
- Encryption TLS 1.2+ in transit and strong encryption at rest with managed key controls.
- SSO/MFA, unique user identities, role-based authorization, emergency-access procedure and automatic session termination.
- Immutable or protected audit events for login, view, create, update, export, share, delete, privilege and configuration changes.
- Backup, restore testing, continuity objectives, incident notification commitments and secure data return/deletion.
- Data residency, subcontractor list, vulnerability management, penetration testing and independent assurance evidence.
- No advertising, sale, model training or secondary use of ePHI.

## Consequences and tradeoffs

- The public site stays simple and has a smaller attack surface, but cannot collect health histories or files.
- A compliant portal adds cost and operating responsibility; those costs are necessary to obtain access control, auditability and contractual protections.
- A BAA does not make a configuration compliant. Cuadrado remains responsible for risk analysis, workforce controls, minimum necessary access and monitoring.

## Rejected alternatives

- **Collect ePHI in a static Formspree form:** rejected until a signed BAA, eligible-service confirmation and risk approval exist.
- **Store client files in the GitHub repository or Issues:** prohibited because repository collaboration and deployment are not the designated record system.
- **Put genetic hashes or identifiers on a public chain:** rejected because persistent linkability and deletion limitations create unnecessary privacy risk.
- **Rely on a privacy notice or consent checkbox alone:** rejected; notice does not replace safeguards, authorization requirements or a BAA.
