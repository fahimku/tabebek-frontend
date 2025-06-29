import { IconButton, ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { useState } from 'react';
import { t } from 'i18next';
import { useSelector } from 'react-redux';

const BalanceSheetListDropdown = ({ row }) => {
  const { balanceSheetList } = useSelector((state) => state.BalanceSheetSlice);
  const [menu, setMenu] = useState(null);

  const handleDownload = () => {
    setMenu(null);  
  };

  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="6rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => handleDownload()}>
            <ListItemText>{t('Export')}</ListItemText>
          </MenuItem>
        </DropDown>
      )}
    </>
  );
};

export default BalanceSheetListDropdown;
