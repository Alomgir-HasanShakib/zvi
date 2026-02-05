import NodeCache from 'node-cache';

const cache = new NodeCache({
  stdTTL: 600, // 10 minutes
  checkperiod: 120 // Check for expired keys every 2 minutes
});

export const getCached = (key) => {
  return cache.get(key);
};

export const setCached = (key, value, ttl = 600) => {
  return cache.set(key, value, ttl);
};

export const deleteCached = (key) => {
  return cache.del(key);
};