const logoGroup = "/assets/66514b270fc686699d7cdd67e858e670ce0fc26d.svg";
const logoVector = "/assets/d46c6cf98d68a798374b432330afbe90136d3726.svg";

const NAV_ITEMS = ["교통정보", "교통서비스 정보", "알림마당", "센터소개"] as const;

export default function GNB() {
  return (
    <nav className="w-full shadow-[0px_2px_4px_0px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-between max-w-[1440px] mx-auto px-6 py-[24px]">
      <div className="flex gap-[3.25px] h-[33px] items-center w-[259px]">
        <div className="relative size-[32.5px]">
          <img alt="부산 교통정보 로고" className="block w-full h-full" src={logoGroup} />
          <img alt="" className="block w-full h-[18.96px] mix-blend-multiply" src={logoVector} />
        </div>
        <div className="flex flex-col gap-[2.167px] items-start text-white tracking-[-0.975px] w-[224.25px]">
          <p className="font-semibold text-[18.2px] leading-[18.2px]">부산광역시 교통정보서비스센터</p>
          <p className="font-normal text-[11.375px] leading-[11.375px]">BUSAN TRANSPOERATION INFORMATION CENTER</p>
        </div>
      </div>
      <div className="flex items-center">
        {NAV_ITEMS.map((item) => (
          <button key={item} className="px-[42px] py-[5px] text-white text-[18px] font-medium leading-normal whitespace-nowrap">
            {item}
          </button>
        ))}
      </div>
      </div>
    </nav>
  );
}
