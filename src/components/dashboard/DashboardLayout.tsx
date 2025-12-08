import { useState } from 'react';
import { Header } from '@/components/dashboard/Header';
import { Sidebar } from '@/components/dashboard/Sidebar';

interface DashboardLayoutProps {
    children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="flex h-screen w-full bg-gradient-to-br from-primary via-primary to-secondary relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
                backgroundImage: `linear-gradient(rgba(11, 102, 106, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(11, 102, 106, 0.1) 1px, transparent 1px)`,
                backgroundSize: '50px 50px'
            }} />
            <div className="absolute -right-1/4 -top-1/4 w-2/3 h-2/3 rounded-full bg-primary/20 filter blur-3xl animate-pulse pointer-events-none" />
            <div className="absolute -left-1/4 -bottom-1/4 w-1/2 h-1/2 rounded-full bg-secondary/15 filter blur-3xl animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />

            {/* Sidebar - Desktop & Mobile */}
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
                
                {/* Main Content */}
                <main className="flex-1 p-2 sm:p-3 space-y-2 sm:space-y-3 w-full overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
