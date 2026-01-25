import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useVoiceAssistant } from './VoiceAssistantProvider';

export const VoiceWakeButton = () => {
  const { isListening, startWakeWord, stopWakeWord } = useVoiceAssistant();

  return (
    <View style={{ alignItems: 'center', margin: 16 }}>
      <TouchableOpacity
        onPress={isListening ? stopWakeWord : startWakeWord}
        style={{
          backgroundColor: isListening ? '#f87171' : '#34d399',
          borderRadius: 32,
          padding: 16,
        }}
      >
        <Text style={{ color: '#fff', fontWeight: 'bold' }}>
          {isListening ? 'Stop Listening' : 'Start Voice Assistant'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
