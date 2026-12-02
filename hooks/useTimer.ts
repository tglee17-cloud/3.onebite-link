"use client";

import { useCallback, useEffect, useState } from "react";
import { DEFAULT_MINUTES, loadMinutes } from "@/lib/timer-storage";

export function useTimer() {
  const [totalSeconds, setTotalSeconds] = useState(DEFAULT_MINUTES * 60);
  const [seconds, setSeconds] = useState(DEFAULT_MINUTES * 60);
  const [running, setRunning] = useState(false);

  // 로컬스토리지에 저장된 시간 불러오기
  useEffect(() => {
    const total = loadMinutes() * 60;
    setTotalSeconds(total);
    setSeconds(total);
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s) => Math.max(s - 1, 0));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (running && seconds === 0) setRunning(false);
  }, [running, seconds]);

  const start = useCallback(() => {
    if (seconds > 0) setRunning(true);
  }, [seconds]);
  const stop = useCallback(() => setRunning(false), []);
  const reset = useCallback(() => {
    setRunning(false);
    setSeconds(totalSeconds);
  }, [totalSeconds]);

  return { seconds, running, start, stop, reset };
}
