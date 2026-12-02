import { DIRECTION_STYLE, type IndexInfo } from "@/lib/market-index";

type Props = {
  label: string;
  info: IndexInfo | null;
};

export default function IndexCard({ label, info }: Props) {
  const s = info ? DIRECTION_STYLE[info.direction] : null;

  return (
    <section className="w-64 rounded border border-current/30 p-5">
      <h2 className="text-lg font-medium">{label}</h2>
      {info && s ? (
        <>
          <p className="mt-2 text-3xl font-bold tabular-nums">{info.price}</p>
          <p className={`mt-1 tabular-nums ${s.color}`}>
            {s.mark} {info.change} ({s.sign}
            {info.ratio}%)
          </p>
          <p className="mt-3 text-xs opacity-60">
            {new Date(info.tradedAt).toLocaleString("ko-KR", { timeZone: "Asia/Seoul" })} 기준
          </p>
        </>
      ) : (
        <p className="mt-2 text-sm text-red-500">데이터를 불러오지 못했습니다.</p>
      )}
    </section>
  );
}
