import React, { useCallback, useEffect, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import MuiTextField from 'src/components/form/MuiTextField';
import DataTable from 'react-data-table-component';
import { getDiscountAmount, getGrossAmount } from 'src/constants/helper';
import {
  handleSelectedServicesAndPackages,
  removeSelectedServicesAndPackages,
} from 'src/features/clinical/config/ClinicalSlice';

const handleServiceNetAmt = (row, nQty, c_id) => {
  var taxCountryId = row?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
  var sGrossAmt = getGrossAmount(nQty, row?.price);
  var sDiscAmt = getDiscountAmount(row?.discount, nQty, row?.price);
  var sNetBeforeVat = sGrossAmt - sDiscAmt;
  var sVatAmt = (sNetBeforeVat / 100) * row?.tax_information?.precentage;
  var sVatExmpt = taxCountryId ? sVatAmt : 0;
  var sNetAmt = sNetBeforeVat + sVatAmt - sVatExmpt;
  return sNetAmt;
};

const InnerPackageServices = ({ selectedItem, billType }) => {
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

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
    {
      name: 'Qty',
      sortable: false,
      selector: (row) => row?.quantity * selectedItem?.quantity || '-',
    },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => {
        const nQty = row?.quantity * selectedItem?.quantity;
        return handleServiceNetAmt(row, nQty, SingleAptClinicObj?.country_id);
      },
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
          data={selectedItem?.services || []}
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

const InvestigationNewServicesPackages = ({ billType, loading }) => {
  const dispatch = useDispatch();
  const { selectedServicesAndPackages, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const [actionId, setActionId] = useState('');
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [displayData, setDisplayData] = useState([]);

  const handleQty = (newValue, row, index) => {
    dispatch(
      handleSelectedServicesAndPackages({
        check: 'qty',
        index,
        item: row,
        value: newValue,
      })
    );
  };

  useEffect(() => {
    const servicesArr = [...selectedServicesAndPackages];
    const newArrSer = [];
    servicesArr.map((val) => {
      if (val.type === 'Package') {
        val?.services.map((itm) => {
          const nQty = itm?.quantity * val?.quantity;
          newArrSer.push({
            isService: false,
            ...{ net_amount: handleServiceNetAmt(itm, nQty, SingleAptClinicObj?.country_id), ...val },
          });
        });
      } else {
        newArrSer.push({ isService: true, ...val });
      }
    });
    setDisplayData(newArrSer);
  }, [selectedServicesAndPackages]);

  useEffect(() => {
    if (isConfirm) {
      dispatch(removeSelectedServicesAndPackages({ index: actionId }));
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const handleNetAmount = (row) => {
    if (row?.type === 'Service') {
      var nQty = row?.quantity;
      return handleServiceNetAmt(row, nQty, SingleAptClinicObj?.country_id);
    } else {
      var newNetAmt = 0;
      row?.services?.forEach((i) => {
        var nQty = row?.quantity * i?.quantity;
        newNetAmt += handleServiceNetAmt(i, nQty, SingleAptClinicObj?.country_id);
      });
      return newNetAmt;
    }
  };
  console.log('setDisplayData', displayData);
  const IsDisableQty = (row) => billType === 'Insurance' && row?.approval_status === 'Completed';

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
    {
      name: 'Qty',
      sortable: false,
      cell: (row, index) => {
        return row?.type !== 'Consultation' ? (
          <MuiTextField
            inputValue={Math.round(row?.quantity)}
            type="number"
            disabled={row?.status === 'Approved' ? true : !row.isService || IsDisableQty(row)}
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
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => (row.type === 'Package' ? row?.net_amount : handleNetAmount(row)),
    },
    {
      name: 'Approval Status',
      omit: billType === 'Insurance' ? false : true,
      sortable: false,
      selector: (row) => row?.status || 0,
    },
    // {
    //   name: 'Action',
    //   cell: (row, index) => (
    //     <IconButton
    //       disabled
    //       onClick={() => {
    //         setActionId(index);
    //         setOpenDelete(true);
    //       }}
    //     >
    //       <DeleteIcon />
    //     </IconButton>
    //   ),
    //   allowOverflow: true,
    //   button: true,
    // },
  ];

  const ExpandedComponent = useCallback(
    ({ data }) => <InnerPackageServices selectedItem={data} billType={billType} />,
    [selectedServicesAndPackages]
  );

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={tableColums}
          data={displayData || []} //selectedServicesAndPackages || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          highlightOnHover
          pointerOnHover
          // expandableRows
          // expandableRowDisabled={(row) => (row.services?.length > 0 ? false : true)}
          // expandableRowsComponent={ExpandedComponent}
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

export default InvestigationNewServicesPackages;
