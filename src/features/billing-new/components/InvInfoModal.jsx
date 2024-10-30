import React from 'react';
import { Grid, List, ListItem } from '@mui/material';
import { t } from 'i18next';
import DoubleCheckModal from 'src/features/schedules/components/DoubleCheckModal';

const InvInfoModal = ({ open, close, title, data }) => {
  return (
    <>
      <DoubleCheckModal open={open} close={close} title={title}>
        <Grid item xs={12}>
          <List
            sx={{
              '& .MuiListItem-root': {
                paddingTop: '0',
                paddingLeft: '0',
                paddingRight: '0',
                color: 'red',
                fontWeight: 'bold',
              },
            }}
          >
            {Object.keys(data)?.map((v) => {
              return <ListItem>- {data[v] || ''}</ListItem>;
            })}
          </List>
        </Grid>
      </DoubleCheckModal>
    </>
  );
};

export default InvInfoModal;
