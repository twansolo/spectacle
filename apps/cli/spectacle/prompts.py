"""Interactive prompts for the Spectacle wizard."""

from pathlib import Path
from typing import Any

import questionary
from questionary import Style

# Custom style for prompts
custom_style = Style([
    ("qmark", "fg:cyan bold"),
    ("question", "bold"),
    ("answer", "fg:green"),
    ("pointer", "fg:cyan bold"),
    ("highlighted", "fg:cyan bold"),
    ("selected", "fg:green"),
    ("separator", "fg:gray"),
    ("instruction", "fg:gray italic"),
    ("text", "fg:white"),
])


def select_project_type() -> str:
    """Prompt user to select project type."""
    return questionary.select(
        "What type of software are you packaging?",
        choices=[
            questionary.Choice("Shell script (bash) - no build step", value="script"),
            questionary.Choice("Python script - byte-compiled", value="python"),
            questionary.Choice("Compiled (C/C++ with Makefile)", value="compiled"),
        ],
        style=custom_style,
    ).ask()


def prompt_metadata() -> dict[str, Any]:
    """Prompt for package metadata."""
    name = questionary.text("Package name:", default="myapp").ask()
    if not name:
        name = "myapp"

    version = questionary.text("Version:", default="1.0").ask()
    if not version:
        version = "1.0"

    summary = questionary.text(
        "One-line summary:",
        default="My application package",
    ).ask()
    if not summary:
        summary = "My application package"

    description = questionary.text(
        "Full description:",
        default="A longer description of the package.",
    ).ask()
    if not description:
        description = "A longer description of the package."

    license_choice = questionary.select(
        "License:",
        choices=["GPLv3+", "MIT", "Apache-2.0", "BSD-3-Clause", "LGPLv2+", "Other"],
        default="GPLv3+",
        style=custom_style,
    ).ask()
    if not license_choice:
        license_choice = "GPLv3+"
    elif license_choice == "Other":
        license_choice = questionary.text("Enter license:", default="GPLv3+").ask() or "GPLv3+"

    url = questionary.text(
        "Project URL:",
        default=f"https://example.com/{name}",
    ).ask()
    if not url:
        url = f"https://example.com/{name}"

    source0 = questionary.text(
        "Source tarball URL or filename:",
        default=f"https://example.com/{name}/releases/{name}-{version}.tar.gz",
    ).ask()
    if not source0:
        source0 = f"https://example.com/{name}/releases/{name}-{version}.tar.gz"

    return {
        "name": name,
        "version": version,
        "summary": summary,
        "description": description,
        "license": license_choice,
        "url": url,
        "source0": source0,
    }


def prompt_dependencies(project_type: str) -> tuple[str, str]:
    """Prompt for BuildRequires and Requires."""
    build_defaults = {
        "script": "",
        "python": "python3",
        "compiled": "gcc make",
    }
    build_requires = questionary.text(
        "BuildRequires (comma-separated, leave empty for defaults):",
        default=build_defaults.get(project_type, ""),
    ).ask()
    if build_requires is None:
        build_requires = build_defaults.get(project_type, "")

    run_defaults = {
        "script": "bash",
        "python": "python3 bash",
        "compiled": "",
    }
    requires = questionary.text(
        "Requires (comma-separated, leave empty for defaults):",
        default=run_defaults.get(project_type, ""),
    ).ask()
    if requires is None:
        requires = run_defaults.get(project_type, "")

    return build_requires or "", requires or ""


def prompt_changelog_author() -> str:
    """Prompt for changelog author."""
    return questionary.text(
        "Changelog author (Name <email>):",
        default="Packager <packager@example.com>",
    ).ask() or "Packager <packager@example.com>"


def prompt_output_path() -> Path:
    """Prompt for output directory."""
    default = str(Path.cwd())
    path_str = questionary.text(
        "Output directory for .spec file:",
        default=default,
    ).ask()
    if not path_str:
        path_str = default
    return Path(path_str)


def prompt_patch_file() -> str:
    """Prompt for optional patch file."""
    return questionary.text(
        "Patch filename (optional, leave empty to skip):",
        default="",
    ).ask() or ""


def confirm_overwrite(path: Path) -> bool:
    """Ask user to confirm overwriting existing file."""
    return questionary.confirm(
        f"File {path} already exists. Overwrite?",
        default=False,
    ).ask()
