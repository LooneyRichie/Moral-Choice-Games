# Contributing to Moral Choice Games

Thank you for your interest in contributing to Moral Choice Games! This document provides guidelines for contributing to this project.

## 🎯 Project Vision

Moral Choice Games aims to create thought-provoking interactive experiences that explore ethical decision-making. We value:
- **Respectful exploration** of complex moral issues
- **Educational value** without being preachy
- **Technical excellence** and clean code
- **Accessibility** and inclusive design
- **User privacy** and security

## 🚀 Getting Started

### Prerequisites
- Node.js 16 or higher
- Git
- A GitHub account

### Setup Development Environment

1. **Fork the repository** on GitHub
2. **Clone your fork**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/Moral-Choice-Games.git
   cd Moral-Choice-Games
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Start development server**:
   ```bash
   npm start
   ```

## 📝 How to Contribute

### Types of Contributions Welcome

#### 🎮 Game Content
- New moral dilemma scenarios
- Additional choice branches
- Improved narrative writing
- Alternative endings

#### 🛠️ Technical Improvements
- Bug fixes
- Performance optimizations
- UI/UX enhancements
- Accessibility improvements
- Security enhancements

#### 📚 Documentation
- Code documentation
- User guides
- Setup instructions
- API documentation

#### 🧪 Testing
- Unit tests
- Integration tests
- User experience testing
- Accessibility testing

### Contribution Workflow

1. **Check existing issues** to see if your idea is already being discussed
2. **Create an issue** to discuss major changes before implementing
3. **Create a feature branch**: `git checkout -b feature/your-feature-name`
4. **Make your changes** following our coding standards
5. **Test thoroughly**
6. **Submit a pull request**

## 🎨 Coding Standards

### JavaScript/React Guidelines

#### Code Style
```javascript
// Use const/let, not var
const gameTitle = 'The Deepfake Bell';
let currentChoice = null;

// Use arrow functions for consistency
const handleChoice = (choice) => {
  // Function body
};

// Use descriptive variable names
const isUserConfident = confidence > 3;
const sanitizedUserInput = sanitizeInput(rawInput);
```

#### Component Structure
```javascript
// 1. Imports
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

// 2. Styled components
const Container = styled.div`
  /* styles */
`;

// 3. Component
const MyComponent = ({ prop1, prop2 }) => {
  // 4. Hooks
  const [state, setState] = useState(null);
  
  // 5. Event handlers
  const handleEvent = () => {
    // handler logic
  };
  
  // 6. Effects
  useEffect(() => {
    // effect logic
  }, []);
  
  // 7. Render
  return (
    <Container>
      {/* JSX */}
    </Container>
  );
};

export default MyComponent;
```

#### Security Requirements
- **Always sanitize user inputs** using our utility functions
- **Validate all data** before processing
- **Never include sensitive information** in client code
- **Use our rate limiting** for user actions
- **Follow CSP guidelines** for any new external resources

### Game Content Guidelines

#### Writing Quality Standards
- **Clear, engaging narrative** that draws players in
- **Realistic scenarios** that could conceivably happen
- **Balanced perspectives** - avoid obvious "right" answers
- **Respectful treatment** of sensitive topics
- **Age-appropriate content** (suitable for teenagers and adults)

#### Moral Scenario Criteria
✅ **Good scenarios have:**
- Multiple valid ethical frameworks that apply
- Real consequences that matter to players
- Personal stakes that create emotional investment
- No clear "correct" answer
- Realistic time pressure or constraints

❌ **Avoid scenarios with:**
- Obvious right/wrong choices
- Gratuitous violence or trauma
- Discrimination or hate speech
- Real-world political figures or events
- Exploitation for shock value

#### Choice Structure
Each major choice should include:
```javascript
{
  id: 'unique_choice_id',
  label: 'Brief action description',
  description: 'Longer explanation of what this choice means',
  valueTags: ['compassion', 'justice'], // Moral frameworks involved
  nextNode: 'next_scene_id',
  consequences: {
    immediate: 'What happens right away',
    delayed: 'Long-term implications',
    probability: 0.85 // How certain is this outcome?
  }
}
```

## 🧪 Testing Guidelines

### Before Submitting
- [ ] Code runs without errors
- [ ] All existing functionality still works
- [ ] New features work as expected
- [ ] Input sanitization works properly
- [ ] UI is responsive on different screen sizes
- [ ] No console errors or warnings
- [ ] Performance hasn't degraded

### Testing New Game Content
- [ ] All choice paths lead somewhere valid
- [ ] Timer functionality works if enabled
- [ ] Moral value tracking works correctly
- [ ] Narrative flows naturally
- [ ] No typos or grammatical errors
- [ ] Content is appropriate and respectful

## 📋 Pull Request Process

### PR Checklist
- [ ] **Descriptive title** explaining what the PR does
- [ ] **Detailed description** of changes and reasoning
- [ ] **Issue reference** (if applicable): "Closes #123"
- [ ] **Testing notes** - how to test your changes
- [ ] **Screenshots** for UI changes
- [ ] **Breaking changes** clearly documented
- [ ] **Security considerations** addressed if applicable

### PR Template
```markdown
## What does this PR do?
Brief description of the change

## Why is this change needed?
Explanation of the problem being solved

## How was this tested?
Steps to test the change

## Screenshots (if applicable)
Before/after images for UI changes

## Security considerations
Any security implications of this change

## Checklist
- [ ] Code follows project standards
- [ ] All tests pass
- [ ] Documentation updated if needed
- [ ] Security review completed if applicable
```

## 🔍 Review Process

### What We Look For
1. **Code quality** - Clean, readable, well-documented
2. **Security** - Proper input validation and sanitization
3. **Performance** - No significant performance regressions
4. **User experience** - Intuitive and accessible design
5. **Content quality** - Thoughtful, respectful moral scenarios

### Review Timeline
- **Initial response**: Within 2-3 days
- **Full review**: Within 1 week for most PRs
- **Complex changes**: May require longer discussion

## 🎯 Project Priorities

### High Priority
- Security improvements
- Accessibility enhancements
- Bug fixes affecting core functionality
- New high-quality game scenarios

### Medium Priority
- Performance optimizations
- UI/UX improvements
- Additional features that enhance core experience
- Documentation improvements

### Lower Priority
- Cosmetic changes
- Nice-to-have features
- Refactoring without clear benefits

## 🤝 Community Guidelines

### Code of Conduct
- **Be respectful** and inclusive in all interactions
- **Assume good faith** from other contributors
- **Give constructive feedback** and be open to receiving it
- **Focus on ideas**, not personalities
- **Help others learn** and grow

### Communication
- **Use clear, descriptive issue titles**
- **Provide context** for your suggestions
- **Ask questions** if anything is unclear
- **Be patient** with review processes
- **Say thank you** - we're all volunteering our time

## ❓ Questions?

- **General questions**: Create a GitHub issue with the "question" label
- **Technical problems**: Check existing issues first, then create a new one
- **Security concerns**: See our [Security Policy](SECURITY.md)
- **Game content ideas**: Create an issue with the "enhancement" label

## 🎉 Recognition

Contributors will be recognized in:
- GitHub contributor list
- Release notes for significant contributions
- README acknowledgments section

Thank you for helping make Moral Choice Games better! 🎭✨