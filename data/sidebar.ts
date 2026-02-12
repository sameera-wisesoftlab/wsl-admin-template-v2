export type SidebarNavItem = {
  id: number;
  type: "link" | "sub" | "header";
  title: string;
  icon?: string;
  url?: string;
  value?: string;
  children?: SidebarNavItem[];
  count?: number;
  external?: boolean;
};

export const sidebarData: SidebarNavItem[] = [
  {
    id: 1,
    type: "link",
    title: "Dashboard",
    url: "/dashboard",
    icon: "dashboard-icon",
    value: "dashboard",
  },
  {
    id: 2,
    type: "sub",
    title: "User Management",
    icon: "customers-icon",
    value: "user-management",
    children: [
      { id: 21, type: "link", title: "All Users", url: "/user-management", value: "user-management.all" },
      { id: 22, type: "link", title: "Add User", url: "/user-management/add", value: "user-management.add" },
    ],
  },

  // ── Add your modules below ────────────────────────────
  // Example: Simple link
  // {
  //   id: 2,
  //   type: "link",
  //   title: "Users",
  //   icon: "customers-icon",
  //   value: "users",
  //   url: "/users",
  // },

  // Example: Nested sub-menu
  // {
  //   id: 3,
  //   type: "sub",
  //   title: "Settings",
  //   icon: "settings-icon",
  //   value: "settings",
  //   children: [
  //     { id: 31, type: "link", title: "General", url: "/settings/general", value: "settings.general" },
  //     { id: 32, type: "link", title: "Security", url: "/settings/security", value: "settings.security" },
  //   ],
  // },
];