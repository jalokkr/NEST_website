import Link from 'next/link';
import { format } from 'date-fns';
import { ArrowRight, CheckCircle2, Clock3, FileCheck2, XCircle } from 'lucide-react';
import { redirect } from 'next/navigation';

import { adminLogout, getApplications } from '@/lib/actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import type { ApplicantType, ApplicationStatus } from '@/lib/data';

export const metadata = {
  title: 'Admin Applications | NESTech Hub',
  description: 'Review and approve project applications submitted to NESTech Hub.',
};

const statusStyles: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800 border-amber-200',
  approved: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  rejected: 'bg-red-100 text-red-800 border-red-200',
};

export default async function AdminApplicationsPage({
  searchParams,
}: {
  searchParams?: {
    status?: ApplicationStatus | 'all';
    applicantType?: ApplicantType | 'all';
    q?: string;
  };
}) {
  const statusFilter = searchParams?.status && searchParams.status !== 'all' ? searchParams.status : undefined;
  const typeFilter =
    searchParams?.applicantType && searchParams.applicantType !== 'all' ? searchParams.applicantType : undefined;
  const queryFilter = searchParams?.q?.trim() || undefined;

  const applications = await getApplications({
    status: statusFilter,
    applicantType: typeFilter,
    search: queryFilter,
  });

  const pendingCount = applications.filter((application) => application.status === 'pending').length;
  const approvedCount = applications.filter((application) => application.status === 'approved').length;
  const rejectedCount = applications.filter((application) => application.status === 'rejected').length;

  return (
    <div className="bg-grid-fade">
      <div className="container pb-16 pt-24 md:pb-20 md:pt-28">
        <section className="hero-glow relative overflow-hidden rounded-2xl border border-border/70 bg-background/90 p-8 shadow-sm backdrop-blur reveal-up">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary/80">Admin Console</p>
              <h1 className="mt-3 font-headline text-3xl font-bold text-primary md:text-5xl">Application Review Desk</h1>
              <p className="mt-4 max-w-3xl text-muted-foreground">
                Inspect project applications, evaluate impact details, and approve or reject proposals with reviewer notes.
              </p>
            </div>
            <form
              action={async () => {
                'use server';
                await adminLogout();
                redirect('/admin/login');
              }}
            >
              <Button type="submit" variant="outline">Log Out</Button>
            </form>
          </div>
        </section>

        <section className="mt-6 rounded-xl border border-border/70 bg-background/95 p-4">
          <form className="grid grid-cols-1 gap-3 md:grid-cols-[2fr_1fr_1fr_auto]">
            <Input name="q" placeholder="Search by ID, applicant, organization, title..." defaultValue={searchParams?.q ?? ''} />
            <select
              name="status"
              defaultValue={searchParams?.status ?? 'all'}
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
            <select
              name="applicantType"
              defaultValue={searchParams?.applicantType ?? 'all'}
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="all">All Applicant Types</option>
              <option value="startup">Startup</option>
              <option value="ngo">NGO</option>
              <option value="individual">Individual</option>
            </select>
            <Button type="submit">Apply Filters</Button>
          </form>
        </section>

        <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card className="lift-card reveal-up reveal-delay-1">
            <CardHeader className="pb-2">
              <CardDescription>Pending Review</CardDescription>
              <CardTitle className="flex items-center gap-2 text-2xl text-amber-700">
                <Clock3 className="h-5 w-5" />
                {pendingCount}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card className="lift-card reveal-up reveal-delay-2">
            <CardHeader className="pb-2">
              <CardDescription>Approved</CardDescription>
              <CardTitle className="flex items-center gap-2 text-2xl text-emerald-700">
                <CheckCircle2 className="h-5 w-5" />
                {approvedCount}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card className="lift-card reveal-up reveal-delay-3">
            <CardHeader className="pb-2">
              <CardDescription>Rejected</CardDescription>
              <CardTitle className="flex items-center gap-2 text-2xl text-red-700">
                <XCircle className="h-5 w-5" />
                {rejectedCount}
              </CardTitle>
            </CardHeader>
          </Card>
        </section>

        <section className="mt-8 space-y-4">
          {!applications.length ? (
            <Card className="border-dashed border-border/80 bg-background/90">
              <CardContent className="p-6 text-sm text-muted-foreground">
                No applications match the current filters. Try broadening your search.
              </CardContent>
            </Card>
          ) : null}
          {applications.map((application) => (
            <Link key={application.id} href={`/admin/${application.id}`} className="block">
              <Card className="lift-card border-border/70 bg-background/95">
                <CardContent className="p-5 md:p-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{application.id}</p>
                      <h2 className="text-xl font-semibold text-primary">{application.projectTitle}</h2>
                      <p className="text-sm text-muted-foreground">
                        {application.applicantName} • {application.organization} • {application.state}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge className={statusStyles[application.status]}>{application.status}</Badge>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant="outline" className="gap-1">
                      <FileCheck2 className="h-3.5 w-3.5" />
                      {application.focusArea}
                    </Badge>
                    <Badge variant="outline" className="capitalize">{application.applicantType}</Badge>
                    <span>Submitted {format(new Date(application.submittedAt), 'MMM d, yyyy')}</span>
                    {application.reviewedAt && <span>Reviewed {format(new Date(application.reviewedAt), 'MMM d, yyyy')}</span>}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}
