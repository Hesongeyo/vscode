import GNB from "./GNB";

const heroBg = "/assets/969fc5727714e95efc23a504470c283e4914c557.png";

export default function HeroSection() {
  return (
    <section className="relative h-[580px] w-full overflow-hidden shrink-0">
      <div className="absolute inset-0 pointer-events-none">
        <img
          alt=""
          className="absolute w-[141.03%] h-[191.6%] left-[-22.99%] top-[-45.78%] max-w-none"
          src={heroBg}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(0,6,33,0.8)] via-[rgba(0,6,33,0.1)] to-[rgba(0,6,33,0)]" />
      </div>
      <div className="relative z-10 w-full h-full flex flex-col">
        <GNB />
        <div className="max-w-[1440px] mx-auto w-full px-6 flex">
        <div className="flex flex-col gap-[20px] items-start text-white mt-[calc(170px-88px)] w-[487px]">
          <div className="text-[46px] font-bold leading-[58px]">
            <p>부산의 교통을</p>
            <p>더 안전하고 스마트하게</p>
          </div>
          <p className="text-[20px] font-medium leading-[24px]">
            실시간 교통정보와 첨단 ITS 기술을 지원합니다
          </p>
        </div>
        </div>
      </div>
    </section>
  );
}
