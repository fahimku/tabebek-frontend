import React, { useEffect, useState } from 'react';
import { Grid, Box, IconButton, Typography, TextField, Autocomplete, Checkbox, Button } from '@mui/material';
import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, StyledDataTable, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { GetPTs } from '../../customers/config/CustomerApi';
import { AddCustomerGroup, GetParentCustomerGroups, UpdateCustomerGroups } from '../config/CustomerGroupApi';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import { toast } from 'react-toastify';

const AddUpdateCustomerGroup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const { customerPTList } = useSelector((state) => state.CustomerSlice);
  const { customersParentGroupList, singleCustomerGroup } = useSelector((state) => state.CustomerGroupSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);

  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      name: '',
      other_name: '',
      parent_id: '',
      payment_term_id: '',
      is_group: false,
    },
  });

  const [creditLimit, setCreditLimit] = useState([]);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState('');
  // console.log(customerPTList);

  useEffect(() => {
    dispatch(GetPTs());
    dispatch(GetParentCustomerGroups());

    if (id) {
      setValue('name', singleCustomerGroup?.name || '');
      setValue('other_name', singleCustomerGroup?.other_name || '');
      setValue('parent_id', singleCustomerGroup?.parent_information || '');
      setValue('payment_term_id', singleCustomerGroup?.payment_term_information || '');
      setValue('is_group', singleCustomerGroup?.is_group || false);
      setCreditLimit(
        (singleCustomerGroup?.credit_limit &&
          singleCustomerGroup?.credit_limit.length > 0 &&
          singleCustomerGroup?.credit_limit?.map((value) => {
            return {
              limit: value?.limit,
              so_limit: value?.so_limit,
              business_unit_id: { id: value?.business_unit_id, name: value?.business_unit },
            };
          })) ||
          []
      );
    }
  }, []);

  useEffect(() => {
    if (isConfirm) {
      handleRemoveRow();
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const handleCustomer = (data) => {
    if (creditLimit.length === 0) {
      return toast.warn('please fill one row at table');
    } else if (creditLimit.length === 1) {
      console.log('creditLimit:::', creditLimit);
      if (!creditLimit[0]?.business_unit_id || !creditLimit[0]?.so_limit || !creditLimit[0]?.limit) {
        return toast.warn('please fill the row.');
      }
    }
    const body = {
      name: data?.name || '',
      other_name: data?.other_name || '',
      parent_id: (data?.parent_id && data?.parent_id?.id) || '',
      payment_term_id: (data?.payment_term_id && data?.payment_term_id?.id) || '',
      is_group: data?.is_group,
      credit_limit:
        creditLimit.length > 0 &&
        creditLimit?.map((val) => {
          const obj = { ...val };
          obj.business_unit_id = val?.business_unit_id?.id;
          return obj;
        }),
    };
    if (id) {
      dispatch(UpdateCustomerGroups({ id, ...body }))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            navigate('/customer-groups');
            reset();
          }
        });
    } else {
      dispatch(AddCustomerGroup(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            navigate('/customer-groups');
            reset();
          }
        });
    }
  };
  const handleValueChange = (val, check, i) => {
    setCreditLimit((old) => {
      return (
        old.length > 0 &&
        old?.map((item, index) => {
          if (index === i) {
            item[check] = val;
            return item;
          }
          return item;
        })
      );
    });
  };
  const handleAddRow = () => {
    const itm = creditLimit[creditLimit.length - 1];
    if (creditLimit.length > 0) {
      if (!itm?.limit || !itm?.business_unit_id) {
        return toast.warn('please fill the rows');
      }
    }
    setCreditLimit((old) => {
      return [...old, { so_limit: '', limit: '', business_unit_id: '' }];
    });
  };
  const handleRemoveRow = () => {
    console.log('setDeleteIndex', deleteIndex)
    setCreditLimit((old) => {
      const newCreditLimit = [...old]; // Create a shallow copy of the old array
      newCreditLimit.splice(deleteIndex, 1); // Remove the item at index i
      return newCreditLimit; // Return the new array as the updated state
    });
    setDeleteIndex('');
  };

  const tableColums = [
    {
      name: 'Business Unit',
      sortable: false,
      cell: (row, i) => (
        <Autocomplete
          value={row?.business_unit_id}
          onChange={(_, newValue) => {
            handleValueChange(newValue, 'business_unit_id', i);
          }}
          sx={{ width: '100%' }}
          // inputValue={row?.business_unit_id}
          disableClearable
          options={logedinBusinessunitList || []}
          getOptionLabel={(option) => option.name || ''}
          renderInput={(params) => (
            <TextField {...params} fullWidth label="" sx={{ fieldSet: { border: 'none' } }} variant="outlined" />
          )}
        />
      ),
    },
    {
      name: 'limit',
      sortable: false,
      cell: (row, i) => (
        <TextField
          fullWidth
          value={row?.limit}
          sx={{
            width: '100%',
            fieldSet: {
              border: 'none',
            },
          }}
          onChange={(e) => {
            handleValueChange(e.target.value, 'limit', i);
          }}
          type="number"
        />
      ),
    },
    {
      name: 'Credit Limit Check',
      sortable: false,
      cell: (row, i) => (
        <Checkbox
          checked={row?.so_limit}
          onChange={(e) => {
            handleValueChange(e.target.checked, 'so_limit', i);
          }}
          size={'small'}
        />
      ),
    },

    {
      name: 'Action',
      cell: (row, index) => (
        <IconButton
          onClick={() => {
            setDeleteIndex(index);
            if (!row.limit && !row.business_unit_id && !row.so_limit) {
              handleRemoveRow();
            } else {
              setOpenDelete(true);
            }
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
      <Box sx={boxWrapper}>
        <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit((data) => handleCustomer(data))}>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>
                <GoBack to="/customer-groups" />
                {t(id ? 'Update Customer Group' : 'Add Customer Group')}
              </HeadTitle>
            </TitleWrapper>
          </Grid>

          <Grid item xs={6} md={3}>
            <MuiTextField
              name="name"
              label={t('Name')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <MuiTextField
              name="other_name"
              label={t('Other Name')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>

          <Grid item xs={6} md={3}>
            <MuiAutoComplete
              label={t('Payment Terms')}
              name="payment_term_id"
              list={customerPTList || []}
              getOptionLabel={(option) => option.payment_term || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <MuiAutoComplete
              label={t('Parent Group')}
              name="parent_id"
              list={customersParentGroupList || []}
              getOptionLabel={(option) => option.name || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={6} md={3}>
            <MuiCheckBox
              label={t('Is Group')}
              name="is_group"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <StyledDataTable
              title=""
              columns={tableColums}
              data={creditLimit || []}
              direction="auto"
              responsive
              subHeaderAlign="right"
              fixedHeader
              highlightOnHover
              pointerOnHover
            />
          </Grid>
          <Grid item xs={12}>
            <Button
              sx={{ textTransform: 'none' }}
              width="6.75rem !important"
              onClick={() => handleAddRow()}
              variant={'outlined'}
            >
              Add Row
            </Button>
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn width="8.75rem !important" variant={'contained'} text={id ? 'Update' : 'Save'} />
          </Grid>
          <Grid item xs={12} lg={6}></Grid>
        </Grid>
      </Box>
      {openDelete && (
        <MuiModal
          size="xs"
          open={openDelete}
          close={() => {
            setOpenDelete(false);
          }}
          isdelete={setIsConfirm}
        >
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default AddUpdateCustomerGroup;
