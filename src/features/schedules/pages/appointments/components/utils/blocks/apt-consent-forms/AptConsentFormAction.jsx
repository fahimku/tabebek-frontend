// import { IconButton, MenuItem } from '@mui/material';
import React from 'react';
// import MoreVertIcon from '@mui/icons-material/MoreVert';
// import DropDown from 'src/components/ui/DropDown';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { useEffect } from 'react';

const AptConsentFormAction = ({ row }) => {
  const [menu, setMenu] = useState(null);
  const [isCopy, setIsCopy] = useState(false);

  useEffect(() => {
    const handleCopy = () => {
      setIsCopy(false);
    };
    handleCopy();
    const copyInterval = setInterval(handleCopy, 5000);
    return () => {
      clearInterval(copyInterval);
    };
  }, []);

  return (
    <>
      <span
        style={{
          cursor: 'pointer',
        }}
        onClick={() => {
          navigator.clipboard
            .writeText(`${window.location.origin}/cf#${row?.hash_key}`)
            .then(() => {
              setIsCopy(true);
            })
            .catch((err) => {
              toast.warn('Unable to copy text to clipboard..!');
            });
        }}
      >
        {isCopy ? 'Copied' : 'copy Link'}
      </span>
      {/* <IconButton onClic[k={(event) => handleMenu(event)}>
        <MoreVertIcon />
      </IconButton>] */}
      {/* {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          {row?.invoice_status !== 'Approved' && invoice_print?.view && <MenuItem>Edit</MenuItem>}
        </DropDown>
      )} */}
    </>
  );
};

export default AptConsentFormAction;
