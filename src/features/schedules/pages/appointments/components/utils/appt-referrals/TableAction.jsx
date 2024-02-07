import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { IconButton, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useNavigate } from 'react-router-dom';

const RefrralTableAction = ({ selectedItem, index }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(null);

  const handleRefrralServiceOrder = () => {
    navigate(`/add-service-order`, {
      state: {
        refrral_so_id: selectedItem?.id,
      },
    });
    setMenu(null);
  };
  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {menu && (
        <DropDown ddlist={[]} ddWidth="11rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => handleRefrralServiceOrder()}>Create Service Order</MenuItem>
        </DropDown>
      )}
    </>
  );
};

export default RefrralTableAction;
