import { Grid, TableCell, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiTable from 'src/components/ui/MuiTable';
import NoData from 'src/components/ui/NoData';

const IncentivePlanModal = ({ planName, planList }) => {
  const [show, setShow] = useState(false);
  return (
    <>
      <Typography
        component="span"
        sx={{
          cursor: 'pointer',
          '&:hover': {
            color: 'blue',
            textDecoration: 'underline',
          },
        }}
        onClick={() => {
          setShow(true);
        }}
      >
        {planName}
      </Typography>
      <MuiDialog
        open={show}
        close={() => {
          setShow(false);
        }}
        title={t('incentive Plan')}
        size="sm"
      >
        <Grid container spacing={1} marginTop>
          <Grid item xs={12}>
            {planList?.length !== 0 ? (
              <>
                <MuiTable headlist={headTitle}>
                  {planList?.map((item, index) => {
                    return (
                      <TableRow key={item?.id}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>{item?.description}</TableCell>
                        <TableCell>{item?.incentive_amount}</TableCell>
                        <TableCell>{item?.maximum_percentage}</TableCell>
                        <TableCell>{item?.minimum_percentage}</TableCell>
                      </TableRow>
                    );
                  })}
                </MuiTable>
              </>
            ) : (
              <NoData value={t('Incentive Plan')} />
            )}
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default IncentivePlanModal;
const headTitle = ['sr.', 'description', 'incentive Amount', 'maximum percentage', 'minimum percentage'];
