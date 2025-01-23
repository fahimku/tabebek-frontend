import MenuItem from '@mui/material/MenuItem';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import DropDown from 'src/components/ui/DropDown';
import { useState } from 'react';


export default function DropDowns() {
  

  const [open, setOpen] = useState(false);
  
  return (

    
      <>
        <MuiSubmitBtn
          text="Staus"
          variant="contained"
          type="button"
          width="10rem"
          height="2rem"
          textSize="1rem"
          endIcon={<UnfoldMoreIcon />}
          onClick={(e) => setOpen(e.currentTarget)}
        />
        <DropDown ddlist={[]} control={open} setcontrol={setOpen}>
          <MenuItem >Hold On </MenuItem>
          <MenuItem >Close</MenuItem>
        </DropDown>
      </>
      
        
  );
}
