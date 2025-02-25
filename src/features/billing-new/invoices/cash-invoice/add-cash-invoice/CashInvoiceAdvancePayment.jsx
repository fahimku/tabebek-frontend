import React, { useState } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { AccordionDetails, AccordionSummary, Box, Grid, Tooltip, Typography, useTheme } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { AccordionStyle, HeadTitle, StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { handleCIAdvance, handleCashInvoiceStatus } from '../config/CashInvoiceSlice';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { getFixedAmount } from 'src/constants/helper';
import { GetCIAdvancePayments } from '../config/CashInvoiceApi';
import { t } from 'i18next';

const InvAdvancePaymentTable = ({ tableData, viewOnly, loading , soId}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAllocateAmt = (newValue, row, index) => {
    if (newValue < 0) return;
    dispatch(handleCashInvoiceStatus(true));
    const advanceAmt = parseFloat(row?.unallocated_amount);
    const value = parseFloat(newValue);
    dispatch(
      handleCIAdvance({
        check: 'allowAmt',
        newValue: value <= advanceAmt ? newValue : advanceAmt,
        index,
      })
    );
  };

  const RefName = ({ row }) => {
    var secString = '';
    const GoToServiceOrder = () => {
      if (row?.section === 'Service Order Amount') {
        navigate(`/billing/billing/view-service-order`, {
          state: {
            isView: true,
            id: row?.service_order_id,
          },
        });
      }
    };
    const GoToPayment = () => {
      if (row?.section === 'Service Order Amount') {
        navigate(`/billing/receipts/service-order-payment/${row?.branch_receipt_id}`, {
          state: {
            isView: true,
            section: 'Service Order',
            type: 'Receive',
          },
        });
      } else {
        if (row?.section !== 'Credit Note Amount') {
          navigate(`/billing/receipts/simple-payment/${row?.id}`, {
            state: {
              isView: true,
              section: row?.section,
              type: 'Receive',
            },
          });
        }
      }
    };

    if (row?.section === 'Service Order Amount' || row?.section === 'Unallocated Amount') {
      secString = `REC - ${row?.receipt_information?.receipt_number}`;
    } else if (row?.section === 'Service Order Advance Amount') {
      secString = `SO - ${row?.service_order_information?.order_number}`;
    } else if (row?.section === 'Credit Note') {
      secString = `CREDIT - ${row?.credit_note_information?.credit_number}`;
    } else if (row?.section === 'Transfer Balance') {
      const rValue = row?.transfer_balance_information[0];
      const pName = `${rValue?.patient_mrn || ''} - ${rValue?.first_name || ''} ${rValue?.middle_name || ''} ${rValue?.family_name || ''}`;
      secString = `Patient - ${pName}`;
    } else if (row?.section === 'Opening Balance') {
      secString = `${row?.opening_balance_information?.opening_balance_description} - ${row?.opening_balance_information?.opening_balance_id}`;
    }
    return secString;
    // <Box display="flex">
    //   <Tooltip title="Go to item payment">
    //     <Box className="styledLink" onClick={() => GoToPayment(row)}>
    //       {row?.section === 'Service Order Amount' && row?.service_order_information?.order_number}
    //       {row?.section === 'Credit Note Amount' && row?.invoice_information?.invoice_number}
    //       {row?.section === 'Unallocated Amount' && row?.receipt_information?.receipt_number}
    //     </Box>
    //   </Tooltip>
    //   &nbsp;-&nbsp;
    //   <Tooltip title="Go to item Order">
    //     <Box className="styledLink" onClick={() => GoToServiceOrder(row)}>
    //       {row?.section}
    //     </Box>
    //   </Tooltip>
    // </Box>
  };

  const DescColumn = ({ row }) => {
    var secString = '';
    if (row?.section === 'Service Order Amount') {
      secString = `SO - ${row?.service_order_information?.order_number}`;
    } else if (row?.section === 'Credit Note Amount') {
      secString = `${row?.section}`;
    } else if (row?.section === 'Unallocated Amount') {
      secString = `${row?.section}`;
    } else {
      secString = `${row?.section}`;
    }
    return <>{secString}</>;
  };

  const tableColums = [
    {
      name: t('no'),
      sortable: false,
      omit: false,
      grow: 0,
      selector: (_, index) => index + 1 || '-',
    },
    {
      name: t('ref_no'),
      sortable: false,
      omit: false,
      selector: (row) => <RefName row={row} />,
    },
    {
      name: t('desc'),
      sortable: false,
      omit: false,
      selector: (row) => <DescColumn row={row} />,
    },
    {
      name: t('advance_amt'),
      sortable: false,
      omit: false,
      selector: (row) => row?.unallocated_amount || '',
    },
    {
      name: t('allocated_amt'),
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.allocate_amount) || '',
    },
    // {
    //   name: t('allocated_amt'),
    //   sortable: false,
    //   omit: false,
    //   cell: (row, index) => {
    //     return (
    //       <Box
    //         sx={{
    //           ':hover': {
    //             display: 'flex',
    //             justifyContent: 'center',
    //             alignItems: 'center',
    //             border: viewOnly ? '' : '.3px solid #c5c5c5',
    //             height: '100%',
    //           },
    //         }}
    //       >
    //         <MuiTextField
    //           inputValue={getFixedAmount(row?.allocate_amount)}
    //           type="number"
    //           // disabled={viewOnly}
    //           disabled={true}
    //           changehandler={(newValue) => handleAllocateAmt(newValue, row, index)}
    //         />
    //       </Box>
    //     );
    //   },
    //   conditionalCellStyles: [
    //     {
    //       when: (row) => row?.allocate_amount >= 0,
    //       style: {
    //         padding: '0',
    //       },
    //     },
    //   ],
    //   selector: (row) => row?.english_description || '',
    // },
  ];

  console.log(tableData,"tableData");
  console.log(soId,"soId");
  const filteredData = tableData.filter(item => item?.service_order_id === soId);
  
  return (
    <Box sx={tableInputStyle}>
      <StyledDataTable
        title=""
        columns={tableColums}
        data={filteredData || []}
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

const CashInvoiceAdvancePayment = () => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { ciAdvancePaymentsList, SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const { id } = useParams();
  const theme = useTheme();  

  const [loading, setLoading] = useState(false);

  const handleCIAdvnaceAmt = () => {
    const soArr = SOInvData?.services?.map((i) => i?.service_order_id);
    const body = {
      patient_id: SOInvData?.patient_id,
      invoice_id: id || '',
      service_order_id: soArr || [],
    };
    setLoading(true);
    dispatch(GetCIAdvancePayments(body))
      .unwrap()
      .then(({ data }) => {
        dispatch(
          handleCIAdvance({
            check: 'list',
            newList: data?.data,
          })
        );
        setLoading(false);
      });
  };

  return (
    <>
      <AccordionStyle
      // defaultExpanded={state?.section_type === 'Calendar' && ciAdvancePaymentsList?.length > 0 ? true : false}
      >
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <HeadTitle>
            {t('advance_payments')}
            <Typography
              component="span"
              sx={{
                color: theme.palette.grey.dark,
                fontSize: '12px',
                marginLeft: '.3rem',
                fontStyle: 'oblique',
                textTransform: 'initial',
              }}
            >
              {ciAdvancePaymentsList?.length > 0
                ? `(This patient have ${ciAdvancePaymentsList?.length} advance amounts.)`
                : `(This patient have no advance amount.)`}
            </Typography>
          </HeadTitle>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2}>
            {!viewOnly && (
              <Grid item xs={12}>
                <MuiSubmitBtn
                  text={t('get_advance_amt')}
                  type="button"
                  width="12rem"
                  height="2.3rem"
                  marginLeft="0px"
                  onClick={() => handleCIAdvnaceAmt()}
                />
              </Grid>
            )}
            <Grid item xs={12}>
              <InvAdvancePaymentTable tableData={ciAdvancePaymentsList} loading={loading} viewOnly={viewOnly} soId={state?.soId}/>
            </Grid>
          </Grid>
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default CashInvoiceAdvancePayment;
