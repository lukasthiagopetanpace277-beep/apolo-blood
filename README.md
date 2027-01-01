# Apolo Blood

Apolo Blood is an experimental, modular virtualization and emulation project built around Blood (orchestration), C (native engines) and Python (tooling).

## Project status

**Prototype / architecture stage.** This repository starts with the public project site and the first AB2 storage-format specification. It does not yet provide a production hypervisor, a complete CPU emulator, a production-ready sparse disk driver, or verified 27 QB guest-device support.

## Design goals

- AB2 virtual disks using thin provisioning and on-demand physical allocation.
- 128-bit logical address representation, with physical backing constrained by the host filesystem and available storage.
- Blood orchestration and public API.
- Native C storage and emulation engines.
- Python automation and diagnostics.
- Desktop and mobile SDK adapters, subject to each platform's capabilities and restrictions.

## Repository layout

- `blood/`: Blood orchestration layer.
- `native/storage/ab2/`: native AB2 prototype and format definitions.
- `python/`: development and validation utilities.
- `site/`: project presentation website. Browser rendering is handled by WebGL; Blood owns the scene model/orchestration boundary.
- `docs/`: architecture and AB2 format documentation.
- `tests/`: tests and fixtures.

## Build status

The AB2 native prototype targets POSIX hosts first (Linux/macOS). Windows and mobile host adapters are future work. Blood is currently pre-alpha, so compiler compatibility must be checked against the pinned toolchain before claiming a reproducible build.

## Website

Open `site/index.html` in a modern browser, or serve the `site/` directory with any static HTTP server. The 3D hero uses WebGL directly and gracefully falls back to a CSS visual if WebGL is unavailable.

## Safety and correctness

Logical capacity is not physical capacity. A 27 QB logical address space does not mean that 27 QB can be allocated, stored, or exposed through conventional guest controllers. The AB2 format must reject out-of-range requests and report physical exhaustion without corrupting existing data.
