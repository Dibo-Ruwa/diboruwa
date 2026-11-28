export const leadFormTypes = ["waitlist", "contact"] as const;

export type LeadFormType = (typeof leadFormTypes)[number];

export const organizationTypes = [
  { value: "healthcare", label: "Healthcare provider or clinic" },
  { value: "ngo", label: "NGO or humanitarian organization" },
  { value: "government", label: "Government or public agency" },
  { value: "commercial", label: "Shop, restaurant, or local business" },
  { value: "other", label: "Other organization" },
] as const;

export type OrganizationType = (typeof organizationTypes)[number]["value"];

export type LeadSubmission = {
  formType: LeadFormType;
  name: string;
  email: string;
  organization?: string;
  organizationType?: OrganizationType;
  service?: string;
  serviceLocation?: string;
  deliveryNeed?: string;
  message?: string;
};
