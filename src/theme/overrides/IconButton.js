// ----------------------------------------------------------------------

export default function IconButton(theme) {
  return {
    MuiIconButton: {
      styleOverrides: {
        root: {
          // backgroundColor: theme.palette.grey[500_12],
          padding: theme.spacing(1),
          '&:hover': {
            color: theme.palette.primary.light,
            backgroundColor: theme.palette.primary.lighter,
          },
          // '& svg': { fontSize: '14px' },
        },
      },
    },
  };
}
