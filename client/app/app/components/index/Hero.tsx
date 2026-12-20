import { useTranslation } from "react-i18next";
import BookingFormHero from "./hero/BookingFormHero";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <div className="index-container-1 md:space-y-17 flex flex-col gap-10">
      <div className="flex flex-col items-center">
        <h1 className="mt-11 md:text-[64px]! text-[38px]! md:mb-3 mb-6 tracking-[.25rem] font-semibold! text-center">
          {t("index-title")}
        </h1>
        <h2 className="mb-0! md:text-2xl! text-lg! font-semibold! tracking-[.1rem] text-center italic">
          {t("Authentic place in the very heart of Vayots Dzor")}
        </h2>
      </div>
      <div>
        <h2 className="text-center md:text-4xl! text-2xl! font-semibold! tracking-[.25rem]">
          {t("Create reservation")}
        </h2>
        <BookingFormHero></BookingFormHero>
        {/*CONTACTS*/}
      </div>
      <div>
        <h3 className="text-center text-[30px]! font-semibold! tracking-[.25rem] mb-[22px]!">
          {t("Contact us")}
        </h3>
        <div className="flex flex-col font-sans items-center text-2xl tracking-[.1rem]">
          <div className="">+375 9555 777</div>
          <div>shushangh@gmail.com</div>
        </div>
      </div>
      <div></div>
    </div>
  );
}
