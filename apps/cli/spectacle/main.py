"""Spectacle CLI - RPM Packaging Wizard."""

import os
import platform
import shutil
import subprocess
from pathlib import Path

import typer
from rich.console import Console
from rich.panel import Panel
from rich.syntax import Syntax
from rich.table import Table

from spectacle import __version__
from spectacle.prompts import (
    confirm_overwrite,
    prompt_changelog_author,
    prompt_dependencies,
    prompt_metadata,
    prompt_output_path,
    prompt_patch_file,
    prompt_project_type,
)
from spectacle.spec_generator import generate_spec

app = typer.Typer(
    name="spectacle",
    help="RPM Packaging Wizard - trivialize the RPM building process",
    add_completion=False,
)
console = Console()


@app.callback()
def main_callback() -> None:
    """Spectacle - RPM Packaging Wizard."""
    pass


@app.command()
def init(
    non_interactive: bool = typer.Option(
        False,
        "--non-interactive",
        "-n",
        help="Use defaults, skip prompts (for CI)",
    ),
    output: Path = typer.Option(
        Path.cwd(),
        "--output",
        "-o",
        path_type=Path,
        help="Output directory for .spec file",
    ),
    name: str = typer.Option("", "--name", "-N", help="Package name"),
    version: str = typer.Option("", "--version", "-V", help="Package version"),
    type: str = typer.Option(
        "script",
        "--type",
        "-t",
        help="Project type: script, python, compiled",
    ),
) -> None:
    """Interactive wizard to create an RPM SPEC file."""
    console.print(Panel.fit(
        "[bold cyan]Spectacle[/] - RPM Packaging Wizard",
        subtitle=f"v{__version__}",
    ))

    if non_interactive:
        project_type = type
        metadata = {
            "name": name or "myapp",
            "version": version or "1.0",
            "summary": "My application package",
            "description": "A longer description of the package.",
            "license": "GPLv3+",
            "url": f"https://example.com/{name or 'myapp'}",
            "source0": f"https://example.com/{name or 'myapp'}/releases/{name or 'myapp'}-{version or '1.0'}.tar.gz",
        }
        build_requires, requires = "", ""
        changelog_author = "Packager <packager@example.com>"
        patch0 = ""
    else:
        project_type = prompt_project_type()
        if not project_type:
            console.print("[red]Aborted.[/]")
            raise typer.Exit(1)

        metadata = prompt_metadata()
        if not metadata:
            console.print("[red]Aborted.[/]")
            raise typer.Exit(1)

        build_requires, requires = prompt_dependencies(project_type)
        changelog_author = prompt_changelog_author()
        patch0 = prompt_patch_file() if project_type == "compiled" else ""
        output = prompt_output_path()

    spec_content = generate_spec(
        project_type=project_type,
        name=metadata["name"],
        version=metadata["version"],
        summary=metadata["summary"],
        description=metadata["description"],
        license=metadata["license"],
        url=metadata["url"],
        source0=metadata["source0"],
        build_requires=build_requires,
        requires=requires,
        patch0=patch0,
        changelog_author=changelog_author,
    )

    spec_path = output / f"{metadata['name']}.spec"
    if spec_path.exists() and not non_interactive:
        if not confirm_overwrite(spec_path):
            console.print("[yellow]Skipped. No file written.[/]")
            raise typer.Exit(0)

    spec_path.write_text(spec_content, encoding="utf-8")
    console.print(f"\n[green]Created:[/] {spec_path}")

    console.print("\n[bold]Generated SPEC file:[/]")
    console.print(Syntax(spec_content, "spec", theme="monokai", line_numbers=True))

    console.print("\n[dim]Next steps:[/]")
    console.print("  1. Place your source tarball in ~/rpmbuild/SOURCES/")
    console.print(f"  2. Copy {spec_path.name} to ~/rpmbuild/SPECS/")
    console.print("  3. Run: rpmbuild -ba ~/rpmbuild/SPECS/your-spec.spec")


@app.command()
def validate(
    spec_file: Path = typer.Argument(..., path_type=Path, help="Path to .spec file"),
) -> None:
    """Validate a SPEC file (basic syntax check)."""
    if not spec_file.exists():
        console.print(f"[red]Error:[/] File not found: {spec_file}")
        raise typer.Exit(1)

    content = spec_file.read_text(encoding="utf-8")
    required = ["Name:", "Version:", "Release:", "Summary:", "%description", "%prep", "%build", "%install", "%files"]

    table = Table(title="SPEC File Validation")
    table.add_column("Check", style="cyan")
    table.add_column("Status", style="green")

    missing = []
    for req in required:
        if req in content:
            table.add_row(req, "[green]OK[/]")
        else:
            table.add_row(req, "[red]Missing[/]")
            missing.append(req)

    console.print(table)
    if missing:
        console.print(f"\n[red]Missing required sections:[/] {', '.join(missing)}")
        raise typer.Exit(1)
    console.print("\n[green]All required sections present.[/]")


@app.command()
def build(
    spec_file: Path = typer.Argument(..., path_type=Path, help="Path to .spec file"),
) -> None:
    """Build RPM using rpmbuild (Linux only)."""
    if platform.system() != "Linux":
        console.print("[red]Error:[/] rpmbuild is only available on Linux.")
        console.print("Generate the SPEC file on this machine, then build on a Linux host:")
        console.print("  rpmlint your-package.spec")
        console.print("  rpmbuild -ba your-package.spec")
        raise typer.Exit(1)

    rpmbuild = shutil.which("rpmbuild")
    if not rpmbuild:
        console.print("[red]Error:[/] rpmbuild not found. Install rpm-build package:")
        console.print("  Fedora/RHEL: dnf install rpm-build rpmdevtools")
        raise typer.Exit(1)

    if not spec_file.exists():
        console.print(f"[red]Error:[/] File not found: {spec_file}")
        raise typer.Exit(1)

    # Ensure rpmbuild tree exists
    home = Path.home()
    rpmbuild_dir = home / "rpmbuild"
    for subdir in ["SOURCES", "SPECS", "BUILD", "RPMS", "SRPMS"]:
        (rpmbuild_dir / subdir).mkdir(parents=True, exist_ok=True)

    # Copy spec to SPECS if not already there
    spec_dest = rpmbuild_dir / "SPECS" / spec_file.name
    if spec_file.resolve() != spec_dest.resolve():
        shutil.copy2(spec_file, spec_dest)
        console.print(f"[dim]Copied spec to {spec_dest}[/]")

    console.print("[bold]Running rpmbuild...[/]")
    result = subprocess.run(
        ["rpmbuild", "-ba", str(spec_dest)],
        cwd=str(rpmbuild_dir),
    )
    if result.returncode != 0:
        console.print("[red]Build failed.[/]")
        raise typer.Exit(1)
    console.print("[green]Build succeeded![/]")
    console.print(f"  Output: {rpmbuild_dir}/RPMS/ and {rpmbuild_dir}/SRPMS/")


def main() -> None:
    """Entry point for the spectacle command."""
    app()


if __name__ == "__main__":
    main()
