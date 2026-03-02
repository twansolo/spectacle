"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { WizardFormData } from "@/lib/spec-generator";

const LICENSES = ["GPLv3+", "MIT", "Apache-2.0", "BSD-3-Clause", "LGPLv2+"];

interface StepMetadataProps {
  data: WizardFormData;
  onChange: (updates: Partial<WizardFormData>) => void;
}

export function StepMetadata({ data, onChange }: StepMetadataProps) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Package name</Label>
          <Input
            id="name"
            value={data.name}
            onChange={(e) => onChange({ name: e.target.value })}
            placeholder="myapp"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="version">Version</Label>
          <Input
            id="version"
            value={data.version}
            onChange={(e) => onChange({ version: e.target.value })}
            placeholder="1.0"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="summary">One-line summary</Label>
        <Input
          id="summary"
          value={data.summary}
          onChange={(e) => onChange({ summary: e.target.value })}
          placeholder="My application package"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Full description</Label>
        <Textarea
          id="description"
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="A longer description of the package."
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="license">License</Label>
        <select
          id="license"
          value={data.license}
          onChange={(e) => onChange({ license: e.target.value })}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {LICENSES.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="url">Project URL</Label>
        <Input
          id="url"
          value={data.url}
          onChange={(e) => onChange({ url: e.target.value })}
          placeholder={`https://example.com/${data.name}`}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="source0">Source tarball URL or filename</Label>
        <Input
          id="source0"
          value={data.source0}
          onChange={(e) => onChange({ source0: e.target.value })}
          placeholder={`https://example.com/${data.name}/releases/${data.name}-${data.version}.tar.gz`}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="changelogAuthor">Changelog author (Name &lt;email&gt;)</Label>
        <Input
          id="changelogAuthor"
          value={data.changelogAuthor}
          onChange={(e) => onChange({ changelogAuthor: e.target.value })}
          placeholder="Packager <packager@example.com>"
        />
      </div>
    </div>
  );
}
