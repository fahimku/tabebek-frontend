import { Grid, TableCell, TableRow, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import MuiPagination from '../../../../../components/form/MuiPagination';
import MuiTextField from '../../../../../components/form/MuiTextField';
import MuiIcon from '../../../../../components/ui/MuiIcon';
import MuiTable from '../../../../../components/ui/MuiTable';
import NoData from '../../../../../components/ui/NoData';
import SystemUpdateAltIcon from '@mui/icons-material/SystemUpdateAlt';
import { HeadTitle, TitleWrapper } from '../../../../../services/shared/sharedStyle';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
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
  ViewSingleInsuranceClasses,
} from '../config/InsuranceApi';
import MuiModal from '../../../../../components/ui/MuiModal';
import GoBack from 'src/components/ui/GoBack';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import ClassTableActions from './ClassTableActions';
import MuiDialog from 'src/components/form/MuiDialog';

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
    if (actionId) {
      dispatch(UpdateInsuranceClasses(body)).then(() => {
        handleReset();
      });
    } else {
      dispatch(AddInsuranceClasses(body?.classObj)).then(() => {
        handleReset();
      });
    }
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
    },

    {
      name: 'Action',
      cell: (row) => (
        <ClassTableActions
          selectedItem={row}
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
      <Box></Box>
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
        }}
        title={`${updateData ? 'Update' : 'Add'} Class`}
        size="sm"
      >
        <Grid container spacing={3} component="form" noValidate onSubmit={handleSubmit(handleClass)}>
          <Grid item xs={12} md={6}>
            <MuiTextField
              isRequired={true}
              name="class"
              label={t('select_class')}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiSubmitBtn text={actionId ? t('update') : t('save')} />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default Classes;
