export interface OnboardingFormData {
  name: string;
  email: string;
  companyIndustry: string;
  goals: string;
  additionalInfo: string;
}

export interface OnboardingResponse {
  success: boolean;
  message: string;
  error?: string;
}
