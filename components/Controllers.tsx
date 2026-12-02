"use client";

type Props = {
  running: boolean;
  onStart: () => void;
  onStop: () => void;
  onReset: () => void;
};

const base =
  "rounded-lg px-5 py-2 font-medium text-white shadow transition duration-150 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95 disabled:pointer-events-none disabled:opacity-40";

export default function Controllers({ running, onStart, onStop, onReset }: Props) {
  return (
    <div className="flex gap-3">
      <button className={`${base} bg-emerald-500 hover:bg-emerald-600`} onClick={onStart} disabled={running}>
        시작
      </button>
      <button className={`${base} bg-amber-500 hover:bg-amber-600`} onClick={onStop} disabled={!running}>
        정지
      </button>
      <button className={`${base} bg-slate-500 hover:bg-slate-600`} onClick={onReset}>
        초기화
      </button>
    </div>
  );
}
