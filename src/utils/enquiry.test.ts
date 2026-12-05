import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateEnquiryInput,
  normalizeNigerianPhoneForWhatsApp,
  buildWhatsAppUrl,
  formatEnquiryWhatsAppSummary,
} from './enquiry';

test('validateEnquiryInput rejects missing required fields', () => {
  const result = validateEnquiryInput({
    fullName: '',
    phone: '123',
    email: 'invalid-email',
    projectLocation: '',
    projectType: '',
    description: 'short',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.email);
  assert.ok(result.errors.projectLocation);
  assert.ok(result.errors.projectType);
  assert.ok(result.errors.description);
});

test('validateEnquiryInput accepts valid Nigerian project enquiry', () => {
  const result = validateEnquiryInput({
    fullName: 'Chinedu Okafor',
    phone: '08121716864',
    email: 'chinedu@example.com',
    projectLocation: 'Umuahia, Abia State',
    projectType: 'Residential and Estate Development',
    description: 'Requesting construction coordination and blockwork pricing for 6 terraced units.',
    budget: 'NGN 85M - 120M',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('normalizeNigerianPhoneForWhatsApp converts local 08121716864 to 2348121716864', () => {
  assert.equal(normalizeNigerianPhoneForWhatsApp('08121716864'), '2348121716864');
  assert.equal(normalizeNigerianPhoneForWhatsApp('+234 812 171 6864'), '2348121716864');
});

test('buildWhatsAppUrl and formatEnquiryWhatsAppSummary encode enquiry context', () => {
  const summary = formatEnquiryWhatsAppSummary(
    {
      fullName: 'Adaeze Nwosu',
      phone: '08030001111',
      email: 'adaeze@example.com',
      projectLocation: 'Aba, Abia State',
      projectType: 'Drainage and Civil Infrastructure',
      description: 'Estate stormwater drainage rehabilitation enquiry.',
    },
    'MEJ-2026-0001'
  );
  const url = buildWhatsAppUrl('08121716864', summary);
  assert.ok(url.startsWith('https://wa.me/2348121716864?text='));
  assert.ok(url.includes('MEJ-2026-0001'));
  assert.ok(decodeURIComponent(url).includes('MEGA EJ CONSTRUCTION'));
});
