import { ThemeProvider } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Form, useNavigation } from "react-router";
import {
  desktopDatePickerTheme,
  desktopHeroDatePickerSx,
} from "~/components/formComponents/mui";
import { useIndexBookingContextProvider } from "~/components/booking/IndexBookingContextProvider";
import { genGuestOptions } from "~/components/formComponents/utils";
import Button from "~/components/Button";
import type { ValidationErrors } from "~/components/formComponents/validate";

export default function BookingFormHero() {
  const today = dayjs();
  const { t } = useTranslation();
  const [date, setDate] = useState(today);
  const minDate = today.hour() < 4 ? today.subtract(1, "day") : today;
  const context = useIndexBookingContextProvider();
  const navigation = useNavigation();

  const validationErrors = context.errors as ValidationErrors;
  const validationErrorsMessages = validationErrors
    ? Object.entries(validationErrors)
    : [];
  const validationErrorMessage =
    validationErrorsMessages.length > 0
      ? validationErrorsMessages[0][1].message
      : "";

  return (
    <Form method="post" className="flex flex-col items-center gap-2 ">
      <div className="flex md:flex-row flex-col md:gap-6 gap-3 px-10  md:items-end items-center justify-center md:rounded-full rounded-2xl md:py-3 py-6 hero-form--gradient hero-form--gradient-wave">
        <div>
          <ThemeProvider theme={desktopDatePickerTheme}>
            <DatePicker
              maxDate={today.set("year", today.get("year") + 1)}
              defaultValue={today}
              value={date}
              onChange={(date) => setDate(date)}
              minDate={minDate}
              label={t("check-in")}
              slotProps={{
                textField: {
                  "aria-label": "date",
                  fullWidth: false,
                  variant: "standard",
                  size: "small",
                  endAdornment: false,
                  // slotProps: {
                  //   disableUnderline: true,
                  // },
                  sx: desktopHeroDatePickerSx,
                },
              }}
            ></DatePicker>
          </ThemeProvider>
          <input
            name="date"
            readOnly
            className="hidden"
            id="checkin-date-input"
            value={date.format().slice(0, 10)}
          />
        </div>
        <div className="md:h-11 h-px md:w-px w-full bg-primary"></div>

        <fieldset className=" font-sans w-35">
          <legend className="hidden text-gray-warm-mid text-sm">
            {t("Guests")}
          </legend>
          <div className="flex gap-7">
            <div className="flex flex-col justify-end">
              <label
                className="text-sm text-gray-warm-mid"
                htmlFor="select-adults"
              >
                {t("adults", { context: "genetive" })}
              </label>
              <select
                id="select-adults"
                defaultValue={2}
                className="md:text-xl text-lg h-8"
                name="adults"
                onChange={(e) =>
                  context.setGuestsSelect({
                    ...context.guestsSelect,
                    adults: Number(e.target.value),
                  })
                }
              >
                {genGuestOptions(12, "adults")}
              </select>
            </div>
            <div className="flex flex-col justify-end">
              <label
                className="text-sm text-gray-warm-mid"
                htmlFor="select-children"
              >
                {t("children", { count: context.guestsSelect.children })}
              </label>
              <select
                id="select-children"
                defaultValue={0}
                className="md:text-xl text-lg h-8"
                name="children"
                onChange={(e) =>
                  context.setGuestsSelect({
                    ...context.guestsSelect,
                    children: Number(e.target.value),
                  })
                }
              >
                {genGuestOptions(12, "children")}
              </select>
            </div>
          </div>
        </fieldset>

        <div className="md:h-11 h-px md:w-px w-full bg-primary"></div>
        <div className="flex flex-col justify-end font-sans w-35">
          <label
            htmlFor="nights-input"
            className="lowercase text-sm text-gray-warm-mid"
          >
            {t("Nights", { count: context.nightsCount })}
          </label>
          <input
            className="w-12 h-8 md:text-xl text-lg"
            min={1}
            max={30}
            name="nights"
            defaultValue={1}
            type="number"
            maxLength={2}
            id="nights-input"
            onChange={(e) => context.setNightsCount(Number(e.target.value))}
          />
        </div>
      </div>
      <div className="h-6 text-red-error font-medium">
        {validationErrorMessage}
      </div>
      <Button
        containerAttrs={{
          height: "44px",
          borderRadius: "22px",
          border: "1px solid var(--color-primary)",
          padding: "0px 24px 0px",
          fontSize: "18px",
          fontWeight: 550,
        }}
        state={navigation.state}
        content={t("Check available rooms")}
        classes="hero-from--btn"
      ></Button>
    </Form>
  );
}
