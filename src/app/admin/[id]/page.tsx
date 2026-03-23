import Link from 'next/link';
import { format } from 'date-fns';
import { ArrowLeft, CalendarClock, ClipboardCheck, Mail, MapPin, Phone } from 'lucide-react';
import { notFound } from 'next/navigation';

import { getApplicationById } from '@/lib/actions';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ApplicationReviewForm } from '@/components/admin/application-review-form';

type AdminApplicationDetailPageProps = {
  params: {
    id: string;
  };
};

const statusStyles: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800 border-amber-200',
  approved: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  rejected: 'bg-red-100 text-red-800 border-red-200',
};

export async function generateMetadata({ params }: AdminApplicationDetailPageProps) {
  const application = await getApplicationById(params.id);

  if (!application) {
    return {
      title: 'Application Not Found | NESTech Hub',
    };
  }

  return {
    title: `${application.id} | Admin Review`,
    description: `Review application ${application.id} submitted by ${application.applicantName}.`,
  };
}

export default async function AdminApplicationDetailPage({ params }: AdminApplicationDetailPageProps) {
  const application = await getApplicationById(params.id);

  if (!application) {
    notFound();
  }

  return (
    <div className="bg-grid-fade">
      <div className="container pb-16 pt-24 md:pb-20 md:pt-28">
        <div className="mb-6">
          <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
            <ArrowLeft className="h-4 w-4" />
            Back to Applications
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_0.9fr]">
          <Card className="reveal-up bg-background/95">
            <CardHeader className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">{application.id}</Badge>
                <Badge className={statusStyles[application.status]}>{application.status}</Badge>
              </div>
              <CardTitle className="font-headline text-3xl text-primary md:text-4xl">{application.projectTitle}</CardTitle>
              <CardDescription>{application.summary}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="grid gap-4 rounded-xl border border-border/70 bg-secondary/30 p-4 md:grid-cols-2">
                <div className="flex items-start gap-2">
                  <ClipboardCheck className="mt-0.5 h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs font-medium uppercase text-muted-foreground">Focus Area</p>
                    <p className="text-sm font-medium">{application.focusArea}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs font-medium uppercase text-muted-foreground">State</p>
                    <p className="text-sm font-medium">{application.state}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs font-medium uppercase text-muted-foreground">Email</p>
                    <p className="text-sm font-medium">{application.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs font-medium uppercase text-muted-foreground">Phone</p>
                    <p className="text-sm font-medium">{application.phone}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-lg font-semibold text-primary">Applicant Details</h3>
                <p className="text-sm text-muted-foreground">
                  {application.applicantName} • {application.organization} • <span className="capitalize">{application.applicantType}</span>
                </p>
              </div>

              <Separator />

              <div>
                <h3 className="mb-2 text-lg font-semibold text-primary">Requested Support</h3>
                <p className="text-sm leading-relaxed text-foreground/90">{application.requestedSupport}</p>
              </div>

              <Separator />

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <CalendarClock className="h-4 w-4" />
                Submitted {format(new Date(application.submittedAt), 'MMMM d, yyyy • h:mm a')}
              </div>

              {application.reviewedAt && (
                <div className="rounded-lg border border-border/70 bg-secondary/40 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Last Review</p>
                  <p className="mt-1 text-sm">
                    {application.reviewedBy ?? 'Admin'} • {format(new Date(application.reviewedAt), 'MMMM d, yyyy • h:mm a')}
                  </p>
                  {application.reviewNotes && (
                    <p className="mt-2 text-sm text-foreground/90">{application.reviewNotes}</p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          <div className="reveal-up reveal-delay-1">
            <ApplicationReviewForm application={application} />
          </div>
        </div>
      </div>
    </div>
  );
}
