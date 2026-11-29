"use server";

import { z } from "zod";
import {
  enquiryCategories,
  heardAbout,
  serviceOptions,
  timelines,
} from "@/lib/content";
import { ensureEnquiriesTable, getDb } from "@/lib/db";

export type EnquiryResult = {
  ok: boolean;
  message: string;
};

function choice(options: readonly string[], message: string) {
  return z.string().refine((value) => options.includes(value), message);
}

function optionalChoice(options: readonly string[]) {
  return z.string().refine((value) => value === "" || options.includes(value));
}

const schema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(120),
  organisation: z.string().trim().min(2, "Enter your organisation.").max(160),
  jobTitle: z.string().trim().max(120),
  email: z.string().trim().email("Enter a valid work email."),
  telephone: z.string().trim().max(40),
  service: choice(serviceOptions, "Select a service."),
  category: choice(enquiryCategories, "Select an enquiry category."),
  description: z
    .string()
    .trim()
    .min(20, "Describe the assignment in at least a few sentences.")
    .max(4000),
  timeline: optionalChoice(timelines),
  heardAbout: optionalChoice(heardAbout),
  website: z.string().max(200),
});

export async function submitEnquiry(
  _previous: EnquiryResult,
  formData: FormData,
): Promise<EnquiryResult> {
  const parsed = schema.safeParse({
    fullName: formData.get("fullName"),
    organisation: formData.get("organisation"),
    jobTitle: formData.get("jobTitle") ?? "",
    email: formData.get("email"),
    telephone: formData.get("telephone") ?? "",
    service: formData.get("service"),
    category: formData.get("category"),
    description: formData.get("description"),
    timeline: formData.get("timeline") ?? "",
    heardAbout: formData.get("heardAbout") ?? "",
    website: formData.get("website") ?? "",
  });

  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Check the form and try again." };
  }

  if (parsed.data.website) {
    return {
      ok: true,
      message: "Thank you. Your enquiry has been received and we will respond from the monitored inbox.",
    };
  }

  try {
    await ensureEnquiriesTable();
    const db = getDb();
    const data = parsed.data;
    await db`
      INSERT INTO enquiries (
        full_name, organisation, job_title, email, telephone,
        service, category, description, timeline, heard_about
      ) VALUES (
        ${data.fullName},
        ${data.organisation},
        ${data.jobTitle || null},
        ${data.email},
        ${data.telephone || null},
        ${data.service},
        ${data.category},
        ${data.description},
        ${data.timeline || null},
        ${data.heardAbout || null}
      )
    `;
  } catch {
    return {
      ok: false,
      message:
        "We could not save your enquiry just now. Please try again in a moment, or email the address once it is published.",
    };
  }

  return {
    ok: true,
    message: "Thank you. Your enquiry has been received and we will respond from the monitored inbox.",
  };
}
