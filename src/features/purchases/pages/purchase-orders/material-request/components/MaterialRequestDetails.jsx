import React, { useEffect, useRef, useState } from 'react';
import { AccordionDetails, AccordionSummary, Button, Grid } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { AccordionStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useFieldArray, useForm } from 'react-hook-form';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import DragableTable from './DragableTable';
import LogsComponent from 'src/features/accounts/pages/journal-entry/pages/LogsComponent';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { useSelector } from 'react-redux';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import { Add, SettingsSystemDaydreamSharp } from '@mui/icons-material';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import AddNewRowMaterialRequest from './AddNewRowMaterialRequest';
import AddItemsMaterialRequest from './AddItemsMaterialRequest';
import moment from 'moment';
import { toast } from 'react-toastify';
import {
  AddMaterialRequest,
  BranchWarehouse,
  GetSingleMaterialRequest,
  SearchProduct,
  UpdateMaterialRequest,
} from '../config/MaterialRequestApi';
import { addMaterialRequestRow, resetMaterialRequestRow } from '../config/MaterialRequestSlice';
// import { resetRow } from '../config/MaterialRequestSlice';

// import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';

const MaterialRequestDetails = () => {
  const [isDraft, setIsDraft] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef();
  const { id } = useParams();

  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [referenceId, setReferenceId] = useState(null);
  const [warehouseList, setWarehouseList] = useState(null);
  const { reportBUList } = useSelector((state) => state.ReportsSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { branchWarehouseList, rowsListAdded } = useSelector((state) => state.MaterialRequestSlice);

  const {
    handleSubmit,
    control,
    setValue,
    watch,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      code: 'code',
      transaction_date: '',
      purpose: '',
      required_by: '',
      business_unit_id: '',
      scan_barcode: '',
      set_target_warehouse: '',
      comment: '',
      items: [
        {
          id: '',
          item_code: '',
          required_by: '',
          quantity: 0,
          target_warehouse: '',
          UOM: '',
          rate: '',
        },
      ],
    },
  });

  const { remove } = useFieldArray({
    control,
    name: 'items',
  });

  useEffect(() => {
    rowsListAdded &&
      rowsListAdded.length > 0 &&
      rowsListAdded.forEach((item, index) => {
        setValue(`items[${index}].quantity`, Number(watch(`items[${index}].quantity`)) + 1);
      });
  }, [rowsListAdded, watch('items')]);

  useEffect(() => {
    if (id) {
      dispatch(GetSingleMaterialRequest(id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setValue('transaction_date', data?.data?.transaction_date);
            setValue('purpose', data?.data?.purpose);
            setValue('required_by', data?.data?.required_by);
            setValue('scan_barcode', data?.data?.scan_barcode);
            setValue('set_target_warehouse', data?.data?.target_warehouse_information);
            if (data?.data?.items) {
              data?.data &&
                data?.data?.items &&
                data?.data?.items.length > 0 &&
                data?.data?.items.forEach((item, index) => {
                  setReferenceId(item.reference_id);
                  setValue(`items[${index}].quantity`, item.quantity);
                  setValue(`items[${index}].required_by`, item.required_by);
                  setValue(`items[${index}].target_warehouse`, item.target_warehouse_information);
                  setValue(`items[${index}].UOM`, item.reference_information.product_variation[0]);
                  setValue(`items[${index}].rate`, item.price);
                });
            }
          }
        });
    }
  }, []);

  const handleTransactionDate = (newValue) => {
    setIsDraft(true);
    setValue('transaction_date', newValue);
  };

  const handleRequired = (newValue) => {
    setIsDraft(true);
    setValue('required_by', newValue);
  };

  useEffect(() => {
    if (userData?.id) {
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          var buId = data?.length > 0 ? data[0]?.id : '';
          setValue('business_unit_id', buId && data[0]);
          dispatch(BranchWarehouse(watch('business_unit_id')?.id))
            .unwrap()
            .then(({ data }) => {
              if (data.success) {
                setWarehouseList(data?.data);
              }
            });
        });
    }
  }, []);

  const handleAddUpdate = (data) => {
    // Function to check and log errors
    const checkForErrors = () => {
      console.log('come here');
      // Validate inner table fields
      const items = watch('items'); // Get the items array from the form
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        console.log('come in loop', item);

        if (!item.quantity || !item.UOM || !item.required_by || !item?.target_warehouse) {
          console.log('error');
          toast.error(
            `Error in item ${i + 1}: ${
              !item.quantity
                ? 'Quantity is required.'
                : !item.UOM
                  ? 'Unit of Measure is required.'
                  : 'Required by date is required.'
            }`
          );
          return true; // Indicate that errors exist
        }
      }

      return false; // No errors
    };

    // Check for errors and return if any are found
    if (checkForErrors()) {
      return;
    }

    // Ensure at least one product is added
    if (!rowsListAdded || rowsListAdded.length === 0) {
      toast.error('Please add some products.');
      return;
    }

    const obj = {
      id: id || '',
      user_id: '', // need to confirm with rizwanbhai
      transaction_date: moment(watch('transaction_date')).format('DD-MM-YYYY'),
      purpose: watch('purpose'),
      required_by: moment(watch('required_by')).format('DD-MM-YYYY'),
      business_unit_id: watch('business_unit_id')?.id,
      scan_barcode: watch('scan_barcode'),
      target_warehouse_id: watch('set_target_warehouse')?.id,
      comment: watch('comment'),
      status: isDraft ? 'Draft' : 'Approved',
      create_date: moment(new Date()).format('DD-MM-YYYY'),
      create_time: moment(new Date()).format('hh-ss'),
      items: watch('items').map((item, index) => ({
        id: '',
        reference_id: id ? referenceId : rowsListAdded && rowsListAdded?.length !== 0 ? rowsListAdded[index].id : '',
        reference_section: 'Product',
        required_by: moment(watch(`items[${index}].required_by`)).format('DD-MM-YYYY') || '',
        quantity: item.quantity || '',
        target_warehouse_id: watch('set_target_warehouse')?.id || '',
        unit_of_measure_id: item.UOM.unit_of_id || '',
        price: item.rate || '',
      })),
      activity_log: '',
    };

    // Perform API call for update or addition
    if (id) {
      dispatch(UpdateMaterialRequest(obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            navigate('/buying/material-request');
            dispatch(resetMaterialRequestRow());
          }
        })
        .catch(() => {
          toast.error('Failed to update the material request.');
        });
    } else {
      dispatch(AddMaterialRequest(obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            navigate('/buying/material-request');
            dispatch(resetMaterialRequestRow());
          }
        })
        .catch(() => {
          toast.error('Failed to add the material request.');
        });
    }
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        marginBottom
        component={'form'}
        noValidate
        onSubmit={handleSubmit((data) => {
          handleAddUpdate(data);
        })}
      >
        <Grid item xs={6} md={3}>
          <MuiAutoComplete
            name="business_unit_id"
            label={t('branch')}
            disableClearable={true}
            list={reportBUList || []}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
            changehandler={(newValue) => {
              setValue('business_unit_id', newValue);
              setValue('set_target_warehouse', '');
              dispatch(BranchWarehouse(newValue?.id))
                .unwrap()
                .then(({ data }) => {
                  if (data.success) {
                    setWarehouseList(data?.data);
                  }
                });
            }}
            isRequired={false}
            control={control}
            rules={{
              required: false,
            }}
            placeholder={t('choose')}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <CustomDatePicker
            name="transaction_date"
            label={t('Transaction Date')}
            selected={watch('transaction_date')}
            onChange={(newValue) => handleTransactionDate(newValue)}
            required
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiAutoComplete
            name="purpose"
            label={t('Purpose')}
            list={['purchase', 'Material Transfer', 'Material Issue', 'Manufacture', 'Customer Provided']}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option || ''}
            value={watch('purpose') || ''}
            changehandler={(newValue) => {
              setValue('purpose', newValue);
              setIsDraft(true);
            }}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <CustomDatePicker
            name="required_by"
            label={t('Required By')}
            selected={watch('required_by')}
            onChange={(newValue) => handleRequired(newValue)}
            required
          />
        </Grid>

        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
        </Grid>

        <Grid item xs={6} md={3}>
          <MuiTextField
            name="scan_barcode"
            label={t('Scan Barcode')}
            isRequired={true}
            control={control}
            changehandler={() => setIsDraft(true)}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          {/* <MuiTextField
            name="set_target_warehouse"
            label={t('Set Target Warehouse')}
            isRequired={true}
            changehandler={() => setIsDraft(true)}
            control={control}
            rules={{
              required: true,
            }}
          /> */}
          <MuiAutoComplete
            name={'set_target_warehouse'}
            label={t('Set Target Warehouse')}
            list={warehouseList || []}
            getOptionLabel={(option) => option?.name || ''}
            isRequired={true}
            changehandler={(newValue) => {
              setValue('set_target_warehouse', newValue);
              setIsDraft(true);
            }}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        {/* <Grid item xs={12}>
          <DragableTable formik={formikTable} setIsDraft={setIsDraft} />
        </Grid> */}
        <Grid item xs={12}>
          <AddItemsMaterialRequest
            control={control}
            warehouseList={warehouseList || []}
            remove={remove}
            tableData={rowsListAdded || []}
            register={register}
            setValue={setValue}
            watch={watch}
            setIsDraft={setIsDraft}
          />
        </Grid>

        <Grid item xs={12}>
          <Button
            type="button"
            variant="outlined"
            color="primary"
            onClick={() => {
              setOpenModal(true);
            }}
            size="small"
            startIcon={<Add sx={{ fontSize: '1.25rem' }} />}
          >
            Add Item
          </Button>
        </Grid>

        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>Comments & Logs</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <MuiTextField
                name="comment"
                label={t('Comment')}
                rows={3}
                // disabled={viewOnly}
                changehandler={() => setIsDraft(true)}
                multiline={true}
                control={control}
                rules={{
                  required: false,
                }}
              />
              <LogsComponent />
            </AccordionDetails>
          </AccordionStyle>
        </Grid>

        <Grid item xs={12} textAlign="right">
          <Button
            type="submit"
            // onClick={() => {
            //   formikTable.handleSubmit();
            // }}
            sx={{ textTransform: 'capitalize' }}
            variant="contained"
          >
            {id && !isDraft ? 'Save as Approved' : 'Save as Draft'}
          </Button>
        </Grid>
      </Grid>
      {openModal && (
        <AddNewRowMaterialRequest openModal={openModal} setIsDraft={setIsDraft} setOpenModal={setOpenModal} />
      )}
    </>
  );
};

export default MaterialRequestDetails;
