import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import { ModeToggle } from "../mode-toggle";
import ProfileMenu from "../profile-menu";

const Layout = ({ children }) => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-screen bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen">
        <div className="p-4 flex justify-between items-center w-full border-b border-gray-200 bg-white/80 backdrop-blur-sm shadow-sm">
          <SidebarTrigger className="hover:bg-gray-100 rounded-lg p-2 transition-colors" />
          <div className="gap-3 flex items-center justify-center">
            <ModeToggle />
            <ProfileMenu />
          </div>
        </div>
        <div className="p-6">
          {children}
        </div>
      </main>
    </SidebarProvider>
  );
};

export default Layout;
