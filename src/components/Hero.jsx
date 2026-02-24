import { TypeAnimation } from "react-type-animation";

const Hero = () => {
    return (
        
        <div className="w-full bg-white py-[50px]">
            <div className="max-w-[1250px] mx-auto px-[15px]"> 
                <div className="flex items-center h-[600px]">

                    <div className="font-main text-5xl">
                        <div className="mb-[20px]">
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

            </div>

                


         </div>
    )
    }


export default Hero;