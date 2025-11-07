import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { gameRegistry } from '../data/games';
import { Play, Clock, Users, Brain } from 'lucide-react';

const MenuContainer = styled.div`
  min-height: 100vh;
  padding: 2rem 1rem;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Header = styled(motion.div)`
  text-align: center;
  margin-bottom: 3rem;
  max-width: 800px;
`;

const Title = styled.h1`
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #ff6b6b, #feca57, #4ecdc4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #b8b8b8;
  line-height: 1.6;
  margin-bottom: 2rem;
`;

const Description = styled.div`
  font-size: 1rem;
  color: #d0d0d0;
  line-height: 1.7;
  max-width: 600px;
  margin: 0 auto;
`;

const GamesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  width: 100%;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const GameCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  
  &:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: #feca57;
    transform: translateY(-4px);
    box-shadow: 0 10px 30px rgba(254, 202, 87, 0.2);
  }
`;

const GameTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: 700;
  color: #feca57;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const GameDescription = styled.p`
  color: #d0d0d0;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-size: 1.05rem;
`;

const GameMeta = styled.div`
  display: flex;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #b8b8b8;
  font-size: 0.9rem;
`;

const PlayButton = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 1rem 1.5rem;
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
    box-shadow: 0 8px 20px rgba(254, 202, 87, 0.4);
  }
`;

const ThemeIndicator = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  padding: 0.5rem 1rem;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 20px;
  font-size: 0.8rem;
  color: #feca57;
  text-transform: uppercase;
  font-weight: 600;
`;

const ExperimentNote = styled(motion.div)`
  background: rgba(255, 107, 107, 0.1);
  border: 1px solid rgba(255, 107, 107, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  margin-top: 3rem;
  max-width: 600px;
  text-align: center;
`;

const NoteTitle = styled.h3`
  color: #ff6b6b;
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

const NoteText = styled.p`
  color: #d0d0d0;
  font-size: 0.95rem;
  line-height: 1.5;
`;

const GameMenu = ({ onGameSelect }) => {
  const games = Object.values(gameRegistry);

  const getThemeIcon = (theme) => {
    switch (theme) {
      case 'dark': return '🌙';
      case 'clinical': return '🏥';
      case 'dramatic': return '🎭';
      default: return '💫';
    }
  };

  return (
    <MenuContainer>
      <Header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Title>Moral Choice Games</Title>
        <Subtitle>
          Interactive stories that reveal how you make difficult decisions
        </Subtitle>
        <Description>
          These games present you with challenging moral dilemmas where there are no clear "right" answers. 
          Your choices reveal your values, priorities, and decision-making patterns. Each scenario is designed 
          to explore different aspects of human ethics and judgment under pressure.
        </Description>
      </Header>

      <GamesGrid>
        {games.map((game, index) => (
          <GameCard
            key={game.id}
            onClick={() => onGameSelect(game.id)}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{ position: 'relative' }}
          >
            <ThemeIndicator>{game.theme}</ThemeIndicator>
            
            <GameTitle>
              {getThemeIcon(game.theme)} {game.title}
            </GameTitle>
            
            <GameDescription>{game.description}</GameDescription>
            
            <GameMeta>
              <MetaItem>
                <Clock size={16} />
                {game.estimatedTime}
              </MetaItem>
              <MetaItem>
                <Brain size={16} />
                Moral complexity: High
              </MetaItem>
              <MetaItem>
                <Users size={16} />
                Social experiment
              </MetaItem>
            </GameMeta>
            
            <PlayButton
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play size={20} />
              Begin Experience
            </PlayButton>
          </GameCard>
        ))}
      </GamesGrid>

      <ExperimentNote
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <NoteTitle>
          <Brain size={20} />
          Research Note
        </NoteTitle>
        <NoteText>
          This is a social experiment exploring moral decision-making. Your choices are tracked 
          anonymously to understand patterns in human ethics. No personal data is stored, 
          and you can quit at any time.
        </NoteText>
      </ExperimentNote>
    </MenuContainer>
  );
};

export default GameMenu;