import { Box, Typography } from '@mui/material';
import React from 'react';

export default function ExpandedComponent({ selectedItem }) {
  console.log('selectedItem ==>', selectedItem);
  return (
    <>
      <Box p={2.5} bgcolor={'rgb(244, 246, 248)'}>
        <Typography color={'#4fb6bb'} fontSize={'0.875rem'}>
          {' '}
          Creator :{' '}
          <Typography component={'span'} color={'#000'} fontSize={'0.875rem'}>
            {selectedItem?.created_information?.name || 'N/A'}
          </Typography>{' '}
        </Typography>{' '}
        <Typography mt={0.5} color={'#4fb6bb'} fontSize={'0.875rem'}>
          {' '}
          Approved Date :{' '}
          <Typography component={'span'} color={'#000'} fontSize={'0.875rem'}>
            {selectedItem?.approved_date || 'N/A'}
          </Typography>{' '}
        </Typography>{' '}
        <Typography mt={0.5} color={'#4fb6bb'} fontSize={'0.875rem'}>
          {' '}
          Entry Number :{' '}
          <Typography component={'span'} color={'#000'} fontSize={'0.875rem'}>
            {selectedItem?.entry_number || 'N/A'}
          </Typography>{' '}
        </Typography>{' '}
        <Typography mt={0.5} color={'#4fb6bb'} fontSize={'0.875rem'}>
          {' '}
          Draft Number :{' '}
          <Typography component={'span'} color={'#000'} fontSize={'0.875rem'}>
            {selectedItem?.draft_number || 'N/A'}
          </Typography>{' '}
        </Typography>{' '}
      </Box>
    </>
  );
}
