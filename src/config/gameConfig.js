// Game configuration and constants
export const GAME_CONFIG = {
  // Timing settings
  DEFAULT_TIMER: 60, // seconds
  WARNING_THRESHOLD: 10, // seconds before timer shows as urgent
  
  // UI settings
  ANIMATION_DURATION: 0.6, // seconds
  TYPEWRITER_SPEED: 50, // ms per character
  
  // Analytics settings
  AUTO_SAVE_INTERVAL: 30000, // ms (30 seconds)
  MAX_STORED_DECISIONS: 1000,
  
  // Value system
  VALUE_WEIGHTS: {
    // How much each choice affects the value score
    CHOICE_IMPACT: 1.0,
    CONFIDENCE_MULTIPLIER: 0.1, // Higher confidence slightly increases impact
  },
  
  // Difficulty scaling
  DIFFICULTY: {
    EASY: {
      timer: 90,
      showConsequenceHints: true,
      showValueTags: true
    },
    NORMAL: {
      timer: 60,
      showConsequenceHints: true,
      showValueTags: true
    },
    HARD: {
      timer: 30,
      showConsequenceHints: false,
      showValueTags: false
    }
  }
};

// Themes for different game types
export const THEMES = {
  dark: {
    primary: '#feca57',
    secondary: '#ff6b6b',
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%)',
    cardBg: 'rgba(0, 0, 0, 0.8)',
    textPrimary: '#e0e0e0',
    textSecondary: '#b8b8b8',
    borderColor: 'rgba(255, 255, 255, 0.1)'
  },
  clinical: {
    primary: '#4ecdc4',
    secondary: '#45b7aa',
    background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 50%, #dee2e6 100%)',
    cardBg: 'rgba(255, 255, 255, 0.9)',
    textPrimary: '#212529',
    textSecondary: '#6c757d',
    borderColor: 'rgba(0, 0, 0, 0.1)'
  },
  dramatic: {
    primary: '#e74c3c',
    secondary: '#c0392b',
    background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 50%, #2c3e50 100%)',
    cardBg: 'rgba(52, 73, 94, 0.8)',
    textPrimary: '#ecf0f1',
    textSecondary: '#bdc3c7',
    borderColor: 'rgba(236, 240, 241, 0.1)'
  }
};

// Research and analytics configuration
export const RESEARCH_CONFIG = {
  // What data to collect
  COLLECT_TIMING: true, // Track decision timing
  COLLECT_RATIONALE: true, // Capture player explanations
  COLLECT_CONFIDENCE: true, // Track confidence levels
  COLLECT_VALUE_PATTERNS: true, // Analyze value preferences
  
  // Privacy settings
  ANONYMOUS_BY_DEFAULT: true,
  ALLOW_DATA_EXPORT: true,
  SHOW_AGGREGATE_STATS: false, // Show how others chose
  
  // Experiment modes
  MODES: {
    RESEARCH: {
      requireRationale: true,
      showOthersChoices: false,
      trackMouseMovements: true
    },
    CASUAL: {
      requireRationale: false,
      showOthersChoices: true,
      trackMouseMovements: false
    },
    EDUCATIONAL: {
      requireRationale: true,
      showOthersChoices: true,
      provideDebriefing: true
    }
  }
};

// Content warnings and ethical guidelines
export const CONTENT_GUIDELINES = {
  // Scenarios should avoid
  AVOID: [
    'Graphic violence or gore',
    'Sexual content',
    'Specific real-world tragedies',
    'Harmful stereotypes',
    'Exploitative shock value'
  ],
  
  // Scenarios should include
  INCLUDE: [
    'Multiple valid perspectives',
    'Meaningful consequences',
    'Respectful treatment of difficult topics',
    'Clear moral complexity',
    'Educational value'
  ],
  
  // Required elements
  REQUIRED: [
    'Content warning when appropriate',
    'Option to skip uncomfortable scenarios',
    'Debriefing and context after difficult choices',
    'Resources for further reflection'
  ]
};

// Accessibility settings
export const ACCESSIBILITY = {
  // Visual
  HIGH_CONTRAST_MODE: false,
  LARGE_TEXT_MODE: false,
  REDUCE_ANIMATIONS: false,
  
  // Interaction
  EXTENDED_TIMERS: false, // Add 50% more time
  KEYBOARD_NAVIGATION: true,
  SCREEN_READER_SUPPORT: true,
  
  // Cognitive
  SIMPLIFIED_LANGUAGE: false,
  SHOW_PROGRESS: true,
  ALLOW_CHOICE_REVIEW: true
};

export default {
  GAME_CONFIG,
  THEMES,
  RESEARCH_CONFIG,
  CONTENT_GUIDELINES,
  ACCESSIBILITY
};