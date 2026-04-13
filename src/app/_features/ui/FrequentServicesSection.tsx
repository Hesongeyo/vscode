const busIcon = "/assets/0c8ef1acd7adcff204dacb02b202d393e430af2a.svg";
const floodIcon = "/assets/040d14426658edade078bfc0f883d04951b8bc28.svg";
const subwayIcon = "/assets/48e427462c94fb8cb7e050e2560df362dec73a4c.svg";
const autoIcon = "/assets/9a8982281d382e6baf956a80236e9a03232538ca.svg";

interface ServiceItem {
  title: string;
  description: string[];
  icon: string;
  isHighlighted?: boolean;
}

const SERVICES: ServiceItem[] = [
  {
    title: "버스정보",
    description: ["부산시의 버스 노선과 실시간 ", "버스 도착정보를 확인하세요.  "],
    icon: busIcon,
  },
  {
    title: "침수 정보 ",
    description: ["부산시의 침수, 지진, 땅꺼짐 등 위험지도", "및 생활 안전 정보를 제공하고 있어요."],
    icon: floodIcon,
    isHighlighted: true,
  },
  {
    title: "지하철 정보",
    description: ["부산시의 지하철 노선도를", "한눈에 확인할 수 있어요."],
    icon: subwayIcon,
  },
  {
    title: "자율주행버스",
    description: ["부산시에서 운행하고 있는 ", "자율주행버스를 체험해 보세요."],
    icon: autoIcon,
  },
];

function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <div className="flex flex-col flex-1 justify-between py-[20px] h-[223.5px]">
      <div className="flex items-center justify-between w-full">
        <p className={`text-[24px] font-semibold leading-[18px] ${service.isHighlighted ? "text-[#2261c2]" : "text-[#141b2a]"}`}>
          {service.title}
        </p>
        <img alt={service.title} className="size-[45px]" src={service.icon} />
      </div>
      <div className="text-[16px] font-medium text-[#4d576a] leading-[24px]">
        {service.description.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
    </div>
  );
}

export default function FrequentServicesSection() {
  return (
    <div className="flex flex-col flex-1 gap-[40px] h-[521px]">
      <div className="flex items-center px-[8px] shrink-0 w-full">
        <p className="text-[#141b2a] text-[28px] font-bold leading-normal whitespace-nowrap">자주찾는 서비스</p>
      </div>
      <div className="flex flex-col flex-1">
        <div className="flex flex-1 items-center">
          <ServiceCard service={SERVICES[0]} />
          <div className="flex items-center h-full px-[20px]">
            <div className="bg-[#e3e7ed] h-full w-px" />
          </div>
          <ServiceCard service={SERVICES[1]} />
        </div>
        <div className="bg-[#e3e7ed] h-px w-full shrink-0" />
        <div className="flex flex-1 items-center">
          <ServiceCard service={SERVICES[2]} />
          <div className="flex items-center h-full px-[20px]">
            <div className="bg-[#e3e7ed] h-full w-px" />
          </div>
          <ServiceCard service={SERVICES[3]} />
        </div>
      </div>
    </div>
  );
}
