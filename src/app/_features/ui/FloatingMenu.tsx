const carIcon = "/assets/5ac5ef0455f810c1f81c9783b314e7560b272ca1.svg";
const flasherIcon = "/assets/2c925ad7da94af03a26135a8af09afbdef349616.svg";
const camcorderIcon = "/assets/aae56630878079ef266e2e51313a82c05a222e18.svg";
const parkingIcon = "/assets/0a0bd21e80e86147989d7324a9edeab28c85f533.svg";
const group2Icon = "/assets/c1e8e69c1da0ccdb853b40044d786b6796108338.svg";
const group3Icon = "/assets/5ff9d4d6353423df6f86c946906294ff246a7a7e.svg";

interface QuickMenuItem {
  icon: string;
  label: string;
}

const QUICK_MENU_ITEMS: QuickMenuItem[] = [
  { icon: carIcon, label: "소통정보" },
  { icon: flasherIcon, label: "돌발상황" },
  { icon: camcorderIcon, label: "CCTV" },
  { icon: parkingIcon, label: "공영주차장" },
  { icon: group2Icon, label: "그룹2" },
  { icon: group3Icon, label: "그룹3" },
];

function QuickMenuButton({ item }: { item: QuickMenuItem }) {
  return (
    <button className="bg-white border-b border-[#e3e7ed] flex items-center overflow-hidden p-[18px] w-[92px]">
      <div className="flex flex-col gap-[12px] items-center w-[56px]">
        <img alt={item.label} className="size-[30px] overflow-hidden" src={item.icon} />
        <span className="text-[#141b2a] text-[16px] font-semibold leading-[16px] whitespace-nowrap">
          {item.label}
        </span>
      </div>
    </button>
  );
}

export default function FloatingMenu() {
  return (
    <div className="fixed right-[218px] top-[269px] z-50 w-[92px]">
      <div className="flex flex-col overflow-hidden rounded-[16px] shadow-[0px_6px_20px_0px_rgba(0,0,0,0.08)]">
        {QUICK_MENU_ITEMS.map((item) => (
          <QuickMenuButton key={item.label} item={item} />
        ))}
      </div>
    </div>
  );
}
