"use client";

import { useState } from "react";
import Link from "next/link";
import { Package, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StepProjectType } from "@/components/wizard/step-project-type";
import { StepMetadata } from "@/components/wizard/step-metadata";
import { StepSource } from "@/components/wizard/step-source";
import { StepDependencies } from "@/components/wizard/step-dependencies";
import { StepReview } from "@/components/wizard/step-review";
import type { WizardFormData } from "@/lib/spec-generator";

const STEPS = [
  { id: 1, title: "Project Type", description: "Choose your software type" },
  { id: 2, title: "Metadata", description: "Package name, version, and more" },
  { id: 3, title: "Source", description: "Where your code lives" },
  { id: 4, title: "Dependencies", description: "Build and runtime requirements" },
  { id: 5, title: "Review", description: "Preview and download your SPEC file" },
];

const defaultFormData: WizardFormData = {
  projectType: "script",
  name: "myapp",
  version: "1.0",
  summary: "My application package",
  description: "A longer description of the package.",
  license: "GPLv3+",
  url: "https://example.com/myapp",
  source0: "https://example.com/myapp/releases/myapp-1.0.tar.gz",
  buildRequires: "",
  requires: "",
  patch0: "",
  changelogAuthor: "Packager <packager@example.com>",
};

export default function WizardPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<WizardFormData>(defaultFormData);

  const updateFormData = (updates: Partial<WizardFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const canGoNext = () => {
    if (step === 1) return !!formData.projectType;
    if (step === 2) return !!formData.name && !!formData.version && !!formData.summary;
    if (step === 3) return true;
    if (step === 4) return true;
    return true;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <header className="border-b border-border bg-card/50 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80">
            <Package className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">Spectacle</span>
          </Link>
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Back to home
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between gap-2">
            {STEPS.map((s, i) => (
              <div key={s.id} className="flex flex-1 items-center">
                <div
                  className={`flex flex-col items-center rounded-lg px-2 py-1 transition-colors ${
                    step === s.id
                      ? "bg-primary/10 text-primary"
                      : step > s.id
                        ? "text-muted-foreground"
                        : "text-muted-foreground/60"
                  }`}
                >
                  <span className="text-xs font-medium">{s.title}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="h-px flex-1 bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>

        <Card className="mx-auto max-w-2xl">
          <CardHeader>
            <CardTitle>{STEPS[step - 1].title}</CardTitle>
            <CardDescription>{STEPS[step - 1].description}</CardDescription>
          </CardHeader>
          <CardContent>
            {step === 1 && (
              <StepProjectType
                value={formData.projectType}
                onChange={(v) => updateFormData({ projectType: v })}
              />
            )}
            {step === 2 && (
              <StepMetadata
                data={formData}
                onChange={updateFormData}
              />
            )}
            {step === 3 && (
              <StepSource
                data={formData}
                onChange={updateFormData}
              />
            )}
            {step === 4 && (
              <StepDependencies
                data={formData}
                onChange={updateFormData}
              />
            )}
            {step === 5 && (
              <StepReview formData={formData} />
            )}

            <div className="mt-8 flex justify-between">
              <Button
                variant="outline"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                disabled={step === 1}
              >
                <ChevronLeft className="mr-1 h-4 w-4" />
                Back
              </Button>
              {step < 5 ? (
                <Button
                  onClick={() => setStep((s) => s + 1)}
                  disabled={!canGoNext()}
                >
                  Next
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              ) : null}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
