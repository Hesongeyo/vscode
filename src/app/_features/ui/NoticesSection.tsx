import Link from "next/link";

const moreIcon = "/assets/e8b4844f8ca533fc3fd6e6ebf5522b1d31dceb38.svg";

interface Notice {
  title: string;
  excerpt: string;
  date: string;
  isHighlighted?: boolean;
}

const NOTICES: Notice[] = [
  {
    title: "홈페이지 일부지역 영상표출 서비스 일시 중지 알림",
    excerpt: "센터 내부 사정으로 인해 홈페이지 영상표출 서비스가 일시 중단될수 있으니 양해해 주시기 바랍니다. ㅇ일시 : 2025.09.30(화). 14:50 ~ 24:00",
    date: "2025-11-07",
  },
  {
    title: "교통통제 알림(남향대교, 2025.08.07 (주간) 09:30 ~14:00 , (야간) 22:00~24:00)",
    excerpt: "센터 내부 사정으로 인해 홈페이지 영상표출 서비스가 일시 중단될수 있으니 양해해 주시기 바랍니다. ㅇ일시 : 2025.09.30(화). 14:50 ~ 24:00",
    date: "2025-11-07",
    isHighlighted: true,
  },
  {
    title: "부산광역시 교통정보서비스 센터 기간제근로자 채용 최종 합격자 공고",
    excerpt: "센터 내부 사정으로 인해 홈페이지 영상표출 서비스가 일시 중단될수 있으니 양해해 주시기 바랍니다. ㅇ일시 : 2025.09.30(화). 14:50 ~ 24:00",
    date: "2025-11-07",
  },
  {
    title: "CCTV 모니터링 일부 작업 안내",
    excerpt: "센터 내부 사정으로 인해 홈페이지 영상표출 서비스가 일시 중단될수 있으니 양해해 주시기 바랍니다. ㅇ일시 : 2025.09.30(화). 14:50 ~ 24:00",
    date: "2025-11-07",
  },
];

function NoticeCard({ notice }: { notice: Notice }) {
  return (
    <Link
      href="/notices"
      className={`flex flex-col flex-1 justify-between h-[188px] p-[30px] rounded-[24px] overflow-hidden border cursor-pointer hover:shadow-md transition-shadow ${
        notice.isHighlighted
          ? "border-[#2261c2] shadow-[0px_6px_12px_0px_rgba(64,36,221,0.06)]"
          : "border-[#e3e7ed]"
      } bg-white`}
    >
      <div className="flex flex-col gap-[12px]">
        <p
          className={`text-[20px] font-semibold leading-[24px] h-[24px] overflow-hidden text-ellipsis whitespace-nowrap ${
            notice.isHighlighted ? "text-[#2261c2]" : "text-[#141b2a]"
          }`}
        >
          {notice.title}
        </p>
        <p className="text-[16px] font-normal text-[#30394b] leading-[24px] overflow-hidden text-ellipsis">
          {notice.excerpt}
        </p>
      </div>
      <p className="text-[16px] font-normal text-[#6c7689] leading-[24px] whitespace-nowrap">{notice.date}</p>
    </Link>
  );
}

export default function NoticesSection() {
  return (
    <section className="bg-[#f8f8f9] flex flex-col items-center justify-center py-[64px] w-full shrink-0">
      <div className="flex flex-col gap-[40px] w-full max-w-[1240px] mx-auto px-6">
        <div className="flex items-center justify-between px-[8px]">
          <p className="text-[#141b2a] text-[28px] font-bold leading-normal whitespace-nowrap">새로운 공지를 확인하세요</p>
          <Link href="/notices" className="flex gap-[4px] items-center hover:opacity-70 transition-opacity">
            <span className="text-[#6c7689] text-[16px] font-semibold leading-[20px]">더보기</span>
            <img alt="더보기" className="size-[20px]" src={moreIcon} />
          </Link>
        </div>
        <div className="flex flex-col gap-[20px]">
          <div className="flex gap-[20px]">
            <NoticeCard notice={NOTICES[0]} />
            <NoticeCard notice={NOTICES[1]} />
          </div>
          <div className="flex gap-[20px]">
            <NoticeCard notice={NOTICES[2]} />
            <NoticeCard notice={NOTICES[3]} />
          </div>
        </div>
      </div>
    </section>
  );
}
