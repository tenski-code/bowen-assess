import React from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeft, Home, FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/20 px-4 py-12 text-center">
      <div className="w-full max-w-md space-y-6">
        {/* Minimalist Icon & 404 Badge */}
        <div className="flex flex-col items-center space-y-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-border/60 bg-background shadow-sm">
            <FileQuestion className="h-6 w-6 text-foreground" />
          </div>

          <span className="rounded-full border border-border bg-background px-3 py-0.5 font-mono text-xs font-semibold tracking-widest text-muted-foreground">
            ERROR 404
          </span>
        </div>

        {/* Heading & Description */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Page not found
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
          <Button
            variant="outline"
            onClick={() => navigate(-1)}
            className="w-full gap-2 sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </Button>

          <Button asChild className="w-full gap-2 sm:w-auto">
            <Link to="/dashboard">
              <Home className="h-4 w-4" />
              Back to Dashboard
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
