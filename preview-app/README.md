# Preview prototype

This dependency-free prototype is the runnable UI proof for the Qualcomm
reference-docs preview. It demonstrates the read-only source boundary,
inventory and representative selection, per-file proposal evidence, rendered
sidebar impact, chat refinement, durable preference selection, correction
quarantine, and explicit staging approval.

Open `index.html` directly, or from the repository root run:

```sh
python3 -m http.server 3000
```

Then visit `http://localhost:3000/preview-app/`.

Safe sample invocation:

- Source: `https://github.com/qualcomm/qli-example`
- Ref: `main`
- Destination: `https://github.com/jackson/qli-example-docs`

The prototype never calls GitHub and never writes a repository. Its data is
deliberately local and representative so the interaction can be reviewed
without credentials or source mutation.
