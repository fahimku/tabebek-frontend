import { ListItemButton } from '@mui/material';
import { styled } from '@mui/material/styles';

export const ListSimpleStyle = styled(ListItemButton)(({ theme, selected }) => ({
  paddingLeft: '20px',
  paddingRight: '4px',
  paddingTop: '8px',
  paddingBottom: '8px',
  borderRadius: '5px',
  backgroundColor: selected ? `${theme.palette.primary.lighter} !important` : theme.palette.common.white,
  color: selected ? `${theme.palette.primary.main} !important` : '',
  borderLeft: selected
    ? `2px solid ${theme.palette.primary.main} !important`
    : `2px solid ${theme.palette.common.white} !important`,
  '&:hover': {
    borderLeft: `2px solid ${theme.palette.primary.main} !important`,
    backgroundColor: `${theme.palette.primary.lighter} !important`,
  },
  '.MuiListItemIcon-root': {
    marginRight: '12px',
    svg: {
      fontSize: '20px',
    },
  },
}));

// export const ListSideBarStyle = styled(ListItemButton)(({ theme, selected }) => ({
//   paddingLeft: '20px',
//   paddingRight: '4px',
//   paddingTop: '8px',
//   paddingBottom: '8px',
//   backgroundColor: selected ? `${theme.palette.primary.lighter} !important` : theme.palette.common.white,
//   color: selected ? `${theme.palette.primary.main} !important` : '',
//   borderLeft: selected && `2px solid ${theme.palette.primary.main} !important`,
//   '&:hover': {
//     borderLeft: `2px solid ${theme.palette.primary.main} !important`,
//     backgroundColor: `${theme.palette.primary.lighter} !important`,
//   },
//   '.MuiListItemIcon-root': {
//     marginRight: '12px',
//     svg: {
//       fontSize: '20px',
//     },
//   },
// }));

export const ListSideBarStyle = styled(ListItemButton)(({ theme, selected }) => ({
  paddingLeft: '20px',
  paddingRight: '4px',
  paddingTop: '8px',
  paddingBottom: '8px',
  marginBottom: '0.1563rem',
  marginTop: '0.1563rem',
  backgroundColor: selected ? `${theme.palette.primary.main} !important` : '',
  color: selected ? `${theme.palette.primary.contrastText} !important` : '',
  // borderLeft: selected && `2px solid ${theme.palette.primary.main} !important`,
  borderRadius: '0.3125rem',
  '&:hover': {
    backgroundColor: `${theme.palette.secondary.main} !important`,
    color: `${theme.palette.secondary.contrastText} !important`,
  },
  '.MuiListItemIcon-root': {
    marginRight: '12px',
    svg: {
      fontSize: '20px',
    },
  },
}));
