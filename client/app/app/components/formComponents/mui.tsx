import { createTheme, typographyClasses } from "@mui/material";
import { enUS, ruRU } from "@mui/x-date-pickers/locales";
import type {} from "@mui/x-date-pickers/themeAugmentation";

const FONT = '"Source Sans 3", sans-serif';

const globalThemeProperties = {
  palette: {
    primary: {
      main: "#fb966e",
      light: "#fb966e",
      dark: "#fb966e",
      contrastText: "#fefdfc",
    },
  },
  typography: {
    fontFamily: FONT,
    color: "#4c3b33",
  },
  components: {
    MuiInputBase: {
      styleOverrides: {
        root: {
          color: "#4c3b33",
          fontFamily: `"Source Sans 3"`,
          backgroundColor: "#ffffff80",
        },
      },
    },
    MuiSvgIcon: {
      styleOverrides: {
        root: {
          fill: "#fb966e",
        },
      },
    },
  },
};

export const datePickerTheme = createTheme({
  palette: {
    primary: {
      main: "#fb966e",
      light: "#fb966e",
      dark: "#fb966e",
      contrastText: "#ffffff",
    },
  },
  components: {
    MuiInputBase: {
      styleOverrides: {
        root: { color: "#4c3b33", fontFamily: "Source Sans 3" },
      },
    },
  },
});
export const desktopDatePickerTheme = createTheme({
  palette: {
    primary: {
      main: "#fb966e",
      light: "#fb966e",
      dark: "#fb966e",
      contrastText: "#fefdfc",
    },
  },
  components: {
    MuiInputBase: {
      styleOverrides: {
        root: {
          color: "#4c3b33",
          fontFamily: `"Source Sans 3"`,
          backgroundColor: "#ffffff80",
        },
      },
    },
    MuiSvgIcon: {
      styleOverrides: {
        root: {
          fill: "#fb966e",
        },
      },
    },
  },
});
export const heroDesktopDatePickerTheme = createTheme({
  ...globalThemeProperties,
  components: {
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontSize: "16px",
        },
      },
    },
    MuiPickersInput: {
      defaultProps: {
        disableUnderline: true,
      },
      styleOverrides: {
        root: {
          width: 142,
          fontSize: "18px",
          // Fallback if another rule re-enables the underline pseudo-elements
          // "&::before, &::after": {
          //   display: "none",
          // },
        },
        // Adjusts the sections container height/vertical padding
        // sectionsContainer: {
        //   paddingTop: 6,
        //   paddingBottom: 6,
        // },
      },
    },
  },
});

export const desktopDatePickerSx = {
  "& .MuiPickersInputBase-root::before": {
    borderColor: "#ba876f",
    display: "none",
  },
  "& .MuiPickersInputBase-root::after": {
    borderColor: "#efa76a",
    display: "none",
  },
  "& .MuiPickersInputBase-root:hover:not(.Mui-disabled, .Mui-error)::before": {
    borderColor: "#764c38",
    border: "1px solid #fb966e",
  },
  "& .MuiPickersInputBase-root:hover:not(.Mui-disabled, .Mui-error)::after": {
    borderColor: "#764c38",
    border: "1px solid #fb966e",
  },
  "& .MuiPickersInputBase-root": {
    width: "142px",
    height: "28px",
    fontSize: "16px",
    paddingTop: "0px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    backgroundColor: "#ffffff80",
  },
  "& .MuiPickersInputBase-sectionContent": {
    fontFamily: `"Source Sans 3"`,
    color: "#4c3b33",
    paddingBottom: "0",
  },
  "& .MuiPickersInputBase-sectionsContainer": {
    padding: "0 6px 0",
  },
  "& .MuiIconButton-root": {
    scale: "90%",
    padding: "0 6px 0",
  },
  "& .MuiIconButton-root:hover": {
    backgroundColor: "#ffe5b6",
  },
};
export const desktopHeroDatePickerSx = {
  // "& .MuiPickersInputBase-root::before": {
  //   borderColor: "#ba876f",
  //   display: "none",
  // },
  // "& .MuiPickersInputBase-root::after": {
  //   borderColor: "#efa76a",
  //   display: "none",
  // },
  // "& .MuiPickersInputBase-root:hover:not(.Mui-disabled, .Mui-error)::before": {
  //   borderColor: "#764c38",
  //   border: "1px solid #fb966e",
  // },
  // "& .MuiPickersInputBase-root:hover:not(.Mui-disabled, .Mui-error)::after": {
  //   borderColor: "#764c38",
  //   border: "none",
  // },
  // "& .MuiPickersInputBase-root": {
  //   width: "142px",
  //   paddingTop: "0px",
  //   marginBottom: "1px",
  //   border: "",
  //   height: "32px",
  //   fontFamily: `"Source Sans 3"`,
  // },
  // "& .MuiPickersInputBase-sectionContent": {
  //   fontFamily: `"Source Sans 3"`,
  //   color: "#4c3b33",
  //   paddingBottom: "0",
  // },
  // "& .MuiPickersInputBase-sectionsContainer": {
  //   padding: "0px",
  // },
  // "& .MuiIconButton-root": {
  //   scale: "90%",
  //   padding: "0 6px 0",
  // },
  // "& .MuiIconButton-root:hover": {
  //   backgroundColor: "#ffe5b6",
  // },
  // "& .MuiFormLabel-root": {
  //   transform: "translate(0, -1.5px) scale(1)",
  //   color: "var(--color-gray-warm-mid)",
  //   letterSpacing: "0",
  //   marginBottom: "2px",
  // },
};

export const locales = {
  en: enUS,
  ru: ruRU,
};
