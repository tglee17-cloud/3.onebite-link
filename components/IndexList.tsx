import type { IndexInfo } from "@/lib/market-index";
import IndexCard from "./IndexCard";

type Props = {
  kospi: IndexInfo | null;
  kosdaq: IndexInfo | null;
};

export default function IndexList({ kospi, kosdaq }: Props) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      <IndexCard label="코스피" info={kospi} />
      <IndexCard label="코스닥" info={kosdaq} />
    </div>
  );
}
