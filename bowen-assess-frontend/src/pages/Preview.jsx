import React from "react";
import ScanPortal from "@/components/ScanPortal";

const Preview = () => {
  return (
    <div className="flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-3xl space-y-6">
        {/* Centered Page Heading */}
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Preview
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Connect your portal and scan to preview and submit pending course assessments
          </p>
        </div>

        {/* Portal Scanner & Assessable Courses */}
        <ScanPortal />
      </div>
    </div>
  );
};

export default Preview;
