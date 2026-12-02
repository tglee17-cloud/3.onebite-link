export type IndexCode = "KOSPI" | "KOSDAQ";
export type Direction = "RISING" | "FALLING" | "FLAT";

export type IndexInfo = {
  code: IndexCode;
  name: string;
  price: string;
  change: string;
  ratio: string;
  direction: Direction;
  tradedAt: string;
};

export const DIRECTION_STYLE = {
  RISING: { color: "text-red-500", mark: "▲", sign: "+" },
  FALLING: { color: "text-blue-500", mark: "▼", sign: "-" },
  FLAT: { color: "", mark: "-", sign: "" },
} as const;

export async function fetchIndex(code: IndexCode): Promise<IndexInfo | null> {
  try {
    const res = await fetch(`https://m.stock.naver.com/api/index/${code}/basic`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const d = await res.json();
    const name: string = d.compareToPreviousPrice?.name ?? "";
    return {
      code,
      name: d.stockName,
      price: d.closePrice,
      change: d.compareToPreviousClosePrice,
      ratio: d.fluctuationsRatio,
      direction: name.includes("RIS") ? "RISING" : name.includes("FALL") ? "FALLING" : "FLAT",
      tradedAt: d.localTradedAt,
    };
  } catch {
    return null;
  }
}
