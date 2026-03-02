"""SPEC file generator using Jinja2 templates."""

from datetime import datetime
from pathlib import Path
from typing import Any

from jinja2 import Environment, FileSystemLoader, select_autoescape


def get_templates_dir() -> Path:
    """Get the directory containing SPEC templates."""
    return Path(__file__).parent / "templates"


def get_project_type_template(project_type: str) -> str:
    """Map project type to template filename."""
    template_map = {
        "script": "script.spec.j2",
        "python": "python.spec.j2",
        "compiled": "compiled.spec.j2",
    }
    return template_map.get(project_type, "script.spec.j2")


def generate_spec(
    project_type: str,
    name: str,
    version: str,
    summary: str,
    description: str,
    license: str = "GPLv3+",
    url: str = "",
    source0: str = "",
    build_requires: str = "",
    requires: str = "",
    patch0: str = "",
    changelog_author: str = "Packager <packager@example.com>",
) -> str:
    """
    Generate a SPEC file from the given parameters.

    Args:
        project_type: One of 'script', 'python', 'compiled'
        name: Package name
        version: Package version
        summary: One-line summary
        description: Full description
        license: License identifier (default GPLv3+)
        url: Project URL
        source0: Source tarball URL or filename
        build_requires: BuildRequires (comma-separated)
        requires: Requires (comma-separated)
        patch0: Patch filename if any
        changelog_author: Changelog author line

    Returns:
        Rendered SPEC file content
    """
    templates_dir = get_templates_dir()
    env = Environment(
        loader=FileSystemLoader(str(templates_dir)),
        autoescape=select_autoescape(disabled_extensions=("j2",)),
        trim_blocks=True,
        lstrip_blocks=True,
    )

    # Default source0 if not provided
    if not source0:
        source0 = f"https://example.com/{name}/releases/{name}-{version}.tar.gz"

    # Default URL if not provided
    if not url:
        url = f"https://example.com/{name}"

    changelog_date = datetime.now().strftime("%a %b %d %Y")

    context: dict[str, Any] = {
        "name": name,
        "version": version,
        "summary": summary,
        "description": description,
        "license": license,
        "url": url,
        "source0": source0,
        "changelog_date": changelog_date,
        "changelog_author": changelog_author,
    }

    # Only add optional fields if they have values
    if build_requires:
        context["build_requires"] = build_requires.strip()
    if requires:
        context["requires"] = requires.strip()
    if patch0:
        context["patch0"] = patch0.strip()

    template_name = get_project_type_template(project_type)
    template = env.get_template(template_name)
    return template.render(context)
