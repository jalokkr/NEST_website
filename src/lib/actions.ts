'use server';

import { z } from 'zod';
import { cookies } from 'next/headers';
import { type ApplicationStatus, type ApplicantType } from '@/lib/data';
import {
  createApplicationInStore,
  getApplicationByIdFromStore,
  listApplications,
  reviewApplicationInStore,
} from '@/lib/application-store';

const ADMIN_COOKIE_NAME = 'nestech_admin_session';

const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

const reviewApplicationSchema = z.object({
  applicationId: z.string().min(1),
  status: z.enum(['approved', 'rejected']),
  reviewNotes: z.string().trim().min(5).max(500),
  reviewedBy: z.string().trim().min(2).max(80),
});

const submitApplicationSchema = z.object({
  applicantType: z.enum(['startup', 'ngo', 'individual']),
  applicantName: z.string().trim().min(2).max(80),
  organization: z.string().trim().min(2).max(120),
  email: z.string().email(),
  phone: z.string().trim().min(8).max(20),
  state: z.string().trim().min(2).max(80),
  focusArea: z.enum(['AI & Semiconductor', 'Grassroots Innovation', 'Bamboo Development', 'Waste Management']),
  projectTitle: z.string().trim().min(6).max(150),
  summary: z.string().trim().min(30).max(600),
  requestedSupport: z.string().trim().min(20).max(500),
});

const adminLoginSchema = z.object({
  password: z.string().min(1),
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

export async function getApplications(filters?: {
  status?: ApplicationStatus;
  applicantType?: ApplicantType;
  search?: string;
}) {
  return listApplications(filters);
}

export async function getApplicationById(applicationId: string) {
  return getApplicationByIdFromStore(applicationId);
}

export async function submitProgramApplication(data: unknown) {
  try {
    const validatedData = submitApplicationSchema.parse(data);
    const nextApplication = await createApplicationInStore(validatedData);

    return {
      success: true,
      message: 'Application submitted successfully. Our team will review it soon.',
      applicationId: nextApplication.id,
    };
  } catch (error) {
    console.error('Application submission error:', error);
    if (error instanceof z.ZodError) {
      return { success: false, message: 'Validation failed.', errors: error.flatten() };
    }
    return { success: false, message: 'An unexpected error occurred.' };
  }
}

export async function reviewApplication(data: unknown) {
  try {
    const validatedData = reviewApplicationSchema.parse(data);
    const nextApplication = await reviewApplicationInStore(validatedData);

    if (!nextApplication) {
      return { success: false, message: 'Application not found.' };
    }

    return {
      success: true,
      message: `Application ${validatedData.status} successfully.`,
      application: nextApplication,
    };
  } catch (error) {
    console.error('Application review error:', error);
    if (error instanceof z.ZodError) {
      return { success: false, message: 'Validation failed.', errors: error.flatten() };
    }
    return { success: false, message: 'An unexpected error occurred.' };
  }
}

export async function adminLogin(data: unknown) {
  try {
    const validatedData = adminLoginSchema.parse(data);
    const configuredPassword = process.env.ADMIN_PORTAL_PASSWORD;

    if (!configuredPassword) {
      return {
        success: false,
        message: 'Admin password is not configured. Set ADMIN_PORTAL_PASSWORD in environment variables.',
      };
    }

    if (validatedData.password !== configuredPassword) {
      return { success: false, message: 'Invalid admin password.' };
    }

    const cookieStore = cookies();
    cookieStore.set(ADMIN_COOKIE_NAME, 'authenticated', {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 8,
    });

    return { success: true, message: 'Signed in successfully.' };
  } catch (error) {
    console.error('Admin login error:', error);
    if (error instanceof z.ZodError) {
      return { success: false, message: 'Validation failed.', errors: error.flatten() };
    }
    return { success: false, message: 'An unexpected error occurred.' };
  }
}

export async function adminLogout() {
  const cookieStore = cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
  return { success: true };
}
