"use client";

import { useState, type FormEvent } from "react";
import { submitInquiry } from "@/app/contact/actions";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };
type CityOption = Option & { region: "dallas" | "austin" };
type Status = "idle" | "sending" | "sent" | "error";

const stepLabels = ["Service", "City", "Contact"] as const;

export function InquirySteps({ cities, services }: { cities: CityOption[]; services: Option[] }) {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [service, setService] = useState("");
  const [city, setCity] = useState("");

  function validate(index: number, form: HTMLFormElement) {
    if (index === 0 && !service) {
      setError("Choose the work you need.");
      return false;
    }
    if (index === 1 && !city) {
      setError("Choose the city.");
      return false;
    }
    if (index === 2) {
      const data = new FormData(form);
      const name = String(data.get("name") ?? "").trim();
      const phone = String(data.get("phone") ?? "").trim();
      const email = String(data.get("email") ?? "").trim();
      const message = String(data.get("message") ?? "").trim();
      if (!name || !phone || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("Fill in every field with an email we can reply to.");
        return false;
      }
    }
    setError("");
    return true;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!validate(step, form)) return;
    if (step < 2) {
      setStep(step + 1);
      return;
    }

    setStatus("sending");
    setError("");
    const result = await submitInquiry(new FormData(form));
    if (result.ok) {
      setStatus("sent");
      form.reset();
      setService("");
      setCity("");
      setStep(0);
      return;
    }
    setStatus("error");
    setError(result.error);
  }

  return (
    <section id="request" className="bg-muted py-16 sm:py-24">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-muted-foreground">Request service</p>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] text-foreground md:text-[44px]">
            Tell us the city, the system, and what it is doing.
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">
            This sends a note to {site.email}. It is a request, not a booked appointment, until we confirm one.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Prefer to book directly?{" "}
            <a href={site.bookingUrl} className="font-semibold text-foreground underline underline-offset-4">
              Use the scheduling page
            </a>
            .
          </p>
        </div>

        <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-background p-6 md:p-8" noValidate>
          <p className="text-sm font-semibold text-foreground">
            Step {step + 1} of {stepLabels.length}: {stepLabels[step]}
          </p>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-muted" aria-hidden>
            <div
              className={step === 0 ? "h-full w-1/3 bg-brand" : step === 1 ? "h-full w-2/3 bg-brand" : "h-full w-full bg-brand"}
            />
          </div>
          <ol className="mt-4 flex gap-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {stepLabels.map((label, index) => (
              <li key={label} aria-current={index === step ? "step" : undefined} className={index === step ? "text-foreground" : undefined}>
                {label}
              </li>
            ))}
          </ol>

          <div hidden>
            <label>
              Company website
              <input name="company" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <input type="hidden" name="topic" value="service" />
          <input type="hidden" name="service" value={service} />

          {step === 0 ? (
            <fieldset className="mt-6">
              <legend className="text-sm font-semibold">What do you need?</legend>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {services.map((item) => {
                  const selected = service === item.label;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setService(item.label);
                        setError("");
                      }}
                      className={cn(
                        "rounded-[20px] border px-3 py-3 text-left text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        selected ? "border-brand bg-brand/10 text-foreground" : "border-border bg-background text-foreground hover:bg-muted",
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          {step === 1 ? (
            <label className="mt-6 block text-sm font-semibold">
              City
              <select
                name="city"
                required
                value={city}
                onChange={(event) => setCity(event.target.value)}
                className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-3 font-normal"
              >
                <option value="" disabled>
                  Select a city
                </option>
                <optgroup label="Dallas–Fort Worth">
                  {cities
                    .filter((item) => item.region === "dallas")
                    .map((item) => (
                      <option key={item.value} value={item.label}>
                        {item.label}
                      </option>
                    ))}
                </optgroup>
                <optgroup label="Greater Austin">
                  {cities
                    .filter((item) => item.region === "austin")
                    .map((item) => (
                      <option key={item.value} value={item.label}>
                        {item.label}
                      </option>
                    ))}
                </optgroup>
                <option value="Other">Other North or Central Texas</option>
              </select>
            </label>
          ) : (
            <input type="hidden" name="city" value={city} />
          )}

          {step === 2 ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold">
                Name
                <input name="name" required autoComplete="name" className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-3 font-normal" />
              </label>
              <label className="block text-sm font-semibold">
                Phone
                <input name="phone" required autoComplete="tel" className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-3 font-normal" />
              </label>
              <label className="block text-sm font-semibold sm:col-span-2">
                Email
                <input name="email" type="email" required autoComplete="email" className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-3 font-normal" />
              </label>
              <label className="block text-sm font-semibold sm:col-span-2">
                What is going on?
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-3 font-normal"
                  placeholder="Rooms affected, what the system is doing, and when it started."
                />
              </label>
            </div>
          ) : null}

          <div className="mt-6 flex flex-wrap gap-3">
            {step > 0 ? (
              <button
                type="button"
                className="btn btn-line"
                onClick={() => {
                  setError("");
                  setStep(step - 1);
                }}
              >
                Back
              </button>
            ) : null}
            <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
              {step < 2 ? "Continue" : status === "sending" ? "Sending" : "Send"}
            </button>
          </div>

          <div aria-live="polite">
            {status === "sent" ? (
              <p className="mt-4 text-sm font-semibold text-foreground">
                Received. We will reply at the email you entered, or call the number you gave us.
              </p>
            ) : null}
            {error ? <p className="mt-4 text-sm font-semibold text-foreground">{error}</p> : null}
          </div>
        </form>
      </div>
    </section>
  );
}
