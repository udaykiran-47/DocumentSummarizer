import { CheckCircle2, Loader2, Upload, FileText, Sparkles } from "lucide-react";

type StepStatus = "pending" | "active" | "completed";

interface Step {
  id: string;
  label: string;
  icon: typeof Upload;
  status: StepStatus;
}

interface ProcessingStepsProps {
  currentStep: "uploading" | "extracting" | "summarizing" | "completed";
}

export default function ProcessingSteps({ currentStep }: ProcessingStepsProps) {
  const steps: Step[] = [
    {
      id: "uploading",
      label: "Uploading",
      icon: Upload,
      status:
        currentStep === "uploading"
          ? "active"
          : ["extracting", "summarizing", "completed"].includes(currentStep)
          ? "completed"
          : "pending",
    },
    {
      id: "extracting",
      label: "Extracting Text",
      icon: FileText,
      status:
        currentStep === "extracting"
          ? "active"
          : ["summarizing", "completed"].includes(currentStep)
          ? "completed"
          : "pending",
    },
    {
      id: "summarizing",
      label: "Generating Summary",
      icon: Sparkles,
      status:
        currentStep === "summarizing"
          ? "active"
          : currentStep === "completed"
          ? "completed"
          : "pending",
    },
  ];

  return (
    <div className="space-y-4" data-testid="container-processing-steps">
      {steps.map((step, index) => {
        const Icon = step.icon;
        return (
          <div key={step.id} className="flex items-center gap-4">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                step.status === "completed"
                  ? "border-primary bg-primary text-primary-foreground"
                  : step.status === "active"
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-background text-muted-foreground"
              }`}
              data-testid={`icon-step-${step.id}`}
            >
              {step.status === "completed" ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : step.status === "active" ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Icon className="h-5 w-5" />
              )}
            </div>

            <div className="flex-1">
              <p
                className={`font-medium ${
                  step.status === "active"
                    ? "text-foreground"
                    : step.status === "completed"
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
                data-testid={`text-step-${step.id}`}
              >
                {step.label}
              </p>
              {step.status === "active" && (
                <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-2/3 animate-pulse bg-primary" />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
