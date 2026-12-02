"use client";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function TimerSettingInput({ value, onChange }: Props) {
  return (
    <label className="flex items-center gap-2">
      <input
        type="number"
        min={1}
        max={60}
        step={1}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="1 ~ 60"
        className="w-28 rounded border px-3 py-2 bg-transparent"
      />
      <span>분</span>
    </label>
  );
}
