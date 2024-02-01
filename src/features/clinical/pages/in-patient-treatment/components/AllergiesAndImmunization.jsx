import React from 'react';
import AddUpdateAllergies from './utils/AddUpdateAllergies';
import { Box, Skeleton } from '@mui/material';
import { useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
// import AddUpdateImmunization from "./utils/AddUpdateImmunization";

const AllergiesAndImmunization = ({ setIsDraft }) => {
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [loading, setLoading] = useState(false);

  return (
    <>
      {!loading ? (
        <Box
          onClick={() => {
            setOpen1(!open1);
            setOpen2(false);
          }}
          sx={CollapseWrapper}
        >
          {open1 ? <RemoveIcon /> : <AddIcon />} Allergies
        </Box>
      ) : (
        <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
      )}
      <AddUpdateAllergies open={open1} loading={loading} setLoading={setLoading} setIsDraft={setIsDraft} />
      {/* <Box
        onClick={() => {
          setOpen2(!open2);
          setOpen1(false);
        }}
        sx={CollapseWrapper}
      >
        {open2 ? <RemoveIcon /> : <AddIcon />} Immunization
      </Box>
      <AddUpdateImmunization open={open2} /> */}
    </>
  );
};

export default AllergiesAndImmunization;

const CollapseWrapper = {
  display: 'flex',
  alignItems: 'center',
  cursor: 'pointer',
  backgroundColor: '#f6f6f6',
  fontSize: '18px',
  padding: '5px 10px',
  margin: '5px 0',
  borderRadius: '3px',
  ':hover': {
    backgroundColor: 'lightgray',
  },
  '& .MuiSvgIcon-root': {
    fontSize: '18px',
  },
};
