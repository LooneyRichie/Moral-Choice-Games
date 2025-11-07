import React from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { ArrowRight, AlertCircle, CheckCircle, Clock } from 'lucide-react';

const fadeInScale = keyframes`
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
`;

const ConsequenceContainer = styled(motion.div)`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  background: rgba(0, 0, 0, 0.85);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(15px);
  animation: ${fadeInScale} 0.8s ease-out;
`;

const ConsequenceHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const ConsequenceTitle = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #ff6b6b, #feca57);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const ChoiceRecap = styled.div`
  background: rgba(254, 202, 87, 0.1);
  border: 1px solid rgba(254, 202, 87, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
`;

const ChoiceLabel = styled.div`
  color: #feca57;
  font-weight: 600;
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ChoiceDescription = styled.div`
  color: #e0e0e0;
  line-height: 1.5;
`;

const ConsequenceSection = styled.div`
  margin: 2rem 0;
`;

const ConsequenceType = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
  font-weight: 600;
  font-size: 1.1rem;
  
  &.immediate {
    color: #4ecdc4;
  }
  
  &.delayed {
    color: #ff6b6b;
  }
  
  &.uncertain {
    color: #feca57;
  }
`;

const ConsequenceText = styled.div`
  background: rgba(255, 255, 255, 0.05);
  padding: 1.25rem;
  border-radius: 10px;
  color: #d0d0d0;
  line-height: 1.6;
  font-size: 1.05rem;
  border-left: 4px solid;
  
  &.immediate {
    border-left-color: #4ecdc4;
  }
  
  &.delayed {
    border-left-color: #ff6b6b;
  }
  
  &.uncertain {
    border-left-color: #feca57;
  }
`;

const ProbabilityIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
  font-size: 0.9rem;
  color: #b8b8b8;
`;

const ProbabilityBar = styled.div`
  flex: 1;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
`;

const ProbabilityFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #4ecdc4, #feca57);
  border-radius: 3px;
  transition: width 0.8s ease-out;
`;

const ContinueButton = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 2rem auto 0;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #feca57, #ff6b6b);
  color: #1a1a2e;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(254, 202, 87, 0.4);
  }
`;

const ConsequenceViewer = ({ consequences, onContinue }) => {
  if (!consequences) return null;

  const { immediate, delayed, probability, choice } = consequences;

  return (
    <ConsequenceContainer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <ConsequenceHeader>
        <ConsequenceTitle>Consequences Unfold</ConsequenceTitle>
      </ConsequenceHeader>

      <ChoiceRecap>
        <ChoiceLabel>
          <CheckCircle size={20} />
          Your Choice: {choice.label}
        </ChoiceLabel>
        <ChoiceDescription>{choice.description}</ChoiceDescription>
      </ChoiceRecap>

      {immediate && (
        <ConsequenceSection>
          <ConsequenceType className="immediate">
            <CheckCircle size={20} />
            Immediate Result
          </ConsequenceType>
          <ConsequenceText className="immediate">
            {immediate}
          </ConsequenceText>
        </ConsequenceSection>
      )}

      {delayed && (
        <ConsequenceSection>
          <ConsequenceType className="delayed">
            <Clock size={20} />
            Long-term Impact
          </ConsequenceType>
          <ConsequenceText className="delayed">
            {delayed}
          </ConsequenceText>
        </ConsequenceSection>
      )}

      {probability !== undefined && probability < 1.0 && (
        <ConsequenceSection>
          <ConsequenceType className="uncertain">
            <AlertCircle size={20} />
            Uncertainty Factor
          </ConsequenceType>
          <ConsequenceText className="uncertain">
            This outcome occurred with {Math.round(probability * 100)}% certainty.
            Alternative paths remained possible.
          </ConsequenceText>
          <ProbabilityIndicator>
            <span>Certainty Level:</span>
            <ProbabilityBar>
              <ProbabilityFill style={{ width: `${probability * 100}%` }} />
            </ProbabilityBar>
            <span>{Math.round(probability * 100)}%</span>
          </ProbabilityIndicator>
        </ConsequenceSection>
      )}

      <ContinueButton
        onClick={onContinue}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        Continue Story
        <ArrowRight size={20} />
      </ContinueButton>
    </ConsequenceContainer>
  );
};

export default ConsequenceViewer;