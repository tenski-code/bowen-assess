import React from "react";
import { User, Mail, Hash, GraduationCap } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import { useSshub } from "@/components/SshubContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const Profile = () => {
  const { user } = useAuth();
  const { sshubUser } = useSshub();

  const studentName = sshubUser?.student?.name || "Student Name";
  const studentLevel = sshubUser?.student?.level || "N/A";
  const email = user?.user?.email || "Not provided";
  const matricNo = user?.user?.matricNo
    ? user.user.matricNo.toUpperCase()
    : "N/A";

  // Generate clean initials for the avatar circle (e.g., "John Doe" -> "JD")
  const initials = studentName
    .trim()
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        {/* Page Heading */}
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Profile
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Your Bowen Assess student account details
          </p>
        </div>

        {/* Profile Information Card */}
        <Card className="border-border/60 shadow-sm">
          <CardHeader className="flex flex-col items-center space-y-3 pb-6 text-center">
            {/* Minimalist Initials Avatar */}
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-border bg-foreground text-lg font-bold tracking-wider text-background shadow-sm">
              {initials || <User className="h-7 w-7" />}
            </div>

            <div className="space-y-1.5">
              <CardTitle className="text-xl font-semibold">
                {studentName}
              </CardTitle>
              <CardDescription className="flex items-center justify-center gap-2">
                <Badge variant="secondary" className="font-medium">
                  {studentLevel} Level
                </Badge>
              </CardDescription>
            </div>
          </CardHeader>

          <Separator />

          <CardContent className="space-y-4 pt-6">
            {/* Matric Number Row */}
            <div className="flex items-center justify-between rounded-lg border border-border/50 bg-muted/30 px-4 py-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Hash className="h-4 w-4 text-foreground" />
                <span>Matric No</span>
              </div>
              <span className="font-mono text-sm font-semibold text-foreground">
                {matricNo}
              </span>
            </div>

            {/* Email Row */}
            <div className="flex items-center justify-between rounded-lg border border-border/50 bg-muted/30 px-4 py-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-foreground" />
                <span>Email</span>
              </div>
              <span className="truncate pl-4 text-sm font-medium text-foreground">
                {email}
              </span>
            </div>

            {/* Academic Level Row */}
            <div className="flex items-center justify-between rounded-lg border border-border/50 bg-muted/30 px-4 py-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <GraduationCap className="h-4 w-4 text-foreground" />
                <span>Level</span>
              </div>
              <span className="text-sm font-medium text-foreground">
                {studentLevel}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;
