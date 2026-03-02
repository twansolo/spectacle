"use client";

import { FileCode, Code2, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectType } from "@/lib/spec-generator";

const OPTIONS: { value: ProjectType; label: string; description: string; icon: React.ElementType }[] = [
  {
    value: "script",
    label: "Shell Script",
    description: "Raw bash/shell script. No build step needed.",
    icon: FileCode,
  },
  {
    value: "python",
    label: "Python",
    description: "Python script (byte-compiled). Uses python3 -m compileall.",
    icon: Code2,
  },
  {
    value: "compiled",
    label: "Compiled (C/C++)",
    description: "Natively compiled code. Uses Makefile or configure.",
    icon: Cpu,
  },
];

interface StepProjectTypeProps {
  value: ProjectType;
  onChange: (value: ProjectType) => void;
}

export function StepProjectType({ value, onChange }: StepProjectTypeProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {OPTIONS.map((opt) => {
        const Icon = opt.icon;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              "flex flex-col items-start rounded-lg border-2 p-4 text-left transition-all hover:border-primary/50",
              value === opt.value
                ? "border-primary bg-primary/5"
                : "border-border"
            )}
          >
            <Icon className="mb-2 h-8 w-8 text-primary" />
            <span className="font-semibold">{opt.label}</span>
            <span className="mt-1 text-sm text-muted-foreground">
              {opt.description}
            </span>
          </button>
        );
      })}
    </div>
  );
}
