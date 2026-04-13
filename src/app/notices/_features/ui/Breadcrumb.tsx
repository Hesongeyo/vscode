const homeIcon = "/assets/919b04898f203dce4c6e88f6c982674c728146b1.svg";
const arrowRight = "/assets/6b76ebc6734e46021b7ac1a6f1475c8b42dac89b.svg";

interface BreadcrumbProps {
  items: string[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <div className="flex gap-[8px] items-center shrink-0">
      <img alt="홈" className="size-[16px] overflow-hidden" src={homeIcon} />
      {items.map((item, i) => (
        <div key={i} className="flex gap-[8px] items-center">
          <img alt=">" className="size-[16px]" src={arrowRight} />
          <span className="text-[16px] font-medium text-[#6c7689] leading-[20px] whitespace-nowrap">{item}</span>
        </div>
      ))}
    </div>
  );
}
