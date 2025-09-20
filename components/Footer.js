import { FaLocationArrow } from "react-icons/fa";
import MagicButton from "./ui/MagicButton";
import { socialMedia } from "@/data";

const Footer = () => {
  return (
    <footer
      className="w-full pt-20 mb-[100px] md:mb-5 overflow-hidden "
      id="contact"
    >
      <div className="flex flex-col items-center ">
        <h1 className="heading lg:max-w-[45vw] text-center ">
          Ready to take <span className="text-purple">your </span> digital
          presence to the next level?
        </h1>
        <p className="text-white-200 md:mt-10 my-5 text-center  ">
          {`Reach out to me today and let's dis how i can help you archive your goals.`}{" "}
        </p>

        <a href="mailto:masudy405@gmail.com">
          <MagicButton
            title="Let's get in touch"
            icon={<FaLocationArrow />}
            position={"right"}
          />
        </a>
      </div>

      <div className="flex mt-16 md:flex-row flex-col gap-y-3 justify-between items-center ">
        <p className="md:text-base text-sm md:font-normal font-light ">
          Copyright &copy; 2025 {`Mas'ud`}
        </p>
        <div className="flex items-center md:gap-3 gap-6 ">
          {socialMedia.map((profile) => (
            <div
              key={profile.id}
              className="w-10 h-10  cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-lg saturated-180 bg-opacity-75 bg-black-200 rounded-lg border border-black-300 "
            >
              <img src={profile.img} alt={profile.id} width={20} height={20} />
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
