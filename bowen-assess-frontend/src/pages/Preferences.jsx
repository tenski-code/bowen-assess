import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Radar,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { useSshub } from "@/components/SshubContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Defaults from "@/components/Defaults";

const ConnectPortal = () => {
  const [sshubCurrentUser, setSshubCurrentUser] = useState({
    matricNum: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const { sshubLoginMutation, isLoggedInSshub } = useSshub();
  const { mutateAsync: login, isPending, error } = sshubLoginMutation;

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    const { matricNum, password } = sshubCurrentUser;

    try {
      await login({
        matricNum,
        password,
      });
      toast.success("Portal connected", {
        description: "Your SSHUB session is now active.",
      });
      navigate("/dashboard");
    } catch (err) {
      toast.error("Portal connection failed", {
        description:
          err?.message || "Could not log in to SSHUB portal. Check your credentials.",
      });
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6 px-4 py-8">
      {/* Centered Page Heading */}
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Preferences
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Connect your SSHUB portal and configure default assessment ratings
        </p>
      </div>

      {/* Amber Error Alert if Portal Login Fails */}
      {error && (
        <Alert className="border-amber-500/40 bg-amber-500/10 text-amber-950 dark:text-amber-200">
          <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          <AlertTitle className="font-semibold">
            Could not log in to SSHUB Portal
          </AlertTitle>
          <AlertDescription className="text-xs opacity-90 sm:text-sm">
            {error?.message ||
              "Please verify your matric number and portal password and try again."}
          </AlertDescription>
        </Alert>
      )}

      {/* Card 1: Portal Connection Form */}
      <Card className="border-border/60 shadow-sm">
        <CardHeader className="flex flex-col justify-between gap-2 border-b border-border/60 pb-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <CardTitle className="text-lg font-semibold">
              SSHUB Portal Connection
            </CardTitle>
            <CardDescription>
              Sign in with your student portal credentials to sync courses
            </CardDescription>
          </div>

          <Badge
            variant={isLoggedInSshub ? "secondary" : "outline"}
            className="w-fit gap-1.5 text-xs font-medium"
          >
            {isLoggedInSshub ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-foreground" />
                Connected
              </>
            ) : (
              <>
                <ShieldCheck className="h-3.5 w-3.5 text-muted-foreground" />
                Not Connected
              </>
            )}
          </Badge>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4 pt-6">
            {/* Matric Number Field */}
            <div className="space-y-2">
              <Label htmlFor="matricNum">Matric Number</Label>
              <Input
                id="matricNum"
                type="text"
                placeholder="e.g. BU25XXXXXXX"
                value={sshubCurrentUser.matricNum}
                onChange={(e) =>
                  setSshubCurrentUser((prev) => ({
                    ...prev,
                    matricNum: e.target.value,
                  }))
                }
                disabled={isPending || isLoggedInSshub}
                className="font-mono uppercase"
                required
              />
            </div>

            {/* Portal Password Field */}
            <div className="space-y-2">
              <Label htmlFor="sshub-password">Portal Password</Label>
              <div className="relative">
                <Input
                  id="sshub-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={sshubCurrentUser.password}
                  onChange={(e) =>
                    setSshubCurrentUser((prev) => ({
                      ...prev,
                      password: e.target.value,
                    }))
                  }
                  disabled={isPending || isLoggedInSshub}
                  className="pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex flex-col gap-3 border-t border-border/60 pt-4 sm:flex-row sm:justify-between">
            <Button
              type="submit"
              disabled={isPending || isLoggedInSshub}
              className="w-full sm:w-auto cursor-pointer"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Connecting...
                </>
              ) : isLoggedInSshub ? (
                "Portal Active"
              ) : (
                "Connect Portal"
              )}
            </Button>

            {isLoggedInSshub && (
              <Button asChild variant="outline" className="w-full gap-2 sm:w-auto">
                <Link to="/preview">
                  <Radar className="h-4 w-4" />
                  Scan Portal
                </Link>
              </Button>
            )}
          </CardFooter>
        </form>
      </Card>

      {/* Card 2: Assessment Defaults */}
      <Defaults />
    </div>
  );
};

export default ConnectPortal;
