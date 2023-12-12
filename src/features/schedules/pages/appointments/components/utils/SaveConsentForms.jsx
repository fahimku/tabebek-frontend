import { Chip, Grid, Stack } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { useCallback } from 'react';
import AptConsentFormAction from './blocks/apt-consent-forms/AptConsentFormAction';
import { getDateFormate } from 'src/constants/helper';

export const consentStatus = (status) => {
  var color = '';
  var bgColor = '';
  if (status === 'Completed') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)';
  }

  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{
        '.MuiChip-root': {
          color: color,
          backgroundColor: bgColor,
          fontWeight: 600,
          borderRadius: '5px',
          height: '25px',
          '.MuiChip-label': {
            paddingLeft: '7px',
            paddingRight: '7px',
          },
        },
      }}
    >
      <Chip label={status} />
    </Stack>
  );
};

const SaveConsentForms = () => {
  const { aptconsentsList } = useSelector((state) => state.AppointmentSlice);

  const handleContent = useCallback((content) => {
    const contentData = JSON.parse(content || null);
    return {
      name: contentData?.name,
      desc: contentData?.description,
    };
  }, []);

  const tableColums = [
    {
      name: 'Sr.#',
      sortable: false,
      omit: false,
      width: '5%',
      selector: (_, index) => index + 1,
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      width: '15%',
      selector: (row) => (row?.created_at ? getDateFormate(new Date(row?.created_at)) : '-'),
    },
    {
      name: 'Name',
      sortable: false,
      omit: false,
      width: '50%',
      selector: (row) => handleContent(row?.content)?.name,
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      width: '20%',
      selector: (row) => consentStatus(row?.status),
    },
    {
      name: 'Action',
      width: '10%',
      cell: (row) => <AptConsentFormAction size="small" row={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <Grid container spacing={2} marginTop>
        <Grid item xs={12}>
          <DataTable
            title=""
            columns={tableColums}
            data={aptconsentsList}
            direction="auto"
            fixedHeaderScrollHeight="600px"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            highlightOnHover
            customStyles={customStyles}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default SaveConsentForms;
