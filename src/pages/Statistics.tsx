
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { ChartBar } from 'lucide-react';
import { mockBugs, mockUsers, getUserById } from '@/utils/mockData';
import { getCurrentUser, hasRole } from '@/utils/auth';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Statistics = () => {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  
  if (!currentUser) {
    navigate('/');
    return null;
  }
  
  const isAdmin = hasRole('admin');
  if (!isAdmin) {
    navigate('/dashboard');
    return null;
  }
  
  // Process data for charts
  const statusData = [
    { name: 'Open', value: mockBugs.filter(bug => bug.status === 'open').length },
    { name: 'In Progress', value: mockBugs.filter(bug => bug.status === 'in-progress').length },
    { name: 'Fixed', value: mockBugs.filter(bug => bug.status === 'fixed').length },
    { name: 'Closed', value: mockBugs.filter(bug => bug.status === 'closed').length },
  ];
  
  const severityData = [
    { name: 'Critical', value: mockBugs.filter(bug => bug.severity === 'critical').length },
    { name: 'High', value: mockBugs.filter(bug => bug.severity === 'high').length },
    { name: 'Medium', value: mockBugs.filter(bug => bug.severity === 'medium').length },
    { name: 'Low', value: mockBugs.filter(bug => bug.severity === 'low').length },
  ];
  
  // Get developers
  const developers = mockUsers.filter(user => user.role === 'developer');
  
  // Calculate resolved bugs per developer
  const developerPerformanceData = developers.map(developer => {
    const resolvedBugs = mockBugs.filter(
      bug => bug.assignedTo === developer.id && (bug.status === 'fixed' || bug.status === 'closed')
    ).length;
    
    const assignedBugs = mockBugs.filter(bug => bug.assignedTo === developer.id).length;
    
    return {
      name: developer.name,
      resolved: resolvedBugs,
      assigned: assignedBugs,
      completion: assignedBugs ? Math.round((resolvedBugs / assignedBugs) * 100) : 0,
    };
  });
  
  // Get projects
  const projects = Array.from(
    new Set(mockBugs.filter(bug => bug.project).map(bug => bug.project))
  );
  
  // Calculate bugs per project
  const projectData = projects.map(project => {
    const bugs = mockBugs.filter(bug => bug.project === project).length;
    return {
      name: project,
      bugs,
    };
  });
  
  // Chart colors
  const statusColors = ['#3b82f6', '#8b5cf6', '#22c55e', '#64748b'];
  const severityColors = ['#ef4444', '#f97316', '#eab308', '#3b82f6'];

  return (
    <div className="container py-6">
      <Breadcrumb className="mb-6">
        <BreadcrumbItem>
          <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink>Statistics</BreadcrumbLink>
        </BreadcrumbItem>
      </Breadcrumb>
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Statistics</h1>
          <p className="text-muted-foreground">
            Analysis and metrics of bug tracking data
          </p>
        </div>
      </div>
      
      <Tabs defaultValue="overview">
        <TabsList className="mb-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="developers">Developer Performance</TabsTrigger>
          <TabsTrigger value="projects">Project Analysis</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Bug Status Distribution</CardTitle>
                <CardDescription>
                  Current status of bugs in the system
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {statusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={statusColors[index % statusColors.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Bug Severity Distribution</CardTitle>
                <CardDescription>
                  Distribution of bugs by severity level
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={severityData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {severityData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={severityColors[index % severityColors.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="developers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Developer Performance</CardTitle>
              <CardDescription>
                Number of bugs resolved vs. assigned by developer
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={developerPerformanceData}
                    margin={{
                      top: 20,
                      right: 30,
                      left: 20,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="assigned" name="Bugs Assigned" fill="#3b82f6" />
                    <Bar dataKey="resolved" name="Bugs Resolved" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Completion Rate</CardTitle>
              <CardDescription>
                Percentage of assigned bugs that have been resolved
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={developerPerformanceData}
                    margin={{
                      top: 20,
                      right: 30,
                      left: 20,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis unit="%" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="completion" name="Completion Rate" fill="#8b5cf6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="projects" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Bugs by Project</CardTitle>
              <CardDescription>
                Number of bugs reported for each project
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={projectData}
                    margin={{
                      top: 20,
                      right: 30,
                      left: 20,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="bugs" name="Number of Bugs" fill="#f97316" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Statistics;
