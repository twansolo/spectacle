# Spectacle CLI

RPM Packaging Wizard - trivialize the RPM building process for people who don't package often.

## Installation

```bash
cd apps/cli
pip install -e .
```

## Usage

### Interactive wizard (default)

```bash
spectacle init
```

Follow the prompts to create a SPEC file. The wizard will ask about:
- Project type (script, Python, or compiled)
- Package metadata (name, version, summary, etc.)
- Dependencies
- Output location

### Non-interactive (CI)

```bash
spectacle init --non-interactive --name myapp --version 1.0 --type script
```

### Validate a SPEC file

```bash
spectacle validate myapp.spec
```

### Build RPM (Linux only)

```bash
spectacle build myapp.spec
```

Requires `rpmbuild` to be installed. On Windows/macOS, use the wizard to generate the SPEC file, then build on a Linux host.
