"use client";

import { useEffect, useRef } from "react";

type Props = { active: boolean };

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  hue: number;
};

const GRAVITY = 0.04;

export default function Fireworks({ active }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const startLoopRef = useRef<() => void>(() => {});

  // active 값이 바뀌면 최신 값을 반영하고, 켜질 때 루프를 깨운다
  useEffect(() => {
    activeRef.current = active;
    if (active) startLoopRef.current();
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: Particle[] = [];
    let raf = 0;
    let looping = false;
    let lastBurst = 0;

    const burst = () => {
      const x = canvas.width * (0.15 + Math.random() * 0.7);
      const y = canvas.height * (0.12 + Math.random() * 0.4);
      const hue = Math.random() * 360;
      const count = 60 + Math.floor(Math.random() * 30);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = 1.5 + Math.random() * 3;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          hue: hue + Math.random() * 30,
        });
      }
    };

    const frame = (t: number) => {
      // 잔상을 남기며 서서히 지우기
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "lighter";

      if (activeRef.current && t - lastBurst > 700) {
        burst();
        lastBurst = t;
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += GRAVITY;
        p.vx *= 0.99;
        p.life -= 0.012;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.fillStyle = `hsla(${p.hue}, 100%, 60%, ${p.life})`;
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (activeRef.current || particles.length > 0) {
        raf = requestAnimationFrame(frame);
      } else {
        looping = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    startLoopRef.current = () => {
      if (reduceMotion || looping) return;
      looping = true;
      raf = requestAnimationFrame(frame);
    };
    if (activeRef.current) startLoopRef.current();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      startLoopRef.current = () => {};
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
