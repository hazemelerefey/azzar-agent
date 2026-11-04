# azzar-tools-core — shared helpers

Placeholder: shared, used by all 82 packages. Not a user-facing tool.
Owner: system, imported by tool packages only.
Purpose: one copy of scope checks, approval pauses, audit records without
secrets, deterministic ids, XML escaping, a stored ZIP writer for native
DOCX/PPTX/XLSX, and the output-formatter bidi port.
Non-purpose: it never calls an LLM, never uses the network, never stores a
secret value, and never decides policy. Policy inputs come from the caller.

Input to output: helpers take typed inputs and return typed results or
clear errors. `createZip` takes a map of file path to text and returns
stored ZIP bytes. `formatOutputText` takes text and returns text with
bidi isolates only in mixed Arabic/Latin paragraphs, per spec Addendum v1.1.

Data scope: none on its own. Callers pass their granted scope.
Risk: low. It is pure computation.

Quality test: core test asserts scope denial, approval pause shape,
secret redaction, ZIP header bytes, bidi mixed paragraph isolation,
pure Arabic and pure English unchanged, code fence and URL untouched,
and idempotence.

Limits: this core is a standalone shim for `@azzar/types`. At integration
Antigravity replaces the core import in each package with `@azzar/types`
and the repo BaseExecutor. The ZIP writer uses stored entries, no
compression, which Office and LibreOffice read correctly.
