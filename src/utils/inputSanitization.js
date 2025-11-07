/**
 * Input Sanitization Utilities
 * Provides secure input handling and validation for user inputs
 */

// HTML entities to prevent XSS attacks
const htmlEntities = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
  '/': '&#x2F;'
};

/**
 * Sanitizes user input by escaping HTML characters
 * @param {string} input - Raw user input
 * @returns {string} - Sanitized input safe for display
 */
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') {
    return '';
  }
  
  return input.replace(/[&<>"'/]/g, (match) => htmlEntities[match]);
};

/**
 * Validates and sanitizes text input with length limits
 * @param {string} input - Raw text input
 * @param {Object} options - Validation options
 * @param {number} options.maxLength - Maximum allowed length (default: 500)
 * @param {boolean} options.allowNewlines - Whether to allow newline characters (default: true)
 * @param {boolean} options.trimWhitespace - Whether to trim leading/trailing whitespace (default: true)
 * @returns {Object} - {isValid: boolean, sanitized: string, error: string}
 */
export const validateAndSanitizeText = (input, options = {}) => {
  const {
    maxLength = 500,
    allowNewlines = true,
    trimWhitespace = true
  } = options;

  // Handle null/undefined
  if (input == null) {
    return { isValid: true, sanitized: '', error: null };
  }

  // Convert to string if not already
  let text = String(input);

  // Trim whitespace if requested
  if (trimWhitespace) {
    text = text.trim();
  }

  // Check length
  if (text.length > maxLength) {
    return {
      isValid: false,
      sanitized: text.substring(0, maxLength),
      error: `Text exceeds maximum length of ${maxLength} characters`
    };
  }

  // Remove newlines if not allowed
  if (!allowNewlines) {
    text = text.replace(/[\r\n]/g, ' ');
  }

  // Sanitize HTML
  const sanitized = sanitizeInput(text);

  return {
    isValid: true,
    sanitized,
    error: null
  };
};

/**
 * Validates numeric input (like confidence sliders)
 * @param {any} input - Raw input value
 * @param {number} min - Minimum allowed value
 * @param {number} max - Maximum allowed value
 * @returns {Object} - {isValid: boolean, value: number, error: string}
 */
export const validateNumericInput = (input, min = 1, max = 5) => {
  const num = Number(input);

  if (isNaN(num)) {
    return {
      isValid: false,
      value: min,
      error: 'Input must be a valid number'
    };
  }

  if (num < min || num > max) {
    return {
      isValid: false,
      value: Math.max(min, Math.min(max, num)),
      error: `Value must be between ${min} and ${max}`
    };
  }

  return {
    isValid: true,
    value: num,
    error: null
  };
};

/**
 * Sanitizes choice IDs to prevent injection attacks
 * @param {string} choiceId - Raw choice ID
 * @returns {string} - Sanitized choice ID
 */
export const sanitizeChoiceId = (choiceId) => {
  if (typeof choiceId !== 'string') {
    return '';
  }

  // Only allow alphanumeric characters, underscores, and hyphens
  return choiceId.replace(/[^a-zA-Z0-9_-]/g, '');
};

/**
 * Rate limiting utility for preventing spam/abuse
 */
class RateLimiter {
  constructor(maxActions = 10, timeWindow = 60000) { // 10 actions per minute by default
    this.maxActions = maxActions;
    this.timeWindow = timeWindow;
    this.actions = [];
  }

  isAllowed() {
    const now = Date.now();
    
    // Remove old actions outside time window
    this.actions = this.actions.filter(time => now - time < this.timeWindow);
    
    // Check if under limit
    if (this.actions.length >= this.maxActions) {
      return false;
    }

    // Record this action
    this.actions.push(now);
    return true;
  }

  getRemainingTime() {
    if (this.actions.length < this.maxActions) {
      return 0;
    }

    const oldestAction = Math.min(...this.actions);
    const timeUntilReset = this.timeWindow - (Date.now() - oldestAction);
    return Math.max(0, timeUntilReset);
  }
}

// Global rate limiter for choice submissions
export const choiceRateLimiter = new RateLimiter(30, 60000); // 30 choices per minute

/**
 * Security headers and CSP recommendations for deployment
 */
export const securityRecommendations = {
  headers: {
    'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' https:;",
    'X-Frame-Options': 'DENY',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'geolocation=(), microphone=(), camera=()'
  },
  
  notes: [
    'Enable HTTPS in production',
    'Consider implementing CSRF tokens for state-changing operations',
    'Use environment variables for any API keys or secrets',
    'Regularly update dependencies to patch security vulnerabilities',
    'Consider adding input validation on any server-side endpoints'
  ]
};

export default {
  sanitizeInput,
  validateAndSanitizeText,
  validateNumericInput,
  sanitizeChoiceId,
  choiceRateLimiter,
  securityRecommendations
};