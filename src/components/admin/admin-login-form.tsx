'use client';

import { useState, useTransition } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { KeyRound, Loader2, LogIn } from 'lucide-react';

import { adminLogin } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const nextPath = searchParams.get('next') || '/admin';

  const onSubmit = () => {
    setErrorMessage('');

    startTransition(async () => {
      const result = await adminLogin({ password });

      if (!result.success) {
        setErrorMessage(result.message);
        return;
      }

      router.push(nextPath);
      router.refresh();
    });
  };

  return (
    <Card className="w-full max-w-md border-border/70 bg-background/95 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <KeyRound className="h-5 w-5 text-primary" />
          Admin Sign In
        </CardTitle>
        <CardDescription>Enter the admin password to access application review tools.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="admin-password">Password</Label>
          <Input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                onSubmit();
              }
            }}
          />
        </div>

        {errorMessage ? (
          <p className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
            {errorMessage}
          </p>
        ) : null}

        <Button type="button" className="w-full" onClick={onSubmit} disabled={isPending || !password.trim()}>
          {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <LogIn className="mr-2 h-4 w-4" />}
          Sign In
        </Button>
      </CardContent>
    </Card>
  );
}
