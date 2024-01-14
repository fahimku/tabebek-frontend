import React, { useState } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { AccordionDetails, AccordionSummary, Box, Grid } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { AccordionStyle, HeadTitle, StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useDispatch } from 'react-redux';
import { GetCIAdvancePayments } from '../config/CashInvoiceApi';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { handleCIAdvance, handleCashInvoiceStatus } from '../config/CashInvoiceSlice';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';

const InvAdvancePaymentTable = ({ tableData, viewOnly, loading }) => {
  const dispatch = useDispatch();

  const handleAllocateAmt = (newValue, row, index) => {
    dispatch(handleCashInvoiceStatus(true));
    const advanceAmt = parseFloat(row?.unallocated_amount);
    const value = parseFloat(newValue);
    if (value <= advanceAmt) {
      dispatch(
        handleCIAdvance({
          check: 'allowAmt',
          newValue,
          index,
        })
      );
    } else {
      dispatch(
        handleCIAdvance({
          check: 'allowAmt',
          newValue: row?.unallocated_amount,
          index,
        })
      );
    }
  };
  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      selector: (_, index) => index + 1 || '-',
    },
    {
      name: 'Ref. Name',
      sortable: false,
      omit: false,
      selector: (row) =>
        row?.section === 'Service Order Amount'
          ? row?.service_order_information?.order_number
          : row?.receipt_information?.receipt_number || '-',
    },
    {
      name: 'Remarks',
      sortable: false,
      omit: false,
      selector: (row) => row?.section || '',
    },
    {
      name: 'Advance Amt.',
      sortable: false,
      omit: false,
      selector: (row) => row?.unallocated_amount || '',
    },
    {
      name: 'Allocated Amt.',
      sortable: false,
      omit: false,
      cell: (row, index) => {
        return (
          <Box
            sx={{
              ':hover': {
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                border: viewOnly ? '' : '.3px solid #c5c5c5',
                height: '100%',
              },
            }}
          >
            <MuiTextField
              inputValue={Math.round(row?.allocate_amount)}
              type="number"
              disabled={viewOnly}
              changehandler={(newValue) => handleAllocateAmt(newValue, row, index)}
            />
          </Box>
        );
      },
      conditionalCellStyles: [
        {
          when: (row) => row?.allocate_amount >= 0,
          style: {
            padding: '0',
          },
        },
      ],
      selector: (row) => row?.english_description || '',
    },
  ];
  return (
    <Box sx={tableInputStyle}>
      <StyledDataTable
        title=""
        columns={tableColums}
        data={tableData || []}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        direction="auto"
        responsive
        subHeaderAlign="right"
        fixedHeader
      />
    </Box>
  );
};

const CashInvoiceAdvancePayment = ({ viewOnly, pId }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { ciAdvancePaymentsList } = useSelector((state) => state.CashInvoiceSlice);

  const [loading, setLoading] = useState(false);

  const handleCIAdvnaceAmt = () => {
    const body = {
      patient_id: pId,
      invoice_id: id,
    };
    setLoading(true);
    dispatch(GetCIAdvancePayments(body))
      .unwrap()
      .then(({ data }) => {
        setLoading(false);
      });
  };
  return (
    <>
      <AccordionStyle>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <HeadTitle>Advance Payments</HeadTitle>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <MuiSubmitBtn
                text="Get Advance Amounts"
                type="button"
                width="12rem"
                height="2.3rem"
                marginLeft="0px"
                onClick={() => handleCIAdvnaceAmt()}
              />
            </Grid>
            <Grid item xs={12}>
              <InvAdvancePaymentTable tableData={ciAdvancePaymentsList} loading={loading} viewOnly={viewOnly} />
            </Grid>
          </Grid>
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default CashInvoiceAdvancePayment;
