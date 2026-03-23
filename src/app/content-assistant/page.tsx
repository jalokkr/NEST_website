'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Wand2, Loader2, Sparkles, FileText, Bot } from 'lucide-react';

import { contentAssistant, type ContentAssistantInput } from '@/ai/flows/content-assistant-flow';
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
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

const formSchema = z.object({
  text: z.string().min(50, { message: 'Please enter at least 50 characters.' }),
  task: z.enum(['summarize', 'generate_intro']),
  length: z.enum(['short', 'medium', 'long']).optional(),
  keywords: z.string().optional(),
});

export default function ContentAssistantPage() {
  const [result, setResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      text: '',
      task: 'summarize',
      length: 'medium',
      keywords: '',
    },
  });

  const task = form.watch('task');

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult('');
    
    const input: ContentAssistantInput = {
      text: values.text,
      task: values.task,
    };

    if (values.task === 'summarize' && values.length) {
      input.length = values.length;
    }

    if (values.task === 'generate_intro' && values.keywords) {
      input.keywords = values.keywords.split(',').map(k => k.trim()).filter(Boolean);
    }

    try {
      const response = await contentAssistant(input);
      setResult(response.result);
    } catch (error) {
      console.error('Error calling content assistant:', error);
      setResult('An error occurred while processing your request. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="bg-grid-fade">
      <div className="container pb-16 pt-24 md:pb-20 md:pt-28">
        <div className="hero-glow relative overflow-hidden rounded-2xl border border-border/70 bg-background/90 px-6 py-10 text-center shadow-sm backdrop-blur md:px-10 reveal-up">
          <Badge variant="outline" className="bg-background/70">
            <Sparkles className="mr-1.5 h-3.5 w-3.5 text-primary" />
            Productivity Co-Pilot
          </Badge>
          <Wand2 className="mx-auto mt-4 h-12 w-12 text-primary" />
          <h1 className="mt-3 font-headline text-4xl font-bold text-primary md:text-5xl">AI Content Assistant</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Let AI help you summarize articles or generate engaging introductions for your posts.
          </p>
        </div>
        
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <Card className="reveal-up bg-background/95">
            <CardHeader>
              <CardTitle>Content Generator</CardTitle>
              <CardDescription>Enter your text and choose a task for the AI to perform.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <FormField
                    control={form.control}
                    name="text"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center"><FileText className="mr-2 h-4 w-4"/>Source Text</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Paste your lengthy article, project description, or content here..."
                            rows={10}
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>The content you want the AI to process.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="task"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>Choose a Task</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col space-y-1"
                          >
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl><RadioGroupItem value="summarize" /></FormControl>
                              <FormLabel className="font-normal">Summarize Text</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl><RadioGroupItem value="generate_intro" /></FormControl>
                              <FormLabel className="font-normal">Generate Introduction</FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {task === 'summarize' && (
                    <FormField
                      control={form.control}
                      name="length"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Summary Length</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select summary length" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="short">Short</SelectItem>
                              <SelectItem value="medium">Medium</SelectItem>
                              <SelectItem value="long">Long</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  {task === 'generate_intro' && (
                    <FormField
                      control={form.control}
                      name="keywords"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Keywords</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., innovation, sustainability, tech" {...field} />
                          </FormControl>
                          <FormDescription>Comma-separated keywords to include in the intro.</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  <Button type="submit" disabled={isLoading} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    Generate
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
          
          <div className="flex flex-col reveal-up reveal-delay-1">
            <h3 className="font-headline text-2xl font-bold mb-4 flex items-center"><Bot className="mr-2 h-6 w-6"/>AI Generated Result</h3>
            <Card className="flex-grow bg-background/95">
              <CardContent className="p-6 h-full">
                {isLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center text-muted-foreground">
                      <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
                      <p>Generating content...</p>
                    </div>
                  </div>
                ) : result ? (
                  <div className="prose prose-sm max-w-none whitespace-pre-wrap dark:prose-invert">{result}</div>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center text-muted-foreground">
                      <p>Your AI-generated content will appear here.</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
