import { z } from 'zod';

// The forms of the old site (Contact Form 7). Used on the client and in /api/forms.
export const FORM_TYPES = ['contact', 'join', 'use-cases', 'contact-page', 'registration'] as const;
export type FormType = (typeof FORM_TYPES)[number];

export const REQUIRED = 'Please fill out this field.';
const name = z.string().trim().min(1, REQUIRED).max(200);
const email = z.string().trim().min(1, REQUIRED).email('Please enter an email address.').max(200);
const phoneRequired = z.string().trim().min(5, 'Please enter a valid phone number.').max(40);
const phoneOptional = z.string().trim().max(40).optional().default('');
const message = z.string().trim().max(5000).optional().default('');
const text = z.string().trim().max(500).optional().default('');
const consent = z.literal('yes', { message: 'Please accept the terms and conditions.' });
const many = z.array(z.string().trim().max(100)).max(20).optional().default([]);

// Registration options (same as the old form)
export const REG = {
  budget: ['Up to 5000 EUR', '5 000 - 10 000 EUR', '10 000 - 25 000 EUR', '25 000 - 50 000 EUR'],
  goals: ['Lead Generation', 'Brand Awareness', 'Sales Conversion', 'App Installs'],
  regions: ['Global', 'North America', 'Latin America', 'Asia', 'Oceania', 'Middle East', 'Europe'],
  trafficSources: ['Social Media', 'Contextual', 'Websites', 'Email', 'Video PPC', 'SEO', 'Push', 'Native', 'Mobile apps', 'Banner/Teaser', 'Click/Popunder'],
  geo: ['Global', 'North America', 'Latin America', 'Europe', 'Asia', 'Oceania', 'Middle East'],
  monthlyTraffic: ['Up to 5 000', '5 000 - 25 000', '25 000 - 50 000', '50 000 - 100 000', '100 000 - 250 000', '250 000 - 500 000', '500 000 - 1M', '1M - 3M', 'Over 3M'],
  monetization: ['CPA', 'CPL', 'Revenue share'],
} as const;

const popup = z.object({ name, email, phone: phoneRequired });

export const formSchemas = {
  // "Get in touch" on the home and web development pages
  contact: z.object({ name, email, phone: phoneRequired, message, consent }),
  // Popups opened by "Join" (header, home) and "Start now" (services)
  join: popup,
  'use-cases': popup,
  'contact-page': z.object({ name, email, phone: phoneOptional, message, consent }),
  registration: z.object({
    name,
    email,
    country: text,
    company: text,
    phone: phoneOptional,
    website: text,
    role: z.enum(['Advertiser', 'Webmaster']),
    // advertiser
    budget: text,
    industry: text,
    goals: many,
    regions: many,
    // webmaster
    trafficSources: many,
    preferredIndustries: text,
    geo: many,
    monthlyTraffic: text,
    monetization: text,
    additionalTools: message,
    message,
    consent,
  }),
} satisfies Record<FormType, z.ZodType>;

export type FormValues<T extends FormType> = z.infer<(typeof formSchemas)[T]>;

// Email subjects (as in Contact Form 7: "[_site_title] ...")
export const SUBJECTS: Record<FormType, string> = {
  contact: 'CPA Stars Contact form',
  join: 'CPA Stars JOIN',
  'use-cases': 'CPA Stars Use cases',
  'contact-page': 'CPA Stars Contacts page',
  registration: 'CPA Stars Registration',
};
