import { OnboardingFormData, OnboardingResponse } from "./types";

const WEBHOOK_URL = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL!;

export async function submitOnboarding(
  data: OnboardingFormData
): Promise<OnboardingResponse> {
  const res = await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }

  return res.json();
}
