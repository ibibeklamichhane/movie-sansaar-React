import { FC, ReactNode, useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "../components/ui/button";

const STORAGE_KEY = "disclaimer-accepted";
const SHOW_DELAY_MS = 5000;

const hasAccepted = (): boolean => {
  try {
    return localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
};

const markAccepted = () => {
  try {
    localStorage.setItem(STORAGE_KEY, "true");
  } catch {
    // Storage unavailable (private mode etc.) - notes will show again next visit
  }
};

interface Step {
  title: string;
  body: ReactNode;
  buttonLabel: string;
}

const STEPS: Step[] = [
  {
    title: "Welcome to Movie Sansaar",
    body: (
      <p>
        This is a personal project I built for learning and testing. Feel free
        to look around! Just a note: none of the content is hosted here, and the
        site isn&apos;t meant for any illegal use.
      </p>
    ),
    buttonLabel: "Sounds good",
  },
  {
    title: "Quick tip",
    body: (
      <p>
        Some video sources show ads. For a smoother experience, try an ad
        blocker like <span className="text-white">uBlock Origin</span> or the{" "}
        <span className="text-white">Brave</span> browser.
      </p>
    ),
    buttonLabel: "Got it",
  },
];

const DisclaimerModal: FC = () => {
  const [stepIndex, setStepIndex] = useState<number | null>(null);

  // Let the visitor see the site first, then show the notes
  useEffect(() => {
    if (hasAccepted()) return;
    const timer = window.setTimeout(() => setStepIndex(0), SHOW_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const close = () => {
    markAccepted();
    setStepIndex(null);
  };

  const handleNext = () => {
    if (stepIndex === null) return;
    if (stepIndex < STEPS.length - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      close();
    }
  };

  if (stepIndex === null) return null;
  const step = STEPS[stepIndex];

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 backdrop-blur-[2px] px-4 animate-in fade-in duration-300">
      <div
        key={stepIndex}
        role="dialog"
        aria-modal="true"
        aria-labelledby="disclaimer-title"
        className="relative w-full max-w-xl rounded-2xl border border-white/10 bg-zinc-900/95 backdrop-blur-xl shadow-2xl shadow-black/40 p-8 animate-in fade-in zoom-in-95 duration-300"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Dismiss"
          className="absolute top-4 right-4 p-1.5 rounded-full text-gray-500 hover:text-gray-300 hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-3 pr-8">
          <h2
            id="disclaimer-title"
            className="text-2xl font-semibold text-white"
          >
            {step.title}
          </h2>
        </div>

        <div className="text-base text-gray-300 leading-relaxed">
          {step.body}
        </div>

        <div className="flex items-center justify-between mt-6 gap-4">
          <span className="text-sm text-gray-500">
            {stepIndex + 1} of {STEPS.length}
          </span>
          <Button
            type="button"
            onClick={handleNext}
            className="h-11 px-6 text-base bg-blue-300 text-zinc-900 hover:bg-blue-400 font-semibold rounded-lg"
          >
            {step.buttonLabel}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DisclaimerModal;
