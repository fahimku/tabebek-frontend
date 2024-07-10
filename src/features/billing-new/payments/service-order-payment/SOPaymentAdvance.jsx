import React, { useEffect } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { AccordionDetails, AccordionSummary, Box, Grid, Tooltip, Typography } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { AccordionStyle, HeadTitle, StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { useNavigate } from 'react-router-dom';
import { handleSOPaymentAdvance, handleSOPaymentStatus } from '../config/BillsPaymentSlice';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const SOAdvancePaymentTable = ({ paymentTable, setPaymentTable, setTotalObj, totalObj, watch, viewOnly, loading }) => {
  const { patientAdvncPaymentList } = useSelector((state) => state.BillsPaymentSlice);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const CalcFunc = () => {
    var arr = [...paymentTable];
    const advanceTotal = patientAdvncPaymentList?.reduce((a, object) => {
      return a + parseFloat(object?.allocate_amount);
    }, 0);

    var allowAmt = 0;
    var unallowAmt = 0;
    var x = parseFloat(watch('receipt_amount') || 0) + advanceTotal;
    arr?.map((item) => {
      var y = parseFloat(item?.pending_amount);
      if (x >= y) {
        item.allocated = y;
        allowAmt += y;
        unallowAmt += x - y;
      } else {
        item.allocated = x;
        allowAmt += x;
        unallowAmt += 0;
      }
    });
    setTotalObj({
      ...totalObj,
      allowcated_amt: allowAmt,
      unAllowcated_amt: unallowAmt,
      diff_amt: 0,
    });
    setPaymentTable(arr);
  };

  useEffect(() => {
    CalcFunc();
  }, [patientAdvncPaymentList]);

  const handleAllocateAmt = (newValue, row, index) => {
    dispatch(handleSOPaymentStatus(true));
    const advanceAmt = parseFloat(row?.unallocated_amount);
    const value = parseFloat(newValue);
    dispatch(
      handleSOPaymentAdvance({
        check: 'allowAmt',
        newValue: value <= advanceAmt ? newValue : advanceAmt,
        index,
      })
    );
  };

  const RefName = ({ row }) => {
    const GoToServiceOrder = () => {
      if (row?.section === 'Service Order Amount') {
        navigate(`/billing/view-service-order`, {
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
        navigate(`/billing/receipts/simple-payment/${row?.branch_receipt_id}`, {
          state: {
            isView: true,
            section: row?.section,
            type: 'Receive',
          },
        });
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
      name: 'Service / Package',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.packg_details || ''} />,
      selector: (row) => row?.packg_details || '',
    },
    // {
    //   name: 'Qty',
    //   sortable: false,
    //   omit: false,
    //   grow: 0,
    //   cell: (row) => row?.packg_quantity || '-',
    //   selector: (row) => row?.packg_quantity || '',
    // },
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
              inputValue={parseFloat(row?.allocate_amount)}
              type="number"
              disabled={viewOnly}
              changehandler={(newValue) => handleAllocateAmt(newValue, row, index)}
            />
          </Box>
        );
      },
      conditionalCellStyles: [
        {
          when: (row) => row?.unallocated_amount >= 0,
          style: {
            padding: '0',
          },
        },
      ],
      selector: (row) => row?.allocate_amount || '',
    },
  ];
  return (
    <Box sx={tableInputStyle}>
      <StyledDataTable
        title=""
        columns={tableColums}
        data={patientAdvncPaymentList || []}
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

const SOPaymentAdvance = ({
  paymentTable,
  setPaymentTable,
  setTotalObj,
  totalObj,
  watch,
  viewOnly,
  handlePatientAdvnaceAmt,
  loading,
  pId,
}) => {
  const { patientAdvncPaymentList } = useSelector((state) => state.BillsPaymentSlice);

  return (
    <>
      <AccordionStyle
      // defaultExpanded={state?.section_type === 'Calendar' && patientAdvncPaymentList?.length > 0 ? true : false}
      >
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <HeadTitle>
            Advance Payments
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
              {patientAdvncPaymentList?.length > 0
                ? `(This patient have ${patientAdvncPaymentList?.length} advance amounts.)`
                : `(This patient have no advance amount.)`}
            </Typography>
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
                  onClick={() => handlePatientAdvnaceAmt(pId)}
                />
              </Grid>
            )}
            <Grid item xs={12}>
              <SOAdvancePaymentTable
                loading={loading}
                viewOnly={viewOnly}
                paymentTable={paymentTable}
                setPaymentTable={setPaymentTable}
                totalObj={totalObj}
                setTotalObj={setTotalObj}
                watch={watch}
              />
            </Grid>
          </Grid>
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default SOPaymentAdvance;
SOPaymentAdvance;
