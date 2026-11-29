"use client";

import { useActionState } from "react";
import { submitEnquiry, type EnquiryResult } from "@/lib/actions";
import { enquiryCategories, heardAbout, serviceOptions, timelines } from "@/lib/content";

const initial: EnquiryResult = { ok: false, message: "" };

function Field({
  label,
  name,
  type = "text",
  required = false,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={className ?? "block"}>
      <span className="mb-2 block text-[13px] font-medium text-navy">
        {label}
        {required ? "" : " (optional)"}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="h-12 w-full border border-line bg-white px-3 text-[15px] text-charcoal outline-none focus:border-navy"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  required = false,
  defaultValue = "",
  placeholder,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
  defaultValue?: string;
  placeholder: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[13px] font-medium text-navy">
        {label}
        {required ? "" : " (optional)"}
      </span>
      <select
        name={name}
        required={required}
        defaultValue={defaultValue}
        className="h-12 w-full border border-line bg-white px-3 text-[15px] text-charcoal outline-none focus:border-navy"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export function EnquiryForm({ defaultService = "" }: { defaultService?: string }) {
  const [state, action, pending] = useActionState(submitEnquiry, initial);

  if (state.ok) {
    return (
      <div className="border border-line bg-mist px-6 py-10" role="status">
        <p className="font-serif text-3xl text-navy">Enquiry received.</p>
        <p className="mt-3 max-w-xl text-[16px] leading-7 text-slate">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full name" name="fullName" required />
        <Field label="Organisation" name="organisation" required />
        <Field label="Job title or role" name="jobTitle" />
        <Field label="Work email" name="email" type="email" required />
        <Field label="Telephone number" name="telephone" type="tel" />
        <SelectField
          label="Area of interest / service required"
          name="service"
          options={serviceOptions}
          required
          defaultValue={serviceOptions.includes(defaultService) ? defaultService : ""}
          placeholder="Select a service"
        />
        <SelectField
          label="Enquiry category"
          name="category"
          options={enquiryCategories}
          required
          placeholder="Select"
        />
        <SelectField label="Expected timeline" name="timeline" options={timelines} placeholder="Select" />
        <SelectField
          label="How did you hear about AWG?"
          name="heardAbout"
          options={heardAbout}
          placeholder="Select"
        />
      </div>
      <label className="block">
        <span className="mb-2 block text-[13px] font-medium text-navy">Brief description of the assignment</span>
        <textarea
          name="description"
          required
          minLength={20}
          rows={6}
          className="w-full border border-line bg-white px-3 py-3 text-[15px] leading-7 text-charcoal outline-none focus:border-navy"
        />
      </label>
      <label className="hidden" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <p className="text-[13px] leading-6 text-slate">
        AWG Consulting collects your name, organisation, role, contact details and the description of your
        assignment so we can reply. The details are stored in our enquiry database and are not sold. See the{" "}
        <a href="/privacy" className="text-navy underline">
          privacy policy
        </a>{" "}
        for how this information is used and how to ask for it to be deleted.
      </p>
      {state.message && (
        <p className="text-[14px] text-[#8a2b2b]" role="alert">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="h-12 w-full bg-gold text-[15px] font-medium text-navy transition-colors hover:bg-gold-deep disabled:opacity-60 md:w-fit md:px-8"
      >
        {pending ? "Sending…" : "Submit Enquiry"}
      </button>
    </form>
  );
}
