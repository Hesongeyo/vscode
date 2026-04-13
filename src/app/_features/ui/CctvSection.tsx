const arrowRightLg = "/assets/55a2864169c2f29bea51c3b428660e97dc376114.svg";
const prevIcon = "/assets/8dd9205e73514306b48d9f03f38ff1f41250c1b8.svg";
const nextIcon = "/assets/34381690c04ed6cd107cc019cdef609afeff55eb.svg";

const cctvImages = [
  "/assets/f7ea4e49fa9efacc2775bb515cd320aa2ed21768.png",
  "/assets/1dad5b17ccc214557a78641c58a662963de07d19.png",
  "/assets/5d43b5750378eacb73fe0b243e339d8bd9f89324.png",
  "/assets/8f67f4af57c3aa0dadf93984d035986369b59930.png",
];

function CctvCard({ src }: { src: string }) {
  return (
    <div className="flex flex-col items-start overflow-hidden shrink-0">
      <div className="h-[218px] overflow-hidden rounded-t-[8px] w-[360px]">
        <img alt="CCTV" className="w-full h-full object-cover" src={src} />
      </div>
      <div className="bg-white border-b border-l border-r border-[#e3e7ed] flex h-[56px] items-center justify-center rounded-b-[8px] w-full">
        <div className="flex gap-[5px] items-center">
          <span className="text-[16px] font-medium text-[#141b2a] text-center tracking-[-0.3px] whitespace-nowrap">
            위치보러가기
          </span>
          <img alt="→" className="size-[24px]" src={arrowRightLg} />
        </div>
      </div>
    </div>
  );
}

export default function CctvSection() {
  return (
    <section className="bg-[#f8f8f9] flex flex-col items-center justify-center py-[64px] w-full shrink-0">
      <div className="flex flex-col gap-[32px] h-[347px] w-full max-w-[1240px] mx-auto px-6">
        <div className="flex gap-[40px] items-start px-[8px]">
          <div className="flex flex-1 items-center">
            <p className="text-[#141b2a] text-[28px] font-bold leading-[32px] whitespace-nowrap">
              주요 교차로 CCTV를 확인해 보세요
            </p>
          </div>
          <div className="flex gap-[8px] items-center justify-end w-[104px]">
            <button className="bg-[#f8f8f9] border border-[#e3e7ed] flex flex-col items-center justify-center p-[16px] rounded-full size-[44px]">
              <img alt="이전" className="size-[16px] rotate-90" src={prevIcon} />
            </button>
            <button className="bg-white border border-[#e3e7ed] flex flex-col items-center justify-center rounded-full size-[44px]">
              <img alt="다음" className="size-[16px] -rotate-90" src={nextIcon} />
            </button>
          </div>
        </div>
        <div className="h-[274px] overflow-hidden w-full">
          <div className="flex gap-[30px] items-end">
            {cctvImages.map((src, i) => (
              <CctvCard key={i} src={src} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
