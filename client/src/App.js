import React, { useState } from 'react';
import './App.css';
import ChatMessages from './components/ChatMessages';
import MessageInput from './components/MessageInput';
import ImageUpload from './components/ImageUpload';
import VoiceControls from './components/VoiceControls';
import { sendMessage } from './api/chatApi';

function speakText(text) {
  if (!window.speechSynthesis) {
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  window.speechSynthesis.speak(utterance);
}

function App() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [imageDataUrl, setImageDataUrl] = useState(null);
  const [sending, setSending] = useState(false);
  const [speakEnabled, setSpeakEnabled] = useState(false);
  const [error, setError] = useState('');

  function handleTranscript(transcript) {
    setText((current) => (current ? `${current} ${transcript}` : transcript));
  }

  async function handleSend() {
    if (!text.trim() && !imageDataUrl) {
      return;
    }

    const userMessage = { role: 'user', content: text, imageDataUrl };
    const history = messages.map((message) => ({ role: message.role, content: message.content }));

    setMessages((current) => [...current, userMessage]);
    setText('');
    setImageDataUrl(null);
    setSending(true);
    setError('');

    try {
      const reply = await sendMessage(history, text, imageDataUrl);
      setMessages((current) => [...current, { role: 'assistant', content: reply }]);

      if (speakEnabled) {
        speakText(reply);
      }
    } catch (requestError) {
      setError('Failed to get a response from the assistant');
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>ChatGPT Vision + Voice</h1>
      </header>

      {error && <p className="error-message">{error}</p>}

      <ChatMessages messages={messages} />

      <ImageUpload imageDataUrl={imageDataUrl} onImageSelected={setImageDataUrl} onClear={() => setImageDataUrl(null)} />

      <VoiceControls
        onTranscript={handleTranscript}
        speakEnabled={speakEnabled}
        onToggleSpeak={() => setSpeakEnabled((value) => !value)}
      />

      <MessageInput
        text={text}
        onTextChange={setText}
        onSend={handleSend}
        sending={sending}
        hasImage={!!imageDataUrl}
      />
    </div>
  );
}

export default App;

// prep for review
