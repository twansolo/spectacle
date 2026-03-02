/**
 * TypeScript SPEC file generator.
 * Mirrors the Python spec_generator logic for the web wizard.
 */

export type ProjectType = "script" | "python" | "compiled";

export interface WizardFormData {
  projectType: ProjectType;
  name: string;
  version: string;
  summary: string;
  description: string;
  license: string;
  url: string;
  source0: string;
  buildRequires: string;
  requires: string;
  patch0: string;
  changelogAuthor: string;
}

function formatChangelogDate(): string {
  const now = new Date();
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${days[now.getDay()]} ${months[now.getMonth()]} ${String(now.getDate()).padStart(2, "0")} ${now.getFullYear()}`;
}

function scriptTemplate(data: WizardFormData): string {
  const changelogDate = formatChangelogDate();
  return `Name:           ${data.name}
Version:        ${data.version}
Release:        1%{?dist}
Summary:        ${data.summary}

License:        ${data.license}
URL:            ${data.url}
Source0:        ${data.source0}

Requires:       bash
${data.requires ? `Requires:       ${data.requires}\n` : ""}
BuildArch:      noarch

%description
${data.description}

%prep
%setup -q

%build

%install
mkdir -p %{buildroot}/%{_bindir}
install -m 0755 ${data.name} %{buildroot}%{_bindir}/${data.name}

%files
%license LICENSE
%{_bindir}/${data.name}

%changelog
* ${changelogDate} ${data.changelogAuthor} - ${data.version}-1
- Initial package
`;
}

function pythonTemplate(data: WizardFormData): string {
  const changelogDate = formatChangelogDate();
  return `Name:           ${data.name}
Version:        ${data.version}
Release:        1%{?dist}
Summary:        ${data.summary}

License:        ${data.license}
URL:            ${data.url}
Source0:        ${data.source0}

BuildRequires:  python3
Requires:       python3
Requires:       bash
${data.buildRequires ? `BuildRequires:  ${data.buildRequires}\n` : ""}
${data.requires ? `Requires:       ${data.requires}\n` : ""}
BuildArch:      noarch

%description
${data.description}

%prep
%setup -q

%build
python3 -m compileall -b %{name}.py

%install
mkdir -p %{buildroot}%{_bindir}
mkdir -p %{buildroot}%{_libdir}/%{name}

cat > %{buildroot}%{_bindir}/%{name} <<-EOF
#!/bin/bash
/usr/bin/python3 %{_libdir}/%{name}/%{name}.pyc
EOF

chmod 0755 %{buildroot}%{_bindir}/%{name}
install -m 0644 %{name}.py* %{buildroot}%{_libdir}/%{name}/

%files
%license LICENSE
%dir %{_libdir}/%{name}/
%{_bindir}/%{name}
%{_libdir}/%{name}/%{name}.py*

%changelog
* ${changelogDate} ${data.changelogAuthor} - ${data.version}-1
- Initial package
`;
}

function compiledTemplate(data: WizardFormData): string {
  const changelogDate = formatChangelogDate();
  return `Name:           ${data.name}
Version:        ${data.version}
Release:        1%{?dist}
Summary:        ${data.summary}

License:        ${data.license}
URL:            ${data.url}
Source0:        ${data.source0}
${data.patch0 ? `Patch0:         ${data.patch0}\n` : ""}

BuildRequires:  gcc
BuildRequires:  make
${data.buildRequires ? `BuildRequires:  ${data.buildRequires}\n` : ""}
${data.requires ? `Requires:       ${data.requires}\n` : ""}

%description
${data.description}

%prep
%setup -q
${data.patch0 ? `%patch0\n` : ""}

%build
make %{?_smp_mflags}

%install
%make_install

%files
%license LICENSE
%{_bindir}/%{name}

%changelog
* ${changelogDate} ${data.changelogAuthor} - ${data.version}-1
- Initial package
`;
}

export function generateSpec(data: WizardFormData): string {
  const defaults: Partial<WizardFormData> = {
    url: data.url || `https://example.com/${data.name}`,
    source0: data.source0 || `https://example.com/${data.name}/releases/${data.name}-${data.version}.tar.gz`,
    changelogAuthor: data.changelogAuthor || "Packager <packager@example.com>",
  };
  const merged = { ...defaults, ...data };

  switch (merged.projectType) {
    case "script":
      return scriptTemplate(merged as WizardFormData);
    case "python":
      return pythonTemplate(merged as WizardFormData);
    case "compiled":
      return compiledTemplate(merged as WizardFormData);
    default:
      return scriptTemplate(merged as WizardFormData);
  }
}

export function downloadSpec(content: string, filename: string): void {
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
