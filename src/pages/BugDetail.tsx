
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Download, Edit } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import StatusUpdater from '@/components/StatusUpdater';
import CommentSection from '@/components/CommentSection';
import { Bug, BugStatus, Comment as CommentType, StatusUpdate } from '@/utils/types';
import { mockBugs, mockComments, mockStatusUpdates, getUserById } from '@/utils/mockData';
import { getCurrentUser, hasRole } from '@/utils/auth';
import { format } from 'date-fns';
import { toast } from 'sonner';

const BugDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [bug, setBug] = useState<Bug | null>(null);
  const [comments, setComments] = useState<CommentType[]>([]);
  const [statusUpdates, setStatusUpdates] = useState<StatusUpdate[]>([]);
  const currentUser = getCurrentUser();
  
  useEffect(() => {
    // Find the bug with the matching ID
    const foundBug = mockBugs.find(b => b.id === id);
    
    if (foundBug) {
      setBug(foundBug);
      
      // Find comments related to this bug
      const bugComments = mockComments.filter(c => c.bugId === id);
      setComments(bugComments);
      
      // Find status updates for this bug
      const bugStatusUpdates = mockStatusUpdates.filter(s => s.bugId === id);
      setStatusUpdates(bugStatusUpdates);
    } else {
      toast.error('Bug not found');
      navigate('/dashboard');
    }
  }, [id, navigate]);
  
  if (!bug || !currentUser) {
    return (
      <div className="container py-12">
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }
  
  const createdBy = getUserById(bug.createdBy);
  const assignedTo = bug.assignedTo ? getUserById(bug.assignedTo) : undefined;
  const isAdmin = hasRole('admin');
  const isDeveloper = hasRole('developer');
  const isTester = hasRole('tester');
  
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-blue-100 text-blue-800 hover:bg-blue-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200';
      case 'high': return 'bg-orange-100 text-orange-800 hover:bg-orange-200';
      case 'critical': return 'bg-red-100 text-red-800 hover:bg-red-200';
      default: return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
    }
  };
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-blue-100 text-blue-800 hover:bg-blue-200';
      case 'in-progress': return 'bg-purple-100 text-purple-800 hover:bg-purple-200';
      case 'fixed': return 'bg-green-100 text-green-800 hover:bg-green-200';
      case 'closed': return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
      default: return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
    }
  };

  const handleStatusChange = (newStatus: BugStatus, comment: string) => {
    // In a real app, this would make an API call to update the bug status
    const newBug = { ...bug, status: newStatus, updatedAt: new Date().toISOString() };
    setBug(newBug);
    
    // Create a new status update
    const newStatusUpdate: StatusUpdate = {
      id: `status-${Date.now()}`,
      bugId: bug.id,
      userId: currentUser.id,
      previousStatus: bug.status,
      newStatus: newStatus,
      comment: comment,
      createdAt: new Date().toISOString(),
    };
    
    setStatusUpdates([newStatusUpdate, ...statusUpdates]);
  };

  const handleAddComment = (text: string) => {
    // In a real app, this would make an API call to add the comment
    const newComment: CommentType = {
      id: `comment-${Date.now()}`,
      bugId: bug.id,
      userId: currentUser.id,
      text: text,
      createdAt: new Date().toISOString(),
    };
    
    setComments([...comments, newComment]);
  };

  return (
    <div className="container py-6">
      <Breadcrumb className="mb-6">
        <BreadcrumbItem>
          <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Bug Details</BreadcrumbLink>
        </BreadcrumbItem>
      </Breadcrumb>
      
      <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
        <div className="w-full lg:w-2/3 space-y-6">
          <div className="flex items-center justify-between">
            <Button variant="outline" size="sm" onClick={() => navigate(-1)}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              {(isAdmin || (isDeveloper && bug.assignedTo === currentUser.id)) && (
                <Button variant="outline" size="sm">
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </Button>
              )}
            </div>
          </div>
          
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                <div>
                  <CardDescription className="text-sm">Bug ID: {bug.id}</CardDescription>
                  <CardTitle className="text-xl font-bold">{bug.title}</CardTitle>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge className={getSeverityColor(bug.severity)} variant="outline">{bug.severity}</Badge>
                  <Badge className={getStatusColor(bug.status)} variant="outline">{bug.status.replace('-', ' ')}</Badge>
                  {bug.project && <Badge variant="outline">{bug.project}</Badge>}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="text-sm font-medium mb-2">Description</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-line">{bug.description}</p>
              </div>
              
              <div>
                <h3 className="text-sm font-medium mb-2">Steps to Reproduce</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-line">{bug.stepsToReproduce}</p>
              </div>
              
              <Separator />
              
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <h4 className="text-xs text-muted-foreground">Reported By</h4>
                  <div className="flex items-center mt-1">
                    <Avatar className="h-6 w-6 mr-2">
                      <AvatarImage src={createdBy?.avatar} alt={createdBy?.name || 'Reporter'} />
                      <AvatarFallback>{createdBy?.name?.charAt(0) || 'R'}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">{createdBy?.name || 'Unknown'}</span>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs text-muted-foreground">Assigned To</h4>
                  {assignedTo ? (
                    <div className="flex items-center mt-1">
                      <Avatar className="h-6 w-6 mr-2">
                        <AvatarImage src={assignedTo?.avatar} alt={assignedTo?.name} />
                        <AvatarFallback>{assignedTo?.name?.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">{assignedTo.name}</span>
                    </div>
                  ) : (
                    <span className="text-sm text-muted-foreground mt-1 block">Unassigned</span>
                  )}
                </div>
                <div>
                  <h4 className="text-xs text-muted-foreground">Created</h4>
                  <span className="text-sm mt-1 block">
                    {format(new Date(bug.createdAt), 'MMM d, yyyy HH:mm')}
                  </span>
                </div>
                <div>
                  <h4 className="text-xs text-muted-foreground">Last Updated</h4>
                  <span className="text-sm mt-1 block">
                    {format(new Date(bug.updatedAt), 'MMM d, yyyy HH:mm')}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {statusUpdates.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Status History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {statusUpdates.map((update) => {
                    const user = getUserById(update.userId);
                    return (
                      <div key={update.id} className="border-l-2 border-primary pl-4 pb-4">
                        <div className="flex items-center space-x-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={user?.avatar} alt={user?.name || 'User'} />
                            <AvatarFallback>{user?.name?.charAt(0) || 'U'}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium">{user?.name || 'Unknown User'}</span>
                          <span className="text-xs text-muted-foreground">
                            {format(new Date(update.createdAt), 'MMM d, yyyy HH:mm')}
                          </span>
                        </div>
                        <p className="text-sm mt-1">
                          Status changed from <Badge variant="outline" className={getStatusColor(update.previousStatus)}>{update.previousStatus.replace('-', ' ')}</Badge> to <Badge variant="outline" className={getStatusColor(update.newStatus)}>{update.newStatus.replace('-', ' ')}</Badge>
                        </p>
                        {update.comment && (
                          <p className="text-sm mt-2 text-muted-foreground">{update.comment}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}
          
          <CommentSection 
            comments={comments} 
            bugId={bug.id} 
            onAddComment={handleAddComment} 
          />
        </div>
        
        <div className="w-full lg:w-1/3 space-y-6">
          <StatusUpdater bug={bug} onStatusChange={handleStatusChange} />
          
          {/* Additional card for attachments could go here */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Attachments</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center py-8">No attachments uploaded</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BugDetail;
