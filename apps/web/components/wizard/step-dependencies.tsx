"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { WizardFormData } from "@/lib/spec-generator";

const DEFAULTS: Record<string, { build: string; run: string }> = {
  script: { build: "", run: "bash" },
  python: { build: "python3", run: "python3 bash" },
  compiled: { build: "gcc make", run: "" },
};

interface StepDependenciesProps {
  data: WizardFormData;
  onChange: (updates: Partial<WizardFormData>) => void;
}

export function StepDependencies({ data, onChange }: StepDependenciesProps) {
  const defaults = DEFAULTS[data.projectType] ?? DEFAULTS.script;

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        BuildRequires are needed at build time. Requires are needed at runtime.
      </p>
      <div className="space-y-2">
        <Label htmlFor="buildRequires">BuildRequires (comma-separated)</Label>
        <Input
          id="buildRequires"
          value={data.buildRequires}
          onChange={(e) => onChange({ buildRequires: e.target.value })}
          placeholder={defaults.build}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="requires">Requires (comma-separated)</Label>
        <Input
          id="requires"
          value={data.requires}
          onChange={(e) => onChange({ requires: e.target.value })}
          placeholder={defaults.run}
        />
      </div>
      {data.projectType === "compiled" && (
        <div className="space-y-2">
          <Label htmlFor="patch0">Patch filename (optional)</Label>
          <Input
            id="patch0"
            value={data.patch0}
            onChange={(e) => onChange({ patch0: e.target.value })}
            placeholder="my-patch.patch"
          />
        </div>
      )}
    </div>
  );
}
