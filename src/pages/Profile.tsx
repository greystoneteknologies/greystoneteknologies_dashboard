import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Shield, Mail, User as UserIcon, Calendar } from "lucide-react";
import { auth } from "@/integrations/firebase/client";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";

const Profile = () => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [user, setUser] = useState<FirebaseUser | null>(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            setUser(firebaseUser);
        });

        return () => unsubscribe();
    }, []);

    const getUserInitials = () => {
        if (!user?.email) return "U";
        return user.email.substring(0, 2).toUpperCase();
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
                        <h1 className="text-3xl font-bold text-white">User Profile</h1>
                        <p className="text-slate-400">View and manage your profile details.</p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-[300px_1fr]">
                        {/* Profile Card */}
                        <Card className="glass-card border-[#6499E9]/20 h-fit">
                            <CardContent className="pt-6 flex flex-col items-center text-center">
                                <Avatar className="h-24 w-24 border-2 border-[#6499E9] shadow-lg shadow-[#6499E9]/20 mb-4">
                                    <AvatarFallback className="bg-gradient-to-br from-[#6499E9] to-[#9EDDFF] text-white text-2xl font-bold">
                                        {getUserInitials()}
                                    </AvatarFallback>
                                </Avatar>
                                <h2 className="text-xl font-bold text-white mb-1">{user?.email?.split('@')[0] || "User"}</h2>
                                <p className="text-sm text-slate-400 mb-4">{user?.email}</p>
                                <Badge className="bg-[#6499E9]/20 text-[#9EDDFF] hover:bg-[#6499E9]/30 mb-6">Administrator</Badge>

                                <div className="w-full space-y-2 text-left text-sm">
                                    <div className="flex justify-between py-2 border-b border-[#6499E9]/10">
                                        <span className="text-slate-400">Status</span>
                                        <span className="text-green-400">Active</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-[#6499E9]/10">
                                        <span className="text-slate-400">Joined</span>
                                        <span className="text-white">Jan 2025</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Details */}
                        <div className="space-y-6">
                            <Card className="glass-card border-[#6499E9]/20">
                                <CardHeader>
                                    <CardTitle className="text-white flex items-center gap-2"><Shield className="h-5 w-5 text-[#9EDDFF]" /> Security Information</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between p-4 rounded-lg bg-[#6499E9]/5 border border-[#6499E9]/10">
                                        <div>
                                            <p className="text-white font-medium">Password</p>
                                            <p className="text-xs text-slate-400">Last changed 3 months ago</p>
                                        </div>
                                        <Button variant="outline" size="sm" className="border-[#6499E9]/30 text-[#9EDDFF] hover:bg-[#6499E9]/10">Change</Button>
                                    </div>
                                    <div className="flex items-center justify-between p-4 rounded-lg bg-[#6499E9]/5 border border-[#6499E9]/10">
                                        <div>
                                            <p className="text-white font-medium">Two-Factor Authentication</p>
                                            <p className="text-xs text-slate-400">Currently disabled</p>
                                        </div>
                                        <Button variant="outline" size="sm" className="border-[#6499E9]/30 text-[#9EDDFF] hover:bg-[#6499E9]/10">Enable</Button>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="glass-card border-[#6499E9]/20">
                                <CardHeader>
                                    <CardTitle className="text-white flex items-center gap-2"><Mail className="h-5 w-5 text-[#9EDDFF]" /> Contact Details</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid gap-1">
                                        <p className="text-sm text-slate-400">Primary Email</p>
                                        <p className="text-white">{user?.email}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Profile;
