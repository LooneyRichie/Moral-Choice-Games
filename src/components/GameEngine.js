import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { gameRegistry } from '../data/games';
import ChoiceCard from './ChoiceCard';
import RationaleModal from './RationaleModal';
import ConsequenceViewer from './ConsequenceViewer';
import ValueMap from './ValueMap';

const GameContainer = styled.div`
  min-height: 100vh;
  padding: 2rem 1rem;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%);
`;

const LoadingScreen = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  color: #feca57;
`;

const ErrorScreen = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  color: #ff6b6b;
  text-align: center;
`;

const GameEngine = ({ gameId }) => {
  const {
    currentNode,
    currentGame,
    makeChoice,
    timerEnabled,
    uncertaintyVisible,
    startGame
  } = useGameStore();

  const [currentChoice, setCurrentChoice] = useState(null);
  const [showRationaleModal, setShowRationaleModal] = useState(false);
  const [pendingChoice, setPendingChoice] = useState(null);
  const [consequences, setConsequences] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const game = gameRegistry[gameId];

  useEffect(() => {
    if (!game) {
      setError(`Game "${gameId}" not found`);
      setIsLoading(false);
      return;
    }

    // Initialize game
    try {
      startGame(gameId);
      setIsLoading(false);
    } catch (err) {
      setError(`Failed to start game: ${err.message}`);
      setIsLoading(false);
    }
  }, [gameId, game, startGame]);

  const handleChoice = (choice, nodeId) => {
    setPendingChoice({ choice, nodeId });
    setCurrentChoice(choice);
    setShowRationaleModal(true);
  };

  const handleRationaleSubmit = ({ rationale, confidence }) => {
    if (!pendingChoice) return;

    const { choice, nodeId } = pendingChoice;
    
    // Record the decision with rationale and confidence
    const decision = makeChoice(choice, nodeId, rationale, confidence);
    
    // Show consequences if they exist
    if (choice.consequences) {
      setConsequences({
        ...choice.consequences,
        choice: choice,
        decision: decision
      });
    }
    
    setShowRationaleModal(false);
    setPendingChoice(null);
    setCurrentChoice(null);
  };

  const handleRationaleSkip = () => {
    if (!pendingChoice) return;

    const { choice, nodeId } = pendingChoice;
    
    // Record the decision without rationale
    const decision = makeChoice(choice, nodeId, '', 3);
    
    // Show consequences if they exist
    if (choice.consequences) {
      setConsequences({
        ...choice.consequences,
        choice: choice,
        decision: decision
      });
    }
    
    setShowRationaleModal(false);
    setPendingChoice(null);
    setCurrentChoice(null);
  };

  const handleConsequenceContinue = () => {
    setConsequences(null);
  };

  if (isLoading) {
    return (
      <GameContainer>
        <LoadingScreen
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            style={{ marginBottom: '1rem' }}
          >
            ⚡
          </motion.div>
          <h2>Loading Game...</h2>
        </LoadingScreen>
      </GameContainer>
    );
  }

  if (error) {
    return (
      <GameContainer>
        <ErrorScreen
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2>Game Error</h2>
          <p>{error}</p>
          <button 
            onClick={() => window.location.reload()}
            style={{
              marginTop: '1rem',
              padding: '0.75rem 1.5rem',
              background: '#ff6b6b',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Reload Page
          </button>
        </ErrorScreen>
      </GameContainer>
    );
  }

  if (!currentNode || !game.nodes[currentNode]) {
    return (
      <GameContainer>
        <ErrorScreen
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2>Invalid Game State</h2>
          <p>Unable to find the current game node.</p>
        </ErrorScreen>
      </GameContainer>
    );
  }

  const node = game.nodes[currentNode];

  return (
    <GameContainer>
      <AnimatePresence mode="wait">
        {consequences ? (
          <ConsequenceViewer
            key="consequences"
            consequences={consequences}
            onContinue={handleConsequenceContinue}
          />
        ) : (
          <ChoiceCard
            key={currentNode}
            node={node}
            onChoice={handleChoice}
            timerEnabled={timerEnabled}
            uncertaintyVisible={uncertaintyVisible}
            gameTheme={game.theme}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showRationaleModal && (
          <RationaleModal
            choice={currentChoice}
            onSubmit={handleRationaleSubmit}
            onSkip={handleRationaleSkip}
            isVisible={showRationaleModal}
          />
        )}
      </AnimatePresence>
    </GameContainer>
  );
};

export default GameEngine;