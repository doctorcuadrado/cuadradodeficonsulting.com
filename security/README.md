# HIPAA-aligned security program

**Status:** implementation baseline; organizational approval and vendor activation pending  
**Owner:** Cuadrado DeFi Consulting LLC security official (must be formally designated)  
**Review cadence:** at least annually and after material system, vendor, legal or threat changes  
**Last updated:** 2026-08-15

This repository implements the controls that can be enforced for the public website and documents the controls required for a separate ePHI environment. It is not a certification and does not, by itself, establish HIPAA compliance. HIPAA applicability must first be documented: the company must determine whether it is a covered entity, business associate, or neither for each service line.

## Mandatory boundary

```text
PUBLIC WEBSITE (GitHub Pages)              SECURE CLIENT ENVIRONMENT
No PHI/ePHI                                ePHI permitted after authorization
No patient portal                          Authenticated portal
No files or free-form health intake        MFA + role-based access
No trackers on wellness pages              Encryption + audit logs
Scheduling-only contact                    Approved vendors + executed BAAs
             ── verified handoff ──>        Retention + backup + incident controls
```

GitHub, GitHub Pages, GitHub Issues, Actions logs and this repository are prohibited locations for ePHI. The secure client environment may be activated only after all items marked **gate** in [IMPLEMENTATION_CHECKLIST.md](IMPLEMENTATION_CHECKLIST.md) are complete.

## Program documents

- [ARCHITECTURE.md](ARCHITECTURE.md) — system boundary and architecture decision.
- [HIPAA_CONTROL_MATRIX.md](HIPAA_CONTROL_MATRIX.md) — required safeguards and evidence.
- [RISK_REGISTER.md](RISK_REGISTER.md) — initial risk analysis and treatment plan.
- [OPERATING_CONTROLS.md](OPERATING_CONTROLS.md) — access, workforce, devices, data and continuity.
- [INCIDENT_RESPONSE.md](INCIDENT_RESPONSE.md) — security incident and breach workflow.
- [VENDOR_BAA_REGISTER.md](VENDOR_BAA_REGISTER.md) — vendor authorization gate.
- [IMPLEMENTATION_CHECKLIST.md](IMPLEMENTATION_CHECKLIST.md) — go-live gates and recurring reviews.

## Authoritative basis

- HHS, [Summary of the HIPAA Security Rule](https://www.hhs.gov/hipaa/for-professionals/security/laws-regulations/index.html)
- HHS, [Guidance on Risk Analysis](https://www.hhs.gov/hipaa/for-professionals/security/guidance/guidance-risk-analysis/index.html)
- HHS, [Business Associates](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/index.html)
- HHS, [Breach Notification Rule](https://www.hhs.gov/hipaa/for-professionals/breach-notification/index.html)
- NIST, [SP 800-66 Rev. 2](https://csrc.nist.gov/pubs/sp/800/66/r2/final)

Legal counsel and the designated privacy/security officials must approve final policies, retention periods, notices, authorizations and applicability conclusions.
