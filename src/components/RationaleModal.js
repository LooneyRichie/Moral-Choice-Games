import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { MessageSquare, Sliders, Star } from 'lucide-react';
import { validateAndSanitizeText, validateNumericInput, choiceRateLimiter } from '../utils/inputSanitization';

const ModalOverlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 2rem;
`;

const ModalContent = styled(motion.div)`
  background: rgba(26, 26, 46, 0.95);
  border-radius: 16px;
  padding: 2rem;
  max-width: 600px;
  width: 100%;
  max-height: 80vh;
  overflow-y: auto;
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
`;

const ModalTitle = styled.h2`
  color: #feca57;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  color: #e0e0e0;
  margin-bottom: 0.5rem;
  font-weight: 500;
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 100px;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: white;
  font-size: 0.95rem;
  resize: vertical;
  font-family: inherit;
  
  &:focus {
    outline: none;
    border-color: #feca57;
    background: rgba(255, 255, 255, 0.08);
  }
  
  &::placeholder {
    color: #888;
  }
`;

const SliderContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const Slider = styled.input`
  flex: 1;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  outline: none;
  -webkit-appearance: none;
  
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 20px;
    height: 20px;
    background: #feca57;
    border-radius: 50%;
    cursor: pointer;
  }
  
  &::-moz-range-thumb {
    width: 20px;
    height: 20px;
    background: #feca57;
    border-radius: 50%;
    cursor: pointer;
    border: none;
  }
`;

const SliderLabel = styled.span`
  color: #e0e0e0;
  font-size: 0.9rem;
  min-width: 120px;
`;

const SliderValue = styled.span`
  color: #feca57;
  font-weight: 600;
  min-width: 60px;
  text-align: center;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 2rem;
`;

const Button = styled(motion.button)`
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &.primary {
    background: #feca57;
    color: #1a1a2e;
    
    &:hover {
      background: #ffd93d;
    }
  }
  
  &.secondary {
    background: rgba(255, 255, 255, 0.1);
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.2);
    
    &:hover {
      background: rgba(255, 255, 255, 0.15);
    }
  }
`;

const ChoiceExplanation = styled.div`
  background: rgba(255, 255, 255, 0.05);
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  border-left: 4px solid #feca57;
`;

const ChoiceLabel = styled.div`
  font-weight: 600;
  color: #feca57;
  margin-bottom: 0.5rem;
`;

const ChoiceDescription = styled.div`
  color: #b8b8b8;
  font-size: 0.95rem;
`;

const confidenceLabels = {
  1: 'Very Uncertain',
  2: 'Somewhat Uncertain', 
  3: 'Neutral',
  4: 'Somewhat Confident',
  5: 'Very Confident'
};

const RationaleModal = ({ choice, onSubmit, onSkip, isVisible }) => {
  const [rationale, setRationale] = useState('');
  const [confidence, setConfidence] = useState(3);
  const [inputError, setInputError] = useState('');

  const handleRationaleChange = (e) => {
    const { sanitized, error } = validateAndSanitizeText(e.target.value, { 
      maxLength: 500, 
      allowNewlines: true 
    });
    
    setRationale(sanitized);
    setInputError(error || '');
  };

  const handleConfidenceChange = (e) => {
    const { isValid, value } = validateNumericInput(e.target.value, 1, 5);
    if (isValid) {
      setConfidence(value);
    }
  };

  const handleSubmit = () => {
    // Rate limiting check
    if (!choiceRateLimiter.isAllowed()) {
      setInputError('Please wait before submitting another response.');
      return;
    }

    // Final validation
    const { isValid, sanitized } = validateAndSanitizeText(rationale, { 
      maxLength: 500, 
      allowNewlines: true 
    });

    if (!isValid) {
      setInputError('Please check your input and try again.');
      return;
    }

    onSubmit({
      rationale: sanitized,
      confidence: confidence
    });
    
    // Reset for next time
    setRationale('');
    setConfidence(3);
    setInputError('');
  };

  const handleSkip = () => {
    onSkip();
    setRationale('');
    setConfidence(3);
  };

  if (!isVisible || !choice) return null;

  return (
    <ModalOverlay
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <ModalContent
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 500 }}
      >
        <ModalTitle>
          <MessageSquare size={24} />
          Reflect on Your Choice
        </ModalTitle>
        
        <ChoiceExplanation>
          <ChoiceLabel>You chose: {choice.label}</ChoiceLabel>
          <ChoiceDescription>{choice.description}</ChoiceDescription>
        </ChoiceExplanation>
        
        <FormGroup>
          <Label>What influenced your decision? (Optional)</Label>
          <TextArea
            value={rationale}
            onChange={handleRationaleChange}
            placeholder="Describe your reasoning, values that mattered to you, or factors you considered..."
            maxLength={500}
          />
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            fontSize: '0.8rem', 
            marginTop: '0.25rem' 
          }}>
            {inputError && (
              <span style={{ color: '#ff6b6b' }}>{inputError}</span>
            )}
            <span style={{ color: '#888', marginLeft: 'auto' }}>
              {rationale.length}/500 characters
            </span>
          </div>
        </FormGroup>
        
        <FormGroup>
          <Label>
            <Sliders size={16} style={{ marginRight: '0.5rem' }} />
            How confident are you in this choice?
          </Label>
          <SliderContainer>
            <SliderLabel>Uncertain</SliderLabel>
            <Slider
              type="range"
              min="1"
              max="5"
              value={confidence}
              onChange={handleConfidenceChange}
            />
            <SliderLabel>Confident</SliderLabel>
          </SliderContainer>
          <div style={{ textAlign: 'center', marginTop: '0.5rem' }}>
            <SliderValue>
              <Star size={16} style={{ marginRight: '0.25rem' }} />
              {confidenceLabels[confidence]}
            </SliderValue>
          </div>
        </FormGroup>
        
        <ButtonGroup>
          <Button
            className="secondary"
            onClick={handleSkip}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Skip Reflection
          </Button>
          <Button
            className="primary"
            onClick={handleSubmit}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Continue
          </Button>
        </ButtonGroup>
      </ModalContent>
    </ModalOverlay>
  );
};

export default RationaleModal;