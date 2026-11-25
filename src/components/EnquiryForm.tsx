"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import { ENQUIRY_CATEGORIES } from "@/data/company";

interface FormState {
  fullName: string;
  companyName: string;
  businessEmail: string;
  contactNumber: string;
  city: string;
  serviceRequired: string;
  fleetRequirement: string;
  message: string;
  website: string; // honeypot
}

const INITIAL_STATE: FormState = {
  fullName: "",
  companyName: "",
  businessEmail: "",
  contactNumber: "",
  city: "Coimbatore",
  serviceRequired: ENQUIRY_CATEGORIES[0],
  fleetRequirement: "",
  message: "",
  website: "",
};

export function EnquiryForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [referenceId, setReferenceId] = useState("");

  useEffect(() => {
    const preselected = searchParams.get("service");
    if (preselected) {
      setForm((prev) => ({
        ...prev,
        serviceRequired: ENQUIRY_CATEGORIES.includes(
          preselected as (typeof ENQUIRY_CATEGORIES)[number]
        )
          ? preselected
          : prev.serviceRequired,
        fleetRequirement: !ENQUIRY_CATEGORIES.includes(
          preselected as (typeof ENQUIRY_CATEGORIES)[number]
        )
          ? preselected
          : prev.fleetRequirement,
      }));
    }
  }, [searchParams]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data.error || "Unable to submit your enquiry. Please verify fields."
        );
        return;
      }

      setStatus("success");
      setReferenceId(data.referenceId || "");
      setFeedback(
        data.message ||
          "Thank you. Our enterprise mobility team will contact you shortly."
      );
      setForm(INITIAL_STATE);
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while submitting your enquiry. Please call +91 73736 49991."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-navy-900/10 bg-white p-6 sm:p-8 shadow-sm space-y-5"
    >
      {/* Category Pills */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-2.5">
          Enquiry Category
        </label>
        <div className="flex flex-wrap gap-2">
          {ENQUIRY_CATEGORIES.map((category) => {
            const selected = form.serviceRequired === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, serviceRequired: category }))
                }
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  selected
                    ? "bg-brand-red text-white shadow-sm"
                    : "bg-soft-grey text-charcoal hover:bg-navy-900 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Honeypot field for spam protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold text-navy-900 mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={handleChange}
            placeholder="e.g., Karthik Subramanian"
            className="w-full rounded-xl border border-navy-900/15 bg-soft-grey/50 px-4 py-3 text-sm text-navy-900 focus:border-brand-red focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="companyName"
            className="block text-xs font-semibold text-navy-900 mb-1.5"
          >
            Company / Organization Name *
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            required
            value={form.companyName}
            onChange={handleChange}
            placeholder="e.g., Acme Technologies Pvt. Ltd."
            className="w-full rounded-xl border border-navy-900/15 bg-soft-grey/50 px-4 py-3 text-sm text-navy-900 focus:border-brand-red focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="businessEmail"
            className="block text-xs font-semibold text-navy-900 mb-1.5"
          >
            Business Email *
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            required
            value={form.businessEmail}
            onChange={handleChange}
            placeholder="name@company.com"
            className="w-full rounded-xl border border-navy-900/15 bg-soft-grey/50 px-4 py-3 text-sm text-navy-900 focus:border-brand-red focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contactNumber"
            className="block text-xs font-semibold text-navy-900 mb-1.5"
          >
            Contact Number *
          </label>
          <input
            id="contactNumber"
            name="contactNumber"
            type="tel"
            required
            value={form.contactNumber}
            onChange={handleChange}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-xl border border-navy-900/15 bg-soft-grey/50 px-4 py-3 text-sm text-navy-900 focus:border-brand-red focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="city"
            className="block text-xs font-semibold text-navy-900 mb-1.5"
          >
            City / Operational Hub *
          </label>
          <select
            id="city"
            name="city"
            value={form.city}
            onChange={handleChange}
            className="w-full rounded-xl border border-navy-900/15 bg-soft-grey/50 px-4 py-3 text-sm text-navy-900 focus:border-brand-red focus:bg-white focus:outline-none"
          >
            <option value="Coimbatore">Coimbatore</option>
            <option value="Chennai">Chennai</option>
            <option value="Bengaluru">Bengaluru</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Other South India Location">
              Other South India Location
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="fleetRequirement"
            className="block text-xs font-semibold text-navy-900 mb-1.5"
          >
            Fleet Requirement (Optional)
          </label>
          <input
            id="fleetRequirement"
            name="fleetRequirement"
            type="text"
            value={form.fleetRequirement}
            onChange={handleChange}
            placeholder="e.g., 15 Sedans + 4 Tempo Travellers"
            className="w-full rounded-xl border border-navy-900/15 bg-soft-grey/50 px-4 py-3 text-sm text-navy-900 focus:border-brand-red focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-semibold text-navy-900 mb-1.5"
        >
          Requirement Details *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="Share your shift timings, campus location, approximate headcount, or vehicle attachment/career details..."
          className="w-full rounded-xl border border-navy-900/15 bg-soft-grey/50 px-4 py-3 text-sm text-navy-900 focus:border-brand-red focus:bg-white focus:outline-none"
        />
      </div>

      {status === "success" && (
        <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">{feedback}</p>
            {referenceId && (
              <p className="mt-1 text-xs text-emerald-700">
                Reference ID: <span className="font-mono font-bold">{referenceId}</span>
              </p>
            )}
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          <AlertCircle className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
          <p className="font-medium">{feedback}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-brand-red px-7 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-red-dark disabled:opacity-60 transition-all"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Enquiry...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Business Enquiry
          </>
        )}
      </button>
    </form>
  );
}
