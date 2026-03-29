import { useState } from 'react';

export function useFlash(duration = 4000) {
  const [msg, setMsg] = useState(null);

  const flash = (type, text) => {
    setMsg({ type, text });
    setTimeout(() => setMsg(null), duration);
  };

  return [msg, flash];
}
