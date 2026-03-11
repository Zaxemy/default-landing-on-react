import { TypeAnimation } from "react-type-animation";
import heroImage from "../images/png-klev-club-lhbo-p-skala-dzhonson-png-1.svg";

const Hero = () => {
  return (
    <div id="about" className="w-full bg-white py-10">
      <div className="h-[600px] box-border max-w-[1250px] mx-auto px-[15px] flex flex-col md:flex-row items-center justify-between gap-10 md:gap-6">
        <div className="font-main text-3xl sm:text-4xl lg:text-5xl space-y-7 text-center md:text-left max-w-[600px]">
          <div>
            <TypeAnimation
              sequence={["Hello! My name is"]}
              speed={50}
              wrapper="div"
              repeat={0}
              cursor={false}
            />
            <TypeAnimation
              sequence={[1000, "Dobrenko Denis.\n"]}
              speed={50}
              wrapper="div"
              repeat={0}
              cursor={false}
            />
          </div>

          <div>
            <TypeAnimation
              sequence={[2000, "I can do some great"]}
              speed={50}
              wrapper="div"
              repeat={0}
              cursor={false}
            />
            <TypeAnimation
              sequence={[3100, "things for you."]}
              speed={50}
              wrapper="div"
              repeat={0}
              cursor={false}
            />
          </div>
        </div>

        <div className="w-full max-w-[320px] sm:max-w-[380px] md:max-w-[460px] lg:max-w-[525px] mx-auto md:mx-0">
          <img
            className="w-full h-auto object-contain"
            src={heroImage}
            alt="Scala Jonson"
          />
        </div>
        
      </div>
    </div>
  );
};

export default Hero;
