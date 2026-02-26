import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

/**
 * Root layout for all authenticated dashboard pages.
 * Composes Sidebar + Navbar + Outlet for nested routes.
 * Sidebar is 256px on desktop, off-canvas on mobile.
 */
const DashboardLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
    const closeSidebar = () => setIsSidebarOpen(false);

    return (
        <div className="min-h-screen bg-gray-50">
            <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

            {/* Main content area — offset by sidebar width on desktop */}
            <div className="lg:ml-64 flex flex-col min-h-screen">
                <Navbar onMenuToggle={toggleSidebar} />

                <main className="flex-1 p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
