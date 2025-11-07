# Moral Choice Games 🎭

An interactive, animated choice-driven game platform built with React that explores moral decision-making through difficult scenarios. This project serves as a social experiment to understand how people make complex ethical decisions under pressure.

## 🎯 Project Overview

This platform presents players with challenging moral dilemmas where there are no clear "right" answers. Each choice reveals values, priorities, and decision-making patterns through:

- **Timed decision-making** to simulate real-world pressure
- **Consequence revelation** showing immediate and long-term impacts
- **Value tracking** that builds a moral profile based on choices
- **Rationale capture** to understand the "why" behind decisions
- **Uncertainty mechanics** reflecting real-world ambiguity

## 🎮 Current Games

### 1. The Deepfake Bell 🌙
**Theme:** Truth vs Survival  
**Scenario:** A perfect deepfake could avert war by fabricating a leader's concession. You hold the trigger.

**Key Choices:**
- Deploy deception to save millions vs maintain truth at great cost
- Destroy the technology vs keep it as deterrent
- Reveal the deception vs hide it forever

### 2. The Cure Lottery 🏥
**Theme:** Fairness vs Optimization  
**Scenario:** One dose of the cure remains. You chair the allocation board choosing who lives.

**Key Choices:**
- Random lottery vs optimized life-years saved
- Merit-based vs need-based allocation
- Transparent vs hidden criteria

## 🏗️ Architecture

### Core Components

- **GameEngine**: Orchestrates game flow, choice handling, and state management
- **ChoiceCard**: Presents scenarios with animated narrative and timed choices
- **RationaleModal**: Captures player reasoning and confidence levels
- **ConsequenceViewer**: Shows immediate and delayed outcomes of decisions
- **ValueMap**: Visualizes player's moral profile based on choices made

### Data Structure

```javascript
// Game Node Structure
{
  id: 'unique_node_id',
  type: 'choice' | 'consequence' | 'ending',
  title: 'Scene Title',
  narrative: ['Story paragraph 1', 'Story paragraph 2'],
  prompt: 'What do you do?',
  timer: 60, // seconds
  options: [
    {
      id: 'option_id',
      label: 'Choice description',
      description: 'Detailed explanation',
      valueTags: ['truth', 'harmReduction'],
      nextNode: 'next_node_id',
      consequences: {
        immediate: 'What happens right away',
        delayed: 'Long-term implications',
        probability: 0.85 // certainty level
      }
    }
  ]
}
```

### Value Tracking System

The platform tracks 10 core moral foundations:
- **Truth** 🔍 - Honesty and transparency
- **Harm Reduction** 🛡️ - Minimizing suffering
- **Fairness** ⚖️ - Equal treatment and justice
- **Loyalty** 🤝 - Group allegiance and commitment
- **Authority** 👑 - Respect for hierarchy and order
- **Purity** ✨ - Moral cleanliness and sanctity
- **Freedom** 🕊️ - Individual liberty and autonomy
- **Optimization** ⚡ - Efficiency and maximization
- **Compassion** ❤️ - Empathy and care for others
- **Justice** ⚖️ - Fairness in consequences

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone and setup the project:**
```bash
cd /path/to/your/workspace
npm install
```

2. **Start the development server:**
```bash
npm start
```

3. **Open your browser:**
Navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The build folder will contain the optimized production files.

## 🎨 Customization

### Adding New Games

1. **Create a new game object** in `src/data/games.js`:
```javascript
export const newGame = {
  id: 'unique_game_id',
  title: 'Your Game Title',
  description: 'Brief description of the moral dilemma',
  theme: 'dark' | 'clinical' | 'dramatic',
  estimatedTime: '10-15 minutes',
  nodes: {
    // Define your game nodes here
  }
};
```

2. **Add to the game registry:**
```javascript
export const gameRegistry = {
  // existing games...
  [newGame.id]: newGame
};
```

### Customizing Themes

Modify the styled-components in each component to adjust:
- Color schemes
- Animations
- Typography
- Layout

### Analytics Integration

The game store provides methods for analytics:
```javascript
const { getValueVector, getDecisionStats } = useGameStore();

// Get player's moral profile
const values = getValueVector();

// Get decision statistics
const stats = getDecisionStats();
```

## 🔧 Configuration Options

### Game Settings (Available in UI)
- **Timer Enable/Disable**: Toggle time pressure on choices
- **Uncertainty Visibility**: Show/hide probability information
- **Value Map Display**: View moral profile during or after games

### Developer Options
In `src/store/gameStore.js`, you can modify:
- Value types and scoring
- Data persistence settings
- Analytics tracking parameters

## 📊 Research Applications

This platform is designed for research into:

### Moral Psychology
- Decision-making under pressure
- Value prioritization patterns
- Confidence vs. actual choice quality
- Moral intuition vs. deliberation

### Social Experiments
- Demographic decision patterns
- Cultural value differences
- Framing effect studies
- Risk tolerance in ethical contexts

### Data Export
All decision data is stored locally and can be exported for analysis:
```javascript
// Access raw decision data
const decisions = useGameStore.getState().decisions;
const valueProfile = useGameStore.getState().valueProfile;
```

## 🎯 Future Expansions

### Planned Features
- **Multiplayer scenarios** where players' choices affect each other
- **Dynamic narrative generation** based on player history
- **Real-time consequence simulation** with delayed reveals
- **Cultural adaptation** for different ethical frameworks
- **Advanced analytics dashboard** for researchers

### Additional Game Ideas

1. **The Algorithmic Judge** - Audit an AI sentencing system
2. **The Insurgent's Oath** - Lead a rebellion while maintaining principles
3. **The Witness Pact** - Decide whether to expose systemic abuse
4. **The Last Signal** - Control power allocation in a dying city
5. **The Exile Ledger** - Choose which faction survives to the stars

## 🤝 Contributing

### Game Design Guidelines
- **Difficult but fair**: No obviously "correct" choice
- **Value conflicts**: Force trade-offs between competing moral goods
- **Meaningful consequences**: Choices should have lasting impact
- **Respectful treatment**: Avoid exploitation or trauma for shock value

### Technical Contributions
- Follow React best practices
- Maintain accessibility standards
- Write clean, documented code
- Test on multiple devices/browsers

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🧠 Ethical Considerations

### Player Consent
- Clear explanation that this is a research/experiment platform
- Anonymous data collection by default
- Opt-out available at any time
- No collection of personally identifiable information

### Data Privacy
- All data stored locally in browser
- No server-side tracking by default
- Optional research data sharing with explicit consent
- Aggregated analysis only

### Psychological Safety
- Difficult but not traumatic content
- Support resources provided in debriefing
- Clear distinction between game choices and real-world values
- Option to skip reflection questions

## 📞 Support

For questions, bug reports, or feature requests:
- Open an issue in the project repository
- Check the documentation in `/docs`
- Review existing game scenarios for patterns

---

**Remember**: This platform explores the gray areas of human ethics. There are rarely perfect answers, only choices that reveal who we are and who we aspire to be. 🎭✨