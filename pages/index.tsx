import { useState, useRef } from 'react';

export default function Home() {
  const [transcript, setTranscript] = useState('');
  const [reply, setReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [recording, setRecording] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);

  const startTalking = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mediaRecorder = new MediaRecorder(stream);
    mediaRecorderRef.current = mediaRecorder;
    chunksRef.current = [];

    mediaRecorder.ondataavailable = (e) => chunksRef.current.push(e.data);
    mediaRecorder.start();
    setRecording(true);

    mediaRecorder.onstop = async () => {
      const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
      const file = new File([blob], 'audio.webm', { type: 'audio/webm' });

      const formData = new FormData();
      formData.append('audio', file);

      setTranscript('…processing…');
      setLoading(true);

      const res = await fetch('/api/transcribe', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      setTranscript(data.transcript);

      const chatRes = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: data.transcript }),
      });

      const chatData = await chatRes.json();
      setReply(chatData.reply);
      setLoading(false);

      const utterance = new SpeechSynthesisUtterance(chatData.reply);
      speechSynthesis.speak(utterance);
    };

    // Stop after 3s or on user click
    setTimeout(() => mediaRecorder.stop(), 3000);
  };

  const stopTalking = async () => {
    if (!mediaRecorderRef.current) return;
    mediaRecorderRef.current.stop();
    setRecording(false);
  };

  return (
    <main style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>🧠 AI Voice Assistant</h1>

      {!recording ? (
        <button
          onClick={startTalking}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: 'pointer',
          }}
        >
          🎤 Start Talking
        </button>
      ) : (
        <button
          onClick={stopTalking}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            backgroundColor: '#f44336',
            color: 'white',
          }}
        >
          🛑 Stop
        </button>
      )}

      <div style={{ marginTop: '2rem' }}>
        <p>
          <strong>🗣️ You said:</strong> {transcript || '...'}
        </p>
        <p>
          <strong>🤖 AI replied:</strong> {loading ? 'Loading...' : reply || '...'}
        </p>
      </div>
    </main>
  );
}
