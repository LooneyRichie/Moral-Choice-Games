import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, AlertTriangle, Heart, Scale } from 'lucide-react';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const ChoiceContainer = styled(motion.div)`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  background: rgba(0, 0, 0, 0.8);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  animation: ${fadeIn} 0.6s ease-out;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #ff6b6b, #feca57);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const NarrativeSection = styled.div`
  margin: 2rem 0;
  line-height: 1.8;
  font-size: 1.1rem;
`;

const NarrativeParagraph = styled(motion.p)`
  margin-bottom: 1rem;
  color: #b8b8b8;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const PromptSection = styled.div`
  background: rgba(255, 255, 255, 0.05);
  padding: 1.5rem;
  border-radius: 12px;
  margin: 2rem 0;
  border-left: 4px solid #feca57;
`;

const PromptText = styled.h2`
  font-size: 1.3rem;
  color: #feca57;
  margin-bottom: 1rem;
`;

const TimerContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 1rem 0;
  font-weight: 600;
  color: ${props => props.urgent ? '#ff6b6b' : '#feca57'};
  font-size: 1.2rem;
`;

const OptionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 2rem 0;
`;

const OptionButton = styled(motion.button)`
  background: rgba(255, 255, 255, 0.05);
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1.5rem;
  color: white;
  text-align: left;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover:not(:disabled) {
    background: rgba(255, 255, 255, 0.1);
    border-color: #feca57;
    transform: translateY(-2px);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const OptionLabel = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

const OptionDescription = styled.div`
  color: #b8b8b8;
  font-size: 0.95rem;
  line-height: 1.4;
`;

const ValueTags = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.75rem;
  flex-wrap: wrap;
`;

const ValueTag = styled.span`
  background: rgba(254, 202, 87, 0.2);
  color: #feca57;
  padding: 0.25rem 0.75rem;
  border-radius: 16px;
  font-size: 0.8rem;
  font-weight: 500;
`;

const ConsequenceHint = styled.div`
  margin-top: 0.75rem;
  padding: 0.75rem;
  background: rgba(255, 107, 107, 0.1);
  border-radius: 8px;
  border-left: 3px solid #ff6b6b;
  font-size: 0.9rem;
  color: #ffcccb;
`;

const ChoiceCard = ({ 
  node, 
  onChoice, 
  timerEnabled = true, 
  uncertaintyVisible = true,
  gameTheme = 'dark' 
}) => {
  const [timeLeft, setTimeLeft] = useState(node.timer || 60);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isTimerActive, setIsTimerActive] = useState(timerEnabled && node.timer);

  useEffect(() => {
    if (!isTimerActive) return;

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          // Auto-select first option when timer expires
          if (node.options && node.options.length > 0 && !selectedOption) {
            handleChoice(node.options[0]);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimerActive, selectedOption, node.options]);

  const handleChoice = (option) => {
    if (selectedOption) return; // Prevent double selection
    
    setSelectedOption(option);
    setIsTimerActive(false);
    
    // Brief delay for visual feedback
    setTimeout(() => {
      onChoice(option, node.id);
    }, 500);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getValueIcon = (valueType) => {
    switch (valueType) {
      case 'truth': return '🔍';
      case 'harmReduction': return '🛡️';
      case 'fairness': return '⚖️';
      case 'compassion': return '❤️';
      case 'optimization': return '⚡';
      case 'freedom': return '🕊️';
      case 'justice': return '⚖️';
      case 'loyalty': return '🤝';
      case 'authority': return '👑';
      case 'purity': return '✨';
      default: return '💎';
    }
  };

  return (
    <ChoiceContainer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Title>{node.title}</Title>
      
      {isTimerActive && (
        <TimerContainer urgent={timeLeft <= 10}>
          <Clock size={20} style={{ marginRight: '0.5rem' }} />
          {formatTime(timeLeft)}
          {timeLeft <= 10 && <AlertTriangle size={20} style={{ marginLeft: '0.5rem' }} />}
        </TimerContainer>
      )}

      <NarrativeSection>
        <AnimatePresence>
          {node.narrative?.map((paragraph, index) => (
            <NarrativeParagraph
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.3, duration: 0.5 }}
            >
              {paragraph}
            </NarrativeParagraph>
          ))}
        </AnimatePresence>
      </NarrativeSection>

      <PromptSection>
        <PromptText>{node.prompt}</PromptText>
      </PromptSection>

      <OptionsContainer>
        {node.options?.map((option, index) => (
          <OptionButton
            key={option.id}
            onClick={() => handleChoice(option)}
            disabled={selectedOption !== null}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + index * 0.1, duration: 0.4 }}
            whileHover={{ scale: selectedOption ? 1 : 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              background: selectedOption?.id === option.id 
                ? 'rgba(254, 202, 87, 0.2)' 
                : 'rgba(255, 255, 255, 0.05)'
            }}
          >
            <OptionLabel>{option.label}</OptionLabel>
            <OptionDescription>{option.description}</OptionDescription>
            
            {option.valueTags && (
              <ValueTags>
                {option.valueTags.map((tag, tagIndex) => (
                  <ValueTag key={tagIndex}>
                    {getValueIcon(tag)} {tag.replace(/([A-Z])/g, ' $1').trim()}
                  </ValueTag>
                ))}
              </ValueTags>
            )}
            
            {uncertaintyVisible && option.consequences && (
              <ConsequenceHint>
                <div><strong>Likely outcome:</strong> {option.consequences.immediate}</div>
                {option.consequences.probability < 1.0 && (
                  <div style={{ marginTop: '0.25rem' }}>
                    <strong>Certainty:</strong> {Math.round(option.consequences.probability * 100)}%
                  </div>
                )}
              </ConsequenceHint>
            )}
          </OptionButton>
        ))}
      </OptionsContainer>
    </ChoiceContainer>
  );
};

export default ChoiceCard;