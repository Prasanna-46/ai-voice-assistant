self.onmessage = async (e) => {
  const text = e.data.text;
  const utterance = new SpeechSynthesisUtterance(text);
  speechSynthesis.speak(utterance);
  console.log('Transcript from worker:', e.data.finalTranscript);
};
