import React from "react";
import { Spinner } from "@/components/ui/spinner";

export const SpinnerLoader = ({ 
  label = "Loading...", 
  fullScreen = true 
}) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex w-full flex-col items-center justify-center gap-3 ${
        fullScreen ? "min-h-screen bg-background/80 backdrop-blur-sm" : "py-12"
      }`}
    >
      {/* Subtle circular container around the spinner */}
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border/60 bg-background shadow-sm">
        <Spinner className="size-6 text-foreground" />
      </div>

      {/* Optional muted loading text */}
      {label && (
        <p className="animate-pulse text-sm font-medium text-muted-foreground">
          {label}
        </p>
      )}
    </div>
  );
};
