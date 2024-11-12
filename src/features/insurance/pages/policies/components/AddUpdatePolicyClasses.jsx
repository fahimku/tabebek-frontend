import React, { useEffect, useState } from 'react';
import { Box, Button, Grid, Tab, Tabs, Typography } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../../components/form/MuiTextField';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';

import {
  AddPolicyClass,
  DeletePolicyClass,
  GetInsuranceClasses,
  GetPolicyclasses,
  UpdatePolicyClass,
  ViewPolicyClass,
} from '../config/PolicyApi';
import PolicyServices from './PolicyServices';
import PolicyPackages from './PolicyPackages';
import AddIcon from '@mui/icons-material/Add';

import MuiModal from '../../../../../components/ui/MuiModal';
import { toast } from 'react-toastify';
import { HandlePolicyPaclages, HandlePolicyServices } from '../config/PolicySlice';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import DataTable from 'react-data-table-component';
import ClassTableActions from './ClassTableActions';
import { backIconStyle, HeadTitle, HtmlTooltip, TitleWrapper } from 'src/services/shared/sharedStyle';
import i18n from 'src/i18n/i18n';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const AddUpdatePolicyClasses = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      code: '',
      policy_holder_name: '',
      policy_number: '',
      start_date: '',
      expiry_date: '',
      certificate_number: '',
      coinsurance_maximum: '',
      free_folowup_days: '',
      free_folowup_days_dental: '',
      contact_persion: '',
      credit_limit: '',
      class_id: '',
      address: '',
      insurance_company_id: '',
      coinsurance_by_id: '',
      coinsurance_patient_share: '',
      deductible_by_id: '',
    },
  });
  const {
    creditorCompaniesList,
    singlePolicy,
    insuranceClassesList,
    selectedPolicyServicesList,
    selectedPolicyPackagesList,

    policyClassList,
  } = useSelector((state) => state.PolicySlice);
  // console.log(insuranceClassesList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10000);
  const [check, setCheck] = useState(0);
  const [actionId, setActionId] = useState('');
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [isShowForm, setIsShowForm] = useState(false);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    policy_id: id || singlePolicy?.id,
  };
  // console.log(singlePolicy);

  useEffect(() => {
    dispatch(GetPolicyclasses(body));
  }, [page1, rowsPerPage1]);

  useEffect(() => {
    dispatch(HandlePolicyServices({ check: 'empty' }));
    dispatch(HandlePolicyPaclages({ check: 'empty' }));
    if (id || singlePolicy?.id) {
      dispatch(GetInsuranceClasses(id || singlePolicy?.id));
    }
  }, []);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeletePolicyClass(actionId)).then(() => {
        dispatch(GetPolicyclasses(body));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleEditClass = (selectedClass) => {
    setActionId(selectedClass);
    dispatch(ViewPolicyClass(selectedClass))
      .unwrap()
      .then(({ data: { data } }) => {
        // console.log(data);
        setValue('class_id', data?.class_id);
        setValue('approval_limit', data?.approval_limit);
        setValue('coinsurance_patient_share', data?.coinsurance_patient_share);
        setValue('pharmacy_coinsurance_maximum', data?.pharmacy_coinsurance_maximum);
        setValue('coinsurance_maximum', data?.coinsurance_maximum);
        setValue('pharmacy_approval_limit', data?.pharmacy_approval_limit);
        setValue('pharmacy_co_insurance', data?.pharmacy_coinsurance);
        setValue('coinsurance_by_id', data?.coinsurance_by_id);
        setValue('deductible_by_id', data?.deductible_by_id);
      });
  };

  const handleAddUpdatePolicyClass = (data) => {
    let arr1 = [];
    let arr2 = [];
    selectedPolicyServicesList.map((item) => {
      arr1.push(item?.id);
    });
    selectedPolicyPackagesList.map((item) => {
      arr2.push(item?.id);
    });
    const body = {
      id: actionId,
      classObj: {
        policy_id: id || singlePolicy?.id,
        approval_limit: data?.approval_limit || '',
        coinsurance_patient_share: data?.coinsurance_patient_share || '',
        coinsurance_maximum: data?.coinsurance_maximum || '',
        pharmacy_approval_limit: data?.pharmacy_approval_limit || '',
        pharmacy_coinsurance: data?.pharmacy_co_insurance || '',
        pharmacy_coinsurance_maximum: data?.pharmacy_coinsurance_maximum || '',
        class_id: data?.class_id || '',
        coinsurance_by_id: data?.coinsurance_by_id || '',
        services: arr1 || [],
        packages: arr2 || [],
      },
    };
    console.log(body);
    if (actionId) {
      dispatch(UpdatePolicyClass(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            handleReset();
          }
        });
    } else {
      dispatch(AddPolicyClass(body.classObj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            handleReset();
          }
        });
    }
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
          handleEditClass(row?.id);
          setIsShowForm(true);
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
    dispatch(HandlePolicyServices({ check: 'empty' }));
    dispatch(HandlePolicyPaclages({ check: 'empty' }));
    setActionId('');
    setIsShowForm(false);
    reset();
    const body1 = {
      start_point: page1,
      limit: rowsPerPage1,
      policy_id: id || singlePolicy?.id,
    };
    dispatch(GetPolicyclasses(body1));
  };

  const tableColums = [
    {
      name: 'Class',
      sortable: false,
      selector: (row) => row?.class || '',
      cell: (row) => <TableNameField row={row} />,
    },

    {
      name: 'Action',
      cell: (row) => (
        <ClassTableActions
          selectedItem={row}
          handleEdit={() => {
            handleEditClass(row?.id);
            setIsShowForm(true);
          }}
          fetchList={() => {
            dispatch(GetPolicyclasses(body));
          }}
        />
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <Box
        component="form"
        noValidate
        onSubmit={handleSubmit(handleAddUpdatePolicyClass)}
        // onReset={() => handleReset()}
      >
        <Grid container spacing={2}>
          {!isShowForm ? (
            <>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                  onClick={() => {
                    handleReset();

                    setIsShowForm(true);
                  }}
                  size="small"
                  variant="outlined"
                  sx={{ textTransform: 'capitalize', ml: 'auto' }}
                  startIcon={<AddIcon />}
                >
                  {t('new')}
                </Button>
              </Grid>
              <Grid item xs={12}>
                <DataTable
                  title={''}
                  columns={tableColums}
                  data={policyClassList?.data || []}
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
              </Grid>
            </>
          ) : (
            <>
              <Grid item xs={12} md={12}>
                <TitleWrapper>
                  <HeadTitle>
                    <Typography component="span" sx={backIconStyle} onClick={() => setIsShowForm(false)}>
                      {i18n.dir() === 'ltr' ? <ArrowBackIcon /> : <ArrowForwardIcon />}{' '}
                    </Typography>
                    <Typography component="span">
                      {t(actionId ? 'update_benefits_of_classes' : 'add_benefits_of_classes')}
                    </Typography>
                  </HeadTitle>
                </TitleWrapper>
              </Grid>
              <Grid item xs={12} md={12}>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={4}>
                    <MuiAutoComplete
                      name="class_id"
                      label={t('class')}
                      disableClearable={true}
                      isRequired={true}
                      list={insuranceClassesList}
                      getOptionLabel={(option) => option.class || ''}
                      control={control}
                      rules={{
                        required: true,
                      }}
                    />
                  </Grid>
                  {/* <Grid item xs={12} md={4}>
                <MuiTextField
                  name="policy_code"
                  label={t("policy_code")}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid> */}
                  <Grid item xs={12} md={4}>
                    <MuiTextField
                      name="approval_limit"
                      label={t('approval_limit')}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <MuiTextField
                      name="coinsurance_patient_share"
                      label={t('co_insurance_patient_share(%)')}
                      isRequired={true}
                      type="number"
                      changehandler={(newValue) => {
                        if (newValue >= 0 && newValue <= 100) {
                          setValue('coinsurance_patient_share', newValue);
                        } else {
                          setValue('');
                          toast.warn('please add upto 100');
                        }
                      }}
                      control={control}
                      rules={{
                        required: true,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <MuiTextField
                      isRequired={true}
                      name="coinsurance_maximum"
                      label={t('co_insurance_max')}
                      type="number"
                      control={control}
                      rules={{
                        required: true,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <MuiTextField
                      name="pharmacy_approval_limit"
                      label={t('pharmacy_approval_limit')}
                      type="number"
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <MuiTextField
                      name="pharmacy_co_insurance"
                      label={t('pharmacy_co_insurance(%)')}
                      isRequired={false}
                      type="number"
                      changehandler={(newValue) => {
                        if (newValue >= 0 && newValue <= 100) {
                          setValue('pharmacy_co_insurance', newValue);
                        } else {
                          setValue('pharmacy_co_insurance', '');
                          toast.warn('please add upto 100');
                        }
                      }}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <MuiTextField
                      name="pharmacy_coinsurance_maximum"
                      label={t('pharmacy_co_insurance_max')}
                      type="number"
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <MuiAutoComplete
                      name="coinsurance_by_id"
                      label={t('co_insurance_by')}
                      disableClearable={true}
                      list={creditorCompaniesList}
                      getOptionLabel={(option) => option.name || ''}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Box marginY={3}>
                  {/* <MuiToggle>
            <ToggleButton value="active" onClick={() => setCheck(0)}>
              {t('services')}
              <sub>{`(${selectedPolicyServicesList?.length})`}</sub>
            </ToggleButton>
            <ToggleButton value="packages" onClick={() => setCheck(1)}>
              {t('packages')}
              <sub>{`(0)`}</sub>
            </ToggleButton>
            <ToggleButton value="medicines" onClick={() => setCheck(2)}>
              {t('medicines')}
              <sub>{`(0)`}</sub>
            </ToggleButton>
          </MuiToggle> */}

                  <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs value={check}>
                      <Tab
                        onClick={() => setCheck(0)}
                        label={`${t('services ' + `(${selectedPolicyServicesList?.length})`)}`}
                      />
                      <Tab
                        onClick={() => setCheck(1)}
                        label={`${t('packages ' + `(${selectedPolicyPackagesList?.length})`)}`}
                      />
                      <Tab onClick={() => setCheck(2)} label={`${t('medicines ' + `(${0})`)}`} />
                    </Tabs>
                  </Box>

                  <Box>
                    {check === 0 ? <PolicyServices /> : null}
                    {check === 1 ? <PolicyPackages /> : null}
                    {check === 2 ? <>medicine</> : null}
                  </Box>
                </Box>
                <Box textAlign="right">
                  <MuiSubmitBtn variant="contained" text={actionId ? t('Update') : t('Save')} />
                  {/* <MuiSubmitBtn type="reset" text={t('reset')} bgColor="#FF706F" /> */}
                </Box>
              </Grid>
            </>
          )}
        </Grid>
      </Box>
      <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center">{t('delete_confirmation_msg')}</Typography>
      </MuiModal>
    </>
  );
};

export default AddUpdatePolicyClasses;

const tableHeadList = ['class', 'action'];
