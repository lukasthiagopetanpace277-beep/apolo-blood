# Apolo Blood

Apolo Blood is an experimental, modular virtualization and emulation project built around **Blood** (orchestration and public application layer), **C** (native low-level engines) and **Python** (automation and tooling).

## Project status

**Prototype / architecture stage.** The repository contains the initial AB2 format proposal, a native C API scaffold, tooling scaffolds, and the Blood-first project website. It does not yet provide a production hypervisor, a complete CPU emulator, a production-ready sparse disk driver, or verified 27 QB guest-device support.

## Design goals

- AB2 virtual disks using thin provisioning and on-demand physical allocation.
- 128-bit logical address representation, with physical backing constrained by the host filesystem and available storage.
- Blood orchestration and public APIs.
- Native C storage and emulation engines.
- Python automation and diagnostics.
- Desktop and mobile SDK adapters, subject to each platform's capabilities and restrictions.

## Repository layout

- `blood/`: Blood orchestration layer.
- `native/storage/ab2/`: native AB2 interface and format work.
- `python/`: development and validation utilities.
- `website/`: Apolo Blood website written in Blood using the experimental `blood-web` framework.
- `docs/`: architecture and AB2 format documentation.
- `tests/`: tests and fixtures.

## Website — Blood

The website source is in `website/main.blood`. Page structure, text, navigation and visual components are authored in Blood. The `website/styles.css` file is the presentation layer; it supplies responsive styling, CSS 3D perspective and motion preferences. No project-authored JavaScript or TypeScript is required.

The framework dependency is pinned in `website/package.blood` to a specific `blood-web` revision.

Build (with the matching Blood toolchain and WebAssembly linker installed):

```sh
cd website
blood check --all-errors
blood build apolo_site.main -o ../target/apolo-site-builder
../target/apolo-site-builder
```

Generated static files are written to `target/apolo-site/`.

The first hero is a CSS 3D presentation declared in the Blood view tree; it is not yet a GPU/WebGL scene. The GPU scene is a separate follow-up task.

## Safety and correctness

Logical capacity is not physical capacity. A 27 QB logical address space does not mean that 27 QB can be allocated, stored, or exposed through conventional guest controllers. AB2 must reject out-of-range requests and report physical exhaustion without corrupting existing data.

## Important upstream note

Blood and `blood-web` are pre-alpha/experimental projects. The website's framework dependency is pinned, but the site has not yet been compiled or browser-tested in this environment. Do not treat a source commit as proof of a successful build.
