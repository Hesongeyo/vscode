import Link from "next/link";

const searchIcon = "/assets/2f4128d41052f80c7a36ec599f9db973420edeab.svg";
const arrowDownIcon = "/assets/6b171ad4a4632bb4d50c8b65e1f329b366f0d437.svg";
const paginationChevron = "/assets/bf18ce3c5dfd8a1e31677dfe50333f6a9ddac7ae.svg";

interface NoticeRow {
  id: number;
  title: string;
  author: string;
  date: string;
  views: number;
}

const NOTICES: NoticeRow[] = [
  { id: 25, title: "홈페이지 일부지역 영상표출 서비스 일시 중지 알림", author: "부신교통정보서비스센터", date: "2025-11-07", views: 2000 },
  { id: 26, title: "홈페이지 일부지역 영상표출 서비스 일시 중지 알림", author: "교통정보서비스센터", date: "2025-11-07", views: 2000 },
  { id: 27, title: "교통통제 알림(남항대교, 2025.08.07 (주간) 09:30~14:00, (야간) 22:00 ~ 24:00)", author: "부신교통정보서비스센터", date: "2025-11-07", views: 2000 },
  { id: 28, title: "부산광역시 교통정보서비스센터 기간제근로자 채용 서류전형 합격자 및 면접일정 공고", author: "부신교통정보서비스센터", date: "2025-11-07", views: 2000 },
  { id: 29, title: "홈페이지 일부지역 영상표출 서비스 일시 중지 알림", author: "부신교통정보서비스센터", date: "2025-11-07", views: 2000 },
  { id: 30, title: "홈페이지 일부지역 영상표출 서비스 일시 중지 알림", author: "부신교통정보서비스센터", date: "2025-11-07", views: 2000 },
  { id: 31, title: "홈페이지 일부지역 영상표출 서비스 일시 중지 알림", author: "부신교통정보서비스센터", date: "2025-11-07", views: 2000 },
  { id: 32, title: "홈페이지 일부지역 영상표출 서비스 일시 중지 알림", author: "부신교통정보서비스센터", date: "2025-11-07", views: 2000 },
];

const PAGES = [1, 2, 3, 4, 5] as const;
const ACTIVE_PAGE = 4;

function SearchBar() {
  return (
    <div className="bg-[#f8f8f9] border border-[#e3e7ed] flex flex-col h-[84px] items-end justify-center overflow-hidden px-[100px] py-[20px] rounded-[12px] shrink-0 w-full">
      <div className="flex gap-[16px] items-center justify-end w-full">
        <div className="bg-white border border-[#e3e7ed] flex flex-col items-start overflow-hidden px-[16px] py-[12px] rounded-[4px] shrink-0 w-[140px]">
          <div className="flex gap-[8px] items-center justify-center w-full">
            <span className="flex-1 text-[16px] font-normal text-[#6c7689] leading-[20px]">전체</span>
            <img alt="드롭다운" className="size-[16px] rotate-180" src={arrowDownIcon} />
          </div>
        </div>
        <div className="bg-white border border-[#e3e7ed] flex flex-1 flex-col items-start overflow-hidden px-[16px] py-[12px] rounded-[4px]">
          <div className="flex items-center justify-between w-full">
            <span className="flex-1 text-[16px] font-normal text-[#969fb0] leading-[20px]">검색어를 입력해 주세요.</span>
            <img alt="검색" className="size-[20px]" src={searchIcon} />
          </div>
        </div>
      </div>
    </div>
  );
}

function TableHeader() {
  return (
    <div className="bg-[#2261c2] h-[2px] w-full shrink-0" />
  );
}

function TableColumns() {
  return (
    <div className="flex items-center w-full">
      <div className="bg-[#f8f8f9] border-b border-[#e3e7ed] flex flex-col items-center justify-center py-[15px] shrink-0 w-[80px]">
        <span className="text-[14px] text-[#141b2a] text-center leading-[20px] whitespace-nowrap">번호</span>
      </div>
      <div className="bg-[#f8f8f9] border-b border-[#e3e7ed] flex flex-col items-center justify-center py-[15px] shrink-0 w-[570px]">
        <span className="text-[14px] text-[#141b2a] text-center leading-[20px] whitespace-nowrap">제목</span>
      </div>
      <div className="bg-[#f8f8f9] border-b border-[#e3e7ed] flex flex-col items-center justify-center py-[15px] shrink-0 w-[160px]">
        <span className="text-[14px] text-[#141b2a] text-center leading-[20px] whitespace-nowrap">작성자</span>
      </div>
      <div className="bg-[#f8f8f9] border-b border-[#e3e7ed] flex flex-col items-center justify-center py-[15px] shrink-0 w-[140px]">
        <span className="text-[14px] text-[#141b2a] text-center leading-[20px] whitespace-nowrap">작성일</span>
      </div>
      <div className="bg-[#f8f8f9] border-b border-[#e3e7ed] flex flex-col items-center justify-center py-[15px] shrink-0 w-[80px]">
        <span className="text-[14px] text-[#141b2a] text-center leading-[20px] whitespace-nowrap">조회수</span>
      </div>
    </div>
  );
}

