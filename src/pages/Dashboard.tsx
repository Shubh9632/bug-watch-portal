
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Search, Bug } from 'lucide-react';
import BugTable from '@/components/BugTable';
import BugCard from '@/components/BugCard';
import { Bug as BugType, BugStatus } from '@/utils/types';
import { mockBugs } from '@/utils/mockData';
import { getCurrentUser, hasRole } from '@/utils/auth';

const Dashboard = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [statusFilter, setStatusFilter] = useState<BugStatus | 'all'>('all');
  const currentUser = getCurrentUser();
  
  if (!currentUser) {
    navigate('/');
    return null;
  }
  
  const isAdmin = hasRole('admin');
  const isDeveloper = hasRole('developer');
  const isTester = hasRole('tester');
  
  // Filter bugs based on search query and status
  const filteredBugs = mockBugs.filter((bug) => {
    // Filter by search query
    const matchesSearch = 
      bug.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bug.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bug.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Filter by status
    const matchesStatus = statusFilter === 'all' || bug.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });
  
  // Filter bugs assigned to the current user (for developers)
  const assignedBugs = isDeveloper ? filteredBugs.filter(bug => bug.assignedTo === currentUser.id) : [];
  
  // Filter bugs created by the current user (for testers)
  const reportedBugs = isTester ? filteredBugs.filter(bug => bug.createdBy === currentUser.id) : [];
  
  // Stats for the dashboard
  const openBugsCount = mockBugs.filter(bug => bug.status === 'open').length;
  const inProgressBugsCount = mockBugs.filter(bug => bug.status === 'in-progress').length;
  const fixedBugsCount = mockBugs.filter(bug => bug.status === 'fixed').length;
  const closedBugsCount = mockBugs.filter(bug => bug.status === 'closed').length;
  
  // Count bugs by severity
  const criticalBugsCount = mockBugs.filter(bug => bug.severity === 'critical').length;
  const highBugsCount = mockBugs.filter(bug => bug.severity === 'high').length;

  return (
    <div className="container py-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {currentUser.name}
          </p>
        </div>
        
        {isTester && (
          <Button onClick={() => navigate('/report-bug')}>
            <Bug className="mr-2 h-4 w-4" />
            Report New Bug
          </Button>
        )}
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        <Card className={`bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200`}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-blue-800">Open Bugs</CardTitle>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              className="h-4 w-4 text-blue-600"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v8" />
              <path d="M8 12h8" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-800">{openBugsCount}</div>
            <p className="text-xs text-blue-600">Awaiting assignment</p>
          </CardContent>
        </Card>
        <Card className={`bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200`}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-purple-800">In Progress</CardTitle>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              className="h-4 w-4 text-purple-600"
            >
              <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" />
              <path d="M5.3 12h13.4" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-800">{inProgressBugsCount}</div>
            <p className="text-xs text-purple-600">Being worked on</p>
          </CardContent>
        </Card>
        <Card className={`bg-gradient-to-br from-green-50 to-green-100 border-green-200`}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-green-800">Fixed</CardTitle>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              className="h-4 w-4 text-green-600"
            >
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-800">{fixedBugsCount}</div>
            <p className="text-xs text-green-600">Ready for testing</p>
          </CardContent>
        </Card>
        <Card className={`bg-gradient-to-br from-red-50 to-red-100 border-red-200`}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-red-800">Critical</CardTitle>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              className="h-4 w-4 text-red-600"
            >
              <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-800">{criticalBugsCount}</div>
            <p className="text-xs text-red-600">{highBugsCount} high priority</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        <div className="w-full md:w-auto relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search bugs..."
            className="pl-8 w-full md:w-[300px]"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex items-center space-x-2 w-full md:w-auto">
          <Tabs defaultValue="all" className="w-full md:w-auto">
            <TabsList>
              <TabsTrigger value="all" onClick={() => setStatusFilter('all')}>
                All
              </TabsTrigger>
              <TabsTrigger value="open" onClick={() => setStatusFilter('open')}>
                Open
              </TabsTrigger>
              <TabsTrigger value="in-progress" onClick={() => setStatusFilter('in-progress')}>
                In Progress
              </TabsTrigger>
              <TabsTrigger value="fixed" onClick={() => setStatusFilter('fixed')}>
                Fixed
              </TabsTrigger>
            </TabsList>
          </Tabs>
          
          <div className="hidden md:flex space-x-1">
            <Button
              variant={viewMode === 'table' ? 'default' : 'outline'}
              size="icon"
              onClick={() => setViewMode('table')}
              className="h-9 w-9"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M3 9h18" />
                <path d="M3 15h18" />
                <path d="M9 3v18" />
                <path d="M15 3v18" />
              </svg>
            </Button>
            <Button
              variant={viewMode === 'cards' ? 'default' : 'outline'}
              size="icon"
              onClick={() => setViewMode('cards')}
              className="h-9 w-9"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <rect width="7" height="7" x="3" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="3" rx="1" />
                <rect width="7" height="7" x="3" y="14" rx="1" />
                <rect width="7" height="7" x="14" y="14" rx="1" />
              </svg>
            </Button>
          </div>
        </div>
      </div>
      
      <Tabs defaultValue="all" className="mb-6">
        <TabsList className="mb-4">
          <TabsTrigger value="all">All Bugs</TabsTrigger>
          {isDeveloper && <TabsTrigger value="assigned">Assigned to Me</TabsTrigger>}
          {isTester && <TabsTrigger value="reported">Reported by Me</TabsTrigger>}
        </TabsList>
        
        <TabsContent value="all" className="mt-0">
          {viewMode === 'table' ? (
            <BugTable bugs={filteredBugs} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredBugs.map(bug => (
                <BugCard key={bug.id} bug={bug} />
              ))}
              {filteredBugs.length === 0 && (
                <div className="col-span-full text-center py-12 text-muted-foreground">
                  No bugs found matching your criteria
                </div>
              )}
            </div>
          )}
        </TabsContent>
        
        {isDeveloper && (
          <TabsContent value="assigned" className="mt-0">
            {viewMode === 'table' ? (
              <BugTable bugs={assignedBugs} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {assignedBugs.map(bug => (
                  <BugCard key={bug.id} bug={bug} />
                ))}
                {assignedBugs.length === 0 && (
                  <div className="col-span-full text-center py-12 text-muted-foreground">
                    No bugs are currently assigned to you
                  </div>
                )}
              </div>
            )}
          </TabsContent>
        )}
        
        {isTester && (
          <TabsContent value="reported" className="mt-0">
            {viewMode === 'table' ? (
              <BugTable bugs={reportedBugs} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {reportedBugs.map(bug => (
                  <BugCard key={bug.id} bug={bug} />
                ))}
                {reportedBugs.length === 0 && (
                  <div className="col-span-full text-center py-12 text-muted-foreground">
                    You haven't reported any bugs yet
                  </div>
                )}
              </div>
            )}
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
};

export default Dashboard;
