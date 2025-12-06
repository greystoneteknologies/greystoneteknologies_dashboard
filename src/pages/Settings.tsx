import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Bell, Shield, User, Palette } from "lucide-react";

const Settings = () => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleSave = () => {
        toast.success("Settings saved successfully");
    };

    return (
        <div className="flex h-screen w-full bg-gradient-to-br from-slate-900 via-slate-900 to-[#1a2942] relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
                backgroundImage: `linear-gradient(rgba(100, 153, 233, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(100, 153, 233, 0.1) 1px, transparent 1px)`,
                backgroundSize: '100px 100px'
            }} />

            {/* Sidebar */}
            <div className={`
                fixed inset-y-0 left-0 z-50 h-full transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0
                ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />
            </div>

            {/* Mobile Overlay */}
            {mobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
                    onClick={() => setMobileMenuOpen(false)}
                />
            )}

            <div className="flex-1 flex flex-col min-w-0 relative z-10 h-full">
                <Header onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />

                <main className="flex-1 p-6 space-y-6 w-full overflow-y-auto scrollbar-thin scrollbar-thumb-[#6499E9]/20 scrollbar-track-transparent">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-3xl font-bold text-white">Settings</h1>
                        <p className="text-slate-400">Manage your application preferences and configurations.</p>
                    </div>

                    <Tabs defaultValue="general" className="w-full">
                        <TabsList className="glass-card p-1 mb-6 bg-[#0f172a]/50 border-[#6499E9]/20">
                            <TabsTrigger value="general" className="data-[state=active]:bg-[#6499E9]/20 data-[state=active]:text-[#9EDDFF]">General</TabsTrigger>
                            <TabsTrigger value="notifications" className="data-[state=active]:bg-[#6499E9]/20 data-[state=active]:text-[#9EDDFF]">Notifications</TabsTrigger>
                            <TabsTrigger value="appearance" className="data-[state=active]:bg-[#6499E9]/20 data-[state=active]:text-[#9EDDFF]">Appearance</TabsTrigger>
                        </TabsList>

                        <TabsContent value="general">
                            <Card className="glass-card border-[#6499E9]/20">
                                <CardHeader>
                                    <CardTitle className="text-white flex items-center gap-2"><User className="h-5 w-5 text-[#9EDDFF]" /> General Settings</CardTitle>
                                    <CardDescription className="text-slate-400">Manage your account information.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="name" className="text-slate-300">Display Name</Label>
                                        <Input id="name" defaultValue="Admin User" className="bg-[#0f172a]/50 border-[#6499E9]/20 text-white" />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="email" className="text-slate-300">Email Address</Label>
                                        <Input id="email" defaultValue="admin@greystone.com" className="bg-[#0f172a]/50 border-[#6499E9]/20 text-white" />
                                    </div>
                                    <Button onClick={handleSave} className="bg-gradient-to-r from-[#6499E9] to-[#9EDDFF] text-white">Save Changes</Button>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="notifications">
                            <Card className="glass-card border-[#6499E9]/20">
                                <CardHeader>
                                    <CardTitle className="text-white flex items-center gap-2"><Bell className="h-5 w-5 text-[#9EDDFF]" /> Notification Preferences</CardTitle>
                                    <CardDescription className="text-slate-400">Choose what you want to be notified about.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-0.5">
                                            <Label className="text-white">Email Notifications</Label>
                                            <p className="text-sm text-slate-400">Receive daily summaries via email.</p>
                                        </div>
                                        <Switch />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-0.5">
                                            <Label className="text-white">System Alerts</Label>
                                            <p className="text-sm text-slate-400">Get notified about system anomalies.</p>
                                        </div>
                                        <Switch defaultChecked />
                                    </div>
                                    <Button onClick={handleSave} className="bg-gradient-to-r from-[#6499E9] to-[#9EDDFF] text-white">Save Preferences</Button>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="appearance">
                            <Card className="glass-card border-[#6499E9]/20">
                                <CardHeader>
                                    <CardTitle className="text-white flex items-center gap-2"><Palette className="h-5 w-5 text-[#9EDDFF]" /> Appearance</CardTitle>
                                    <CardDescription className="text-slate-400">Customize the look and feel of the dashboard.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-0.5">
                                            <Label className="text-white">Dark Mode</Label>
                                            <p className="text-sm text-slate-400">Toggle between light and dark themes.</p>
                                        </div>
                                        <Switch defaultChecked disabled />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-0.5">
                                            <Label className="text-white">Compact Mode</Label>
                                            <p className="text-sm text-slate-400">Reduce spacing for higher information density.</p>
                                        </div>
                                        <Switch />
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </main>
            </div>
        </div>
    );
};

export default Settings;
