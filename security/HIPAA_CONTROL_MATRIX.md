# HIPAA control matrix

Statuses: **Implemented** applies to this repository/public-site boundary; **Operational evidence required** requires business configuration or records outside GitHub; **Gate** blocks ePHI processing.

| Rule area | Control objective | Implementation/evidence | Status |
|---|---|---|---|
| 164.308(a)(1) | Risk analysis and management | [RISK_REGISTER.md](RISK_REGISTER.md), asset/data inventory, documented treatment owners and review dates | Operational evidence required |
| 164.308(a)(2) | Assigned security responsibility | Signed designation of security official and deputy | **Gate** |
| 164.308(a)(3)-(4) | Workforce and information access | Role matrix, authorization, background/contract controls, rapid termination, quarterly access review | **Gate** |
| 164.308(a)(5) | Security awareness and training | Onboarding and annual HIPAA/security training; phishing and incident reporting records | Operational evidence required |
| 164.308(a)(6) | Security incident procedures | [INCIDENT_RESPONSE.md](INCIDENT_RESPONSE.md), incident log, annual tabletop | Implemented / evidence required |
| 164.308(a)(7) | Contingency plan | Backups, disaster recovery, emergency operations, tested restore and criticality analysis | **Gate** |
| 164.308(a)(8) | Periodic evaluation | Annual and material-change control evaluation with remediation record | Operational evidence required |
| 164.308(b)(1) | Business associate arrangements | [VENDOR_BAA_REGISTER.md](VENDOR_BAA_REGISTER.md); executed BAA before ePHI | **Gate** |
| 164.310 | Physical safeguards | Facility/workstation/device/media rules, managed inventory, secure disposal | Operational evidence required |
| 164.312(a) | Access control | Unique IDs, MFA, RBAC, emergency access, auto-lock/timeout, encryption decision | **Gate** |
| 164.312(b) | Audit controls | Central logs covering access and security-relevant actions; review and retention | **Gate** |
| 164.312(c) | Integrity | Authorized changes, checksums/versioning where appropriate, controlled exports and backups | **Gate** |
| 164.312(d) | Person/entity authentication | Verified identities, MFA, no shared accounts, service-account governance | **Gate** |
| 164.312(e) | Transmission security | TLS, secure portal, prohibited ePHI in public forms/repository, approved email safeguards | Implemented boundary / portal gate |
| 164.314 | Organizational requirements | BAAs and documented responsibilities with partners/subcontractors | **Gate** |
| 164.316 | Policies, documentation and retention | Versioned policies and evidence retained for at least the HIPAA-required documentation period | Operational evidence required |
| Privacy Rule | Minimum necessary and individual rights | Data minimization, role-based views, request workflow, notice/authorization review | **Gate** |
| Breach Rule | Assessment and notification | Four-factor breach assessment, notifications and evidence under required timeframes | Implemented procedure / evidence required |

## Repository-enforced controls

- `scripts/security_audit.py` rejects wellness form endpoints, trackers, storage APIs, file uploads and missing no-PHI notices.
- CI validates HTML/resources, JavaScript syntax and public-boundary controls before deployment.
- TruffleHog scans repository history/diffs for possible credentials; CodeQL analyzes JavaScript; Dependabot reviews Actions updates.
- The deployment workflow cannot publish unless validation and security checks pass.

Implementation specifications described as “addressable” are not optional. Any decision not to use a specification must document why it is not reasonable and appropriate and identify an equivalent measure where appropriate.
