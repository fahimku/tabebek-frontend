import React, { useState } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { AccordionDetails, AccordionSummary, Box, Grid, Tooltip, Typography } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { AccordionStyle, HeadTitle, StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { GetAdvancePayments } from '../config/BillsPaymentApi';
import { toast } from 'react-toastify';
import { handleAdvancePayment, handlePaymentInv, handleSOPaymentStatus } from '../config/BillsPaymentSlice';
import { getFixedAmount } from 'src/constants/helper';
import ShowInfoIcon from 'src/components/ui/ShowInfoIcon';

const SettleAdvance = ({ viewOnly, control, watch, setValue }) => {
  const dispatch = useDispatch();
  const { advancePaymentList } = useSelector((state) => state?.BillsPaymentSlice);
  const [loading, setLoading] = useState(false);

  const handleAllocateAmt = (newValue, row, index) => {
    dispatch(handleSOPaymentStatus(true));
    const advanceAmt = parseFloat(row?.unallocated_amount);
    const value = parseFloat(newValue);
    dispatch(
      handleAdvancePayment({
        check: 'allowAmt',
        newValue: value <= advanceAmt ? newValue : advanceAmt,
        index,
      })
    );
    dispatch(
      handleAdvancePayment({
        check: 'advanceTotal',
      })
    );
    dispatch(
      handlePaymentInv({
        check: 'paymentInvCalc',
        receiptAmt: watch('receipt_amount'),
      })
    );
  };

  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      width: '5rem',
      selector: (_, index) => `${index + 1}.` || '-',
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
              width: '100%',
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
              type="number"
              disabled={viewOnly}
              inputValue={Number(getFixedAmount(row?.allocate_amount)).toString()}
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
      selector: (row) => row?.allocate_amount || '',
    },
  ];

  const handleAdvanceAmt = () => {
    if (!watch('patient_id')?.id) return toast.warn('please select patient first.');
    setLoading(true);
    dispatch(
      GetAdvancePayments({
        patient_id: watch('patient_id')?.id,
      })
    ).then(() => {
      setLoading(false);
    });
  };

  return (
    <>
      <AccordionStyle defaultExpanded={advancePaymentList > 0 ? true : false}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <HeadTitle>
            Settle Advance
            <Typography
              component="span"
              sx={{
                color: (t) => t.palette.gray.dark,
                fontSize: '12px',
                marginLeft: '.3rem',
                fontStyle: 'oblique',
                textTransform: 'initial',
              }}
            >
              {watch('patient_id')?.id
                ? advancePaymentList?.length > 0
                  ? `(This patient have ${advancePaymentList?.length} advance amounts.)`
                  : `(This patient have no advance amount.)`
                : ''}
            </Typography>
            {/* <ShowInfoIcon
              title={
                advancePaymentList?.length > 0
                  ? `This patient has ${advancePaymentList?.length} advance amount.`
                  : 'This patient has no advance amount.'
              }
              type="hover"
            /> */}
          </HeadTitle>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2}>
            {!viewOnly && (
              <Grid item xs={12}>
                <MuiSubmitBtn
                  text="Get Advance Amounts"
                  type="button"
                  width="12rem"
                  height="2.3rem"
                  marginLeft="0px"
                  onClick={() => handleAdvanceAmt()}
                />
              </Grid>
            )}
            <Grid item xs={12}>
              {advancePaymentList?.length > 0 && (
                <Box sx={tableInputStyle}>
                  <StyledDataTable
                    title=""
                    columns={tableColums}
                    data={advancePaymentList || []}
                    progressPending={loading}
                    progressComponent={<LinearIndeterminate />}
                    direction="auto"
                    responsive
                    subHeaderAlign="right"
                    fixedHeader
                    pointerOnHover
                  />
                </Box>
              )}
            </Grid>
          </Grid>
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default SettleAdvance;
