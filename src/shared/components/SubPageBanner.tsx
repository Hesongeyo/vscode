const bannerBg = "/assets/9e86640a20a2788ce0ea8b5c7b1fbd370348f59d.png";

interface SubPageBannerProps {
  title: string;
}

export default function SubPageBanner({ title }: SubPageBannerProps) {
  return (
    <div className="relative h-[160px] overflow-hidden w-full shrink-0">
      <div className="absolute inset-0 pointer-events-none">
        <img
          alt=""
          className="absolute w-[123.64%] h-[509.28%] left-[-11.84%] top-[-311.78%] max-w-none"
          src={bannerBg}
        />
        <div className="absolute inset-0 bg-[rgba(47,47,47,0.76)]" />
      </div>
      <div className="relative flex items-center justify-center w-full h-full">
        <p className="text-white text-[36px] font-semibold leading-[40px] text-center">{title}</p>
      </div>
    </div>
  );
}
