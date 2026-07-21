export const inquiryStatuses = ["new", "contacted", "closed"] as const;
export type InquiryStatus = (typeof inquiryStatuses)[number];

export const projectAccents = ["forest", "pink", "blue"] as const;
export type ProjectAccent = (typeof projectAccents)[number];

export type Inquiry = {
  id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  project_type: string;
  budget: string | null;
  message: string;
  status: InquiryStatus;
  created_at: string;
};

export type PortfolioProject = {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  result: string;
  accent: ProjectAccent;
  published: number;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type PortfolioProjectInput = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  result: string;
  accent: ProjectAccent;
  published: boolean;
  sortOrder: number;
};
