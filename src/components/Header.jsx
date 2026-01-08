import React from 'react';
import { Search, ChevronDown, Bell, User } from 'lucide-react';

const Header = () => {
    return (
        <header className="flex justify-between items-center py-6 px-8 max-w-7xl mx-auto w-full bg-white z-50 relative">
            {/* Left: Logo */}
            <div className="w-12 h-12 opacity-90 hover:opacity-100 transition-opacity cursor-pointer">
                <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
            </div>

            {/* Center: Search & Nav */}
            <div className="flex items-center gap-12 text-charcoal/60 font-patrick text-lg">
                <div className="flex items-center gap-3 group cursor-pointer hover:text-charcoal transition-colors">
                    <Search size={20} />
                    <span>Search...</span>
                </div>

                <div className="hidden md:flex items-center gap-2 cursor-pointer hover:text-charcoal transition-colors">
                    <span>Top Authors</span>
                    <ChevronDown size={16} />
                </div>
            </div>

            {/* Right: Profile */}
            <div className="flex items-center gap-4">
                <div className="relative cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden border border-gray-100">
                        <img src="https://api.dicebear.com/9.x/avataaars/svg?seed=Roopa" alt="Profile" className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute -top-1 -right-1 bg-green-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                        5
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
