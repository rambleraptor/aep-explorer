import { AppSidebar } from "@/app/sidebar/app-sidebar";
import AppBreadcrumb from "@/components/breadcrumb";
import {} from "@/components/ui/breadcrumb";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/toaster";
import { Separator } from "@radix-ui/react-separator";
import { Outlet, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/hooks/store";
import { schemaState, setSettingsAppear } from "@/state/store";
import { Home, Settings } from "lucide-react";

export default function Layout() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const state = useAppSelector(schemaState);

  const handleHomeClick = () => {
    dispatch(setSettingsAppear(false));
    navigate("/");
  };

  const handleSettingsClick = () => {
    dispatch(setSettingsAppear(true));
    navigate("/");
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
      <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <AppBreadcrumb />
          {state === 'unset' && (
            <>
              <div className="ml-auto flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleHomeClick}
                >
                  <Home className="h-4 w-4 mr-2" />
                  Home
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSettingsClick}
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
              </div>
            </>
          )}
        </header>
        <div className="p-4">
          <Outlet />
        </div>
        <Toaster />
      </SidebarInset>
    </SidebarProvider>
  );
}
