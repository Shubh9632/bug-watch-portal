
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Bug } from 'lucide-react';
import { login } from '@/utils/auth';
import { toast } from 'sonner';

const Index = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      const success = login(email, password);
      
      if (success) {
        toast.success('Login successful!');
        navigate('/dashboard');
      } else {
        toast.error('Invalid email or password');
      }
      
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Bug className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-3xl font-bold">Bug Tracking System</h1>
          <p className="text-muted-foreground mt-2">Course Code: 22CSE48 - Mini Project</p>
          <p className="text-sm text-muted-foreground">Semester IV, March–June 2025</p>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Log in</CardTitle>
            <CardDescription>
              Enter your credentials to continue to the dashboard
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium">Password</label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Logging in...' : 'Log in'}
              </Button>
            </CardFooter>
          </form>
        </Card>
        
        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">Demo Accounts:</p>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                setEmail('admin@example.com');
                setPassword('password');
              }}
            >
              Admin
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                setEmail('developer@example.com');
                setPassword('password');
              }}
            >
              Developer
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                setEmail('tester@example.com');
                setPassword('password');
              }}
            >
              Tester
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
