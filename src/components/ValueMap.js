import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { BarChart3, Brain, Target } from 'lucide-react';

const ValueMapContainer = styled(motion.div)`
  background: rgba(0, 0, 0, 0.7);
  border-radius: 16px;
  padding: 2rem;
  margin: 2rem 0;
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
`;

const ValueMapTitle = styled.h3`
  color: #feca57;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.3rem;
`;

const ValueGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const ValueItem = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 1rem;
  border-left: 4px solid ${props => props.color};
`;

const ValueLabel = styled.div`
  color: #e0e0e0;
  font-weight: 500;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  text-transform: capitalize;
`;

const ValueBar = styled.div`
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 0.5rem;
`;

const ValueFill = styled(motion.div)`
  height: 100%;
  background: linear-gradient(90deg, ${props => props.color}, ${props => props.color}88);
  border-radius: 4px;
`;

const ValuePercentage = styled.div`
  color: ${props => props.color};
  font-weight: 600;
  font-size: 0.85rem;
  text-align: right;
`;

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
`;

const StatItem = styled.div`
  text-align: center;
`;

const StatValue = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #feca57;
  margin-bottom: 0.25rem;
`;

const StatLabel = styled.div`
  color: #b8b8b8;
  font-size: 0.85rem;
`;

const valueColors = {
  truth: '#4ecdc4',
  harmReduction: '#95e1d3',
  fairness: '#a8e6cf',
  loyalty: '#88d8c0',
  authority: '#ffc3a0',
  purity: '#d5b8ff',
  freedom: '#ffaaa5',
  optimization: '#ff8b94',
  compassion: '#ffd93d',
  justice: '#6c5ce7'
};

const formatValueName = (value) => {
  return value
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .trim();
};

const ValueMap = ({ compact = false }) => {
  const { getValueVector, getDecisionStats } = useGameStore();
  
  const valueVector = getValueVector();
  const stats = getDecisionStats();
  
  if (stats.totalDecisions === 0) {
    return null;
  }

  const sortedValues = Object.entries(valueVector)
    .filter(([_, value]) => value > 0)
    .sort(([_, a], [__, b]) => b - a)
    .slice(0, compact ? 5 : 10);

  return (
    <ValueMapContainer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <ValueMapTitle>
        <Brain size={20} />
        Your Moral Profile
      </ValueMapTitle>
      
      <ValueGrid>
        {sortedValues.map(([valueType, percentage], index) => (
          <ValueItem 
            key={valueType} 
            color={valueColors[valueType] || '#888'}
          >
            <ValueLabel>{formatValueName(valueType)}</ValueLabel>
            <ValueBar>
              <ValueFill
                color={valueColors[valueType] || '#888'}
                initial={{ width: 0 }}
                animate={{ width: `${percentage * 100}%` }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
              />
            </ValueBar>
            <ValuePercentage color={valueColors[valueType] || '#888'}>
              {Math.round(percentage * 100)}%
            </ValuePercentage>
          </ValueItem>
        ))}
      </ValueGrid>

      {!compact && (
        <StatsContainer>
          <StatItem>
            <StatValue>{stats.totalDecisions}</StatValue>
            <StatLabel>Decisions Made</StatLabel>
          </StatItem>
          <StatItem>
            <StatValue>{stats.avgConfidence.toFixed(1)}/5</StatValue>
            <StatLabel>Avg Confidence</StatLabel>
          </StatItem>
          <StatItem>
            <StatValue>{sortedValues.length}</StatValue>
            <StatLabel>Values Expressed</StatLabel>
          </StatItem>
        </StatsContainer>
      )}
    </ValueMapContainer>
  );
};

export default ValueMap;