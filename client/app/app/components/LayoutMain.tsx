import Footer from "./Footer";
import Header from "./Header";
import { Outlet } from "react-router";
import { ReactErrorBoundary } from "~/components/ErrorBoundary";
import { ThemeProvider } from "@emotion/react";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { datePickerTheme } from "./formComponents/mui.tsx";
import "dayjs/locale/ru";
import "dayjs/locale/en-gb";
import i18n from "root/src/i18n/i18n";
import { getLocaleVariant } from "~/utils/lang.ts";

export default function LayoutMain() {
  const localeNav = navigator.language;
  const localeVariant = getLocaleVariant(i18n.language, localeNav);
  return (
    <div className="min-h-screen text-text-main">
      <ReactErrorBoundary>
        <ThemeProvider theme={datePickerTheme}>
          <LocalizationProvider
            adapterLocale={localeVariant}
            dateAdapter={AdapterDayjs}
          >
            <Header></Header>
            <div className="flex flex-col justify-between min-h-full">
              <Outlet></Outlet>
              <Footer></Footer>
            </div>
          </LocalizationProvider>
        </ThemeProvider>
      </ReactErrorBoundary>
    </div>
  );
}
