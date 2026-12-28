import { useTranslation } from "react-i18next";
import { Link } from "react-router";

const BOOKING_URL = "https://www.booking.com/hotel/am/shushan-guest-house.html";
const LOCATION_URL = import.meta.env.VITE_LOCATION_URL;
export default function IndexNav() {
  const { t } = useTranslation();
  return (
    <div
      className={`hero-nav md:hidden flex text-2xl flex-col justify-center items-center gap-1 font-serif`}
    >
      <button
        onClick={() => {
          const el = document.getElementById("about");
          el.scrollIntoView({ behavior: "smooth" });
        }}
        className="hover:cursor-pointer text-right"
      >
        {t("About")}
      </button>
      {/* <button */}
      {/*   onClick={() => { */}
      {/*     const el = document.getElementById("contacts"); */}
      {/*     el.scrollIntoView({ behavior: "smooth" }); */}
      {/*   }} */}
      {/*   className="text-center hover:cursor-pointer" */}
      {/* > */}
      {/*   <span className="px-3 pt-1 ">{t("Contact")}</span> */}
      {/* </button> */}
      {/* <Link */}
      {/*   to={`/${i18n.language}/booking/change-request-info`} */}
      {/*   className="text-end hover:cursor-pointer " */}
      {/* > */}
      {/*   <span className=" px-3 pt-1 rounded">{t("Book")}</span> */}
      {/* </Link> */}
      {/* <div className="max-2xl:hidden h-5 w-0.5 bg-gray-warm-light"></div> */}
      <button
        onClick={() => {
          const el = document.getElementById("points-of-interest");
          el.scrollIntoView({ behavior: "smooth" });
        }}
        className="text-center hover:cursor-pointer"
      >
        {t("Points of interest")}
      </button>
      <Link to={BOOKING_URL} className="flex justify-start gap-3">
        <div className="flex items-center gap-1 ">
          <div className="hover:cursor-pointer text-nowrap ">
            Booking.com {t("reviews")}
          </div>
          {/* <div className="flex items-center gap-1"> */}
          {/*   <div className="">{star}</div> */}
          {/*   <div className="font-serif">{RATING}</div> */}
          {/* </div> */}
        </div>
      </Link>
      <a href={LOCATION_URL} className="hover:cursor-pointer text-nowrap ">
        {t("Location")}
      </a>
    </div>
  );
}