function TableRow({ notice }: { notice: NoticeRow }) {
  return (
    <Link href={`/notices/${notice.id}`} className="flex items-center w-full cursor-pointer hover:bg-[#f0f4fb] transition-colors">
      <div className="bg-transparent border-b border-[#e3e7ed] flex flex-col items-center justify-center px-[10px] py-[15px] shrink-0 w-[80px]">
        <span className="text-[14px] font-medium text-[#2261c2] text-center leading-[20px] w-full overflow-hidden text-ellipsis whitespace-nowrap">{notice.id}</span>
      </div>
      <div className="bg-transparent border-b border-[#e3e7ed] flex flex-col items-center justify-center px-[10px] py-[15px] shrink-0 w-[570px]">
        <span className="text-[14px] font-normal text-[#141b2a] leading-[20px] w-full overflow-hidden text-ellipsis whitespace-nowrap">{notice.title}</span>
      </div>
      <div className="bg-transparent border-b border-[#e3e7ed] flex flex-col items-center justify-center px-[10px] py-[15px] shrink-0 w-[160px]">
        <span className="text-[14px] font-normal text-[#141b2a] text-center leading-[20px] w-full overflow-hidden text-ellipsis whitespace-nowrap">{notice.author}</span>
      </div>
      <div className="bg-transparent border-b border-[#e3e7ed] flex flex-col items-center justify-center px-[10px] py-[15px] shrink-0 w-[140px]">
        <span className="text-[14px] font-normal text-[#141b2a] text-center leading-[20px] w-full overflow-hidden text-ellipsis whitespace-nowrap">{notice.date}</span>
      </div>
      <div className="bg-transparent border-b border-[#e3e7ed] flex flex-col items-center justify-center px-[10px] py-[15px] shrink-0 w-[80px]">
        <span className="text-[14px] font-normal text-[#141b2a] text-center leading-[20px] w-full overflow-hidden text-ellipsis whitespace-nowrap">{notice.views}</span>
      </div>
    </Link>
  );
}

function Pagination() {
  return (
    <div className="flex gap-[16px] items-center shrink-0">
      <div className="flex gap-[4px] items-center">
        <button className="bg-white border border-[#e3e7ed] flex items-center justify-center rounded-[4px] size-[32px]">
          <img alt="처음" className="size-[12px] -rotate-90" src={paginationChevron} />
        </button>
        <button className="bg-white border border-[#e3e7ed] flex items-center justify-center rounded-[4px] size-[32px]">
          <img alt="이전" className="size-[11px] rotate-90" src={paginationChevron} />
        </button>
      </div>
      <div className="flex items-center">
        {PAGES.map((page) => (
          <div key={page} className="flex flex-col items-center justify-center size-[32px]">
            <span className={`text-[14px] font-normal text-center leading-[20px] ${page === ACTIVE_PAGE ? "text-[#2261c2]" : "text-[#6c7689]"}`}>
              {page}
            </span>
          </div>
        ))}
      </div>
      <div className="flex gap-[4px] items-center">
        <button className="bg-white border border-[#e3e7ed] flex items-center justify-center rounded-[4px] size-[32px]">
          <img alt="다음" className="size-[11px] -rotate-90" src={paginationChevron} />
        </button>
        <button className="bg-white border border-[#e3e7ed] flex items-center justify-center rounded-[4px] size-[32px]">
          <img alt="마지막" className="size-[12px] rotate-90" src={paginationChevron} />
        </button>
      </div>
    </div>
  );
}

export default function NoticesTable() {
  return (
    <div className="flex flex-col gap-[50px] items-center w-full">
      <div className="flex flex-col w-full">
        <div className="flex flex-col pb-[30px] w-full">
          <SearchBar />
        </div>
        <div className="flex flex-col w-full">
          <TableHeader />
          <div className="flex flex-col w-full">
            <TableColumns />
            {NOTICES.map((notice) => (
              <TableRow key={notice.id} notice={notice} />
            ))}
          </div>
        </div>
      </div>
      <Pagination />
    </div>
  );
}
