"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

interface RequestFormProps {
  /** first line of the WhatsApp message, e.g. "New technician request" */
  intro: string;
  /** label + options for the select; omit for a free-form message */
  serviceLabel?: string;
  serviceOptions?: string[];
  detailsLabel?: string;
  submitLabel?: string;
}

const inputCls =
  "h-11 w-full rounded-button border border-line-strong bg-white px-4 text-sm text-ink placeholder:text-ink-faint focus:border-brand-deep focus:outline-none focus:ring-2 focus:ring-brand/40";

/**
 * Composes the request into a prefilled WhatsApp message — orders and
 * bookings land directly in the shop's WhatsApp (+211 926 605 084),
 * no mail server needed.
 */
export function RequestForm({
  intro,
  serviceLabel,
  serviceOptions,
  detailsLabel = "Details",
  submitLabel = "Send via WhatsApp",
}: RequestFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(serviceOptions?.[0] ?? "");
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: typeof errors = {};
    if (name.trim().length < 2) errs.name = "Please enter your name.";
    if (!/^\+?[\d\s-]{7,}$/.test(phone.trim())) errs.phone = "Enter a reachable phone number.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const lines = [
      `${intro}`,
      ``,
      `▪ Name: ${name.trim()}`,
      `▪ Phone: ${phone.trim()}`,
      service ? `▪ Service: ${service}` : null,
      details.trim() ? `▪ Details: ${details.trim()}` : null,
    ].filter((l): l is string => l !== null);
    window.open(
      `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink">
            Your name <span className="text-danger">*</span>
          </span>
          <input className={inputCls} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          {errors.name && <span className="mt-1 block text-xs font-medium text-danger">{errors.name}</span>}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink">
            Phone / WhatsApp <span className="text-danger">*</span>
          </span>
          <input
            className={inputCls}
            type="tel"
            autoComplete="tel"
            placeholder="+211 …"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          {errors.phone && <span className="mt-1 block text-xs font-medium text-danger">{errors.phone}</span>}
        </label>
      </div>

      {serviceOptions && serviceOptions.length > 0 && (
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink">{serviceLabel ?? "Service"}</span>
          <select className={cn(inputCls, "cursor-pointer")} value={service} onChange={(e) => setService(e.target.value)}>
            {serviceOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
      )}

      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-ink">{detailsLabel}</span>
        <textarea
          className={cn(inputCls, "h-28 resize-none py-3")}
          placeholder="Tell us what you need…"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />
      </label>

      <button
        type="submit"
        className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-button bg-[#25D366] px-7 text-sm font-bold text-white transition-all hover:brightness-105 active:scale-[0.98]"
      >
        <WhatsAppIcon className="h-4 w-4" /> {submitLabel} <Send className="h-4 w-4" />
      </button>
      <p className="text-xs text-ink-faint">
        Opens WhatsApp with your request pre-filled — nothing is sent until you press send there.
      </p>
    </form>
  );
}
