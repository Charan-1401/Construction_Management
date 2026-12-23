import { cn } from "@/lib/utils";

interface StepperProps {
  steps: string[];
  currentStep: number;
  className?: string;
}

export default function Stepper({ steps, currentStep, className }: StepperProps) {
  return (
    <div className={cn("flex items-center", className)}>
      {steps.map((step, index) => (
        <div key={step} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                index < currentStep
                  ? "bg-secondary text-white"
                  : index === currentStep
                  ? "bg-primary text-white ring-4 ring-primary/20"
                  : "bg-gray-100 text-text-secondary"
              )}
            >
              {index < currentStep ? (
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                index + 1
              )}
            </div>
            <span
              className={cn(
                "mt-2 text-xs font-medium whitespace-nowrap",
                index <= currentStep ? "text-text" : "text-text-secondary"
              )}
            >
              {step}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={cn(
                "mx-2 h-0.5 w-12 sm:w-16 md:w-20",
                index < currentStep ? "bg-secondary" : "bg-gray-200"
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}
