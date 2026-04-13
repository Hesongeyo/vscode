const arrowUpIcon = "/assets/f816b0876b7d112f481ae51cddfb7c390f26c493.svg";

interface NoticeDetailData {
  title: string;
  author: string;
  date: string;
  views: number;
  attachment: string;
  body: string[];
  prevTitle: string;
  nextTitle: string;
}

const NOTICE_DATA: NoticeDetailData = {
  title: "홈페이지 일부지역 영상표출 서비스 일시 중지 알림",
  author: "부신교통정보서비스센터",
  date: "2025-11-07",
  views: 2000,
  attachment: "2026",
  body: [
    "금일 센터시스템 점검으로인해 아래 지점 홈페이지 영상표출 서비스가 일시 중단되오니 양해해 주시기 바랍니다.",
    "ㅇ일시 : 2025.11.07(금). 10:45 ~ 16:00",
    "ㅇ지점 : 7개지점(남문구, 하마정, 연산교차로, 교대사거리, 양정, 송공삼거리, 경찰청)",
  ],
  prevTitle: "교통통제 알림(남항대교, 2025.08.07 (주간) 09:30-14:00, (야간) 22:00 ~ 24:00)",
  nextTitle: "홈페이지 일부지역 영상표출 서비스 일시 중지 알림",
};

function MetaRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center w-full">
      <div className="bg-[#f8f8f9] border-b border-[#e3e7ed] flex flex-col items-center justify-center py-[11px] shrink-0 w-[110px]">
        <span className="text-[14px] font-normal text-[#141b2a] text-center leading-[18px] w-full overflow-hidden text-ellipsis whitespace-nowrap">{label}</span>
      </div>
      <div className="bg-white border-b border-[#e3e7ed] flex flex-1 flex-col items-center justify-center px-[10px] py-[11px]">
        {children}
      </div>
    </div>
  );
}

function NavRow({ direction, title }: { direction: "이전글" | "다음글"; title: string }) {
  const isUp = direction === "이전글";
  return (
    <div className="flex h-[40px] items-center w-full">
      <div className="bg-white border-b border-[#e3e7ed] flex flex-col items-center justify-center h-full shrink-0 w-[110px]">
        <div className="flex gap-[10px] items-center">
          <img
            alt={direction}
            className={`size-[16px] ${isUp ? "" : "rotate-180"}`}
            src={arrowUpIcon}
          />
          <span className="text-[14px] font-normal text-[#141b2a] text-center whitespace-nowrap">{direction}</span>
        </div>
      </div>
      <div className="bg-white border-b border-[#e3e7ed] flex flex-1 flex-col items-center justify-center h-full px-[10px]">
        <span className="text-[14px] font-normal text-[#141b2a] leading-[18px] w-full overflow-hidden text-ellipsis whitespace-nowrap">{title}</span>
      </div>
    </div>
  );
}

export default function NoticeDetail() {
  const data = NOTICE_DATA;

  return (
    <div className="flex flex-col items-center gap-[20px] w-full">
      <div className="bg-[#2261c2] h-[2px] w-full shrink-0" />
      <div className="flex flex-col w-full">
        <MetaRow label="제목">
          <span className="text-[14px] font-normal text-[#141b2a] leading-[18px] w-full overflow-hidden text-ellipsis whitespace-nowrap">
            {data.title}
          </span>
        </MetaRow>
        <div className="flex items-center w-full">
          <div className="flex flex-1 items-center">
            <div className="bg-[#f8f8f9] border-b border-[#e3e7ed] flex flex-col items-center justify-center py-[11px] shrink-0 w-[110px]">
              <span className="text-[14px] font-normal text-[#141b2a] text-center leading-[18px] w-full overflow-hidden text-ellipsis whitespace-nowrap">작성자</span>
            </div>
            <div className="bg-white border-b border-[#e3e7ed] flex flex-1 flex-col items-center justify-center px-[10px] py-[11px]">
              <span className="text-[14px] font-normal text-[#141b2a] leading-[18px] w-full overflow-hidden text-ellipsis whitespace-nowrap">{data.author}</span>
            </div>
          </div>
          <div className="flex items-center w-[260px]">
            <div className="bg-[#f8f8f9] border-b border-[#e3e7ed] flex flex-col items-center justify-center py-[11px] shrink-0 w-[110px]">
              <span className="text-[14px] font-normal text-[#141b2a] text-center leading-[18px] w-full overflow-hidden text-ellipsis whitespace-nowrap">작성일</span>
            </div>
            <div className="bg-white border-b border-[#e3e7ed] flex flex-1 flex-col items-center justify-center px-[10px] py-[11px]">
              <span className="text-[14px] font-normal text-[#141b2a] leading-[18px] w-full overflow-hidden text-ellipsis whitespace-nowrap">{data.date}</span>
            </div>
          </div>
          <div className="flex items-center w-[260px]">
            <div className="bg-[#f8f8f9] border-b border-[#e3e7ed] flex flex-col items-center justify-center py-[11px] shrink-0 w-[110px]">
              <span className="text-[14px] font-normal text-[#141b2a] text-center leading-[18px] w-full overflow-hidden text-ellipsis whitespace-nowrap">조회수</span>
            </div>
            <div className="bg-white border-b border-[#e3e7ed] flex flex-1 flex-col items-center justify-center px-[10px] py-[11px]">
              <span className="text-[14px] font-normal text-[#141b2a] leading-[18px] w-full overflow-hidden text-ellipsis whitespace-nowrap">{data.views}</span>
            </div>
          </div>
        </div>
        <MetaRow label="첨부파일">
          <span className="text-[14px] font-normal text-[#141b2a] leading-[18px] w-full overflow-hidden text-ellipsis whitespace-nowrap">{data.attachment}</span>
        </MetaRow>
      </div>
      <div className="bg-white border-b border-[#e3e7ed] flex flex-col items-start p-[24px] w-full">
        <div className="text-[14px] font-normal text-[#141b2a] leading-[18px] overflow-hidden w-full">
          {data.body.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-[20px] items-center w-full">
        <div className="flex flex-col w-full">
          <NavRow direction="이전글" title={data.prevTitle} />
          <NavRow direction="다음글" title={data.nextTitle} />
        </div>
        <button className="bg-white border border-[#e3e7ed] flex flex-col items-center justify-center py-[14px] rounded-[4px] w-[140px]">
          <span className="text-[14px] font-normal text-[#141b2a] text-center leading-[16px] w-full overflow-hidden text-ellipsis whitespace-nowrap">
            목록
          </span>
        </button>
      </div>
    </div>
  );
}
