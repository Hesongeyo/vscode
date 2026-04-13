import SiteGNB from "@/shared/components/SiteGNB";
import SiteFooter from "@/shared/components/SiteFooter";
import SubPageBanner from "@/shared/components/SubPageBanner";
import LNB from "@/shared/components/LNB";
import Breadcrumb from "@/app/notices/_features/ui/Breadcrumb";
import NoticeDetail from "./NoticeDetail";

const LNB_SECTION = {
  title: "알림마당",
  items: [
    { label: "돌발정보" },
    { label: "공지사항", active: true },
    { label: "트위터" },
  ],
};

export default function NoticeDetailPageView() {
  return (
    <main className="flex flex-col items-center min-h-screen bg-white">
      <SiteGNB activeItem="알림마당" />
      <SubPageBanner title="공지사항" />
      <div className="flex gap-[50px] items-start pb-[40px] pt-[20px] w-[1300px]">
        <LNB section={LNB_SECTION} />
        <div className="flex flex-1 flex-col items-center">
          <div className="flex flex-col w-full">
            <div className="flex gap-[10px] h-[80px] items-center overflow-hidden shrink-0 w-full">
              <p className="text-[28px] font-semibold text-[#141b2a] text-center leading-[32px] whitespace-nowrap">공지사항</p>
              <div className="flex flex-1 items-center justify-end">
                <Breadcrumb items={["알림마당", "공지사항"]} />
              </div>
            </div>
            <NoticeDetail />
          </div>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
