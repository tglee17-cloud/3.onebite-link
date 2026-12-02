"use client";

import Link from "next/link";
import Timer from "@/components/Timer";
import Controllers from "@/components/Controllers";
import Fireworks from "@/components/Fireworks";
import { useTimer } from "@/hooks/useTimer";

export default function Home() {
  const { seconds, running, start, stop, reset } = useTimer();

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 bg-gradient-to-b from-rose-50 to-orange-100 dark:from-zinc-950 dark:to-rose-950">
      <Fireworks active={running} />
      <h1 className="text-4xl font-semibold text-rose-700 dark:text-rose-300">
        pomodoro
      </h1>
      <Timer seconds={seconds} />
      <Controllers
        running={running}
        onStart={start}
        onStop={stop}
        onReset={reset}
      />
      <Link
        href="/setting"
        className="rounded-lg bg-sky-500 px-5 py-2 font-medium text-white shadow transition hover:-translate-y-0.5 hover:bg-sky-600 active:scale-95"
      >
        설정
      </Link>
      <Link
        href="/test"
        className="text-rose-600 underline hover:text-rose-800 dark:text-rose-300 dark:hover:text-rose-200"
      >
        코스피 / 코스닥 지수 보기
      </Link>
    </main>
  );
}
