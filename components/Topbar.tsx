
import React, { useState, useRef, useEffect } from 'react';
import { Menu, Search, Bell, User, LogOut } from 'lucide-react';
import { Input } from './ui/Input';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../App';

interface TopbarProps {
  setSidebarOpen: (open: boolean) => void;
}

const Topbar: React.FC<TopbarProps> = ({ setSidebarOpen }) => {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="flex items-center justify-between h-16 bg-card px-4 sm:px-6 lg:px-8 border-b border-border sticky top-0 z-20">
      <div className="flex items-center">
        <button onClick={() => setSidebarOpen(true)} className="lg:hidden mr-4 text-muted-foreground">
          <Menu className="h-6 w-6" />
        </button>
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search..." className="pl-9 w-64" />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <ThemeToggle />
        <button className="relative text-muted-foreground hover:text-foreground transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary/80"></span>
          </span>
        </button>
        
        <div className="relative" ref={dropdownRef}>
            <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors">
              <img src={user?.avatar} alt={user?.name} className="h-8 w-8 rounded-full" />
              <span className="hidden sm:inline text-sm font-medium">{user?.name}</span>
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-card rounded-md shadow-lg py-1 border border-border z-30">
                <div className="px-4 py-2 text-sm text-muted-foreground border-b border-border">
                  <p className="font-semibold">{user?.name}</p>
                  <p className="truncate">{user?.email}</p>
                </div>
                <a href="#/settings" onClick={() => setDropdownOpen(false)} className="flex items-center w-full text-left px-4 py-2 text-sm text-foreground hover:bg-accent">
                    <User className="mr-2 h-4 w-4" /> Profile
                </a>
                <button onClick={() => { logout(); setDropdownOpen(false); }} className="flex items-center w-full text-left px-4 py-2 text-sm text-destructive hover:bg-accent">
                  <LogOut className="mr-2 h-4 w-4" /> Logout
                </button>
              </div>
            )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
