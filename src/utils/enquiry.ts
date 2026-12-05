export interface EnquiryInput {
  fullName: string;
  phone: string;
  email: string;
  projectLocation: string;
  projectType: string;
  description: string;
  budget?: string;
}

export interface EnquiryValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiryInput(input: Partial<EnquiryInput>): EnquiryValidationResult {
  const errors: Record<string, string> = {};

  const fullName = (input.fullName ?? '').trim();
  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const phone = (input.phone ?? '').trim();
  const digitsOnly = phone.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid Nigerian or international phone number.';
  }

  const email = (input.email ?? '').trim();
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const projectLocation = (input.projectLocation ?? '').trim();
  if (projectLocation.length < 2) {
    errors.projectLocation = 'Please enter the project city, town, or state.';
  }

  const projectType = (input.projectType ?? '').trim();
  if (!projectType) {
    errors.projectType = 'Please select a project category.';
  }

  const description = (input.description ?? '').trim();
  if (description.length < 10) {
    errors.description = 'Please provide a brief project summary (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function normalizeNigerianPhoneForWhatsApp(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('234') && digits.length >= 13) {
    return digits;
  }
  if (digits.startsWith('0') && digits.length === 11) {
    return `234${digits.slice(1)}`;
  }
  return digits;
}

export function buildWhatsAppUrl(phoneLocal: string, message?: string): string {
  const normalized = normalizeNigerianPhoneForWhatsApp(phoneLocal);
  const base = `https://wa.me/${normalized}`;
  if (!message || !message.trim()) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

export function formatEnquiryWhatsAppSummary(input: EnquiryInput, referenceId?: string): string {
  const lines = [
    'Hello MEGA EJ CONSTRUCTION (Mr. Emebradu Jones),',
    '',
    referenceId ? `Project Enquiry Reference: ${referenceId}` : 'New Project Enquiry',
    `Name: ${input.fullName.trim()}`,
    `Phone: ${input.phone.trim()}`,
    `Email: ${input.email.trim()}`,
    `Location: ${input.projectLocation.trim()}`,
    `Project Type: ${input.projectType.trim()}`,
  ];

  if (input.budget && input.budget.trim()) {
    lines.push(`Estimated Budget: ${input.budget.trim()}`);
  }

  lines.push('', `Summary: ${input.description.trim()}`);
  return lines.join('\n');
}
