import React, { useState, useCallback } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './src/screens/SplashScreen';
import HomeScreen from './src/screens/HomeScreen';

const App: React.FC = () => {
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);
  return (
    <SafeAreaProvider>
      {ready ? <HomeScreen /> : <SplashScreen onDone={done} />}
    </SafeAreaProvider>
  );
};

export default App;