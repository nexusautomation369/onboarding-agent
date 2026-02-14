"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitOnboarding } from "@/lib/api";
import { OnboardingFormData, OnboardingResponse } from "@/lib/types";

const initialForm: OnboardingFormData = {
  name: "",
  email: "",
  companyIndustry: "",
  goals: "",
  additionalInfo: "",
};

export function OnboardingForm() {
  const [form, setForm] = useState<OnboardingFormData>(initialForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [response, setResponse] = useState<OnboardingResponse | null>(null);

  function update(field: keyof OnboardingFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await submitOnboarding(form);
      setResponse(res);
      setStatus(res.success ? "success" : "error");
      if (res.success) setForm(initialForm);
    } catch {
      setResponse({ success: false, message: "Network error. Please try again." });
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="space-y-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
          <svg className="h-8 w-8 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h2 className="text-2xl font-semibold tracking-tight">Welcome aboard!</h2>
        <p className="text-muted-foreground">{response?.message}</p>
        <Button variant="outline" onClick={() => setStatus("idle")}>
          Submit another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <Input
          id="name"
          placeholder="Your name"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="you@company.com"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="industry">Company Industry</Label>
        <Input
          id="industry"
          placeholder="e.g. Finance, Healthcare, Technology"
          value={form.companyIndustry}
          onChange={(e) => update("companyIndustry", e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="goals">
          What do you want to achieve in the next 3 months?
        </Label>
        <Textarea
          id="goals"
          placeholder="Describe your primary goals for our partnership"
          rows={3}
          value={form.goals}
          onChange={(e) => update("goals", e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="additional">Anything else we should know?</Label>
        <Textarea
          id="additional"
          placeholder="Additional context, preferences, or constraints"
          rows={2}
          value={form.additionalInfo}
          onChange={(e) => update("additionalInfo", e.target.value)}
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-destructive">{response?.message}</p>
      )}

      <Button type="submit" className="w-full" disabled={status === "loading"}>
        {status === "loading" ? "Submitting..." : "Start Onboarding"}
      </Button>
    </form>
  );
}
