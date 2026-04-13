const footerLogo = "/assets/2b0a09c8c91b31ba5e2c2e45dc016f92671436c4.svg";
const footerVector = "/assets/947647d60ee63d80d85e5e5a1120007a04170e6f.svg";
const instagramIcon = "/assets/fab59c4d746d34db3a93ce2c3d245112d854c4b9.svg";
const twitterIcon = "/assets/eb41b75bd0cd742395cb3bea897b25d0a3445c86.svg";
const banner1 = "/assets/e70339d11fd2ace8bc84289d495801bffbce6fa1.png";
const image12 = "/assets/a34284baf4374475f8735c4dcea12ffa997062df.png";
const image10 = "/assets/1e3da0135b051d12a59e4898e0ebc1095dc265b2.png";
const image11 = "/assets/34181cd9678fce16ae6d84e715dc9d6a85d96a7b.png";
const image9 = "/assets/d4b0ebe53a5121160887e66807ed63178aa930ec.png";

const FOOTER_LINKS = ["개인정보처리방침", "이메일무단수집거부", "찾아오시는길"] as const;
const PARTNER_IMAGES = [banner1, image12, image10, image11, image9];

export default function SiteFooter() {
  return (
    <footer className="bg-white border-t border-[#e3e7ed] flex flex-col items-center w-full shrink-0">
      <div className="flex flex-col gap-[30px] items-start pb-[20px] pt-[40px] w-[1300px]">
        <div className="flex gap-[40px] items-start w-full">
          <div className="flex gap-[4px] items-center leading-none shrink-0">
            <div className="relative size-[40px]">
              <img alt="부산 교통정보 로고" className="block w-full h-full" src={footerLogo} />
              <img alt="" className="block w-full h-[23.335px] mix-blend-multiply" src={footerVector} />
            </div>
            <div className="flex flex-col gap-[2.667px] items-start text-[#141b2a] tracking-[-1.2px] w-[276px]">
              <p className="font-semibold text-[22.4px] leading-[22.4px]">부산광역시 교통정보서비스센터</p>
              <p className="font-normal text-[14px] leading-[14px]">BUSAN TRANSPOERATION INFORMATION CENTER</p>
            </div>
          </div>
          <div className="flex flex-1 gap-[40px] items-end justify-center">
            <div className="flex flex-1 flex-col gap-[2px]">
              <p className="font-normal text-[17px] leading-[1.5] text-[#141b2a] whitespace-nowrap">
                우편번호 16265 부산광역시 어디구 칠보로 1번길 20
              </p>
              <p className="font-bold text-[17px] leading-[1.5] text-[#141b2a]">
                전화 1688-2039　 팩스 031-234-1235
              </p>
              <p className="font-normal text-[17px] leading-[1.5] text-[#141b2a] whitespace-nowrap">
                Copyright The province of Gyeonggi, All rights reserved.
              </p>
            </div>
            <div className="flex gap-[8px] items-center shrink-0">
              <button className="border border-[#e3e7ed] flex items-center justify-center p-[8px] rounded-full">
                <img alt="Instagram" className="size-[24px]" src={instagramIcon} />
              </button>
              <button className="border border-[#e3e7ed] flex items-center justify-center p-[8px] rounded-full">
                <img alt="X (Twitter)" className="size-[24px]" src={twitterIcon} />
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-col w-full">
          <div className="border-t border-[#e3e7ed] flex items-start">
            {FOOTER_LINKS.map((link, i) => (
              <div key={link} className="border-t border-[#e3e7ed] flex flex-col items-center px-[16px] py-[14px]">
                <span className={`text-[18px] leading-[24px] text-[#141b2a] text-center whitespace-nowrap ${i === 0 ? "font-semibold" : "font-normal"}`}>
                  {link}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t border-[#e3e7ed] flex h-[72px] items-center pt-[16px]">
            <div className="flex flex-1 items-center justify-between h-full py-[3px]">
              {PARTNER_IMAGES.map((src, i) => (
                <img key={i} alt={`파트너 ${i + 1}`} className="h-full object-cover" src={src} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
