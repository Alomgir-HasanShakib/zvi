let lastSent = 0;

self.onmessage = (e) => {
  const { latitude, longitude, accuracy, ts } = e.data;

  // throttle: 1 request / 10 sec (safer)
  if (ts - lastSent < 10000) return;

  // allow reasonable desktop accuracy
  if (accuracy && accuracy > 10000) return;

  lastSent = ts;

  self.postMessage({
    latitude,
    longitude,
    accuracy,
  });
};
