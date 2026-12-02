"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import TimerSettingInput from "@/components/TimerSettingInput";
import { loadMinutes, saveMinutes } from "@/lib/timer-storage";

export default function SettingPage() {
  const router = useRouter();
  const [value, setValue] = useState("");

  useEffect(() => {
    setValue(String(loadMinutes()));
  }, []);

  const minutes = Number(value);
  const valid =
    value.trim() !== "" && Number.isInteger(minutes) && minutes >= 1 && minutes <= 60;

  const handleSubmit = () => {
    if (!valid) return;
    saveMinutes(minutes);
    router.push("/");
  };

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6">
      <h3 className="text-2xl font-semibold">Setting</h3>
      <TimerSettingInput value={value} onChange={setValue} />
      {value.trim() !== "" && !valid && (
        <p className="text-sm text-red-500">1분 이상 60분 이하의 정수만 입력할 수 있습니다.</p>
      )}
      <button
        onClick={handleSubmit}
        disabled={!valid}
        className="rounded border border-current px-4 py-2 disabled:opacity-40 hover:bg-foreground/10"
      >
        설정 완료
      </button>
    </main>
  );
}
