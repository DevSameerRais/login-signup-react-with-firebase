import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { GraduationCap, Users, Home } from "lucide-react";
import { Link } from "react-router-dom";

const items = [
  {
    title: "Student Management",
    url: "/add-student",
    icon: GraduationCap,
  },
  {
    title: "Trainer Management",
    url: "/add-trainer",
    icon: Users,
  },
];

export function AppSidebar() {
  return (
    <Sidebar className="bg-gradient-to-b from-blue-50 to-indigo-50 border-r border-gray-200">
      <SidebarContent>
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Home className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-lg font-bold text-gray-800">Dashboard</h2>
          </div>
        </div>
        <SidebarGroup>
          <SidebarGroupLabel className="text-gray-600 font-semibold">Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="hover:bg-blue-100 hover:text-blue-700 transition-colors">
                    <Link to={item.url} className="flex items-center space-x-3">
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
