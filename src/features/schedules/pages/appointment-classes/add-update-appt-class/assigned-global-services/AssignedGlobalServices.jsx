import { AccordionDetails, AccordionSummary, Box, IconButton, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { AccordionStyle, HeadTitle, StyledDataTable } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { t } from 'i18next';
import {
  handleClassAvailabilityTable,
  handleGlobalServices,
  handleOpenServiceModel,
} from '../../config/ApptClassSlice';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import { useSelector } from 'react-redux';
import AssignServicesModel from '../assigned-patients/assigned-services-model';
import i18n from 'src/i18n/i18n';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const TableAction = ({ index, viewOnly }) => {
  const dispatch = useDispatch();

  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(handleClassAvailabilityTable({ check: 'empty' }));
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
      <IconButton disabled={viewOnly} onClick={() => setOpenDelete(true)}>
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

const AssignedGlobalServices = ({ viewOnly }) => {
  const dispatch = useDispatch();
  const { globalServiceList, assignPatientJson } = useSelector((state) => state.ApptClassSlice);

  useEffect(() => {
    dispatch(handleClassAvailabilityTable({ check: 'empty' }));
  }, [globalServiceList]);

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      cell: (row) => row?.code || row?.service_code || '-',
    },
    {
      name: 'Description.',
      sortable: false,
      minWidth: '30%',
      omit: false,
      selector: (row) =>
        row[i18n.dir() === 'ltr' ? 'english_description' : 'arabic_description'] ||
        row[i18n.dir() === 'ltr' ? 'service_description_english' : 'service_description_arabic'] ||
        '-',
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
      cell: (_, index) => <TableAction index={index} viewOnly={viewOnly} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const handleAddService = () => {
    dispatch(
      handleOpenServiceModel({
        open: true,
        isForGlobal: true,
      })
    );

    // dispatch(
    //   handleGlobalServices({
    //     check: 'addService',
    //   })
    // );
  };

  return (
    <>
      <AccordionStyle>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <HeadTitle>Assigned Services: {`(${globalServiceList?.length})`} </HeadTitle>
        </AccordionSummary>
        <AccordionDetails>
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
          <Box marginTop={2}>
            {!viewOnly && (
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
            )}
          </Box>
        </AccordionDetails>
      </AccordionStyle>
      <AssignServicesModel />
    </>
  );
};

export default AssignedGlobalServices;
