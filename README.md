# Spectacle

RPM Packaging Wizard — trivialize the RPM building process for people who don't package often.

## Overview

Spectacle provides two interfaces for creating RPM SPEC files:

- **Web UI** — A step-by-step wizard built with Next.js
- **CLI** — An interactive Python command-line tool

Both guide you through the same flow: choose project type, enter metadata, configure dependencies, and generate a production-ready SPEC file.

## Quick Start

### Web UI

```bash
cd apps/web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and click **Start Wizard**.

### CLI

```bash
cd apps/cli
pip install -e .
spectacle init
```

Follow the prompts to create a `.spec` file in your current directory.

## Project Structure

```
spectacle/
├── apps/
│   ├── web/          # Next.js App Router (React 19, Tailwind)
│   └── cli/          # Python CLI (Typer, Rich, Questionary)
├── packages/
│   └── shared/       # Shared SPEC templates and types
└── README.md
```

## Supported Project Types

| Type | Description |
|------|-------------|
| **Shell Script** | Raw bash script. No build step. `BuildArch: noarch` |
| **Python** | Python script (byte-compiled). Uses `python3 -m compileall` |
| **Compiled** | C/C++ with Makefile. Uses `make` and `%make_install` |

## CLI Commands

```bash
spectacle init                    # Interactive wizard
spectacle init -n -N myapp -V 1.0  # Non-interactive (CI)
spectacle validate myapp.spec      # Basic SPEC validation
spectacle build myapp.spec         # Run rpmbuild (Linux only)
```

## References

- [RPM Packaging Guide](https://rpm-packaging-guide.github.io/)
- [Fedora Packaging Guidelines](https://docs.fedoraproject.org/en-US/packaging-guidelines/)
