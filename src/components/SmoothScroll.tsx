import React from 'react';

// Use native browser scrolling for instant zero-latency trackpad/wheel response
// without an always-running 60/120fps background requestAnimationFrame loop.
export const SmoothScroll: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <>{children}</>;
};
