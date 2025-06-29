import { IconButton, ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { useState } from 'react';
import EditIcon from '@mui/icons-material/Edit';
import { t } from 'i18next';

const ProfitLossAccountDropdown = ({ row }) => {
  const [menu, setMenu] = useState(null);

  const handleLGNavigate = () => {
    setMenu(null);
  };

  return (
    <>
      <IconButton
        onClick={(event) => setMenu(event.currentTarget)}
        sx={{
          padding: '0px',
          '.MuiSvgIcon-root': {
            fontSize: '1rem',
          },
        }}
      >
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="6rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => handleLGNavigate()}>
            <ListItemText>{t('Ledger')}</ListItemText>
          </MenuItem>
        </DropDown>
      )}
    </>
  );
};

export default ProfitLossAccountDropdown;
