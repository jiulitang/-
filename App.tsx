
import React, { useState, useEffect } from 'react';
// Fix: Removed missing APISettings from types import
import { AppView, GameState } from './types';
// Fix: Removed missing DEFAULT_API_SETTINGS from constants import
import { INITIAL_GAME_STATE } from './constants';
// Fix: Removed non-existent getSettings from apiService import
import MainMenu from './components/MainMenu';
import SettingsModal from './components/SettingsModal';
import Gameplay from './components/Gameplay';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.MENU);
  // Fix: Removed settings state since API key is handled externally
  const [gameState, setGameState] = useState<GameState>(INITIAL_GAME_STATE);

  useEffect(() => {
    // Fix: Removed settings loading logic as it depended on missing getSettings
  }, []);

  const handleStartGame = () => {
    // Here we would load actual save data from local storage if implemented fully
    // For now, fresh start
    setView(AppView.GAME);
  };

  const handleOpenSettings = () => {
    setView(AppView.SETTINGS);
  };

  const handleCloseSettings = () => {
    setView(AppView.MENU);
  };

  const handleExitGame = () => {
    // Logic to save game state to local storage would go here
    setView(AppView.MENU);
  };

  return (
    <div className="w-full h-screen bg-stone-900 text-stone-100">
      
      {view === AppView.MENU && (
        <MainMenu 
          onStart={handleStartGame} 
          onSettings={handleOpenSettings}
          hasSaveData={false}
        />
      )}

      {view === AppView.SETTINGS && (
        <SettingsModal 
          onClose={handleCloseSettings} 
        />
      )}

      {view === AppView.GAME && (
        <Gameplay 
          initialState={gameState}
          onExit={handleExitGame}
        />
      )}
    </div>
  );
};

export default App;
