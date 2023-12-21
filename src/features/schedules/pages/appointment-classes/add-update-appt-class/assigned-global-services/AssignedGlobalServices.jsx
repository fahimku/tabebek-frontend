import { Grid, IconButton, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { t } from 'i18next';
import { handleGlobalServices } from '../../config/ApptClassSlice';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import SearchServiceInput from '../assigned-patients/SearchServiceInput';
import { useSelector } from 'react-redux';

const TableAction = ({ index }) => {
  const dispatch = useDispatch();

  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        handleGlobalServices({
          check: 'serviceDelete',
          sIndex: index,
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

const AssignedGlobalServices = () => {
  const dispatch = useDispatch();
  const { globalServiceList } = useSelector((state) => state.ApptClassSlice);

  const handleService = (data, index) => {
    dispatch(
      handleGlobalServices({
        check: 'serviceData',
        newObj: data,
        index,
      })
    );
  };

  const tableColums = [
    {
      name: 'Service Code',
      sortable: false,
      omit: false,
      minWidth: '30%',
      cell: (row, index) => <SearchServiceInput handleData={(data) => handleService(data, index)} row={row} />,
    },
    // {
    //   name: 'Desc.',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) =>
    //     row?.service_description_english
    //       ? row?.service_description_english
    //       : row?.service_information?.service_description_english || '-',
    // },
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
      cell: (_, index) => <TableAction index={index} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const handleAddService = () => {
    dispatch(
      handleGlobalServices({
        check: 'addService',
      })
    );
  };

  return (
    <>
      <Grid item xs={12}>
        <StyledDataTable
          columns={tableColums}
          data={globalServiceList}
          direction="auto"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
          customStyles={customStyles}
        />
      </Grid>
      <Grid item xs={12}>
        <MuiSubmitBtn
          variant="contained"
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
    </>
  );
};

export default AssignedGlobalServices;
