'use client';
import { useEffect, useState } from 'react';
import { ensureFonts } from './textures';

export function useFontsReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    ensureFonts().then(() => alive && setReady(true));
    return () => { alive = false; };
  }, []);
  return ready;
}

export function useIsMobile(bp = 768) {
  const [m, setM] = useState(false);
  useEffect(() => {
    const q = window.matchMedia(`(max-width:${bp}px)`);
    const f = () => setM(q.matches);
    f();
    q.addEventListener('change', f);
    return () => q.removeEventListener('change', f);
  }, [bp]);
  return m;
}
