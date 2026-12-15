interface VitrineLogoProps {
  size?: number;
  className?: string;
}

const SCHOOL_LOGO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_9b8qqt9b8qqt9b8q_ec13684b.png`;

export function VitrineLogo({ size = 36, className = '' }: VitrineLogoProps) {
  return (
    <img
      src={SCHOOL_LOGO_SRC}
      alt="لوگوی مجتمع آموزشی-فرهنگی دانشگاه علوم پزشکی شیراز"
      width={size}
      height={size}
      draggable={false}
      decoding="async"
      className={`object-contain select-none ${className}`}
    />
  );
}
