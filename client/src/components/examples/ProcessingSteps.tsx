import ProcessingSteps from '../ProcessingSteps';
import { useState, useEffect } from 'react';

export default function ProcessingStepsExample() {
  const [step, setStep] = useState<"uploading" | "extracting" | "summarizing" | "completed">("uploading");

  useEffect(() => {
    const steps: Array<"uploading" | "extracting" | "summarizing" | "completed"> = [
      "uploading",
      "extracting",
      "summarizing",
      "completed"
    ];
    let currentIndex = 0;

    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % steps.length;
      setStep(steps[currentIndex]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 max-w-md">
      <ProcessingSteps currentStep={step} />
    </div>
  );
}
