"use client";

import { useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { WizardFormData } from "@/lib/spec-generator";

interface StepSourceProps {
  data: WizardFormData;
  onChange: (updates: Partial<WizardFormData>) => void;
}

export function StepSource({ data, onChange }: StepSourceProps) {
  useEffect(() => {
    if (!data.source0) {
      onChange({
        source0: `https://example.com/${data.name}/releases/${data.name}-${data.version}.tar.gz`,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.name, data.version]);

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        The source is typically a gzip-compressed tarball. Place it in{" "}
        <code className="rounded bg-muted px-1 py-0.5">~/rpmbuild/SOURCES/</code>{" "}
        before building.
      </p>
      <div className="space-y-2">
        <Label htmlFor="source0">Source tarball URL or filename</Label>
        <Input
          id="source0"
          value={data.source0}
          onChange={(e) => onChange({ source0: e.target.value })}
          placeholder={`https://example.com/${data.name}/releases/${data.name}-${data.version}.tar.gz`}
        />
      </div>
    </div>
  );
}
