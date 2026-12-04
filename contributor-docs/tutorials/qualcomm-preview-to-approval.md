---
page_type: tutorial
---

# Qualcomm Preview to Approval

Validate repository, ref, authorization, and destination; freeze the source
SHA; inventory representative files; refine proposals; save durable
preferences; authorize exact staging; inspect truth and render evidence; then
accept additions and corrections separately. Keep the Qualcomm source
read-only and use a distinct proof or destination repository. The
[product workflow](../../product-docs/workflows/add-inline-reference-docs.md)
defines behavior; this tutorial does not reimplement the app.

## Run the prototype

1. From the `reference-docs-spec` repository root, run
   `python3 -m http.server 3000`.
2. Open `http://localhost:3000/preview-app/`.
3. Keep the supplied safe sample repository and `main` ref, then select
   **Validate source**.
4. Select each representative file to inspect its proposed documentation,
   existing-comment preservation ledger, or rendered sidebar impact.
5. Ask a question in **Ask the agent** and enable durable preferences before
   choosing **One file**, **File type**, or **Full repo**.
6. Select the matching approval action. The prototype records staging
   authorization but never accepts output or writes to a destination.

The prototype is intentionally local and credential-free. It is evidence of
the preview interaction and source-safety boundary, not a connected GitHub
runner.
