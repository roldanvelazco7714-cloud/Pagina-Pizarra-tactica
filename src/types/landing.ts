export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export type BenefitIconId =
  | "layers"
  | "sparkles"
  | "play"
  | "pitch"
  | "export"
  | "devices";

export interface BenefitItem {
  readonly id: string;
  readonly icon: BenefitIconId;
  readonly title: string;
  readonly description: string;
}

export interface StepItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export type BillingCycle = "monthly" | "annual";

export interface FreePlanConfig {
  readonly id: "free";
  readonly name: string;
  readonly subtitle: string;
  readonly badge: string;
  readonly price: string;
  readonly priceDetail: string;
  readonly registrationNote: string;
  readonly features: readonly string[];
  readonly ctaLabel: string;
  readonly ctaHref: string;
}

export interface ProPlanConfig {
  readonly id: "pro";
  readonly name: string;
  readonly subtitle: string;
  readonly badge: string;
  readonly monthlyPrice: string;
  readonly monthlyDetail: string;
  readonly monthlyNote: string;
  readonly annualPrice: string;
  readonly annualDetail: string;
  readonly annualSavingsBadge: string;
  readonly features: readonly string[];
  readonly ctaLabel: string;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export type FootballCategory =
  | "Fútbol Infantil"
  | "Juvenil"
  | "Amateur"
  | "Profesional";

export interface FeedbackSubmission {
  readonly name: string;
  readonly email: string;
  readonly category: FootballCategory;
  readonly rating: number;
  readonly comment: string;
  readonly botcheck: boolean;
}

export type ChatMessageRole = "user" | "assistant";

export interface ChatMessage {
  readonly id: string;
  readonly role: ChatMessageRole;
  readonly text: string;
  readonly timestamp: string;
}

export interface ChatReportSubmission {
  readonly email: string;
  readonly extraNote: string;
  readonly messages: readonly ChatMessage[];
  readonly botcheck: boolean;
}

export interface QuickQuestion {
  readonly id: string;
  readonly label: string;
  readonly query: string;
}

export interface KnowledgeEntry {
  readonly id: string;
  readonly keywords: readonly string[];
  readonly answer: string;
}

export type Web3FormsErrorReason =
  | "missing_key"
  | "timeout"
  | "network"
  | "api_error"
  | "validation";

export type Web3FormsResult =
  | {
      readonly ok: true;
      readonly message: string;
    }
  | {
      readonly ok: false;
      readonly reason: Web3FormsErrorReason;
      readonly message: string;
      readonly mailtoHref: string;
    };

export type DemoVideoTabId =
  | "pizarra-2d-3d"
  | "asistente-ia-voz"
  | "sistemas-planteles-pf";

export interface DemoVideoTab {
  readonly id: DemoVideoTabId;
  readonly label: string;
  readonly shortLabel: string;
  readonly duration: string;
  readonly description: string;
  readonly videoSrc: string;
  readonly posterSrc: string;
}

export type DemoCaptureId =
  | "2d-animacion"
  | "vista-3d"
  | "asistente-ia"
  | "ficha-pdf";

export interface DemoCaptureItem {
  readonly id: DemoCaptureId;
  readonly title: string;
  readonly badge: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export type LegalDocumentId =
  | "terminos"
  | "privacidad"
  | "reembolsos"
  | "arrepentimiento";

export interface LegalSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

export interface LegalDocument {
  readonly id: LegalDocumentId;
  readonly label: string;
  readonly title: string;
  readonly subtitle: string;
  readonly updatedAt: string;
  readonly sections: readonly LegalSection[];
}
