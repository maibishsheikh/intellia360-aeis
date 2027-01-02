export function checkOptionAnswer(selectedId, correctId) {
  return String(selectedId || '').trim().toLowerCase() === String(correctId || '').trim().toLowerCase();
}

export function checkOrderAnswer(currentIds = [], expectedIds = []) {
  if (currentIds.length !== expectedIds.length) return false;
  return expectedIds.every((id, idx) => String(currentIds[idx]) === String(id));
}

export function checkMappingAnswer(currentMap = {}, expectedMap = {}) {
  const keys = Object.keys(expectedMap);
  if (keys.length === 0) return false;
  return keys.every((k) => String(currentMap[k] || '') === String(expectedMap[k]));
}

export function shuffleItems(list = []) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function pickPositiveFeedback() {
  const lines = [
    'Excellent listening!',
    'Great speaking!',
    'You got it!',
    'Wonderful effort!',
    'Brilliant job!',
    'Awesome work, explorer!',
  ];
  return lines[Math.floor(Math.random() * lines.length)];
}

export function pickRetryFeedback() {
  const lines = [
    "Good try! Let's listen again.",
    'Almost there! Give it another go.',
    'Nice effort! Check the hint and try again.',
    'Keep trying — you are learning fast!',
  ];
  return lines[Math.floor(Math.random() * lines.length)];
}
