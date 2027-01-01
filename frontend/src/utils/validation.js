export const MIN_ARGUMENT_LENGTH = 10;
export const MAX_ARGUMENT_LENGTH = 1500;
export const MAX_ROUNDS = 6;

export const MIN_NAME_LENGTH = 2;
export const MAX_NAME_LENGTH = 60;
export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 128;

const COMMON_WEAK_PASSWORDS = new Set([
  'password1!',
  'password123!',
  'admin123!',
  'qwerty123!',
  'welcome1!',
  'letmein1!',
  'abc12345!'
]);

export function validateArgument(text) {
  const trimmed = (text || '').trim();
  if (!trimmed) {
    return { valid: false, error: 'Argument cannot be empty.' };
  }
  if (trimmed.length < MIN_ARGUMENT_LENGTH) {
    return {
      valid: false,
      error: `Argument must be at least ${MIN_ARGUMENT_LENGTH} characters (currently ${trimmed.length}).`
    };
  }
  if (trimmed.length > MAX_ARGUMENT_LENGTH) {
    return {
      valid: false,
      error: `Argument cannot exceed ${MAX_ARGUMENT_LENGTH} characters (currently ${trimmed.length}).`
    };
  }
  return { valid: true, error: null };
}

export function validateSetup({ topic, userStance, difficulty }) {
  const trimmedTopic = (topic || '').trim();
  if (!trimmedTopic) {
    return { valid: false, error: 'Please choose or enter a debate topic.' };
  }
  if (trimmedTopic.length < 5) {
    return { valid: false, error: 'Topic must be at least 5 characters.' };
  }
  if (!['FOR', 'AGAINST'].includes(userStance)) {
    return { valid: false, error: 'Please select your stance (For or Against).' };
  }
  if (!['NEWBIE', 'SHARP', 'RUTHLESS'].includes(difficulty)) {
    return { valid: false, error: 'Please select a valid difficulty level.' };
  }
  return { valid: true, error: null };
}

export function validateName(name) {
  const trimmed = (name || '').trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your name.' };
  }
  if (trimmed.length < MIN_NAME_LENGTH) {
    return {
      valid: false,
      error: `Name must be at least ${MIN_NAME_LENGTH} characters.`
    };
  }
  if (trimmed.length > MAX_NAME_LENGTH) {
    return {
      valid: false,
      error: `Name cannot exceed ${MAX_NAME_LENGTH} characters.`
    };
  }
  if (!/^[\p{L}\s'.-]+$/u.test(trimmed)) {
    return {
      valid: false,
      error: 'Name can only contain letters, spaces, hyphens, apostrophes, and periods.'
    };
  }
  return { valid: true, error: null };
}

export function validateEmail(email) {
  const trimmed = (email || '').trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  if (trimmed.length > 254) {
    return { valid: false, error: 'Email address is too long.' };
  }
  if (/\s/.test(trimmed) || trimmed.includes('..')) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  const emailPattern = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  if (!emailPattern.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  const tld = trimmed.split('.').pop();
  if (!tld || tld.length < 2 || !/^[a-zA-Z]{2,}$/.test(tld)) {
    return { valid: false, error: 'Please enter a valid email domain.' };
  }
  return { valid: true, error: null };
}

export function validatePassword(password) {
  const value = password || '';
  const checks = {
    minLength: value.length >= MIN_PASSWORD_LENGTH,
    maxLength: value.length <= MAX_PASSWORD_LENGTH,
    hasUpper: /[A-Z]/.test(value),
    hasLower: /[a-z]/.test(value),
    hasNumber: /[0-9]/.test(value),
    hasSpecial: /[^A-Za-z0-9\s]/.test(value),
    noSpaces: !/\s/.test(value)
  };

  if (!value) {
    return { valid: false, error: 'Please enter a password.', checks };
  }
  if (!checks.noSpaces) {
    return { valid: false, error: 'Password cannot contain spaces.', checks };
  }
  if (!checks.minLength) {
    return {
      valid: false,
      error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`,
      checks
    };
  }
  if (!checks.maxLength) {
    return {
      valid: false,
      error: `Password cannot exceed ${MAX_PASSWORD_LENGTH} characters.`,
      checks
    };
  }
  if (!checks.hasUpper) {
    return {
      valid: false,
      error: 'Password must include at least one uppercase letter.',
      checks
    };
  }
  if (!checks.hasLower) {
    return {
      valid: false,
      error: 'Password must include at least one lowercase letter.',
      checks
    };
  }
  if (!checks.hasNumber) {
    return {
      valid: false,
      error: 'Password must include at least one number.',
      checks
    };
  }
  if (!checks.hasSpecial) {
    return {
      valid: false,
      error: 'Password must include at least one special character (e.g. !@#$%^&*).',
      checks
    };
  }
  if (COMMON_WEAK_PASSWORDS.has(value.toLowerCase())) {
    return {
      valid: false,
      error: 'This password is too common. Please choose a stronger password.',
      checks
    };
  }

  return { valid: true, error: null, checks };
}
