import React, { useEffect, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { handleBillPackageService, handleConsentApiCall } from '../../../config/AppointmentSlice';
import MuiModal from 'src/components/ui/MuiModal';
import MuiTextField from 'src/components/form/MuiTextField';
import DataTable from 'react-data-table-component';
import { cashItemsCalculation } from 'src/utils/billingCalculations';
import { getDiscountAmount, getGrossAmount } from 'src/constants/helper';

const InnerPackageServices = ({ selectedItem, billType }) => {
  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => row?.code || '-',
    },
    {
      name: 'Desc.',
      sortable: false,
      selector: (row) => row?.english_description || '-',
    },
    // {
    //   name: 'Price',
    //   sortable: false,
    //   selector: (row) => row?.price || 0,
    // },
    {
      name: 'Qty',
      sortable: false,
      selector: (row) => row?.quantity * selectedItem?.quantity || '-',
    },
    // {
    //   name: 'Gross',
    //   sortable: false,
    //   selector: (row) => row?.price * selectedItem?.quantity || 0,
    // },
    // {
    //   name: 'Discount Amt.',
    //   sortable: false,
    //   selector: (row) => row?.discount_amount * selectedItem?.quantity || 0,
    // },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => row?.net_amount * selectedItem?.quantity,
    },
    {
      name: 'Approval Status',
      omit: billType === 'Insurance' ? false : true,
      sortable: false,
      selector: (row) => row?.status || 0,
    },
  ];
  return (
    <>
      <Box
        sx={{
          margin: '1rem',
          border: (t) => `1px solid ${t.palette.gray.light}`,
          borderRadius: '10px',
        }}
      >
        <DataTable
          title=""
          columns={tableColums}
          data={selectedItem?.services}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          highlightOnHover
          pointerOnHover
          dense
        />
      </Box>
    </>
  );
};

const ApptBillingNewServicesPackages = ({ billType }) => {
  const dispatch = useDispatch();
  const { singlePackageServicesList, appointmentData } = useSelector((state) => state.AppointmentSlice);
  console.log(appointmentData);

  const [actionId, setActionId] = useState('');
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [tableData, setTableData] = useState([]);

  // const calcFunc = (arr) => {
  //   console.log(appointmentData);
  //   const { newArr } = cashItemsCalculation(arr, appointmentData?.patient_id?.country_id);
  //   setTableData(newArr);
  // };

  // useEffect(() => {
  //   calcFunc(singlePackageServicesList);
  // }, [singlePackageServicesList]);

  const handleQty = (newValue, row, index) => {
    dispatch(
      handleBillPackageService({
        check: 'qty',
        index,
        item: row,
        value: newValue,
      })
    );
  };

  useEffect(() => {
    if (isConfirm) {
      dispatch(handleConsentApiCall(false));
      dispatch(
        handleBillPackageService({
          check: 'remove',
          item: actionId,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const IsDisableQty = (row) => billType === 'Insurance' && row?.approval_status === 'Completed';

  const handlePrice = (row) => {
    if (row?.type === 'Service') {
      return row?.price * row?.quantity;
    } else {
      var newPrice = 0;
      row?.services?.forEach((i) => {
        newPrice += i?.price * row?.quantity;
      });
      return newPrice;
    }
  };

  const handleNetAmount = (row) => {
    if (row?.type === 'Service') {
      var taxCountryId = row?.tax_information?.exclude_nationality
        ?.split(',')
        ?.find((x) => x == appointmentData?.patient_id?.country_id);
      var sGrossAmt = getGrossAmount(row?.quantity, row?.price);
      var sDiscAmt = getDiscountAmount(row?.discount, row?.quantity, row?.price);
      var sNetBeforeVat = sGrossAmt - sDiscAmt;
      var sVatAmt = (sNetBeforeVat / 100) * row?.tax_information?.precentage;
      var sVatExmpt = taxCountryId ? sVatAmt : 0;
      var sNetAmt = sNetBeforeVat + sVatAmt - sVatExmpt;

      return sNetAmt;
    } else {
      var newNetAmt = 0;
      row?.services?.forEach((i) => {
        newNetAmt += i?.net_amount * row?.quantity;
      });
      return newNetAmt;
    }
  };

  const handleDiscount = (row) => {
    if (row?.type === 'Service') {
      return row?.quantity * row?.discount_amount;
    } else {
      var newDiscAmt = 0;
      row?.services?.forEach((i) => {
        newDiscAmt += i?.discount_amount * row?.quantity;
      });
      return newDiscAmt;
    }
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => row?.code || '',
    },
    {
      name: 'Desc.',
      sortable: false,
      selector: (row) => row?.english_description || '',
    },
    // {
    //   name: 'Price',
    //   sortable: false,
    //   selector: (row) => (row?.type === 'Service' ? row?.price : '-'),
    // },
    {
      name: 'Qty',
      sortable: false,
      cell: (row, index) => {
        return row?.type !== 'Consultation' ? (
          <MuiTextField
            inputValue={Math.round(row?.quantity)}
            type="number"
            disabled={IsDisableQty(row)}
            changehandler={(newValue) => handleQty(newValue, row, index)}
          />
        ) : (
          row?.quantity
        );
      },
      conditionalCellStyles: [
        {
          when: (row) => IsDisableQty(row),
          style: {
            backgroundColor: '#e0e0e0',
          },
        },
      ],
      selector: (row) => row?.quantity || '',
    },
    // {
    //   name: 'Gross',
    //   sortable: false,
    //   selector: (row) => handlePrice(row) || '-',
    // },
    // {
    //   name: 'Discount Amt.',
    //   sortable: false,
    //   selector: (row) => handleDiscount(row) || 0,
    // },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => handleNetAmount(row),
    },
    {
      name: 'Approval Status',
      omit: billType === 'Insurance' ? false : true,
      sortable: false,
      selector: (row) => row?.status || 0,
    },
    {
      name: 'Action',
      cell: (row) => (
        <IconButton
          onClick={() => {
            setActionId(row);
            setOpenDelete(true);
          }}
        >
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = ({ data }) => <InnerPackageServices selectedItem={data} billType={billType} />;

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={tableColums}
          data={singlePackageServicesList}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          highlightOnHover
          pointerOnHover
          expandableRows
          expandableRowDisabled={(row) => (row.services?.length > 0 ? false : true)}
          expandableRowsComponent={ExpandedComponent}
        />
      </Box>
      <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center" fontSize={18}>
          {t('delete_confirmation_msg')}
        </Typography>
      </MuiModal>
    </>
  );
};

export default ApptBillingNewServicesPackages;
