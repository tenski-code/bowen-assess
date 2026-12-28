import React from "react";
import UserStats from "@/components/UserStats";

export const Dashboard = () => {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-8">
      {/* Page Header */}
      <div className="space-y-1 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Dashboard
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your portal connection, view your courses, and preview your assessment manifest
        </p>
      </div>

      {/* Main Dashboard Content & Navigation Grid */}
      <UserStats />
    </div>
  );
};
