'use server';
/**
 * @fileOverview An AI-powered content assistant that can summarize articles or generate introductory snippets.
 *
 * - contentAssistant - A function that leverages AI to process text content based on the specified task.
 * - ContentAssistantInput - The input type for the contentAssistant function.
 * - ContentAssistantOutput - The return type for the contentAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ContentAssistantInputSchema = z.object({
  text: z.string().describe('The lengthy article, project description, or content to be processed.'),
  task: z.enum(['summarize', 'generate_intro']).describe('The task to perform: "summarize" for condensing text, or "generate_intro" for creating an engaging introductory snippet.'),
  length: z.enum(['short', 'medium', 'long']).optional().describe('Desired length for the summary, if the task is "summarize".'),
  keywords: z.array(z.string()).optional().describe('Keywords to incorporate into the introductory snippet, if the task is "generate_intro".'),
});
export type ContentAssistantInput = z.infer<typeof ContentAssistantInputSchema>;

const ContentAssistantOutputSchema = z.object({
  result: z.string().describe('The summarized text or the generated introductory snippet.'),
});
export type ContentAssistantOutput = z.infer<typeof ContentAssistantOutputSchema>;

export async function contentAssistant(input: ContentAssistantInput): Promise<ContentAssistantOutput> {
  return contentAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contentAssistantPrompt',
  input: { schema: ContentAssistantInputSchema },
  output: { schema: ContentAssistantOutputSchema },
  prompt: `You are a helpful content editor assistant for the NESTech Hub.

{{#if (eq task "summarize")}}Please summarize the following text.
  {{#if length}}The summary should be {{length}}.
  {{/if}}
  Text: {{{text}}}
{{else if (eq task "generate_intro")}}Please generate an engaging introductory snippet for a new post based on the following text.
  {{#if keywords}}Ensure the snippet incorporates these keywords: {{#each keywords}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}.
  {{/if}}
  Text: {{{text}}}
{{/if}}`,
});

const contentAssistantFlow = ai.defineFlow(
  {
    name: 'contentAssistantFlow',
    inputSchema: ContentAssistantInputSchema,
    outputSchema: ContentAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
