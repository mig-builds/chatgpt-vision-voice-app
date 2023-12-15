import { useEffect, useRef, useState } from 'react';

function getRecognitionConstructor() {
  return window.SpeechRecognition || window.webkitSpeechRecognition;
}

function useSpeechRecognition() {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [supported, setSupported] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const RecognitionConstructor = getRecognitionConstructor();

    if (!RecognitionConstructor) {
      setSupported(false);
      return;
    }

    setSupported(true);

    const recognition = new RecognitionConstructor();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      const result = event.results[0][0].transcript;
      setTranscript(result);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
  }, []);

  function startListening() {
    if (recognitionRef.current) {
      setTranscript('');
      setListening(true);
      recognitionRef.current.start();
    }
  }

  function stopListening() {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  }

  return { supported, listening, transcript, startListening, stopListening };
}

export default useSpeechRecognition;

// revisit later
