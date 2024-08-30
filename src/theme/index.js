import { createTheme } from '@mui/material';
import i18n from '../i18n/i18n';

export default createTheme({
  direction: i18n.dir(),
  palette: {
    mode: 'light',
    primary: {
      lighter: '#e1f2f4',
      light: '#82cbd0',
      main: '#4fb6bb',
      dark: '#24a7a9',
      darker: '#008a8a',
      contrastText: '#fff',
      // main: '#159cb7',
      // dark: '#0e90a9',
      // light: '#A2CBF4',
    },
    secondary: {
      lighter: '#fff2f3',
      light: '#ff8895',
      main: '#fe506a',
      dark: '#ff0044',
      darker: '#ff0027',
      contrastText: '#fff',
      // main: '#F44336',
      // dark: '#F44336',
      // light: '#F44336',
    },
    gray: {
      lighter: '#f3f3f3',
      light: '#dcdcdc',
      main: '#999999',
      dark: '#707070',
      darker: '#3e3e3e',
      contrastText: '#fff',
    },
    common: {
      black: '#000',
      white: '#fff',
    },
    sliderColor: {
      main: '#2578C6',
    },
    navBg: {
      main: '#fff',
      light: '#B60F0F',
      dark: '',
      contrastText: '#B60F0F',
    },
    tableColor: {
      main: '#55cde4',
      light: '#F2F9FF',
    },
    // gray: {
    //   main: '#787878',
    //   light: '#ededed',
    //   dark: '#737373',
    //   contrastText: '#bbbbbb',
    // },
    btnColor: {
      main: '#FF706F',
      dark: '#e10e1d',
      light: '#ffebef',
      contrastText: '#fff',
    },
    chip: {
      main: '#FF6787',
      light: 'rgba(255, 103, 135, 0.1)',
      contrastText: '#FF0000',
    },
    green: {
      main: '#00fc00',
      light: '#ccffc3',
      dark: '#00be00',
      contrastText: '#a5ff99',
    },
  },
  typography: {
    fontFamily: ['IBM Plex Sans Arabic', 'sans-serif'].join(','),
    fontStyle: 'normal',
    // fontSize: 12,
    // body1: {
    //   fontSize: 12,
    // },
  },
  components: {
    MuiPickersArrowSwitcher: {
      styleOverrides: {
        root: () => ({
          // flexDirection: i18n.dir() === "ltr" ? "row-reverse" : "inherit",
          '& .MuiPickersArrowSwitcher-button': {
            // backgroundColor: "red",
            '& .MuiSvgIcon-root': {
              transform: i18n.dir() === 'ltr' ? 'rotate(180deg)' : '',
            },
          },
          // "& .MuiButtonBase-root-MuiIconButton-root-MuiPickersArrowSwitcher-button":
          //   {
          //   },
          // "& .MuiButtonBase-root-MuiIconButton-root-MuiPickersArrowSwitcher-button":
          //   {
          //     transform: "rotate(0deg) !important",
          //   },
        }),
      },
    },
    MuiListItemText: {
      styleOverrides: {
        root: () => ({
          '.MuiTypography-root': {
            fontSize: '14px',
            fontWeight: '500',
          },
        }),
      },
    },
    MuiListItemIcon: {
      styleOverrides: {
        root: ({ theme }) => ({
          svg: {
            color: theme.palette.primary.main,
          },
        }),
      },
    },
    MuiButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          fontSize: '13px',
          boxShadow: 'none !important',
          outlined: {
            backgroundColor: 'red',
            textTransform: 'capitalize !important',
          },
          // '&:hover': {
          //   backgroundColor: theme.palette.secondary.main,
          // },
        }),
      },
    },
    MuiLoadingButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          textTransform: 'capitalize',
        }),
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          padding: '6px',
          // color: theme.palette.primary.main,
          borderRadius: '5px',
          // '&:hover': {
          //   color: `${theme.palette.common.white} !important`,
          //   backgroundColor: `${theme.palette.primary.main} !important`,
          // },
          '& .MuiSvgIcon-root': {
            fontSize: '1.2rem',
          },
          '&:hover': {
            '& .MuiSvgIcon-root': {
              fill: `${theme.palette.btnColor.main} !important`,
            },
          },
        }),
      },
    },
    MuiFormControl: {
      styleOverrides: {
        root: ({ theme, ownerState }) => ({
          '& label': {
            // textTransform: "capitalize",
            color: ownerState?.error ? '' : `${theme.palette.common.black} !important`,
            fontSize: '16px !important',
          },
        }),
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: ({ theme, ownerState }) => ({
          '& .Mui-disabled': {
            backgroundColor: theme.palette.gray.lighter,
          },
          label: {
            backgroundColor: 'transparent !important',
          },
        }),
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme, ownerState }) => ({
          // color: `${theme.palette.gray.main} `,
          '& fieldset': {
            borderColor: ownerState.error
              ? `${theme.palette.gray.light} !important`
              : `${theme.palette.gray.light} !important`,
            borderWidth: '1px !important',
            fontsize: '12px !important',
          },
          label: {
            backgroundColor: 'transparent !important',
          },
          '& .MuiOutlinedInput-input': {
            display: 'flex',
          },
          '& .Mui-disabled': {
            backgroundColor: theme.palette.gray.lighter,
          },
          '.MuiInputBase-root-MuiOutlinedInput-root.Mui-disabled': {
            backgroundColor: theme.palette.gray.lighter,
          },
        }),
      },
    },
    MuiAutocomplete: {
      styleOverrides: {
        root: ({ theme, ownerState }) => ({
          color: `${theme.palette.gray.main} `,
          '& fieldset': {
            borderColor: ownerState.error
              ? `${theme.palette.gray.light} !important`
              : `${theme.palette.gray.light} !important`,
            borderWidth: '1px !important',
            fontsize: '12px !important',
          },
          '& .MuiOutlinedInput-input': {
            display: 'flex',
          },
          '& .Mui-disabled': {
            backgroundColor: theme.palette.gray.lighter,
          },
          label: {
            backgroundColor: 'transparent !important',
          },
        }),
      },
    },

    MuiMenu: {
      styleOverrides: {
        root: ({ theme }) => ({
          fontSize: '12px !important',
          MuiMenuItem: {
            fontSize: '12px !important',
          },
        }),
      },
    },
    MuiTableContainer: {
      styleOverrides: {
        root: ({ theme }) => ({
          width: '100%',
          maxHeight: '70vh',
          overflow: 'auto',
          // "& .MuiTableCell-root": {
          //   border: "none !important",
          //   borderColor: "#fff",
          //   height: "2.5rem",
          //   padding: "4px 16px",
          //   fontSize: { xs: "12px", xl: "15px" },
          // },
          // "& .MuiTableCell-head": {
          //   backgroundColor: theme.palette.tableColor.main,
          //   color: theme.palette.common.black,
          //   padding: "5px 16px !important",
          //   borderBottom: "none !important",
          //   borderColor: "#fff",
          //   fontSize: { xs: "12px", xl: "15px" },
          //   textTransform: "Capitalize",
          // },
          // "& .MuiTableBody-root": {
          //   fontSize: "15px",
          //   fontSize: { xs: "12px", xl: "15px" },
          // },
          // "& .MuiTableRow-root": {
          //   "&:nth-of-type(even)": {
          //     backgroundColor: theme.palette.action.hover,
          //   },
          // },
          '& .MuiTableRow-root': {
            '&:last-child td, &:last-child th': { border: 0 },
          },
        }),
      },
    },
    MuiSvgIcon: {
      styleOverrides: {
        root: ({ theme, ownerState }) => ({
          cursor: 'pointer',
          // "&:hover": {
          //   fill: `${theme.palette.btnColor.main} !important`,
          // },
          // "body[dir=rtl] &": {
          // transform: "scaleX(-1)",
          // },
        }),
      },
    },
  },
  // breakpoints: {
  //   values: {
  //     xs: 0,
  //     sm: 600,
  //     md: 900,
  //     lg: 1200,
  //     xl: 1536,
  //     xxl: 1920,
  //   },
  // },
});
