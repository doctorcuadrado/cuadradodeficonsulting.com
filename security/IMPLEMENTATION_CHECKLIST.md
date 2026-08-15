# HIPAA implementation and go-live checklist

Do not market the service or system as “HIPAA compliant” and do not accept ePHI until every **GATE** item is complete and approved.

## Legal and governance

- [ ] **GATE** Counsel documents whether each service is a covered-entity, business-associate or non-HIPAA activity.
- [ ] **GATE** Privacy and security officials are formally designated.
- [ ] **GATE** Final Privacy Notice, informed consent/authorization, service agreement and communications policy are approved.
- [ ] Data retention, right-of-access/amendment and secure-disposal procedures are approved.
- [ ] Workforce confidentiality, training and sanctions are documented.

## Vendors and architecture

- [ ] **GATE** Secure portal is selected, configured and approved against [ARCHITECTURE.md](ARCHITECTURE.md).
- [ ] **GATE** BAAs are executed for every vendor that may handle ePHI, including applicable subcontractor coverage.
- [ ] **GATE** Mailbox, calendar, video, lab, billing, backup, logging and IT-support services are entered in the vendor register.
- [ ] Public-site-to-portal handoff and identity verification are tested with synthetic data.
- [ ] Public pages contain no trackers that disclose wellness intake/activity to third parties.

## Technical and physical

- [ ] **GATE** Unique accounts, MFA, RBAC, emergency access and session controls are verified.
- [ ] **GATE** Encryption in transit/at rest and key-management responsibilities are evidenced.
- [ ] **GATE** Audit logs cover access, exports, shares, changes, deletions, privilege and configuration.
- [ ] **GATE** Managed-device controls and secure facility/workstation practices are operating.
- [ ] **GATE** Backups and a successful restore test meet approved recovery objectives.
- [ ] Vulnerability scanning, patching, EDR and incident alert routing are tested.

## Risk, incident and evidence

- [ ] **GATE** Enterprise-wide ePHI data-flow/asset inventory and risk analysis are approved.
- [ ] High risks have owners, treatment dates and accepted residual risk.
- [ ] Incident team and restricted incident/evidence system are ready.
- [ ] Breach-response tabletop is completed and corrective actions are closed.
- [ ] Evidence retention location and six-year HIPAA documentation policy are approved.

## GitHub repository settings (manual)

- [ ] Protect `main`: pull request required, at least one approval, conversation resolution and no force push/deletion.
- [ ] Require checks: `Validate website`, `HIPAA public-boundary audit`, `CodeQL`, `TruffleHog` and dependency review where available.
- [ ] Enable Dependabot alerts/security updates, secret scanning/push protection and private vulnerability reporting where the plan supports them.
- [ ] Require MFA for repository collaborators; remove inactive access quarterly.
- [ ] Keep production secrets and all client/ePHI data out of GitHub environments, Issues and Actions logs.

## Recurring cadence

- Monthly: privileged-access/log and vulnerability review.
- Quarterly: all-user access review, vendor drift check, backup restore test and public-site boundary scan.
- Annually: risk analysis, policy/control evaluation, vendor review, training, incident tabletop and continuity test.
- Event-driven: reassess after incidents, new vendors, new data types, major releases or regulatory changes.
