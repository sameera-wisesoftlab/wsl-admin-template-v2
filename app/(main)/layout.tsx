import { redirect } from "next/navigation";

import { MainLayoutClient } from "@/components/layout/MainLayoutClient";
import { SessionProvider } from "@/components/providers/SessionProvider";
import { sidebarData } from "@/data/sidebar";

// import { getSession } from "@/lib/authentication";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // const session = await getSession();
  // const notifications = await getNotifications();
  
  // Mock session and notifications (Demo Mode)
  // Replace with real session when API is connected:
  //   const session = await getSession();
  const session = {
    user: {
      id: "demo-user-id",
      name: "Demo Admin",
      email: "admin@example.com",
      role: "admin",
      privileges: ["all"],
    },
    tokens: {
      accessToken: "demo-access-token",
      refreshToken: "demo-refresh-token",
    },
    expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
  };
  
  const notifications: any[] = [];

  // if not logged in, redirect to sign-in page
  if (!session) {
    redirect("/sign-in");
  }

  const filteredSidebarData = sidebarData.filter((item) => {
    if (!item.value) {
      return true;
    }

    return (

      // Check if the user has 'all' privileges or the specific privilege
      session.user.privileges.includes("all") ||
      session.user.privileges.includes(item.value) ||
      item.value === "administrators"
    );
  });

  return (
    <SessionProvider session={session} notifications={notifications}>
      <MainLayoutClient initialSidebarData={filteredSidebarData}>
        {children}
      </MainLayoutClient>
    </SessionProvider>
  );
}
