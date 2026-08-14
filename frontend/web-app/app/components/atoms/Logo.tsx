import Img from "./Img";

interface LogoProps {
  src?: string;
  size?: number;
  className?: string;
}

export default function Logo({ 
  src = "/images/logoGreen.svg", 
  size = 64, 
  className = "" 
}: LogoProps) {
  return (
    <Img
      img={src}
      alt="Resident Logo"
      width={size}
      height={size}
      classDiv={`flex justify-center ${className}`}
    />
  );
}
