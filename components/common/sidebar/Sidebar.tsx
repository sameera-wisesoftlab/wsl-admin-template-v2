"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { LogOut, CircleUser, ChevronsRight } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import Logo from "../Logo";
import { logout } from "@/lib/authentication";
import type { SidebarNavItem } from "@/data/sidebar";
import { clearAuthData } from "@/hooks/api/auth/useAuth";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuHeader,
} from "@/components/ui/sidebar-menu";

interface SidebarProps {
  filteredSidebarData: SidebarNavItem[];
}

export default function Sidebar({ filteredSidebarData }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    // Clear session storage
    clearAuthData();
    
    await logout();
    router.push("/sign-in");
  };

  // Collect every URL defined in the sidebar so we can detect "more-specific" siblings
  const allUrls = filteredSidebarData.flatMap((item) =>
    item.children?.map((child) => child.url).filter(Boolean) ?? (item.url ? [item.url] : [])
  ) as string[];

  const isLinkActive = (url?: string) => {
    if (!url) return false;
    if (pathname === url) return true;

    // Prefix match — but only when no sibling URL is a better (longer) match
    if (pathname.startsWith(url + "/") || pathname.startsWith(url + "?")) {
      const hasMoreSpecificMatch = allUrls.some(
        (other) =>
          other !== url &&
          other.startsWith(url + "/") &&
          (pathname === other || pathname.startsWith(other + "/") || pathname.startsWith(other + "?"))
      );

      return !hasMoreSpecificMatch;
    }

    return false;
  };

  const renderNavItem = (item: SidebarNavItem) => {
    switch (item.type) {
      case "header":
        return <SidebarMenuHeader key={item.id}>{item.title}</SidebarMenuHeader>;

      case "sub":
        return (
          <Collapsible
            key={item.id}
            defaultOpen={item.children?.some((child) => isLinkActive(child.url))}
          >
            <SidebarMenuItem>
              <CollapsibleTrigger className="w-full group">
                <SidebarMenuButton
                  level="main"
                  icon={item.icon}
                  hasSubMenu={true}
                  className="group-data-[state=open]:bg-[#F1F5F9] dark:group-data-[state=open]:bg-slate-800/60"
                >
                  {item.title}
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {item.children?.map((child) => (
                    <SidebarMenuItem key={child.id}>
                      {child.external ? (
                        <a
                          href={child.url!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block"
                        >
                          <SidebarMenuButton
                            level="sub"
                            icon={child.icon}
                            active={false}
                            count={child.count}
                          >
                            {child.title}
                          </SidebarMenuButton>
                        </a>
                      ) : (
                        <Link href={child.url!} prefetch={false}>
                          <SidebarMenuButton
                            level="sub"
                            icon={child.icon}
                            active={isLinkActive(child.url)}
                            count={child.count}
                          >
                            {child.title}
                          </SidebarMenuButton>
                        </Link>
                      )}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        );

      case "link":
      default:
        if (item.external) {
          return (
            <SidebarMenuItem key={item.id}>
              <a
                href={item.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <SidebarMenuButton
                  level="main"
                  icon={item.icon}
                  active={false}
                >
                  {item.title}
                </SidebarMenuButton>
              </a>
            </SidebarMenuItem>
          );
        }
        
        return (
          <SidebarMenuItem key={item.id}>
            <Link href={item.url!} prefetch={false}>
                <SidebarMenuButton
                  level="main"
                  icon={item.icon}
                  active={isLinkActive(item.url)}
                >
                {item.title}
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        );
    }
  };

  return (
    <div className="hidden w-64 shrink-0 border-r bg-white dark:bg-slate-950 lg:block">
      <div className="flex h-full max-h-screen flex-col">
        <div className="flex h-16 items-center border-b border-slate-200 bg-white dark:bg-slate-950 dark:border-slate-800 px-6 py-[11px] shadow-[0_4px_12px_8px_rgba(0,0,0,0.05)]">
          <div className="w-full">
            <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
              <Logo disableLink />
            </Link>
          </div>
        </div>

        <ScrollArea className="flex-1">
          <SidebarMenu className="px-4 py-4">{filteredSidebarData.map(renderNavItem)}</SidebarMenu>
        </ScrollArea>
        <div className="mt-auto border-t border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-950 p-4 flex flex-col gap-[6px] shadow-[0_-1px_2px_0_rgba(16,24,40,0.05)]">
          {/* Notification Item */}
          <div className="flex w-full items-center gap-3 rounded-md px-2 py-1.5 h-8 hover:bg-[var(--brand-primary-light)] transition-colors cursor-pointer">
            <i className="notification-bell-icon h-4 w-4 shrink-0 text-[#0F172B] dark:text-slate-200" />
            <span className="flex-1 truncate font-[Inter] text-sm font-medium leading-5 text-[#0F172B] dark:text-slate-200">
              Notification
            </span>
            <span className="ml-auto text-sm font-medium text-[#64748B]">0</span>
          </div>

          {/* User Profile Item */}
          <div className="flex w-[224px] items-center justify-between rounded-[6px] border border-[#E2E8F0] dark:border-slate-700 bg-[#F1F5F9] dark:bg-slate-900 pt-[6px] pr-[7px] pb-[6px] pl-0 cursor-pointer">
            <div className="flex items-center gap-2 pl-1 overflow-hidden flex-1">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white dark:bg-slate-800">
                <CircleUser className="h-4 w-4 text-[#0F172B] dark:text-slate-200" strokeWidth={1.5} />
              </div>
              <span className="flex-1 truncate font-[Inter] text-sm font-medium leading-5 text-[#0F172B] dark:text-slate-200">
                First Name + Last Name
              </span>
            </div>
            <ChevronsRight className="h-4 w-4 text-[#94A3B8]" strokeWidth={1.5} />
          </div>

          {/* Logout Button */}
          <div className="pt-2"> 
            <Button variant="ghost" className="w-full justify-start gap-3 px-2 h-auto py-2 hover:bg-[var(--brand-primary-light)]" onClick={handleLogout}>
              <LogOut className="h-5 w-5 text-[#0F172B] dark:text-slate-200" />
              <span className="flex-1 text-left truncate font-[Inter] text-sm font-medium leading-5 text-[#0F172B] dark:text-slate-200">
                Log out
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}