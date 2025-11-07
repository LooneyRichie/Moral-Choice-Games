# Development Guide 🛠️

## Project Structure

```
src/
├── components/           # React components
│   ├── ChoiceCard.js    # Main choice presentation
│   ├── ConsequenceViewer.js # Shows results
│   ├── GameEngine.js    # Game orchestration
│   ├── GameMenu.js      # Game selection
│   ├── RationaleModal.js # Captures reasoning
│   └── ValueMap.js      # Displays moral profile
├── config/              # Configuration files
│   └── gameConfig.js    # Game settings and themes
├── data/                # Game content
│   └── games.js         # Game definitions
├── store/               # State management
│   └── gameStore.js     # Zustand store
├── utils/               # Utility functions
│   └── gameUtils.js     # Validation and analytics
├── App.js               # Main application
└── index.js             # Entry point
```

## Creating New Games

### 1. Define Game Structure

In `src/data/games.js`, create a new game object:

```javascript
export const yourNewGame = {
  id: 'unique_game_id',
  title: 'Your Game Title',
  description: 'Brief description of the moral dilemma',
  theme: 'dark', // 'dark', 'clinical', or 'dramatic'
  estimatedTime: '10-15 minutes',
  
  nodes: {
    // Start node (required)
    unique_game_id_start: {
      id: 'unique_game_id_start',
      type: 'choice',
      title: 'Opening Scene',
      narrative: [
        'First paragraph of the story...',
        'Second paragraph...'
      ],
      prompt: 'What do you do?',
      timer: 60, // Optional: seconds for decision
      options: [
        {
          id: 'option_1',
          label: 'Choice A',
          description: 'What this choice means',
          valueTags: ['truth', 'harmReduction'], // See VALUE_TYPES
          nextNode: 'consequence_node_id',
          consequences: {
            immediate: 'What happens right away',
            delayed: 'Long-term implications',
            probability: 0.85 // 0.0 to 1.0
          }
        }
        // More options...
      ]
    }
    // More nodes...
  }
};
```

### 2. Node Types

#### Choice Node
Player makes a decision:
```javascript
{
  type: 'choice',
  prompt: 'What do you do?',
  timer: 60, // Optional
  options: [...] // Array of choice options
}
```

#### Consequence Node
Shows results and may lead to another choice:
```javascript
{
  type: 'consequence',
  narrative: ['Story text...'],
  nextChoice: { // Optional
    prompt: 'Follow-up question?',
    options: [...]
  }
}
```

#### Ending Node
Final outcome with reflection:
```javascript
{
  type: 'ending',
  narrative: ['Final story text...'],
  consequences: { // Optional metadata
    moralWeight: 'heavy',
    valueShift: { truth: +1, harmReduction: -1 },
    publicTrust: 'decreased',
    precedentSet: 'utilitarian_calculus'
  },
  reflection: 'Thought-provoking question for the player'
}
```

#### Chance Node
Probabilistic outcome:
```javascript
{
  type: 'chance',
  narrative: ['Uncertainty unfolds...'],
  outcomes: [
    {
      probability: 0.3,
      nextNode: 'success_node',
      narrative: 'Success path...'
    },
    {
      probability: 0.7,
      nextNode: 'failure_node',
      narrative: 'Failure path...'
    }
  ]
}
```

### 3. Value System

Use these value tags to track moral patterns:

- `truth` - Honesty and transparency
- `harmReduction` - Minimizing suffering
- `fairness` - Equal treatment
- `loyalty` - Group allegiance
- `authority` - Respect for hierarchy
- `purity` - Moral cleanliness
- `freedom` - Individual liberty
- `optimization` - Efficiency maximization
- `compassion` - Empathy and care
- `justice` - Fair consequences

### 4. Register Your Game

Add to the game registry:
```javascript
export const gameRegistry = {
  // existing games...
  [yourNewGame.id]: yourNewGame
};
```

## Design Principles

### 1. Meaningful Choices
- No obviously "correct" answer
- Force trade-offs between competing goods
- Make consequences feel significant
- Avoid arbitrary difficulty

### 2. Respectful Content
- Difficult but not traumatic
- Avoid exploitation for shock value
- Consider diverse perspectives
- Provide content warnings when needed

### 3. Research Value
- Capture decision-making patterns
- Track confidence and reasoning
- Enable comparative analysis
- Maintain participant privacy

