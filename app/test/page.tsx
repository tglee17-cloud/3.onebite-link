import Link from "next/link";
import IndexList from "@/components/IndexList";
import { fetchIndex } from "@/lib/market-index";

export default async function TestPage() {
  const [kospi, kosdaq] = await Promise.all([
    fetchIndex("KOSPI"),
    fetchIndex("KOSDAQ"),
  ]);

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8">
      <h1 className="text-3xl font-semibold">한국 증시 지수</h1>
      <IndexList kospi={kospi} kosdaq={kosdaq} />
      <Link href="/" className="underline">
        메인으로
      </Link>
    </main>
  );
}
