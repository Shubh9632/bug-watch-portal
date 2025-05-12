
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Bug, BugStatus } from '@/utils/types';
import { getCurrentUser } from '@/utils/auth';
import { toast } from 'sonner';

interface StatusUpdaterProps {
  bug: Bug;
  onStatusChange: (newStatus: BugStatus, comment: string) => void;
}

const StatusUpdater: React.FC<StatusUpdaterProps> = ({ bug, onStatusChange }) => {
  const [status, setStatus] = useState<BugStatus>(bug.status);
  const [comment, setComment] = useState('');
  const user = getCurrentUser();
  
  const canUpdateStatus = user && (
    user.role === 'admin' || 
    (user.role === 'developer' && bug.assignedTo === user.id)
  );
  
  if (!canUpdateStatus) {
    return null;
  }

  const handleSubmit = () => {
    if (status === bug.status) {
      toast.error('Please select a different status');
      return;
    }
    
    if (!comment.trim()) {
      toast.error('Please provide a comment for the status update');
      return;
    }
    
    onStatusChange(status, comment);
    setComment('');
    toast.success(`Bug status updated to ${status}`);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Update Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4">
          <div className="space-y-2">
            <label htmlFor="status" className="text-sm font-medium">Status</label>
            <Select 
              value={status} 
              onValueChange={(value) => setStatus(value as BugStatus)}
            >
              <SelectTrigger id="status">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="fixed">Fixed</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="comment" className="text-sm font-medium">Comment</label>
            <Textarea
              id="comment"
              placeholder="Add a comment about this status change..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="min-h-[100px]"
            />
          </div>
        </div>
        
        <Button onClick={handleSubmit} className="w-full">
          Update Status
        </Button>
      </CardContent>
    </Card>
  );
};

export default StatusUpdater;
