import { Box, Grid, IconButton, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import SearchServiceInput from './SearchServiceInput';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { t } from 'i18next';
import { handlePatientJson } from '../../config/ApptClassSlice';
import { toast } from 'react-toastify';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';

const TableAction = ({ index, pId }) => {
  const dispatch = useDispatch();

  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        handlePatientJson({
          check: 'serviceDelete',
          sIndex: index,
          pId,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);
  return (
    <>
      <IconButton onClick={() => setOpenDelete(true)}>
        <DeleteIcon />
      </IconButton>

      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

const PatientAssignServices = ({ selectedItem }) => {
  const dispatch = useDispatch();

  const handleService = (data, index) => {
    dispatch(
      handlePatientJson({
        check: 'serviceData',
        pId: selectedItem?.patientData?.id,
        newObj: data,
        index,
      })
    );
  };

  const tableColums = [
    {
      name: 'Service',
      sortable: false,
      omit: false,
      minWidth: '30%',
      cell: (row, index) => <SearchServiceInput handleData={(data) => handleService(data, index)} row={row} />,
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      selector: (row) =>
        row?.service_description_english
          ? row?.service_description_english
          : row?.service_information?.service_description_english || '-',
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || row?.service_information?.quantity,
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => row?.price || 0,
    },
    {
      name: 'Max. Discount',
      sortable: false,
      omit: false,
      selector: (row) => (row?.max_discount ? row?.max_discount : row?.service_information?.max_discount || 0),
    },
    {
      name: 'Discount',
      sortable: false,
      omit: false,
      selector: (row) => row?.discount,
    },
    {
      name: 'Discount Amount',
      sortable: false,
      omit: false,
      selector: (row) => row?.discount_amount,
    },
    {
      name: 'Net Amount',
      sortable: false,
      omit: false,
      selector: (row) => row?.net_amount || 0,
    },
    {
      name: 'Action',
      cell: (_, index) => <TableAction index={index} pId={selectedItem?.patientData?.id} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const handleAddService = () => {
    if (selectedItem?.patientData?.id) {
      dispatch(
        handlePatientJson({
          check: 'addService',
          pId: selectedItem?.patientData?.id,
        })
      );
    } else {
      toast.warn('Please Select Patient First.');
    }
  };

  return (
    <Box
      sx={{
        padding: '1rem',
        border: '.5px solid #eee',
      }}
    >
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <StyledDataTable
            columns={tableColums}
            data={selectedItem?.serviceData}
            direction="auto"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            dense
            highlightOnHover
            pointerOnHover
          />
        </Grid>
        <Grid item xs={12}>
          <MuiSubmitBtn
            variant="outlined"
            textSize="1rem"
            marginLeft="0px"
            width="6rem"
            height="2.3rem"
            type="button"
            startIcon={<AddIcon />}
            text={t('Service')}
            onClick={() => handleAddService()}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default PatientAssignServices;
