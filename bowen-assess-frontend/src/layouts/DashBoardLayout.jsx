import { SideBar } from "@/components/SideBar";
import { Outlet } from "react-router";
export function DashboardLayout({ user, handleSignOut }) {
  return (
    <div className="min-h-screen bg-muted/20">
      <SideBar user={user} onSignOut={handleSignOut} />

      {/* Main Content Area: leaves space for w-16 sidebar on desktop and h-16 bar on mobile */}
      <main className="pb-20 md:pb-8 md:pl-16">
        <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8"><Outlet/></div>
      </main>
    </div>
  );
}
