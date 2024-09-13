import { Box, Button, Grid, TableCell, TableRow, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';

import MuiTextField from '../../../../../components/form/MuiTextField';

import AddIcon from '@mui/icons-material/Add';

import { t } from 'i18next';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  AddInsuranceClasses,
  DeleteInsuranceClasses,
  GetInsuranceClasses,
  UpdateInsuranceClasses,
} from '../config/InsuranceApi';
import MuiModal from '../../../../../components/ui/MuiModal';

import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import ClassTableActions from './ClassTableActions';
import MuiDialog from 'src/components/form/MuiDialog';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const Classes = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { viewSingleInsuranceCompany, insuranceClassesList } = useSelector((state) => state.InsuranceSlice);
  // console.log(insuranceClassesList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const [updateData, setUpdateData] = useState(null);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    insurance_company_id: id || viewSingleInsuranceCompany?.id,
  };

  useEffect(() => {
    dispatch(GetInsuranceClasses(body));
  }, [page1, rowsPerPage1]);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteInsuranceClasses(actionId)).then(() => {
        dispatch(GetInsuranceClasses(body));
        handleReset();
      });
    }
  }, [isConfirm]);

  const handleClass = (data) => {
    const body = {
      id: actionId,
      classObj: {
        class: data.class,
        insurance_company_id: id || viewSingleInsuranceCompany?.id,
      },
    };
    // if (actionId) {
    dispatch(actionId ? UpdateInsuranceClasses(body) : AddInsuranceClasses(body?.classObj)).then(() => {
      setOpen(false);
      reset();
      handleReset();
    });
  };
  const TableNameField = ({ row }) => {
    const name = (
      <Typography
        component="p"
        sx={{
          fontSize: '14px',
          fontWeight: '600',
          ':hover': {
            color: (t) => t.palette.primary.main,
            cursor: 'pointer',
          },
        }}
        onClick={() => {
          setOpen(true);
          setActionId(row?.id);
          setValue('class', row?.class);
          
        }}
      >
        <HtmlTooltip title={<Typography> {row?.class || '-'} </Typography>}>
          <span>{`${row?.class || ''}`}</span>
        </HtmlTooltip>
      </Typography>
    );
    return <CustomTableCell value={name} />;
  };

  const handleReset = () => {
    dispatch(GetInsuranceClasses(body));
    setIsConfirm(false);
    setOpenDelete(false);
    setActionId(false);
    reset();
  };

  const tableColums = [
    {
      name: 'Class',
      sortable: false,
      selector: (row) => row?.class || '',
      cell: (row) => <TableNameField {...{ row }} />,
    },

    {
      name: 'Action',
      cell: (row) => (
        <ClassTableActions
          selectedItem={row}
          setOpen={setOpen}
          setValue={setValue}
          setActionId={setActionId}
          handleReset={() => {
            handleReset();
            dispatch(GetInsuranceClasses(body));
          }}
        />
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <Box sx={{ display: 'flex', mb: '0.5rem' }}>
        <Button
          onClick={() => {
            setOpen(true);
            reset();
          }}
          size="small"
          variant="outlined"
          sx={{ textTransform: 'capitalize', ml: 'auto' }}
          startIcon={<AddIcon />}
        >
          {t('New')}
        </Button>
      </Box>
      <DataTable
        title={''}
        columns={tableColums}
        data={(insuranceClassesList && insuranceClassesList?.data) || []}
        pagination
        paginationComponent={CustomTablePagination}
        direction="auto"
        responsive
        subHeaderAlign="right"
        fixedHeader
        highlightOnHover
        pointerOnHover
        customStyles={customStyles}
      />

      <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center">{t('delete_confirmation_msg')}</Typography>
      </MuiModal>
      <MuiDialog
        open={open}
        close={() => {
          setOpen(false);
          setUpdateData(null);
          setActionId('');
          reset();
        }}
        title={`${actionId ? 'Update' : 'Add'} Class`}
        size="sm"
      >
        <Grid mt={0.5} container spacing={3} component="form" noValidate onSubmit={handleSubmit(handleClass)}>
          <Grid item xs={12}>
            <MuiTextField
              isRequired={true}
              name="class"
              // label={t('select_class')}
              label={t('class_name')}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <MuiSubmitBtn variant="contained" text={actionId ? t('update') : t('save')} />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default Classes;
