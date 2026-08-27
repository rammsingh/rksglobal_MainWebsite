---
name: API external dependencies
description: Dependency boundary required by the API artifact's bundled production output.
---

Any runtime package intentionally left external by the API build must be listed
as a direct dependency of the runnable API artifact, even when a shared
workspace library is the only source file importing it.

**Why:** pnpm's strict dependency isolation does not make a shared library's
dependency resolvable beside the API artifact's bundled output. The bundle can
build successfully but fail at startup with a missing-package error.

**How to apply:** When a shared server library introduces a runtime driver or
SDK, check the API build's external package list and add matching external
packages to the API artifact before restarting its workflow.