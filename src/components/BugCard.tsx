
import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Bug, User } from '@/utils/types';
import { getUserById } from '@/utils/mockData';
import { formatDistanceToNow } from 'date-fns';
import { useNavigate } from 'react-router-dom';

interface BugCardProps {
  bug: Bug;
}

const BugCard: React.FC<BugCardProps> = ({ bug }) => {
  const navigate = useNavigate();
  const creator: User | undefined = getUserById(bug.createdBy);
  const assignee: User | undefined = bug.assignedTo ? getUserById(bug.assignedTo) : undefined;
  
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

  return (
    <Card className="w-full hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg font-medium">{bug.title}</CardTitle>
          <div className="flex space-x-2">
            <Badge className={getSeverityColor(bug.severity)} variant="outline">{bug.severity}</Badge>
            <Badge className={getStatusColor(bug.status)} variant="outline">{bug.status.replace('-', ' ')}</Badge>
          </div>
        </div>
        <CardDescription className="text-sm text-muted-foreground">
          {bug.project ? `${bug.project} • ` : ''}
          ID: {bug.id} • Reported {formatDistanceToNow(new Date(bug.createdAt), { addSuffix: true })}
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-2">
        <p className="text-sm line-clamp-2">{bug.description}</p>
      </CardContent>
      <CardFooter className="pt-0 flex justify-between items-center">
        <div className="text-xs text-muted-foreground">
          {creator ? `Reported by ${creator.name}` : 'Unknown reporter'}
          {assignee ? ` • Assigned to ${assignee.name}` : ' • Unassigned'}
        </div>
        <Button variant="ghost" size="sm" onClick={() => navigate(`/bug/${bug.id}`)}>
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
};

export default BugCard;
