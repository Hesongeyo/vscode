const arrowRight = "/assets/2d44b90183ec05640333257600edb6ea039bfedb.svg";
const moreIcon = "/assets/e8b4844f8ca533fc3fd6e6ebf5522b1d31dceb38.svg";
const refreshIcon = "/assets/7a642a4b36a576bdbf37948e7ca83a99197719e4.svg";
const iconCongestionRed = "/assets/e7c951e42e13c9b93293baba1fb14a2c1a401d74.svg";
const polygonRed = "/assets/4eba5df8ba4f62b1e1dc592d723b63a607398c1d.svg";
const iconCongestionOrange = "/assets/784458091d603a91865cd81ecc84174f9a0c859d.svg";
const polygonOrange = "/assets/18e8ff916c479a4b021724b55b33c67194f90e59.svg";

type CongestionLevel = "정체" | "지체";

interface CongestionItem {
  level: CongestionLevel;
  road: string;
  from: string;
  to: string;
  speed: string;
  duration: string;
}

interface Top5Item {
  rank: number;
  from: string;
  to: string;
  speed: string;
}

const CONGESTION_ITEMS: CongestionItem[] = [
  { level: "정체", road: "천마로", from: "충무초교", to: "송도곡각지", speed: "13.25km/h", duration: "0시간 6분" },
  { level: "지체", road: "천마로", from: "충무초교", to: "송도곡각지", speed: "13.25km/h", duration: "0시간 6분" },
  { level: "지체", road: "천마로", from: "충무초교", to: "송도곡각지", speed: "13.25km/h", duration: "0시간 6분" },
  { level: "정체", road: "천마로", from: "충무초교", to: "송도곡각지", speed: "13.25km/h", duration: "0시간 6분" },
];

const TOP5_ITEMS: Top5Item[] = [
  { rank: 1, from: "부민사거리", to: "연안부두삼거리", speed: "11.48km/h" },
  { rank: 2, from: "부민사거리", to: "연안부두삼거리", speed: "11.48km/h" },
  { rank: 3, from: "부민사거리", to: "연안부두삼거리", speed: "11.48km/h" },
  { rank: 4, from: "부민사거리", to: "연안부두삼거리", speed: "11.48km/h" },
  { rank: 5, from: "부민사거리", to: "연안부두삼거리", speed: "11.48km/h" },
];

function CongestionIcon({ level }: { level: CongestionLevel }) {
  const isJungChe = level === "정체";
  return (
    <div className="relative h-[50px] w-[58px] shrink-0">
      <img alt="" className="absolute inset-0 w-full h-full" src={isJungChe ? iconCongestionRed : iconCongestionOrange} />
      <div className="absolute inset-0 flex items-center justify-center">
        <img alt="" className="w-[48px] h-[48px] opacity-80" src={isJungChe ? polygonRed : polygonOrange} />
      </div>
      <span className="absolute inset-0 flex items-center justify-center text-white text-[16px] font-bold leading-[24px]">
        {level}
      </span>
    </div>
  );
}

function CongestionRow({ item }: { item: CongestionItem }) {
  return (
    <div className="flex items-center justify-between py-[26px] border-b border-[#e3e7ed]">
      <div className="flex gap-[16px] items-center">
        <CongestionIcon level={item.level} />
        <div className="flex flex-col gap-[4px]">
          <p className="text-[20px] font-medium text-[#141b2a] leading-[24px] whitespace-nowrap">{item.road}</p>
          <div className="flex gap-[2px] items-center">
            <span className="text-[18px] font-medium text-[#6c7689] leading-[18px] whitespace-nowrap">{item.from}</span>
            <img alt="→" className="size-[20px]" src={arrowRight} />
            <span className="text-[18px] font-medium text-[#6c7689] leading-[18px] whitespace-nowrap">{item.to}</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-[10px] items-end w-[160px]">
        <div className="flex gap-[16px] items-center">
          <span className="text-[16px] font-medium text-[#30394b] leading-[18px]">평균속도</span>
          <span className="text-[16px] font-medium text-[#30394b] leading-[18px]">{item.speed}</span>
        </div>
        <div className="flex gap-[16px] items-center">
          <span className="text-[16px] font-medium text-[#30394b] leading-[18px]">소요시간</span>
          <span className="text-[16px] font-medium text-[#30394b] leading-[18px]">{item.duration}</span>
        </div>
      </div>
    </div>
  );
}

function Top5Row({ item }: { item: Top5Item }) {
  const isTop3 = item.rank <= 3;
  return (
    <div className="bg-white flex flex-1 flex-col justify-center px-[17px] py-[20px] rounded-[8px] w-full">
      <div className="flex items-center justify-between">
        <div className="flex gap-[10px] items-center">
          <span className={`text-[20px] font-bold leading-[18px] ${isTop3 ? "text-[#2261c2]" : "text-[#4d576a]"}`}>
            {item.rank}
          </span>
          <div className="flex gap-[2px] items-center">
            <span className="text-[18px] font-medium text-[#141b2a] leading-[18px] whitespace-nowrap">{item.from}</span>
            <img alt="→" className="size-[20px]" src={arrowRight} />
            <span className="text-[18px] font-medium text-[#141b2a] leading-[18px] whitespace-nowrap">{item.to}</span>
          </div>
        </div>
        <div className="flex gap-[6px] items-center">
          <span className="text-[16px] font-normal text-[#30394b] leading-normal">평균속도</span>
          <span className="text-[16px] font-normal text-[#30394b] leading-normal">{item.speed}</span>
        </div>
      </div>
    </div>
  );
}

export default function CongestionSection() {
  return (
    <section className="flex flex-col items-center py-[64px] w-full shrink-0">
      <div className="flex gap-[20px] h-[508px] items-center w-full max-w-[1440px] mx-auto px-6">
        <div className="flex flex-1 h-full">
          <div className="border border-[#e3e7ed] flex flex-1 flex-col h-full px-[30px] py-[36px] rounded-[16px] gap-[16px]">
            <div className="flex items-center justify-between px-[8px] shrink-0">
              <p className="text-[#141b2a] text-[28px] font-bold leading-[32px] whitespace-nowrap">지체/정체 구간 정보</p>
              <div className="flex gap-[4px] items-center">
                <span className="text-[#6c7689] text-[16px] font-semibold leading-[20px]">더보기</span>
                <img alt="더보기" className="size-[20px]" src={moreIcon} />
              </div>
            </div>
            <div className="flex flex-col overflow-hidden">
              {CONGESTION_ITEMS.map((item, i) => (
                <CongestionRow key={i} item={item} />
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-1 h-full">
          <div className="bg-[#f3f6f9] flex flex-1 flex-col gap-[40px] h-full overflow-hidden p-[36px] rounded-[24px]">
            <div className="flex items-center justify-between px-[8px] shrink-0">
              <p className="text-[26px] font-bold leading-[32px] text-[#141b2a]">
                실시간 정체구간 <span className="text-[#2261c2]">TOP5</span>
              </p>
              <div className="flex gap-[4px] items-center">
                <span className="text-[#6c7689] text-[14px] font-semibold leading-[16px]">새로고침</span>
                <img alt="새로고침" className="size-[20px]" src={refreshIcon} />
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-[14px]">
              {TOP5_ITEMS.map((item) => (
                <Top5Row key={item.rank} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
