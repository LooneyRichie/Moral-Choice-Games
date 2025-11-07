import React, { useState } from 'react';
import styled from 'styled-components';
import { AnimatePresence } from 'framer-motion';
import GameMenu from './components/GameMenu';
import GameEngine from './components/GameEngine';
import ValueMap from './components/ValueMap';
import { useGameStore } from './store/gameStore';
import { ArrowLeft, Settings, BarChart3 } from 'lucide-react';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%);
  position: relative;
`;

const TopBar = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: rgba(26, 26, 46, 0.9);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const TopBarButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: white;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.15);
    border-color: #feca57;
  }
  
  &.primary {
    background: #feca57;
    color: #1a1a2e;
    border-color: #feca57;
    
    &:hover {
      background: #ffd93d;
    }
  }
`;

const GameContainer = styled.div`
  padding-top: 80px; /* Account for fixed top bar */
`;

const SettingsPanel = styled.div`
  position: fixed;
  top: 80px;
  right: ${props => props.isOpen ? '0' : '-320px'};
  width: 320px;
  height: calc(100vh - 80px);
  background: rgba(26, 26, 46, 0.95);
  backdrop-filter: blur(15px);
  border-left: 1px solid rgba(255, 255, 255, 0.1);
  padding: 2rem;
  transition: right 0.3s ease;
  z-index: 90;
  overflow-y: auto;
`;

const SettingsTitle = styled.h3`
  color: #feca57;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const SettingItem = styled.div`
  margin-bottom: 1.5rem;
`;

const SettingLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #e0e0e0;
  cursor: pointer;
  font-size: 0.95rem;
`;

const SettingToggle = styled.input`
  width: 16px;
  height: 16px;
  accent-color: #feca57;
`;

const SettingDescription = styled.div`
  color: #b8b8b8;
  font-size: 0.85rem;
  margin-top: 0.25rem;
  margin-left: 2rem;
  line-height: 1.4;
`;

function App() {
  const [currentView, setCurrentView] = useState('menu'); // 'menu', 'game', 'results'
  const [currentGameId, setCurrentGameId] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showValueMap, setShowValueMap] = useState(false);
  
  const { 
    currentGame, 
    resetGame, 
    timerEnabled, 
    uncertaintyVisible, 
    toggleTimer, 
    toggleUncertainty,
    getDecisionStats 
  } = useGameStore();

  const handleGameSelect = (gameId) => {
    setCurrentGameId(gameId);
    setCurrentView('game');
  };

  const handleBackToMenu = () => {
    resetGame();
    setCurrentView('menu');
    setCurrentGameId(null);
    setShowSettings(false);
    setShowValueMap(false);
  };

  const handleShowResults = () => {
    setShowValueMap(true);
  };

  const stats = getDecisionStats();

  return (
    <AppContainer>
      {currentView !== 'menu' && (
        <TopBar>
          <TopBarButton onClick={handleBackToMenu}>
            <ArrowLeft size={16} />
            Back to Menu
          </TopBarButton>
          
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {stats.totalDecisions > 0 && (
              <TopBarButton onClick={handleShowResults}>
                <BarChart3 size={16} />
                View Profile
              </TopBarButton>
            )}
            <TopBarButton onClick={() => setShowSettings(!showSettings)}>
              <Settings size={16} />
              Settings
            </TopBarButton>
          </div>
        </TopBar>
      )}

      <SettingsPanel isOpen={showSettings}>
        <SettingsTitle>
          <Settings size={20} />
          Game Settings
        </SettingsTitle>
        
        <SettingItem>
          <SettingLabel>
            <SettingToggle
              type="checkbox"
              checked={timerEnabled}
              onChange={toggleTimer}
            />
            Enable Choice Timers
          </SettingLabel>
          <SettingDescription>
            Add time pressure to decisions to simulate real-world urgency. 
            Can be disabled for thoughtful deliberation.
          </SettingDescription>
        </SettingItem>
        
        <SettingItem>
          <SettingLabel>
            <SettingToggle
              type="checkbox"
              checked={uncertaintyVisible}
              onChange={toggleUncertainty}
            />
            Show Uncertainty Information
          </SettingLabel>
          <SettingDescription>
            Display probability estimates and outcome uncertainty. 
            Reflects real-world ambiguity in consequences.
          </SettingDescription>
        </SettingItem>
      </SettingsPanel>

      <GameContainer>
        <AnimatePresence mode="wait">
          {currentView === 'menu' && (
            <GameMenu key="menu" onGameSelect={handleGameSelect} />
          )}
          
          {currentView === 'game' && currentGameId && (
            <GameEngine key={currentGameId} gameId={currentGameId} />
          )}
        </AnimatePresence>
        
        {showValueMap && stats.totalDecisions > 0 && (
          <div style={{ 
            position: 'fixed', 
            top: '80px', 
            left: '0', 
            right: showSettings ? '320px' : '0',
            bottom: '0', 
            background: 'rgba(0,0,0,0.9)', 
            zIndex: 95, 
            padding: '2rem',
            overflow: 'auto',
            transition: 'right 0.3s ease'
          }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginBottom: '1rem' 
              }}>
                <h2 style={{ color: '#feca57', margin: 0 }}>Your Moral Profile</h2>
                <TopBarButton onClick={() => setShowValueMap(false)}>
                  Close
                </TopBarButton>
              </div>
              <ValueMap />
            </div>
          </div>
        )}
      </GameContainer>
    </AppContainer>
  );
}

export default App;