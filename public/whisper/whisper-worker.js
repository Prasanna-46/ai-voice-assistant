// public/whisper/whisper-worker.js

onmessage = async (e) => {
  const fakeTranscript = 'Hello, how can I help you?'; // Mocked result
  console.log('[Worker] Received audio blob. Returning fake transcript.');
  postMessage({ text: fakeTranscript });
};
