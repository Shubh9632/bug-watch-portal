
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Bell, Bug, ChartBar, User, Users } from 'lucide-react';
import { getCurrentUser, hasRole, logout } from '@/utils/auth';
import { toast } from 'sonner';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getCurrentUser();
  
  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  // Don't show navbar on the login page
  if (location.pathname === '/') {
    return null;
  }

  if (!user) {
    return null;
  }

  const isAdmin = hasRole('admin');

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link to="/dashboard" className="flex items-center mr-4">
          <Bug className="h-6 w-6 mr-2 text-primary" />
          <span className="text-lg font-bold">Bug Tracker</span>
        </Link>
        
        <nav className="flex-1 flex items-center space-x-1 md:space-x-4">
          <Link 
            to="/dashboard" 
            className={`text-sm font-medium transition-colors hover:text-primary ${
              location.pathname === '/dashboard' ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            Dashboard
          </Link>
          
          {user.role === 'tester' && (
            <Link 
              to="/report-bug" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === '/report-bug' ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              Report Bug
            </Link>
          )}
          
          {isAdmin && (
            <Link 
              to="/users" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === '/users' ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              User Management
            </Link>
          )}
          
          {isAdmin && (
            <Link 
              to="/stats" 
              className={`hidden md:inline-flex text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === '/stats' ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              Statistics
            </Link>
          )}
        </nav>
        
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-destructive"></span>
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer">
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              {isAdmin && (
                <DropdownMenuItem className="cursor-pointer" onClick={() => navigate('/users')}>
                  <Users className="mr-2 h-4 w-4" />
                  <span>User Management</span>
                </DropdownMenuItem>
              )}
              {isAdmin && (
                <DropdownMenuItem className="cursor-pointer" onClick={() => navigate('/stats')}>
                  <ChartBar className="mr-2 h-4 w-4" />
                  <span>Statistics</span>
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer" onClick={handleLogout}>
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
