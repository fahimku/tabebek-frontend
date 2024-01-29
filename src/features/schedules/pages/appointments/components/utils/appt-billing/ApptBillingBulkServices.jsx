import React, { useEffect, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { handleApptBulkServices } from '../../../config/AppointmentSlice';
import MuiModal from 'src/components/ui/MuiModal';
import MuiTextField from 'src/components/form/MuiTextField';
import { getDiscountAmount, getGrossAmount } from 'src/constants/helper';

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

const ApptBillingBulkServices = ({ billType }) => {
  const dispatch = useDispatch();
  const { selectedBulkServices, appointmentData } = useSelector((state) => state.AppointmentSlice);

  const [actionId, setActionId] = useState('');
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  const handleQty = (newValue, row, index) => {
    dispatch(
      handleApptBulkServices({
        check: 'bulkQty',
        index,
        item: row,
        value: newValue <= row?.actual_quantity ? newValue : row?.actual_quantity,
      })
    );
  };

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        handleApptBulkServices({
          check: 'bulkRemove',
          index: actionId,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const handleNetAmount = (row) => {
    var nQty = row?.quantity;
    return handleServiceNetAmt(row, nQty, appointmentData?.patient_id?.country_id);
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      grow: '0',
      selector: (row) => row?.code || '',
    },
    {
      name: 'Desc.',
      sortable: false,
      grow: '3',
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Available Qty',
      sortable: false,
      selector: (row) => row?.actual_quantity || '',
    },
    {
      name: 'Qty',
      sortable: false,
      cell: (row, index) => (
        <Box
          sx={{
            ':hover': {
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              border: '.3px solid #c5c5c5',
              height: '100%',
            },
          }}
        >
          <MuiTextField
            inputValue={Math.round(row?.quantity)}
            type="number"
            changehandler={(newValue) => handleQty(newValue, row, index)}
          />
        </Box>
      ),
      conditionalCellStyles: [
        {
          when: (row) => row?.quantity >= 0,
          style: {
            padding: '0',
          },
        },
      ],
      selector: (row) => row?.quantity || '',
    },
    {
      name: 'Approval Status',
      omit: billType === 'Insurance' ? false : true,
      sortable: false,
      selector: (row) => row?.status || 0,
    },
    {
      name: 'Action',
      cell: (row, index) => (
        <IconButton
          onClick={() => {
            setActionId(index);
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

  return (
    <>
      <Box
        sx={[
          tableInputStyle,
          {
            marginBottom: '10px',
          },
        ]}
      >
        {selectedBulkServices?.length > 0 && (
          <StyledDataTable
            title=""
            columns={tableColums}
            data={selectedBulkServices || []}
            direction="auto"
            responsive
            subHeaderAlign="right"
            fixedHeader
            highlightOnHover
            pointerOnHover
          />
        )}
      </Box>
      <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center" fontSize={18}>
          {t('delete_confirmation_msg')}
        </Typography>
      </MuiModal>
    </>
  );
};

export default ApptBillingBulkServices;