### 4. Technical Quality
- Responsive design
- Accessible interfaces
- Smooth animations
- Clear information hierarchy

## Testing Your Game

### 1. Validation
Use the built-in validator:
```javascript
import { validateGameStructure } from '../utils/gameUtils';

const errors = validateGameStructure(yourNewGame);
if (errors.length > 0) {
  console.error('Game validation errors:', errors);
}
```

### 2. Playtesting
- Test all decision paths
- Verify timer functionality
- Check consequence display
- Validate value tracking

### 3. Analytics Review
After playtesting:
```javascript
import { exportGameData } from '../utils/gameUtils';

const data = exportGameData(decisions, valueProfile);
console.log('Player data:', data);
```

## Styling and Theming

### 1. Using Themes
Games automatically use the theme specified in their definition:
```javascript
// In your game object
theme: 'dark' // 'dark', 'clinical', 'dramatic'
```

### 2. Custom Styling
For unique visual needs, override in components:
```javascript
const CustomCard = styled(ChoiceCard)`
  // Your custom styles
  background: linear-gradient(45deg, #custom1, #custom2);
`;
```

### 3. Adding New Themes
In `src/config/gameConfig.js`:
```javascript
export const THEMES = {
  // existing themes...
  yourTheme: {
    primary: '#color1',
    secondary: '#color2',
    background: 'gradient or color',
    cardBg: 'background for cards',
    textPrimary: 'main text color',
    textSecondary: 'secondary text color',
    borderColor: 'border and outline color'
  }
};
```

## Analytics and Research

### 1. Data Collection
The system automatically tracks:
- Choice selection and timing
- Confidence levels
- Rationale text (if provided)
- Value preference patterns
- Navigation patterns

### 2. Exporting Data
```javascript
// In component
const { decisions, valueProfile } = useGameStore();
const exportData = exportGameData(decisions, valueProfile);
downloadGameData(exportData, 'study-data.json');
```

### 3. Analysis Utilities
```javascript
import { calculateValueDiversity, findValueClusters } from '../utils/gameUtils';

const diversity = calculateValueDiversity(valueProfile);
const clusters = findValueClusters(decisions);
```

## Performance Considerations

### 1. Large Game Trees
- Use lazy loading for complex branches
- Consider splitting very large games
- Optimize image and animation assets

### 2. Data Storage
- Local storage has size limits
- Implement data cleanup for long sessions
- Consider server-side storage for research

### 3. Animations
- Use `framer-motion` efficiently
- Respect `prefers-reduced-motion`
- Optimize for mobile devices

## Deployment

### 1. Build for Production
```bash
npm run build
```

### 2. Environment Variables
Create `.env` files for different environments:
```
REACT_APP_RESEARCH_MODE=true
REACT_APP_ANALYTICS_ENDPOINT=https://your-api.com
```

### 3. Hosting Considerations
- Enable HTTPS for privacy
- Configure proper CSP headers
- Consider GDPR compliance for EU users

## Contributing Guidelines

### 1. Code Style
- Use ESLint configuration
- Follow React best practices
- Write descriptive commit messages
- Add comments for complex logic

### 2. Content Guidelines
- Review `CONTENT_GUIDELINES` in config
- Get feedback on sensitive topics
- Test with diverse audiences
- Consider cultural sensitivities

### 3. Pull Request Process
1. Create feature branch
2. Implement with tests
3. Update documentation
4. Request review
5. Address feedback
6. Merge when approved

## Troubleshooting

### Common Issues

**Game not starting:**
- Check console for validation errors
- Verify start node exists and is named correctly
- Ensure all referenced nodes exist

**Choices not working:**
- Check `nextNode` references
- Verify option IDs are unique
- Test timer functionality

**Data not saving:**
- Check browser local storage limits
- Verify store configuration
- Test persistence settings

**Styling issues:**
- Check theme configuration
- Verify styled-components syntax
- Test responsive breakpoints

### Debug Mode
Enable detailed logging:
```javascript
// In gameStore.js
const DEBUG = process.env.NODE_ENV === 'development';

if (DEBUG) {
  console.log('Decision made:', decision);
  console.log('Value profile updated:', newValueProfile);
}
```

---

Remember: This platform explores complex moral questions. Design with empathy, test thoroughly, and always prioritize participant wellbeing over dramatic effect. 🎭✨