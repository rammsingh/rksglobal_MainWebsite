# RKS Global AI Consultancy

## Final acceptance and handover documentation

This pack describes the RKS Global website as implemented and verified in the development workspace. It does not certify a production deployment, database availability, legal compliance, or the features of owner-private external projects.

The documentation subject is **RKS Global AI Consultancy**. The website's legal company name remains **RKS Global AI Consulting Pvt. Ltd.** Renaming the Replit workspace title is a separate editor action.

## Documents

1. Release summary and readiness decision
2. Acceptance test report and repeatable test cases
3. Website visitor and business-owner guide
4. Architecture and developer handover
5. Inquiry API and database reference
6. GoDaddy deployment and release checklist
7. Operations, troubleshooting, backup, and recovery
8. Security, privacy, accessibility, and content review checklist
9. Product and page inventory
10. Release notes, known limitations, and owner sign-off
11. Maintenance and change-control guide

The generated pack includes a combined PDF, editable Word document, self-contained HTML manual, Markdown source, and a CSV test matrix. Browser evidence and a sanitized browser report are included when available.

## Acceptance status meanings

- **PASS:** directly observed or a stated automated check passed.
- **SIMULATED:** the browser was deliberately given a test response; this does not prove real backend persistence.
- **BLOCKED:** an external dependency prevented verification.
- **NOT TESTED:** outside this verification's environment or scope.
- **FIXED / SOURCE VERIFIED:** an issue was corrected and confirmed through source/build checks; this is not represented as a fresh browser test.

## Rebuild the documentation

Run `python scripts/build_handover_docs.py` from the repository root after updating these source documents. Document-generation dependencies are declared in `pyproject.toml`; they are tooling only, not website runtime dependencies.
