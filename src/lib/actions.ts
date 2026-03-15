'use server';

import { z } from 'zod';

const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function submitContactForm(data: unknown) {
  try {
    const validatedData = contactFormSchema.parse(data);

    // In a real application, you would save this data to a database (e.g., MongoDB).
    // For this example, we'll just log it to the console.
    console.log('New contact form submission:', validatedData);

    // Simulate a network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return { success: true, message: 'Thank you for your message!' };
  } catch (error) {
    console.error('Contact form submission error:', error);
    if (error instanceof z.ZodError) {
      return { success: false, message: 'Validation failed.', errors: error.flatten() };
    }
    return { success: false, message: 'An unexpected error occurred.' };
  }
}
