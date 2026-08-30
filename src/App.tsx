import React from 'react';
import { KioskProvider } from './context/KioskContext';
import { SoundProvider } from './context/SoundContext';
import { KioskShell } from './components/layout/KioskShell';

export const App: React.FC = () => {
  return (
    <SoundProvider enabled={true} volume={0.8}>
      <KioskProvider>
        <KioskShell />
      </KioskProvider>
    </SoundProvider>
  );
};

export default App;
