interface LNBSection {
  title: string;
  items: { label: string; active?: boolean }[];
}

interface LNBProps {
  section: LNBSection;
}

export default function LNB({ section }: LNBProps) {
  return (
    <aside className="bg-white flex flex-col self-stretch shrink-0 w-[230px]">
      <div className="border-b border-[#4d576a] flex items-center overflow-hidden px-[16px] py-[32px] w-full">
        <p className="text-[24px] font-semibold text-[#141b2a] leading-[26px] whitespace-nowrap">{section.title}</p>
      </div>
      <div className="flex flex-col w-full">
        {section.items.map((item) => (
          <button
            key={item.label}
            className="border-b border-[#e3e7ed] flex flex-col items-start overflow-hidden px-[16px] py-[18px] w-full text-left"
          >
            <span className={`text-[16px] font-medium leading-[18px] ${item.active ? "text-[#2261c2]" : "text-[#141b2a]"}`}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </aside>
  );
}
