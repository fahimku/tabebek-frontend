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
    svg: {
      fontSize: '1rem',
    },
  },
}));

export const ListSideBarStyle = styled(ListItemButton)(({ theme, selected }) => ({
  paddingLeft: '20px',
  paddingRight: '4px',
  paddingTop: '8px',
  paddingBottom: '8px',
  backgroundColor: selected ? `${theme.palette.primary.lighter} !important` : theme.palette.common.white,
  color: selected ? `${theme.palette.primary.main} !important` : '',
  borderLeft: selected && `2px solid ${theme.palette.primary.main} !important`,
  '&:hover': {
    borderLeft: `2px solid ${theme.palette.primary.main} !important`,
    backgroundColor: `${theme.palette.primary.lighter} !important`,
  },
  '.MuiListItemIcon-root': {
    svg: {
      fontSize: '1rem',
    },
  },
}));
