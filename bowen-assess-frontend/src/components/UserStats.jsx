import React from "react";
import { Link } from "react-router";
import {
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  Eye,
  GraduationCap,
  LogOut,
  RefreshCw,
  SlidersHorizontal,
  User,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useSshub } from "@/contexts/SshubContext";
import { SpinnerLoader } from "@/components/Spinner";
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

const quickNavItems = [
  {
    to: "/preview",
    title: "Preview",
    description: " Inspect and scan to preview and submit pending course assessments.",
    icon: Eye,
  },
  {
    to: "/preferences",
    title: "Preferences",
    description: "Connect your student portal and configure scan settings.",
    icon: SlidersHorizontal,
  },
  {
    to: "/courses",
    title: "Courses",
    description: "View all registered courses and credit units synced from SSHUB.",
    icon: BookOpen,
  },
  {
    to: "/profile",
    title: "Profile",
    description: "Review your matric number, level, and account details.",
    icon: User,
  },
];

const UserStats = () => {
  const { user,logOut} = useAuth();
  const { sshubLoginMutation, sshubUser, isLoading, isLoggedInSshub } = useSshub();
  const { isPending } = sshubLoginMutation;

  if (isLoading || isPending || !user?.user) {
    return <SpinnerLoader fullScreen={false} label="Loading dashboard..." />;
  }

  const isPortalConnected = Boolean(sshubUser);
  const studentName = sshubUser?.student?.name ?? "User";
  const studentLevel = sshubUser?.student?.level ?? "N/A";
  const matricNo = user?.user?.matricNo


  return (
    <div className="space-y-6">
      {/* 1. Portal Session Expired Banner */}
      {(!isPortalConnected && matricNo ) && (
        <Alert className="flex flex-col items-start justify-between gap-4 border-amber-500/40 bg-amber-500/10 text-amber-950 dark:text-amber-200 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                    <div>
                      <AlertTitle className="font-semibold">
                        Portal session expired
                      </AlertTitle>
                      <AlertDescription className="text-xs opacity-90 sm:text-sm">
                       Reconnect your SSHUB student portal to sync your latest courses and assessment details.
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
                        className={`mr-1.5 h-3.5 w-3.5`}
                      />
                      Reconnect
                    </Link>
                  </Button>
                </Alert>
      )}

       {(!matricNo && !isPortalConnected) && (
        <Alert className="flex flex-col items-start justify-between gap-4 border-black bg-gray-500/10 text-amber-950 dark:text-gray-200  sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 " />
                    <div>
                      <AlertTitle className="font-semibold">
                        Create Portal Session
                      </AlertTitle>
                      <AlertDescription className="text-xs opacity-90 sm:text-sm">
                       Connect your SSHUB student portal to sync your latest courses and assessment details.
                      </AlertDescription>
                    </div>
                  </div>
        
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="shrink-0 border-black bg-background/80 hover:bg-black hover:text-white"
                  >
                    <Link to='/preferences'>
                      <RefreshCw
                        className={`mr-1.5 h-3.5 w-3.5`}
                      />
                      Connect
                    </Link>
                  </Button>
                </Alert>
      )}
      

      {/* 2. Welcome & Student Summary Card */}
      <Card className="border-border/60 shadow-sm">
        <CardHeader className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <CardTitle className="text-2xl font-bold tracking-tight">
                Welcome, {studentName}
              </CardTitle>
              <Badge
                variant={isPortalConnected ? "secondary" : "outline"}
                className="gap-1 text-xs font-medium"
              >
                {isPortalConnected ? (
                  <>
                    <CheckCircle2 className="h-3 w-3 text-foreground" />
                    Portal Active
                  </>
                ) : (
                  <>
                    <XCircle className="h-3 w-3 text-muted-foreground" />
                    Disconnected
                  </>
                )}
              </Badge>
            </div>

            <CardDescription className="flex items-center gap-2 text-sm">
              <GraduationCap className="h-4 w-4 text-foreground" />
              <span>Current Academic Level:</span>
              <span className="font-semibold text-foreground">
                {studentLevel} {studentLevel !== "N/A" ? "Level" : ""}
              </span>
            </CardDescription>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={logOut}
            className=" cursor-pointer w-fit gap-2 text-muted-foreground hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="h-4 w-4" />
            Log Out
          </Button>
        </CardHeader>
      </Card>

      {/* 3. Quick Navigation Grid (Alternative to Sidebar) */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Quick Access
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {quickNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group block rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
              >
                <Card className="h-full border-border/60 transition-all duration-200 group-hover:border-foreground/40 group-hover:bg-muted/20 group-hover:shadow-sm">
                  <CardContent className="flex items-start justify-between gap-4 p-5">
                    <div className="flex items-start gap-4">
                      {/* Icon Box */}
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-background text-foreground transition-colors group-hover:bg-foreground group-hover:text-background">
                        <Icon className="h-5 w-5" />
                      </div>

                      {/* Title & Description */}
                      <div className="space-y-1">
                        <h3 className="text-base font-semibold tracking-tight text-foreground">
                          {item.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Subtle Arrow Indicator */}
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default UserStats;
