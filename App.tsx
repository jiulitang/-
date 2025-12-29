
import React, { useState, useEffect } from 'react';
import { AppView, GameState } from './types';
import { INITIAL_GAME_STATE } from './constants';
import MainMenu from './components/MainMenu';
import SettingsModal from './components/SettingsModal';
import Gameplay from './components/Gameplay';

const SAVE_KEY = 'beast_world_save_v1';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.MENU);
  const [gameState, setGameState] = useState<GameState>(INITIAL_GAME_STATE);
  const [hasSaveData, setHasSaveData] = useState<boolean>(false);

  // 初始化时加载存档
  useEffect(() => {
    const savedData = localStorage.getItem(SAVE_KEY);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        // 这里可以做简单的版本校验或数据补全
        setGameState(parsed);
        setHasSaveData(true);
      } catch (e) {
        console.error("Failed to load save data:", e);
      }
    }
  }, []);

  // 自动保存：当浏览器关闭时尝试保存
  useEffect(() => {
    const handleBeforeUnload = () => {
      // 注意：如果是处于 GAME 视图，最后一次状态可能在 Gameplay 组件内部
      // 我们在退出游戏时会显式保存
      localStorage.setItem(SAVE_KEY, JSON.stringify(gameState));
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [gameState]);

  const handleStartGame = (isContinue: boolean = false) => {
    if (!isContinue) {
      // 如果是新游戏，重置状态
      setGameState(INITIAL_GAME_STATE);
    }
    setView(AppView.GAME);
  };

  const handleOpenSettings = () => {
    setView(AppView.SETTINGS);
  };

  const handleCloseSettings = () => {
    setView(AppView.MENU);
  };

  const handleExitGame = (finalState: GameState) => {
    // 捕获并保存 Gameplay 组件传回的最终状态
    setGameState(finalState);
    localStorage.setItem(SAVE_KEY, JSON.stringify(finalState));
    setHasSaveData(true);
    setView(AppView.MENU);
  };

  return (
    <div className="w-full h-screen bg-stone-900 text-stone-100">
      
      {view === AppView.MENU && (
        <MainMenu 
          onStart={() => handleStartGame(false)} 
          onContinue={() => handleStartGame(true)}
          onSettings={handleOpenSettings}
          hasSaveData={hasSaveData}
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
