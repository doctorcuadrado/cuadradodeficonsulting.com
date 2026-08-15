# Security incident and breach response

**Report immediately:** `info@cuadradodeficonsulting.com` with subject `SECURITY INCIDENT`. Do not include ePHI in GitHub Issues, chat or public tickets.

## Roles to assign before go-live

- Incident commander / security official
- Privacy official and legal counsel
- Technical lead and system/vendor owners
- Communications lead
- Evidence custodian and scribe

## Workflow

1. **Detect and record:** timestamp, reporter, systems, accounts, data types and initial scope in the restricted incident system.
2. **Contain:** revoke sessions/credentials, isolate devices, disable affected integrations and preserve service where safe. Do not destroy evidence.
3. **Preserve evidence:** export relevant logs, record hashes/timestamps and maintain chain of custody. Never commit evidence to this repository.
4. **Eradicate and recover:** remove cause, patch, rotate credentials/keys, restore from verified backups and increase monitoring.
5. **Assess privacy impact:** document the nature/extent of PHI, unauthorized person, whether data was actually acquired/viewed, and mitigation. An impermissible use/disclosure is presumed a breach unless the documented assessment supports a low probability of compromise or an exception applies.
6. **Notify/escalate:** follow the HIPAA Breach Notification Rule and applicable Puerto Rico/federal requirements with counsel. Business associates notify the covered entity according to the BAA. Do not wait for perfect certainty to escalate.
7. **Close and improve:** root cause, affected population, decisions, notifications, corrective actions, owners and due dates; reassess risk and controls.

## Severity

- **SEV-1:** confirmed/suspected ePHI exfiltration, ransomware, public exposure, lost unencrypted device, privileged compromise or critical service loss. Page leadership/legal immediately.
- **SEV-2:** unauthorized access attempt with credible impact, malware contained, misdirected disclosure or significant control failure.
- **SEV-3:** low-impact event without ePHI exposure; track and remediate through normal security operations.

## Required records

Keep incident timeline, evidence inventory, containment/recovery actions, breach assessment, legal decisions, notification proof, vendor communications and corrective-action verification in the restricted compliance repository for the applicable documentation period.
