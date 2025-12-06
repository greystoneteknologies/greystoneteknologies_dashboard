import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    LayoutDashboard,
    BarChart2,
    FileText,
    Settings,
    ChevronLeft,
    ChevronRight,
    LogOut,
    User
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "sonner";
import { auth } from "@/integrations/firebase/client";
import { signOut } from "firebase/auth";

interface SidebarProps {
    collapsed: boolean;
    setCollapsed: (collapsed: boolean) => void;
}

export const Sidebar = ({ collapsed, setCollapsed }: SidebarProps) => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleSignOut = async () => {
        try {
            await signOut(auth);
            toast.success("Signed out successfully");
            navigate("/auth");
        } catch (error: any) {
            toast.error("Failed to sign out");
        }
    };

    const navItems = [
        { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
        { icon: BarChart2, label: "Analytics", path: "/analytics" },
        { icon: FileText, label: "Reports", path: "/reports" },
        { icon: Settings, label: "Settings", path: "/settings" },
    ];

    return (
        <div
            className={cn(
                "h-full flex flex-col bg-[#0f172a]/95 backdrop-blur-xl border-r border-primary/20 transition-all duration-300",
                collapsed ? "w-16" : "w-64"
            )}
        >
            {/* Toggle Button */}
            <Button
                variant="ghost"
                size="icon"
                className="absolute -right-3 top-6 h-6 w-6 rounded-full border border-primary/30 bg-[#0f172a] text-secondary hover:bg-primary/20 hover:text-white hidden md:flex"
                onClick={() => setCollapsed(!collapsed)}
            >
                {collapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
            </Button>

            {/* Logo Area */}
            {!collapsed && (
                <div className="flex items-center justify-center p-4 h-16">
                    <img src="/logo.webp?v=2" alt="GreyStone Analytics" className="h-12 w-auto" />
                </div>
            )}

            {/* Navigation Items */}
            <div className="flex-1 py-6 space-y-2 px-2">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;

                    return (
                        <Button
                            key={item.path}
                            variant="ghost"
                            className={cn(
                                "w-full justify-start transition-all duration-200",
                                collapsed ? "px-2 justify-center" : "px-4",
                                isActive
                                    ? "bg-primary/10 text-secondary border-r-2 border-secondary"
                                    : "text-slate-400 hover:text-white hover:bg-primary/5"
                            )}
                            onClick={() => navigate(item.path)}
                        >
                            <Icon className={cn("h-5 w-5", isActive ? "text-secondary" : "text-slate-400", !collapsed && "mr-3")} />
                            {!collapsed && <span>{item.label}</span>}
                        </Button>
                    );
                })}
            </div>

            {/* User Profile / Bottom Section */}
            <div className="p-2 border-t border-primary/10">
                <Button
                    variant="ghost"
                    className={cn(
                        "w-full justify-start text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors",
                        collapsed ? "px-2 justify-center" : "px-4"
                    )}
                    onClick={handleSignOut}
                >
                    <LogOut className={cn("h-5 w-5", !collapsed && "mr-3")} />
                    {!collapsed && <span>Sign Out</span>}
                </Button>
            </div>
        </div>
    );
};
