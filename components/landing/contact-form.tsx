"use client";

import type { FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site-config";

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      "Hi Klyvero, I would like to discuss a project.",
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      `Business: ${formData.get("business") || "Not provided"}`,
      `Service: ${formData.get("service")}`,
      `Project details: ${formData.get("details")}`,
    ].join("\n");

    window.location.href = getWhatsAppUrl(message);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 border border-foreground/10 p-6 sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm">
          Your name
          <input
            name="name"
            autoComplete="name"
            required
            className="mt-2 h-12 w-full border border-foreground/15 bg-transparent px-4 outline-none transition-colors focus:border-foreground"
            placeholder="Name"
          />
        </label>
        <label className="block text-sm">
          Email address
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            className="mt-2 h-12 w-full border border-foreground/15 bg-transparent px-4 outline-none transition-colors focus:border-foreground"
            placeholder="you@company.com"
          />
        </label>
      </div>
      <label className="block text-sm">
        Business name <span className="text-muted-foreground">(optional)</span>
        <input
          name="business"
          autoComplete="organization"
          className="mt-2 h-12 w-full border border-foreground/15 bg-transparent px-4 outline-none transition-colors focus:border-foreground"
          placeholder="Your business"
        />
      </label>
      <label className="block text-sm">
        What can we help with?
        <select
          name="service"
          defaultValue=""
          required
          className="mt-2 h-12 w-full border border-foreground/15 bg-background px-4 outline-none transition-colors focus:border-foreground"
        >
          <option value="" disabled>Select a service</option>
          <option>Professional business website</option>
          <option>Restaurant POS and management</option>
          <option>Salon POS and appointment management</option>
          <option>Custom web application</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="block text-sm">
        Tell us a little about your project
        <textarea
          name="details"
          required
          rows={5}
          className="mt-2 w-full resize-y border border-foreground/15 bg-transparent px-4 py-3 outline-none transition-colors focus:border-foreground"
          placeholder="What are you looking to improve or build?"
        />
      </label>
      <button
        type="submit"
        className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm text-background transition-colors hover:bg-foreground/85"
      >
        Continue with WhatsApp
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </button>
      <p className="text-xs leading-relaxed text-muted-foreground">
        WhatsApp will open with your enquiry ready to send. Review the message and choose its recipient before sending.
      </p>
    </form>
  );
}
