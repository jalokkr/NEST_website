import { Shield } from 'lucide-react';

import { AdminLoginForm } from '@/components/admin/admin-login-form';

export const metadata = {
  title: 'Admin Login | NESTech Hub',
  description: 'Secure login for NESTech application administrators.',
};

export default function AdminLoginPage() {
  return (
    <div className="bg-grid-fade">
      <div className="container flex min-h-[70vh] items-center justify-center pb-16 pt-24 md:pb-20 md:pt-28">
        <div className="w-full max-w-md space-y-5">
          <div className="text-center">
            <Shield className="mx-auto h-10 w-10 text-primary" />
            <h1 className="mt-3 font-headline text-3xl font-bold text-primary">Admin Portal Access</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Authorized users can manage submissions and approval workflows.
            </p>
          </div>
          <AdminLoginForm />
        </div>
      </div>
    </div>
  );
}
