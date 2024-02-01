import { Grid, IconButton, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import { useSelector } from 'react-redux';

const TableAction = ({ index }) => {
  const dispatch = useDispatch();

  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      //   dispatch(
      //     handleGlobalServices({
      //       check: 'serviceDelete',
      //       sIndex: index,
      //     })
      //   );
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

const SubClassificationTable = () => {
  const dispatch = useDispatch();
  const { globalServiceList } = useSelector((state) => state.ApptClassSlice);

  const handleService = (data, index) => {
    // dispatch(
    //   handleGlobalServices({
    //     check: 'serviceData',
    //     newObj: data,
    //     index,
    //   })
    // );
  };

  const tableColums = [
    {
      name: 'Name',
      sortable: false,
      omit: false,
      selector: (row) => row?.name || '',
    },
    {
      name: 'Name',
      sortable: false,
      omit: false,
      selector: (row) => row?.name || '',
    },
    {
      name: 'Action',
      cell: (_, index) => <TableAction index={index} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const handleAddService = () => {
    // dispatch(
    //   handleGlobalServices({
    //     check: 'addService',
    //   })
    // );
  };

  return (
    <>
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
    </>
  );
};

export default SubClassificationTable;
