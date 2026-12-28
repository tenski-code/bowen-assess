import { useState } from "react";
import { NavLink, Link } from "react-router";
import { useSshub } from "../contexts/SshubContext";
import {
  LayoutDashboard,
  Eye,
  SlidersHorizontal,
  BookOpen,
  User,
  LogOut,
  MoreHorizontal,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import viteLogo from "@/assets/vite.svg";

const mainNavItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/preview", label: "Preview", icon: Eye },
  { to: "/preferences", label: "Preferences", icon: SlidersHorizontal },
  { to: "/courses", label: "Courses", icon: BookOpen },
];

export function SideBar({ user, onSignOut }) {
  const [isMobileMoreOpen, setIsMobileMoreOpen] = useState(false);
   const { sshubLoginMutation,sshubUser,isLoading,isLoggedInSshub } = useSshub()

  // First 3 items for the mobile bottom bar
  const mobilePrimaryItems = mainNavItems.slice(0, 3);
  // Remaining items (Courses + Profile) for the mobile "More" drawer
  const mobileOverflowItems = [
    ...mainNavItems.slice(3),
    { to: "/profile", label: "Profile", icon: User },
  ];

  return (
    <>
      {/* =========================================================
          DESKTOP: Hover-Expandable Left Sidebar
      ========================================================= */}
      <aside className="group fixed inset-y-0 left-0 z-40 hidden w-16 flex-col justify-between border-r border-border bg-background transition-all duration-300 ease-in-out hover:w-64 md:flex">
        {/* Top Section: Brand + Main Navigation */}
        <div className="flex flex-col gap-6 px-3 py-5">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-3.5 overflow-hidden px-1.5"
          >
            <img
              src='/bowen-assess-logo.svg'
              alt="Bowen Assess"
              className="h-7 w-7 shrink-0 object-contain"
            />
            <span className="whitespace-nowrap text-lg font-bold tracking-tight text-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              Bowen Assess
            </span>
          </Link>

          {/* Main Links */}
          <nav className="flex flex-col gap-1.5">
            {mainNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3.5 overflow-hidden rounded-lg px-2.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    }`
                  }
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span className="whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    {item.label}
                  </span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section: Profile + Sign Out */}
        <div className="flex flex-col gap-1.5 border-t border-border px-3 py-4">
          {/* Profile Link */}
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `flex items-center gap-3.5 overflow-hidden rounded-lg px-2.5 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`
            }
          >
            <User className="h-5 w-5 shrink-0" />
            <div className="flex flex-col overflow-hidden whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <span className="truncate font-medium text-foreground group-hover:text-inherit">
                {sshubUser?.student?.name || "Profile"}
              </span>
              {sshubUser?.student?.level && (
                <span className="truncate text-xs opacity-70">
                  {sshubUser?.student?.level}
                </span>
              )}
            </div>
          </NavLink>

          {/* Sign Out Button */}
          <button
            type="button"
            onClick={onSignOut}
            className="flex w-full items-center gap-3.5 overflow-hidden rounded-lg px-2.5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="h-5 w-5 shrink-0" />
            <span className="whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              Sign out
            </span>
          </button>
        </div>
      </aside>

      {/* =========================================================
          MOBILE: Fixed 4-Item Bottom Navigation + "More" Drawer
      ========================================================= */}
      <nav className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center justify-around border-t border-border bg-background/95 px-2 backdrop-blur-md md:hidden">
        {/* First 3 Primary Links */}
        {mobilePrimaryItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-1 flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition-colors ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className={`flex h-8 w-12 items-center justify-center rounded-full transition-colors ${
                      isActive ? "bg-foreground text-background" : ""
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}

        {/* 4th Item: "More" Trigger + Slide-Up Bottom Drawer */}
        <Sheet open={isMobileMoreOpen} onOpenChange={setIsMobileMoreOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className="flex flex-1 flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <div className="flex h-8 w-12 items-center justify-center rounded-full">
                <MoreHorizontal className="h-5 w-5" />
              </div>
              <span>More</span>
            </button>
          </SheetTrigger>

          <SheetContent side="bottom" className="rounded-t-2xl px-4 pb-8 pt-4">
            <SheetHeader className="mb-4 border-b pb-3 text-left">
              <SheetTitle className="text-base font-semibold">
                More Options
              </SheetTitle>
            </SheetHeader>

            <div className="flex flex-col gap-2">
              {/* Remaining Links (Courses & Profile) */}
              {mobileOverflowItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setIsMobileMoreOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-foreground text-background"
                          : "text-foreground hover:bg-accent"
                      }`
                    }
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}

              {/* Sign Out inside Bottom Drawer */}
              <button
                type="button"
                onClick={() => {
                  setIsMobileMoreOpen(false);
                  onSignOut?.();
                }}
                className="mt-2 flex w-full items-center gap-3 rounded-xl border border-border/60 px-3 py-3 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
              >
                <LogOut className="h-5 w-5" />
                <span>Sign out</span>
              </button>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </>
  );
}
