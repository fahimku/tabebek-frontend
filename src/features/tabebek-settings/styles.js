import { ListItemButton } from '@mui/material';
import { styled } from '@mui/material/styles';

export const ListSimpleStyle = styled(ListItemButton)(({ theme, selected }) => ({
  paddingLeft: '4px',
  paddingRight: '4px',
  paddingTop: '8px',
  paddingBottom: '8px',
  borderRadius: '5px',
  backgroundColor: selected ? `#0e90a90a !important` : '#fff',
  color: selected ? `${theme.palette.primary.main} !important` : '',
  borderLeft: selected
    ? `2px solid ${theme.palette.primary.main} !important`
    : `2px solid ${theme.palette.common.white} !important`,
  '&:hover': {
    borderLeft: `2px solid ${theme.palette.primary.main} !important`,
    backgroundColor: '#0e90a90a',
  },
  '.MuiListItemIcon-root': {
    minWidth: '35px',
    svg: {
      fontSize: '20px',
    },
  },
}));

export const ListSideBarStyle = styled(ListItemButton)(({ theme, selected }) => ({
  paddingLeft: '4px',
  paddingRight: '4px',
  paddingTop: '8px',
  paddingBottom: '8px',
  backgroundColor: selected ? `#0e90a90a !important` : '#fff',
  color: selected ? `${theme.palette.primary.main} !important` : '',
  borderLeft: selected && `2px solid ${theme.palette.primary.main} !important`,
  '&:hover': {
    borderLeft: `2px solid ${theme.palette.primary.main} !important`,
    backgroundColor: '#0e90a90a',
  },
  '.MuiListItemIcon-root': {
    minWidth: '35px',
    svg: {
      fontSize: '20px',
    },
  },
}));
