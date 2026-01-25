import { VoiceAssistantProvider } from '../src/voice/VoiceAssistantProvider';

export default function AppProvider({ children }: { children: React.ReactNode }) {
  return <VoiceAssistantProvider>{children}</VoiceAssistantProvider>;
}
