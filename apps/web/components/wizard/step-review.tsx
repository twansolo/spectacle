"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { generateSpec, downloadSpec } from "@/lib/spec-generator";
import type { WizardFormData } from "@/lib/spec-generator";

interface StepReviewProps {
  formData: WizardFormData;
}

export function StepReview({ formData }: StepReviewProps) {
  const [specContent, setSpecContent] = useState(() => generateSpec(formData));

  const handleDownload = () => {
    const content = specContent;
    const filename = `${formData.name}.spec`;
    downloadSpec(content, filename);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Review and edit your SPEC file below. Click Download when ready.
      </p>
      <div className="relative">
        <Textarea
          value={specContent}
          onChange={(e) => setSpecContent(e.target.value)}
          className="min-h-[400px] font-mono text-sm"
          spellCheck={false}
        />
      </div>
      <div className="flex flex-wrap gap-4">
        <Button onClick={handleDownload}>Download .spec file</Button>
        <Button
          variant="outline"
          onClick={() => setSpecContent(generateSpec(formData))}
        >
          Reset to generated
        </Button>
      </div>
      <div className="rounded-lg border border-border bg-muted/50 p-4 text-sm text-muted-foreground">
        <p className="font-medium text-foreground">Next steps</p>
        <ol className="mt-2 list-decimal space-y-1 pl-4">
          <li>Place your source tarball in ~/rpmbuild/SOURCES/</li>
          <li>Copy the .spec file to ~/rpmbuild/SPECS/</li>
          <li>Run: rpmbuild -ba ~/rpmbuild/SPECS/{formData.name}.spec</li>
        </ol>
      </div>
    </div>
  );
}
