import { useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import useSession from '../../hooks/useSession';
import useCart from '../../hooks/useCart';
import Badge from '../ui/Badge';

const pageTitles = {
    '/dashboard/products': 'Products',
    '/dashboard/cart': 'Cart',
    '/dashboard/profile': 'Profile',
};

const Navbar = ({ onMenuToggle }) => {
    const location = useLocation();
    const { logout } = useAuth();
    const { formattedTime } = useSession();
    const { totalItems } = useCart();

    const pageTitle = pageTitles[location.pathname] || 'Dashboard';

    return (
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
                {/* Left: hamburger + title */}
                <div className="flex items-center gap-4">
                    <button
                        id="menu-toggle"
                        onClick={onMenuToggle}
                        className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors duration-150 text-gray-600"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>
                    </button>
                    <h1 className="text-2xl font-bold text-gray-900">{pageTitle}</h1>
                </div>

                {/* Right: timer, cart badge, logout */}
                <div className="flex items-center gap-3 sm:gap-5">
                    {/* Session countdown */}
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-100">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-blue-500">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="font-mono text-sm font-semibold text-blue-700">{formattedTime}</span>
                    </div>

                    {/* Cart badge */}
                    <div className="relative">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-500">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                        </svg>
                        {totalItems > 0 && (
                            <Badge
                                count={totalItems}
                                className="absolute -top-2 -right-2"
                            />
                        )}
                    </div>

                    {/* Logout button */}
                    <button
                        id="logout-btn"
                        onClick={logout}
                        className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors duration-150"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                        </svg>
                        Logout
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
