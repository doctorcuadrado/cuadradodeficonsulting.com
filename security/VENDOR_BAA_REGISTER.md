# Vendor and BAA register

No vendor may create, receive, maintain or transmit ePHI until its row is complete, risk is accepted by the security/privacy officials, and an executed BAA covers the exact service configuration.

| Service/function | Vendor | ePHI permitted? | BAA executed | Security evidence | Decision |
|---|---|---:|---:|---|---|
| Public source/deployment | GitHub / GitHub Pages | No | N/A for this architecture | Public-site boundary and CI controls | Approved for public content only |
| Public form backend | Formspree | No | Not evidenced | Public SOC 2/security page only | Not authorized for wellness/ePHI; removed from wellness flow |
| Business mailbox/calendar | To be documented | No, until approved | Pending | MFA, logs, retention, encryption, incident terms | **Go-live gate** |
| Secure intake/client portal | To be selected | Yes after approval | Pending | Full portal procurement requirements | **Go-live gate** |
| Genetic laboratory | To be documented | Yes after approval | Pending | BAA, CLIA/CAP evidence, data-use/deletion terms | **Go-live gate** |
| Video consultation | To be selected | Yes after approval | Pending | Eligible configuration, BAA, no recording default | **Go-live gate** |
| Billing/payment | To be documented | Minimum necessary | Pending determination | PCI scope, BAA determination, tokenization | **Go-live gate** |
| Backup/logging/IT support | To be selected | Yes if service can access ePHI | Pending | BAA/subcontractors, encryption, access logs | **Go-live gate** |

## Required review fields

Record service owner, contract/BAA dates, covered products, ePHI categories, purpose/minimum necessary, hosting/residency, encryption, identity/access, audit logs, retention/deletion, backup/DR, incident-notification SLA, subprocessors, assurance reports, penetration-test summary, termination/return, annual review date and residual-risk approval.

SOC 2 or encryption is useful evidence but does not replace HIPAA eligibility, correct configuration, risk analysis or a BAA.
