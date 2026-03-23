import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ProgramApplicationForm } from '@/components/forms/program-application-form';
import { ClipboardList, Rocket } from 'lucide-react';

export const metadata = {
  title: 'Apply to NEST Program | NESTech Hub',
  description:
    'Submit your startup, NGO, or individual innovation proposal to join the NEST umbrella program.',
};

export default function ApplyPage() {
  return (
    <div className="bg-grid-fade">
      <div className="container pb-16 pt-24 md:pb-20 md:pt-28">
        <section className="hero-glow relative overflow-hidden rounded-2xl border border-border/70 bg-background/90 p-7 shadow-sm backdrop-blur md:p-10 reveal-up">
          <Badge variant="outline" className="bg-background/80">
            <Rocket className="mr-1.5 h-3.5 w-3.5" />
            NEST Umbrella Program
          </Badge>
          <h1 className="mt-4 font-headline text-3xl font-bold text-primary md:text-5xl">
            Apply as a Startup, NGO, or Individual
          </h1>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            Share your project and support requirements. The admin team will review your application and respond with next steps.
          </p>
        </section>

        <Card className="mt-8 border-border/70 bg-background/95 reveal-up reveal-delay-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-primary" />
              Application Form
            </CardTitle>
            <CardDescription>
              Fill in accurate details so the review team can evaluate your proposal effectively.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ProgramApplicationForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
