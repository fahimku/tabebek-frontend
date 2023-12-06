import { Grid } from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { useCallback } from 'react';
import AptConsentFormAction from './blocks/apt-consent-forms/AptConsentFormAction';

const SaveConsentForms = () => {
  const dispatch = useDispatch();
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
      name: 'Name',
      sortable: false,
      omit: false,
      width: '20%',
      selector: (row) => handleContent(row?.content)?.name,
    },
    {
      name: 'Description',
      sortable: false,
      omit: false,
      selector: (row) => handleContent(row?.content)?.desc,
    },
    {
      name: 'Action',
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
      {/* <DropDown ddlist={[]} ddWidth="9rem" control={menu1} setcontrol={setMenu1}>
        <MenuItem>
          <InvoiceToolbar handleOpen={() => handleOpenPreview(selectedItem?.id, selectedItem?.invoice_type)}>
            <CashPrint invoice={printAbleInvoice} />
          </InvoiceToolbar>
          Print
        </MenuItem>
      </DropDown> */}
    </>
  );
};

export default SaveConsentForms;
