import { BuiltInKeywords, PorcupineManager } from '@picovoice/porcupine-react-native';
import { useNavigation } from '@react-navigation/native';
import React, { createContext, useContext, useRef, useState } from 'react';
import { Alert } from 'react-native';
import Voice from 'react-native-voice';

// Use built-in keywords for demo; replace with your own keyword files for production
// Picovoice AccessKey for Porcupine wake word detection
const ACCESS_KEY = 'nVY/llCzNMHffWhQpg2hzpbRzVixdZ2v6aFbAC/IvJDMZfJ8VH+v2Q==';

const VoiceAssistantContext = createContext({
  isListening: false,
  startWakeWord: () => {},
  stopWakeWord: () => {},
});

export const useVoiceAssistant = () => useContext(VoiceAssistantContext);

export const VoiceAssistantProvider = ({ children }: { children: React.ReactNode }) => {
  const navigation = useNavigation();
  const [isListening, setIsListening] = useState(false);
  const [wakeWordDetected, setWakeWordDetected] = useState(false);
  const voiceTimeout = useRef<any>(null);


  // PorcupineManager instance
  const porcupineRef = useRef<PorcupineManager | null>(null);

  // Wake word detection logic
  const startWakeWord = async () => {
    setIsListening(true);
    try {
      if (!porcupineRef.current) {
        porcupineRef.current = await PorcupineManager.fromBuiltInKeywords(
          ACCESS_KEY,
          [BuiltInKeywords.PORCUPINE],
          wakeWordCallback,
          (err: any) => console.error('Porcupine error:', err)
        );
      }
      await porcupineRef.current.start();
    } catch (e: any) {
      Alert.alert('Wake word error', e?.message || String(e));
      setIsListening(false);
    }
  };

  const stopWakeWord = async () => {
    setIsListening(false);
    setWakeWordDetected(false);
    if (porcupineRef.current) {
      await porcupineRef.current.stop();
    }
    Voice.destroy().then(Voice.removeAllListeners);
  };

  // Wake word callback
  const wakeWordCallback = (keywordIndex: number) => {
    setWakeWordDetected(true);
    startVoiceRecognition();
    // Optionally stop Porcupine while listening for command
    if (porcupineRef.current) porcupineRef.current.stop();
  };


  // Speech-to-text logic
  const startVoiceRecognition = () => {
    Voice.onSpeechResults = (event: any) => {
      if (event.value && event.value.length > 0) {
        handleVoiceCommand(event.value[0]);
      }
      stopWakeWord();
    };
    Voice.onSpeechError = (event: any) => {
      Alert.alert('Voice Error', JSON.stringify(event.error));
      stopWakeWord();
    };
    Voice.start('en-US');
    // Timeout after 10s
    if (voiceTimeout.current) clearTimeout(voiceTimeout.current);
    // @ts-ignore
    voiceTimeout.current = setTimeout(() => {
      stopWakeWord();
    }, 10000) as any;
  };


  // Command parsing and navigation
  const handleVoiceCommand = (command: string) => {
    const cmd = command.toLowerCase();
    // @ts-ignore
    if (cmd.includes('my field')) navigation.navigate('FieldsListScreen' as never);
    // @ts-ignore
    else if (cmd.includes('advisory')) {
      if (cmd.includes('weather')) {
        // @ts-ignore
        navigation.navigate({ name: 'AdvisoryScreen', params: { section: 'weather' } } as never);
      } else if (cmd.includes('pest')) {
        // @ts-ignore
        navigation.navigate({ name: 'AdvisoryScreen', params: { section: 'pest' } } as never);
      } else {
        navigation.navigate('AdvisoryScreen' as never);
      }
    }
    // @ts-ignore
    else if (cmd.includes('weather')) navigation.navigate('NewWeatherScreen' as never);
    // @ts-ignore
    else if (cmd.includes('market')) navigation.navigate('NewMarketScreen' as never);
    // @ts-ignore
    else if (cmd.includes('profile')) navigation.navigate('NewProfileScreen' as never);
    else Alert.alert('Voice Command', `Unrecognized command: ${command}`);
  }

  return (
    <VoiceAssistantContext.Provider value={{ isListening, startWakeWord, stopWakeWord }}>
      {children}
    </VoiceAssistantContext.Provider>
  );
};
