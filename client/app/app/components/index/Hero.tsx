import { useTranslation } from "react-i18next";
import BookingFormHero from "./hero/BookingFormHero";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <div className="space-y-17">
      <div className="flex flex-col items-center">
        <h1 className="mt-11 text-[64px]! mb-3 tracking-[.25rem] font-semibold!">
          {t("index-title")}
        </h1>
        <h2 className="mb-0! text-2xl! font-semibold! tracking-[.1rem]">
          {t("Authentic place in the very heart of Vayots Dzor")}
        </h2>
      </div>
      <div>
        <h2 className="text-center text-4xl! font-semibold! tracking-[.25rem]">
          {t("Create reservation")}
        </h2>
        <BookingFormHero></BookingFormHero>
        {/*CONTACTS*/}
      </div>
      <div>
        <h3 className="text-center text-[28px]! font-medium! tracking-[.1rem] mb-[22px]!">
          {t("Contact us")}
        </h3>
        <div className="flex flex-col items-center text-2xl tracking-[.1rem]">
          <div className="">+375 9555 777</div>
          <div>shushangh@gmail.com</div>
        </div>
      </div>
      <div></div>
    </div>
  );
}
