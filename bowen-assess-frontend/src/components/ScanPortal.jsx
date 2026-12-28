import React from "react";
import {
  Radar,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SpinnerLoader } from "@/components/Spinner";
import { Link } from "react-router";
import { apiFetch } from "@/lib/apiFetch";
import { useSshub } from "../contexts/SshubContext";
import AssessCourse from "./AssessCourse";


const ScanPortal = () => {
  const {isLoggedInSshub} = useSshub()
  const {
    data: availableCourses,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useQuery({
    queryKey: ["currentSshubUser", "availableCourses"],
    queryFn: async () => {
      const response = await apiFetch("/courses/scan", {});
      return response?.fields;
    },
    enabled: false,
  });

  if (isLoading) {
    return <SpinnerLoader fullScreen={false} label="Scanning student portal..." />;
  }

  const filteredCourses =
    availableCourses?.filter((course) => course.assessibleFields !== 0) || [];

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      {/* 1. Amber Warning Alert if Portal Scan Fails */}

      {!isLoggedInSshub && (
        <Alert className="flex flex-col items-start justify-between gap-4 border-amber-500/40 bg-amber-500/10 text-amber-950 dark:text-amber-200 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <AlertTitle className="font-semibold">
                Connect to Sshub
              </AlertTitle>
              <AlertDescription className="text-xs opacity-90 sm:text-sm">
                {error?.message ||
                  "Unable to retrieve assessable courses. Please ensure your portal session is active and try again."}
              </AlertDescription>
            </div>
          </div>

          <Button
            asChild
            size="sm"
            variant="outline"
            className="shrink-0 border-amber-500/40 bg-background/80 hover:bg-amber-500/20"
          >
            <Link to='/preferences'>
              <RefreshCw
                className={`mr-1.5 h-3.5 w-3.5 ${isFetching ? "animate-spin" : ""}`}
              />
              Connect Portal
            </Link>
          </Button>
        </Alert>
      )}
      {(error && isLoggedInSshub) && (
        <Alert className="flex flex-col items-start justify-between gap-4 border-amber-500/40 bg-amber-500/10 text-amber-950 dark:text-amber-200 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <AlertTitle className="font-semibold">
                Portal scan interrupted
              </AlertTitle>
              <AlertDescription className="text-xs opacity-90 sm:text-sm">
                {error?.message ||
                  "Unable to retrieve assessable courses. Please ensure your portal session is active and try again."}
              </AlertDescription>
            </div>
          </div>
        </Alert>
      )}

      

      {/* 2. Main Portal Scanner Card */}
      {isLoggedInSshub && (<Card className="border-border/60 shadow-sm">
        <CardHeader className="flex flex-col justify-between gap-4 border-b border-border/60 pb-5 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <CardTitle className="text-lg font-semibold">
                Portal Course Scanner
              </CardTitle>
              {availableCourses && (
                <Badge variant="secondary" className="text-xs font-medium">
                  {filteredCourses.length} Pending
                </Badge>
              )}
            </div>
            <CardDescription>
              Scan your connected portal to detect courses with pending assessments
            </CardDescription>
          </div>

          {/* Scan / Rescan Action Button */}
          <Button
            onClick={() => refetch()}
            disabled={isFetching}
            variant={availableCourses ? "outline" : "default"}
            className="w-full gap-2 sm:w-auto"
          >
            {isFetching ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Scanning...
              </>
            ) : availableCourses ? (
              <>
                <RefreshCw className="h-4 w-4" />
                Rescan Portal
              </>
            ) : (
              <>
                <Radar className="h-4 w-4" />
                Scan Portal
              </>
            )}
          </Button>
        </CardHeader>

        <CardContent className="pt-6">
          {/* Initial State: Before Scanning */}
          {!availableCourses && !error && (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border/60 bg-muted/40">
                <Radar className="h-5 w-5 text-foreground" />
              </div>
              <h3 className="mt-3 text-sm font-semibold text-foreground">
                Ready to scan your portal
              </h3>
              <p className="mt-1 max-w-sm text-xs text-muted-foreground">
                Click <span className="font-medium text-foreground">Scan Portal</span> above to fetch courses requiring lecturer/course assessment.
              </p>
            </div>
          )}

          {/* Scanned State: Courses Requiring Assessment */}
          {availableCourses && filteredCourses.length > 0 && (
            <div className="space-y-3">
              {filteredCourses.map((course, i) => (
                <div
                  key={course.courseCode || i}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-border/60 bg-muted/20 p-4 transition-colors hover:border-foreground/30 hover:bg-muted/30 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-foreground px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wide text-background">
                        {course.courseCode}
                      </span>
                      {course.assessibleFields > 0 && (
                        <Badge variant="outline" className="text-[11px] font-normal">
                          {course.assessibleFields}{" "}
                          {course.assessibleFields === 1 ? "field" : "fields"}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm font-medium leading-snug text-foreground">
                      {course.courseTitle}
                    </p>
                  </div>

                  {/* Assess Button */}
                  <div className="shrink-0">
                    <AssessCourse
                      code={course.courseCode}
                      title={course.courseTitle}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Scanned State: All Caught Up */}
          {availableCourses && filteredCourses.length === 0 && (
            <div className="flex flex-col items-center justify-center rounded-xl border border-border/60 bg-muted/20 py-10 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-background">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-sm font-semibold text-foreground">
                No courses require assessment
              </h3>
              <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                All your registered courses are already assessed and up to date.
              </p>
            </div>
          )}
        </CardContent>
      </Card>)}
    </div>
  );
};

export default ScanPortal;
