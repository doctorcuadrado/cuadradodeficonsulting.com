# Initial HIPAA security risk register

Scoring: likelihood (L) and impact (I) from 1–5; score = L × I. This is an initial repository-informed analysis, not the required enterprise-wide assessment of all ePHI.

| ID | Risk | L | I | Score | Current treatment | Owner / next evidence |
|---|---|---:|---:|---:|---|---|
| R-01 | Visitor submits genetic/health data through a public form | 4 | 5 | 20 | Wellness forms prohibit free-form health input, display explicit warnings and use no third-party endpoint | Security official; quarterly page test |
| R-02 | Unapproved vendor receives ePHI without BAA | 4 | 5 | 20 | Vendor gate and BAA register; Formspree removed from wellness flow | Privacy official; executed agreements |
| R-03 | Business mailbox receives more health data than permitted | 4 | 5 | 20 | Scheduling-only copy and minimum-necessary policy | Security official; email-provider BAA/config evidence |
| R-04 | GitHub repository, Issues or Actions logs contain ePHI/secrets | 3 | 5 | 15 | Prohibited-data policy, ignore rules, secret scanning and CI audit | Repository admin; branch/ruleset screenshots |
| R-05 | Account compromise exposes client records | 3 | 5 | 15 | Portal activation blocked until MFA/RBAC/logging; managed mailbox MFA required | System owner; access review evidence |
| R-06 | Excessive workforce access or delayed termination | 3 | 5 | 15 | Role matrix, quarterly review and same-day revocation required | Security official; access attestations |
| R-07 | Ransomware or device loss exposes/unavailable ePHI | 3 | 5 | 15 | Managed encrypted devices, EDR, remote wipe, tested backups required | Device owner; MDM/backup reports |
| R-08 | Incomplete logging prevents detection/investigation | 3 | 5 | 15 | Portal must log access/export/configuration and alert on anomalies | System owner; log review records |
| R-09 | Backup exists but cannot be restored | 3 | 5 | 15 | Quarterly restore test and documented recovery objectives required | Continuity owner; restore report |
| R-10 | Public tracking technology discloses identifiable wellness activity | 2 | 5 | 10 | No analytics/pixels/session replay on wellness surfaces; CI rejects known trackers | Web owner; quarterly source scan |
| R-11 | Public blockchain record becomes linkable to a person | 2 | 5 | 10 | No ePHI, identifiers or linkable references on public chains | Architecture owner; design review |
| R-12 | Incident is not assessed/notified on time | 3 | 5 | 15 | Incident workflow, breach four-factor assessment, counsel escalation and tabletop | Incident commander; annual exercise |
| R-13 | Policy promises exceed actual vendor/system capability | 3 | 4 | 12 | Claims require evidence; checklist blocks “HIPAA compliant” marketing | Compliance owner; claim review |
| R-14 | Physical records or media are lost or improperly disposed | 2 | 5 | 10 | Locked storage, inventory, approved destruction and chain of custody required | Operations; disposal certificates |

## Required completion of the risk analysis

Before ePHI go-live, inventory every location and flow—including laboratory, portal, mailbox, calendar, video, billing, endpoints, backups, paper, consultants and subcontractors—then document threats, vulnerabilities, existing controls, residual risk, treatment, owner and due date. Reassess after incidents or material changes and at least annually.
