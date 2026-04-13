const refreshIcon = "/assets/7a642a4b36a576bdbf37948e7ca83a99197719e4.svg";

type IncidentType = "고장" | "사고" | "기타" | "작업";

interface Incident {
  type: IncidentType;
  message: string;
}

const INCIDENT_COLOR: Record<IncidentType, string> = {
  고장: "bg-[#0086cd]",
  사고: "bg-[#d42686]",
  기타: "bg-[#969fb0]",
  작업: "bg-[#2261c2]",
};

const INCIDENTS: Incident[] = [
  { type: "고장", message: "<광안대교> 남천동 방향, 현수교 지난 지점 1차로, 승용차 고장 뒤로 정체" },
  { type: "사고", message: "<남향대교> 송도 방향, 천마터널 방면 진출로, 승용차 2대 추돌, 뒤로 정체" },
  { type: "기타", message: "<남향대교> 송도 방향, 천마터널 방면 진출로, 승용차 2대 추돌, 뒤로 정체" },
  { type: "기타", message: "<남향대교> 송도 방향, 천마터널 방면 진출로, 승용차 2대 추돌, 뒤로 정체" },
  { type: "작업", message: "<남향대교> 송도 방향, 천마터널 방면 진출로, 승용차 2대 추돌, 뒤로 정체" },
];

function IncidentBadge({ type }: { type: IncidentType }) {
  return (
    <div className={`${INCIDENT_COLOR[type]} h-[28px] rounded-[20px] shrink-0 w-[58px] flex items-center justify-center`}>
      <span className="text-white text-[16px] font-medium leading-[24px]">{type}</span>
    </div>
  );
}

function IncidentRow({ incident }: { incident: Incident }) {
  return (
    <div className="flex items-center gap-[8px] py-[26px] border-b border-[#e3e7ed] w-full">
      <IncidentBadge type={incident.type} />
      <p className="flex-1 text-[#141b2a] text-[20px] font-medium leading-[24px] overflow-hidden text-ellipsis whitespace-nowrap">
        {incident.message}
      </p>
    </div>
  );
}

export default function IncidentSection() {
  return (
    <div className="flex flex-col flex-1 gap-[40px] h-[521px]">
      <div className="flex items-center justify-between px-[8px] shrink-0 w-full">
        <p className="text-[#141b2a] text-[28px] font-bold leading-normal whitespace-nowrap">
          부산광역시의 실시간 돌발정보에요
        </p>
        <div className="flex gap-[4px] items-center">
          <span className="text-[#6c7689] text-[14px] font-semibold leading-[16px]">새로고침</span>
          <img alt="새로고침" className="size-[20px]" src={refreshIcon} />
        </div>
      </div>
      <div className="bg-white flex-1 p-[30px] rounded-[16px] shadow-[0px_0px_20px_0px_rgba(0,0,0,0.06)] overflow-hidden">
        <div className="flex flex-col overflow-hidden">
          {INCIDENTS.map((incident, i) => (
            <IncidentRow key={i} incident={incident} />
          ))}
        </div>
      </div>
    </div>
  );
}
