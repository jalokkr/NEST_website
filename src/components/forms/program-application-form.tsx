'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Send, Sparkles } from 'lucide-react';

import { submitProgramApplication } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const applicationSchema = z.object({
  applicantType: z.enum(['startup', 'ngo', 'individual']),
  applicantName: z.string().min(2),
  organization: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  state: z.string().min(2),
  focusArea: z.enum([
    'AI & Semiconductor',
    'Grassroots Innovation',
    'Bamboo Development',
    'Waste Management',
  ]),
  projectTitle: z.string().min(6),
  summary: z.string().min(30),
  requestedSupport: z.string().min(20),
});

type ApplicationValues = z.infer<typeof applicationSchema>;

const applicantTypeOptions = [
  { label: 'Startup', value: 'startup' },
  { label: 'NGO', value: 'ngo' },
  { label: 'Individual Innovator', value: 'individual' },
] as const;

const focusAreas = [
  'AI & Semiconductor',
  'Grassroots Innovation',
  'Bamboo Development',
  'Waste Management',
] as const;

export function ProgramApplicationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string>('');

  const form = useForm<ApplicationValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      applicantType: 'startup',
      applicantName: '',
      organization: '',
      email: '',
      phone: '',
      state: '',
      focusArea: 'AI & Semiconductor',
      projectTitle: '',
      summary: '',
      requestedSupport: '',
    },
  });

  async function onSubmit(values: ApplicationValues) {
    setIsSubmitting(true);
    setSuccessMessage('');

    const result = await submitProgramApplication(values);

    if (!result.success) {
      form.setError('root', { message: result.message });
      setIsSubmitting(false);
      return;
    }

    setSuccessMessage(`${result.message} Reference ID: ${result.applicationId}`);
    form.reset({
      ...form.getValues(),
      applicantName: '',
      organization: '',
      email: '',
      phone: '',
      state: '',
      projectTitle: '',
      summary: '',
      requestedSupport: '',
    });
    setIsSubmitting(false);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <FormField
            control={form.control}
            name="applicantType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Applicant Type</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select applicant type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {applicantTypeOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="focusArea"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Focus Area</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select focus area" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {focusAreas.map((area) => (
                      <SelectItem key={area} value={area}>
                        {area}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="applicantName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Applicant Name</FormLabel>
                <FormControl>
                  <Input placeholder="Your full name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="organization"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Startup / NGO / Organization</FormLabel>
                <FormControl>
                  <Input placeholder="Organization name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="name@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone</FormLabel>
                <FormControl>
                  <Input placeholder="+91-xxxxxxxxxx" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="state"
          render={({ field }) => (
            <FormItem>
              <FormLabel>State</FormLabel>
              <FormControl>
                <Input placeholder="Assam, Manipur, Meghalaya..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="projectTitle"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project Title</FormLabel>
              <FormControl>
                <Input placeholder="Project title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="summary"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project Summary</FormLabel>
              <FormControl>
                <Textarea rows={5} placeholder="Tell us what problem you are solving and your approach." {...field} />
              </FormControl>
              <FormDescription>Minimum 30 characters.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="requestedSupport"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Support Needed</FormLabel>
              <FormControl>
                <Textarea rows={4} placeholder="Funding, mentorship, labs, testing support, partnerships..." {...field} />
              </FormControl>
              <FormDescription>Minimum 20 characters.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {form.formState.errors.root?.message && (
          <p className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
            {form.formState.errors.root.message}
          </p>
        )}

        {successMessage && (
          <p className="rounded-md border border-emerald-300 bg-emerald-50 p-3 text-sm font-medium text-emerald-700">
            {successMessage}
          </p>
        )}

        <Button type="submit" disabled={isSubmitting} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
          {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
          Submit Application
        </Button>

        <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Submissions are static/in-memory for now. Database integration can be added next.
        </p>
      </form>
    </Form>
  );
}
