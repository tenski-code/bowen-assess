import React from "react";
import { Check, Loader2, Play } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/apiFetch";

const AssessCourse = ({ code, title }) => {
  const cleanCode = code?.trim();
  const defaults = {radioVal:3,commentBoxVal:'nil'} 
  const ratings = JSON.parse(localStorage.getItem('ratings')) ?? defaults
  console.log('ratings here -',ratings)

  const {
    mutate: assessCourse,
    isPending,
    isSuccess,
  } = useMutation({
    mutationFn: async () => {
      return await apiFetch(
        `/courses/assess/${encodeURIComponent(cleanCode)}`,
        {
          method: "POST",
          data:ratings ?? ''
        }
      );
    },
    onSuccess: (data) => {
      toast.success(`${cleanCode} Assessed`, {
        description:
          data?.message ||
          `${title || cleanCode} has been successfully assessed on your portal.`,
      });
    },
    onError: (err) => {
      toast.error(`Failed to assess ${cleanCode}`, {
        description:
          err?.message ||
          "Something went wrong while submitting this assessment. Please try again.",
      });
    },
  });

  return (
    <Button
      size="sm"
      variant={isSuccess ? "secondary" : "default"}
      onClick={() => assessCourse()}
      disabled={isPending || isSuccess}
      className="w-full min-w-[135px] gap-1.5 sm:w-auto"
    >
      {isPending ? (
        <>
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
          Assessing...
        </>
      ) : isSuccess ? (
        <>
          <Check className="h-3.5 w-3.5 text-foreground" />
          Assessed
        </>
      ) : (
        <>
          <Play className="h-3.5 w-3.5" />
          Assess Course
        </>
      )}
    </Button>
  );
};

export default AssessCourse;
