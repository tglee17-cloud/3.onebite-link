type Props = { seconds: number };

export default function Timer({ seconds }: Props) {
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="rounded-3xl bg-white/70 px-10 py-6 text-7xl font-mono font-bold tabular-nums text-rose-600 shadow-lg ring-1 ring-rose-200 dark:bg-white/5 dark:text-rose-400 dark:ring-rose-900">
      {mm}:{ss}
    </div>
  );
}
