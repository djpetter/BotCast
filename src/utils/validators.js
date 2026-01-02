/**
 * Validation utilities for form inputs
 */

export const validateUrl = (url) => {
  if (!url) return { valid: true };
  
  try {
    new URL(url);
    return { valid: true };
  } catch {
    return { valid: false, error: 'Please enter a valid URL' };
  }
};

export const validateRequired = (value, fieldName = 'This field') => {
  if (!value || !value.trim()) {
    return { valid: false, error: `${fieldName} is required` };
  }
  return { valid: true };
};

export const validateBotToken = (token) => {
  if (!token || !token.trim()) {
    return { valid: false, error: 'Bot token is required' };
  }
  
  // Basic format check for Webex bot tokens
  if (token.length < 50) {
    return { valid: false, error: 'Bot token appears to be too short' };
  }
  
  return { valid: true };
};

export const sanitizeInput = (input) => {
  // Basic XSS prevention - strip HTML tags
  return input.replace(/<[^>]*>/g, '');
};

