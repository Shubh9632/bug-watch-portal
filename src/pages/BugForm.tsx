
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { getCurrentUser, hasRole } from '@/utils/auth';
import { BugSeverity } from '@/utils/types';
import { toast } from 'sonner';

const BugForm = () => {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const [title, setTitle] = useState('');
  const [project, setProject] = useState('');
  const [description, setDescription] = useState('');
  const [stepsToReproduce, setStepsToReproduce] = useState('');
  const [severity, setSeverity] = useState<BugSeverity>('medium');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Check if user is authenticated and is a tester (only testers can report bugs)
  if (!currentUser) {
    navigate('/');
    return null;
  }
  
  const isTester = hasRole('tester');
  if (!isTester) {
    navigate('/dashboard');
    return null;
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      toast.error('Please enter a bug title');
      return;
    }
    
    if (!description.trim()) {
      toast.error('Please enter a bug description');
      return;
    }
    
    if (!stepsToReproduce.trim()) {
      toast.error('Please enter steps to reproduce');
      return;
    }
    
    setIsSubmitting(true);
    
    // In a real app, this would make an API call to create the bug
    setTimeout(() => {
      toast.success('Bug reported successfully!');
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="container py-6">
      <Breadcrumb className="mb-6">
        <BreadcrumbItem>
          <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink>Report Bug</BreadcrumbLink>
        </BreadcrumbItem>
      </Breadcrumb>
      
      <div className="max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Report New Bug</CardTitle>
            <CardDescription>
              Please provide detailed information about the bug you encountered
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-medium">Bug Title</label>
                <Input
                  id="title"
                  placeholder="Enter a clear, concise title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="project" className="text-sm font-medium">Project (Optional)</label>
                <Input
                  id="project"
                  placeholder="Which project is this bug related to?"
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="description" className="text-sm font-medium">Description</label>
                <Textarea
                  id="description"
                  placeholder="Describe the bug in detail. What happened? What did you expect to happen?"
                  className="min-h-[100px]"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="steps" className="text-sm font-medium">Steps to Reproduce</label>
                <Textarea
                  id="steps"
                  placeholder="List the steps to reproduce the bug, e.g.&#10;1. Go to the login page&#10;2. Enter credentials&#10;3. Click the login button"
                  className="min-h-[100px]"
                  value={stepsToReproduce}
                  onChange={(e) => setStepsToReproduce(e.target.value)}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="severity" className="text-sm font-medium">Severity</label>
                <Select
                  value={severity}
                  onValueChange={(value) => setSeverity(value as BugSeverity)}
                >
                  <SelectTrigger id="severity">
                    <SelectValue placeholder="Select severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low - Minor visual issues, typos</SelectItem>
                    <SelectItem value="medium">Medium - Functionality issues with workarounds</SelectItem>
                    <SelectItem value="high">High - Major functionality affected</SelectItem>
                    <SelectItem value="critical">Critical - System crash, data loss</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Attachments (Optional)</label>
                <div className="border-2 border-dashed rounded-md p-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    Drag and drop files here, or click to select files
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Screenshots, videos, or logs (Max. 5MB each)
                  </p>
                  <Button variant="outline" className="mt-4" disabled>
                    Select Files
                  </Button>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => navigate('/dashboard')}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Bug Report'}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default BugForm;
