"use client";

import { useState } from 'react';
import { useApp } from '@/hooks/use-app';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Loader2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export function LoginForm() {
  const { login, companies, isLoading, accounts, setCurrentCompanyById } = useApp();
  const [email, setEmail] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">LinguaPOS</CardTitle>
        <CardDescription>Select a company to log in</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleLogin} className="space-y-4">
           <div className="space-y-2">
            <Label htmlFor="company">Company</Label>
             <Select onValueChange={(companyId) => setCurrentCompanyById(companyId)}>
                <SelectTrigger>
                    <SelectValue placeholder="Select a company" />
                </SelectTrigger>
                <SelectContent>
                    {companies.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                </SelectContent>
            </Select>
          </div>
          <div className="text-center text-xs text-muted-foreground">OR</div>
           <div className="space-y-2">
            <Label htmlFor="email">Login with Email</Label>
            <div className='flex gap-2'>
              <Input
                id="email"
                type="email"
                placeholder="e.g. manager@nairobi.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
               <Button type="submit" disabled={isLoading}>
                {isLoading ? <Loader2 className="animate-spin" /> : 'Login'}
              </Button>
            </div>
             <p className="text-xs text-muted-foreground">
                Hint: Use {`'${accounts[0].email}'`} or {`'${accounts[1].email}'`}
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
