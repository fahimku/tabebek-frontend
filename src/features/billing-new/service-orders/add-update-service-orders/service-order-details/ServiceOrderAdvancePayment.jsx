import React, { useState } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { AccordionDetails, AccordionSummary, Box, Grid, Tooltip, Typography } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { AccordionStyle, HeadTitle, StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { useLocation, useNavigate } from 'react-router-dom';
import { getFixedAmount } from 'src/constants/helper';
import { GetUnallocatedPayments } from '../../config/ServiceOrderApi';
import { toast } from 'react-toastify';
import { handleUnallocateAmount } from '../../config/ServiceOrderSlice';

const SOPaymentTable = ({ tableData, viewOnly, loading }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAllocateAmt = (newValue, row, index) => {
    // dispatch(handleCashInvoiceStatus(true));
    const advanceAmt = parseFloat(row?.unallocated_amount);
    const value = parseFloat(newValue);
    dispatch(
      handleUnallocateAmount({
        check: 'allowAmt',
        newValue: value <= advanceAmt ? newValue : advanceAmt,
        index,
      })
    );
  };

  const RefName = ({ row }) => {
    const GoToServiceOrder = () => {
      if (row?.section === 'Service Order Amount') {
        navigate(`/view-service-order`, {
          state: {
            isView: true,
            id: row?.service_order_id,
          },
        });
      }
    };
    const GoToPayment = () => {
      if (row?.section === 'Service Order Amount') {
        navigate(`/receipts/service-order-payment/${row?.branch_receipt_id}`, {
          state: {
            isView: true,
            section: 'Service Order',
            type: 'Receive',
          },
        });
      } else {
        if (row?.section !== 'Credit Note Amount') {
          navigate(`/receipts/simple-payment/${row?.id}`, {
            state: {
              isView: true,
              section: row?.section,
              type: 'Receive',
            },
          });
        }
      }
    };
    return (
      <Box display="flex">
        <Tooltip title="Go to item payment">
          <Box className="styledLink" onClick={() => GoToPayment(row)}>
            {row?.section === 'Service Order Amount' && row?.service_order_information?.order_number}
            {row?.section === 'Credit Note Amount' && row?.invoice_information?.invoice_number}
            {row?.section === 'Unallocated Amount' && row?.receipt_information?.receipt_number}
          </Box>
        </Tooltip>
        &nbsp;-&nbsp;
        <Tooltip title="Go to item Order">
          <Box className="styledLink" onClick={() => GoToServiceOrder(row)}>
            {row?.section}
          </Box>
        </Tooltip>
      </Box>
    );
  };
  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      grow: 0,
      selector: (_, index) => index + 1 || '-',
    },
    {
      name: 'Ref. Name',
      sortable: false,
      omit: false,
      selector: (row) => <RefName row={row} />,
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
              inputValue={getFixedAmount(row?.allocate_amount)}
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

const ServiceOrderAdvancePayment = ({ viewOnly, watch }) => {
  const dispatch = useDispatch();
  const { unallocatedPaymentList } = useSelector((state) => state.ServiceOrderSlice);
  const { state } = useLocation();

  const [loading, setLoading] = useState(false);

  const handleAdvanceAmt = () => {
    if (!watch('patient_id')?.id) toast.warn('Please select patient first');
    else {
      const body = {
        patient_id: watch('patient_id')?.id,
        invoice_id: '',
      };
      setLoading(true);
      dispatch(GetUnallocatedPayments(body))
        .unwrap()
        .then(({ data }) => {
          setLoading(false);
        });
    }
  };

  return (
    <>
      <AccordionStyle>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <HeadTitle>
            Advance Payments
            {/* <Typography
              component="span"
              sx={{
                color: (t) => t.palette.gray.dark,
                fontSize: '12px',
                marginLeft: '.3rem',
                fontStyle: 'oblique',
                textTransform: 'initial',
              }}
            >
              {unallocatedPaymentList?.length > 0
                ? `(This patient have ${unallocatedPaymentList?.length} advance amounts.)`
                : `(This patient have no advance amount.)`}
            </Typography> */}
          </HeadTitle>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2}>
            {!viewOnly && (
              <Grid item xs={12} paddingTop="0px">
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
              <SOPaymentTable tableData={unallocatedPaymentList} loading={loading} viewOnly={viewOnly} />
            </Grid>
          </Grid>
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default ServiceOrderAdvancePayment;
