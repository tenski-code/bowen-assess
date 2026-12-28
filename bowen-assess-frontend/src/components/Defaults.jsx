import React, { useState, useEffect } from "react";
import { RotateCcw, Save, Star } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const ratingOptions = [
  { id: 1, value: 1, label: "Poor" },
  { id: 2, value: 2, label: "Fair" },
  { id: 3, value: 3, label: "Good" },
  { id: 4, value: 4, label: "Very Good" },
  { id: 5, value: 5, label: "Excellent" },
];

const Defaults = () => {
  const [defaults, setDefaults] = useState({
    radioVal: 3,
    commentBoxVal: "nil",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const ratings = JSON.parse(localStorage.getItem("ratings"));
    if (ratings) {
      setDefaults({ ...ratings });
    }
    setLoading(false);
  }, []);

  function handleClick(value) {
    setDefaults((prev) => ({ ...prev, radioVal: value }));
  }

  function changeDefaults() {
    localStorage.setItem("ratings", JSON.stringify(defaults));
    toast.success("Defaults saved", {
      description: `Default rating set to ${defaults.radioVal}/5.`,
    });
  }

  function resetDefaults() {
    const resetValues = {
      radioVal: 3,
      commentBoxVal: "nil",
    };
    setDefaults(resetValues);
    localStorage.setItem("ratings", JSON.stringify(resetValues));
    toast.info("Defaults reset", {
      description: "Assessment rating and comment restored to default.",
    });
  }

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="border-b border-border/60 pb-4">
        <CardTitle className="text-lg font-semibold">
          Assessment Defaults
        </CardTitle>
        <CardDescription>
          Choose the default rating score and comment submitted when assessing courses
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6 pt-6">
        {/* Rating Scale Selector (1–5) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Default Rating Score</Label>
            <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <Star className="h-3.5 w-3.5 fill-foreground text-foreground" />
              Selected: {defaults.radioVal} / 5
            </span>
          </div>

          {!loading && (
            <div className="grid grid-cols-5 gap-2 sm:gap-3">
              {ratingOptions.map((b) => {
                const isSelected = defaults.radioVal === b.value;
                return (
                  <Button
                    key={b.id}
                    type="button"
                    variant={isSelected ? "default" : "outline"}
                    onClick={() => handleClick(b.value)}
                    className={`flex h-14 flex-col items-center justify-center gap-0.5 transition-all ${
                      isSelected
                        ? "ring-2 ring-foreground ring-offset-2 ring-offset-background"
                        : "hover:border-foreground/40"
                    }`}
                  >
                    <span className="text-base font-bold">{b.value}</span>
                    <span className="hidden text-[10px] font-normal opacity-80 sm:inline">
                      {b.label}
                    </span>
                  </Button>
                );
              })}
            </div>
          )}
        </div>

        {/* Default Comment Textarea */}
        <div className="space-y-2">
          <Label htmlFor="comment">Default Comment</Label>
          <Textarea
            id="comment"
            rows={3}
            placeholder="Enter a default comment (e.g. nil, Great lectures)"
            value={defaults.commentBoxVal}
            onChange={(e) =>
              setDefaults((prev) => ({
                ...prev,
                commentBoxVal: e.target.value,
              }))
            }
            className="resize-none"
          />
          <p className="text-xs text-muted-foreground">
            This comment will automatically fill the feedback box during course assessment.
          </p>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col-reverse gap-2.5 border-t border-border/60 pt-4 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={resetDefaults}
          className="w-full gap-2 sm:w-auto cursor-pointer "
        >
          <RotateCcw className="h-4 w-4" />
          Reset Defaults
        </Button>

        <Button
          type="button"
          onClick={changeDefaults}
          className="w-full gap-2 sm:w-auto cursor-pointer"
        >
          <Save className="h-4 w-4" />
          Save Defaults
        </Button>
      </CardFooter>
    </Card>
  );
};

export default Defaults;
