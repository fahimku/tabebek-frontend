import React, { useEffect, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleApptBulkServices } from '../../config/AddUpdateApptSlice';
import { DeleteApptAttachedItem } from '../../config/AddUpdateApptApi';

const ApptBillingBulkServices = ({ billType }) => {
  const dispatch = useDispatch();
  const { selectedBulkServices, singleApptData } = useSelector((state) => state.AddUpdateApptSlice);

  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  const handleQty = (newValue, row, index) => {
    var valueQty = Number(row?.enteredQty || 0) + Number(row?.unallocate_qty || 0);
    dispatch(
      handleApptBulkServices({
        check: 'bulkQty',
        index,
        item: row,
        value: newValue <= valueQty ? newValue : valueQty,
      })
    );
  };

  useEffect(() => {
    if (isConfirm) {
      if (actionId?.apptSID) {
        dispatch(DeleteApptAttachedItem(actionId?.apptSID))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              dispatch(
                handleApptBulkServices({
                  check: 'bulkRemove',
                  index: actionId?.index,
                })
              );
            }
            setIsConfirm(false);
            setOpenDelete(false);
          });
      } else {
        dispatch(
          handleApptBulkServices({
            check: 'bulkRemove',
            index: actionId?.index,
          })
        );
        setIsConfirm(false);
        setOpenDelete(false);
      }
    }
  }, [isConfirm]);

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      grow: '0',
      selector: (row) => {
        return row?.bill_type === 'Insurance'
          ? row?.code || row?.service_information?.code || ''
          : `SER - ${row?.code || row?.service_information?.code || ''}`;
      },
    },
    {
      name: t('desc'),
      sortable: false,
      grow: '3',
      selector: (row) => row?.english_description || row?.service_information?.english_description || '',
    },
    {
      name: t('code'),
      name: 'Available Qty',
      sortable: false,
      selector: (row) => row?.unallocate_qty || 0,
    },
    {
      name: t('qty'),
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
            // disabled={viewOnly}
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
      name: t('approval_status'),
      omit: billType === 'Insurance' ? false : true,
      sortable: false,
      selector: (row) => row?.status || 0,
    },
    {
      name: t('action'),
      cell: (row, index) => (
        <IconButton
          disabled={
            // viewOnly ||
            Number(row?.credit_note_qty) > 0
          }
          onClick={() => {
            setActionId({
              apptSID: row?.appt_service_id,
              index,
            });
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
