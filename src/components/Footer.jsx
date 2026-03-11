import telegramIcon from "../images/icons8-телеграм.svg";
import githubIcon from "../images/github-svgrepo-com.svg";
import youtubeIcon from "../images/youtube-123.svg";
import AnimatedOnScroll from "./AnimatedOnScroll";

const Footer = () => {
  return (
    <footer id="contacts" className="w-full">
      <AnimatedOnScroll delay={0.1}>
        <div className="mb-[75px] mt-[50px] px-[15px] max-w-[1250px] mx-auto rounded-3xl bg-gray-50 shadow-md">
          <div className="p-[24px] md:p-[40px] flex flex-col md:flex-row gap-6 md:gap-4 items-start md:items-center justify-between">
            <div className="text-center md:text-left">
              <div className="mb-[24px] md:mb-[40px] text-[24px] md:text-[32px] lg:text-[40px] leading-tight">
                <div>Do you want to ask</div>
                <span className="text-red-700">something interesting?</span>
              </div>
              <p className="text-[14px] md:text-[16px] text-gray-500">
                Contact me. I am in touch mon-fri from 8 am to 8 pm (gmt).
              </p>
            </div>

            <div className="flex justify-center md:justify-end items-center gap-4 w-full md:w-auto">
              <a
                href="https://t.me/tylennn"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                className="w-[56px] h-[56px] md:w-[64px] md:h-[64px] rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm hover:bg-gray-100 transition"
              >
                <img
                  src={telegramIcon}
                  alt="Telegram"
                  className="w-[32px] h-[32px] md:w-[40px] md:h-[40px]"
                />
              </a>

              <a
                href="https://github.com/Zaxemy"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-[56px] h-[56px] md:w-[64px] md:h-[64px] rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm hover:bg-gray-100 transition"
              >
                <img
                  src={githubIcon}
                  alt="github"
                  className="w-[32px] h-[32px] md:w-[40px] md:h-[40px]"
                />
              </a>

              <a
                href="https://www.youtube.com/@denchik32_it"
                target="_blank"
                rel="noreferrer"
                aria-label="Linkedn"
                className="w-[56px] h-[56px] md:w-[64px] md:h-[64px] rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm hover:bg-gray-100 transition"
              >
                <img
                  src={youtubeIcon}
                  alt="youtube"
                  className="w-[32px] h-[32px] md:w-[40px] md:h-[40px]"
                />
              </a>
            </div>
          </div>
        </div>
      </AnimatedOnScroll>
    </footer>
  );
};

export default Footer;
