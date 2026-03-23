'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Loader2, MessageSquareText, ShieldCheck, XCircle } from 'lucide-react';

import { reviewApplication } from '@/lib/actions';
import type { ProjectApplication } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';

interface ApplicationReviewFormProps {
  application: ProjectApplication;
}

export function ApplicationReviewForm({ application }: ApplicationReviewFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [reviewedBy, setReviewedBy] = useState(application.reviewedBy ?? 'Admin Team');
  const [reviewNotes, setReviewNotes] = useState(application.reviewNotes ?? '');
  const [feedback, setFeedback] = useState<string>('');

  const reviewDisabled = isPending || !reviewedBy.trim() || reviewNotes.trim().length < 5;

  const handleReview = (status: 'approved' | 'rejected') => {
    setFeedback('');

    startTransition(async () => {
      const result = await reviewApplication({
        applicationId: application.id,
        status,
        reviewedBy,
        reviewNotes,
      });

      if (!result.success) {
        setFeedback(result.message);
        return;
      }

      setFeedback(result.message);
      router.refresh();
    });
  };

  return (
    <Card className="border-primary/20 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <ShieldCheck className="h-5 w-5 text-primary" />
          Review Application
        </CardTitle>
        <CardDescription>
          Evaluate this proposal and choose to approve or reject it with clear reviewer notes.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-2">
          <Label htmlFor="reviewed-by">Reviewer Name</Label>
          <Input
            id="reviewed-by"
            placeholder="Enter reviewer name"
            value={reviewedBy}
            onChange={(event) => setReviewedBy(event.target.value)}
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="review-notes" className="flex items-center gap-1.5">
            <MessageSquareText className="h-4 w-4 text-primary" />
            Decision Notes
          </Label>
          <Textarea
            id="review-notes"
            placeholder="Add rationale, milestones, and any follow-up requirements (minimum 5 characters)."
            rows={5}
            value={reviewNotes}
            onChange={(event) => setReviewNotes(event.target.value)}
          />
          <p className="text-xs text-muted-foreground">These notes are visible in the admin detail view for audit purposes.</p>
        </div>

        {feedback && <p className="text-sm font-medium text-primary">{feedback}</p>}

        <div className="flex flex-wrap gap-3">
          <Button
            type="button"
            onClick={() => handleReview('approved')}
            disabled={reviewDisabled}
            className="bg-emerald-600 text-white hover:bg-emerald-700"
          >
            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CheckCircle2 className="mr-2 h-4 w-4" />}
            Approve
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleReview('rejected')}
            disabled={reviewDisabled}
            className="border-red-300 text-red-700 hover:bg-red-50 hover:text-red-800"
          >
            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <XCircle className="mr-2 h-4 w-4" />}
            Reject
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
