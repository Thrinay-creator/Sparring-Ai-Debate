import { describe, it, expect } from 'vitest';
import {
  validateArgument,
  validateSetup,
  validateName,
  validateEmail,
  validatePassword,
  MIN_ARGUMENT_LENGTH,
  MAX_ARGUMENT_LENGTH,
  MIN_NAME_LENGTH,
  MAX_NAME_LENGTH,
  MIN_PASSWORD_LENGTH
} from './validation';

describe('Frontend Validation Utilities', () => {
  describe('validateArgument', () => {
    it('rejects empty argument or whitespace only', () => {
      expect(validateArgument('').valid).toBe(false);
      expect(validateArgument('   ').valid).toBe(false);
    });

    it(`rejects argument shorter than ${MIN_ARGUMENT_LENGTH} chars`, () => {
      const res = validateArgument('Too short');
      expect(res.valid).toBe(false);
      expect(res.error).toContain(`at least ${MIN_ARGUMENT_LENGTH} characters`);
    });

    it(`rejects argument longer than ${MAX_ARGUMENT_LENGTH} chars`, () => {
      const res = validateArgument('A'.repeat(MAX_ARGUMENT_LENGTH + 1));
      expect(res.valid).toBe(false);
      expect(res.error).toContain(`cannot exceed ${MAX_ARGUMENT_LENGTH} characters`);
    });

    it('accepts valid arguments', () => {
      const res = validateArgument('This is a completely valid argument defending remote work.');
      expect(res.valid).toBe(true);
      expect(res.error).toBeNull();
    });
  });

  describe('validateSetup', () => {
    it('rejects empty topic', () => {
      const res = validateSetup({ topic: '', userStance: 'FOR', difficulty: 'SHARP' });
      expect(res.valid).toBe(false);
      expect(res.error).toContain('debate topic');
    });

    it('rejects topic shorter than 5 chars', () => {
      const res = validateSetup({ topic: 'Why?', userStance: 'FOR', difficulty: 'SHARP' });
      expect(res.valid).toBe(false);
      expect(res.error).toContain('at least 5 characters');
    });

    it('rejects invalid stance', () => {
      const res = validateSetup({ topic: 'Valid debate topic here', userStance: 'MAYBE', difficulty: 'SHARP' });
      expect(res.valid).toBe(false);
      expect(res.error).toContain('stance');
    });

    it('rejects invalid difficulty', () => {
      const res = validateSetup({ topic: 'Valid debate topic here', userStance: 'FOR', difficulty: 'EXTREME' });
      expect(res.valid).toBe(false);
      expect(res.error).toContain('difficulty');
    });

    it('approves valid setup parameters', () => {
      const res = validateSetup({
        topic: 'Should college education be free?',
        userStance: 'FOR',
        difficulty: 'RUTHLESS'
      });
      expect(res.valid).toBe(true);
      expect(res.error).toBeNull();
    });
  });

  describe('validateName', () => {
    it('rejects empty or whitespace-only names', () => {
      expect(validateName('').valid).toBe(false);
      expect(validateName('   ').valid).toBe(false);
    });

    it(`rejects names shorter than ${MIN_NAME_LENGTH} characters`, () => {
      const res = validateName('A');
      expect(res.valid).toBe(false);
      expect(res.error).toContain(`at least ${MIN_NAME_LENGTH}`);
    });

    it(`rejects names longer than ${MAX_NAME_LENGTH} characters`, () => {
      const res = validateName('A'.repeat(MAX_NAME_LENGTH + 1));
      expect(res.valid).toBe(false);
      expect(res.error).toContain(`cannot exceed ${MAX_NAME_LENGTH}`);
    });

    it('rejects names containing numbers, HTML, or special symbols', () => {
      expect(validateName('Alex123').valid).toBe(false);
      expect(validateName('<script>alert(1)</script>').valid).toBe(false);
      expect(validateName('User@Name').valid).toBe(false);
    });

    it('accepts valid names including spaces, hyphens, apostrophes, and periods', () => {
      expect(validateName('Alex Debater').valid).toBe(true);
      expect(validateName("Mary-Jane O'Connor Jr.").valid).toBe(true);
      expect(validateName('జయ').valid).toBe(true);
    });
  });

  describe('validateEmail', () => {
    it('rejects empty or whitespace emails', () => {
      expect(validateEmail('').valid).toBe(false);
      expect(validateEmail('   ').valid).toBe(false);
    });

    it('rejects malformed email addresses', () => {
      expect(validateEmail('not-an-email').valid).toBe(false);
      expect(validateEmail('user@').valid).toBe(false);
      expect(validateEmail('@example.com').valid).toBe(false);
      expect(validateEmail('user@domain').valid).toBe(false);
      expect(validateEmail('user@domain.c').valid).toBe(false);
      expect(validateEmail('user..name@example.com').valid).toBe(false);
      expect(validateEmail('user name@example.com').valid).toBe(false);
    });

    it('accepts valid email addresses', () => {
      expect(validateEmail('alex.debater@example.com').valid).toBe(true);
      expect(validateEmail('user+sparring@sub.domain.org').valid).toBe(true);
    });
  });

  describe('validatePassword (Strong Passwords Only)', () => {
    it('rejects empty password', () => {
      expect(validatePassword('').valid).toBe(false);
    });

    it(`rejects passwords shorter than ${MIN_PASSWORD_LENGTH} characters`, () => {
      const res = validatePassword('Ab1!xyz');
      expect(res.valid).toBe(false);
      expect(res.error).toContain(`at least ${MIN_PASSWORD_LENGTH}`);
    });

    it('rejects passwords without an uppercase letter', () => {
      const res = validatePassword('strongpass1!');
      expect(res.valid).toBe(false);
      expect(res.error).toContain('uppercase');
    });

    it('rejects passwords without a lowercase letter', () => {
      const res = validatePassword('STRONGPASS1!');
      expect(res.valid).toBe(false);
      expect(res.error).toContain('lowercase');
    });

    it('rejects passwords without a number', () => {
      const res = validatePassword('StrongPass!');
      expect(res.valid).toBe(false);
      expect(res.error).toContain('number');
    });

    it('rejects passwords without a special character', () => {
      const res = validatePassword('StrongPass12');
      expect(res.valid).toBe(false);
      expect(res.error).toContain('special character');
    });

    it('rejects passwords containing spaces', () => {
      const res = validatePassword('Strong Pass1!');
      expect(res.valid).toBe(false);
      expect(res.error).toContain('spaces');
    });

    it('rejects common weak passwords even if they meet character rules', () => {
      const res = validatePassword('Password1!');
      expect(res.valid).toBe(false);
      expect(res.error).toContain('too common');
    });

    it('accepts strong passwords meeting all criteria', () => {
      const res = validatePassword('Sparring#Debate2027!');
      expect(res.valid).toBe(true);
      expect(res.error).toBeNull();
    });
  });
});
