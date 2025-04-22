import React, { useEffect, useRef, useState } from 'react';
import { AccordionDetails, AccordionSummary, Box, Button, Grid } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { AccordionStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useFieldArray, useForm } from 'react-hook-form';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import DragableTable from './DragableTable';
import LogsComponent from './LogsComponent';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { useSelector } from 'react-redux';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import { Add } from '@mui/icons-material';
import AddNewRowMaterialRequest from './AddNewRowMaterialRequest';
import AddItemsMaterialRequest from './AddItemsMaterialRequest';
import moment from 'moment';
import { toast } from 'react-toastify';
import {
  AddMaterialRequest,
  BranchWarehouse,
  GetBranchUsersMtReq,
  GetSingleMaterialRequest,
  GetStaffWarehouse,
  UpdateMaterialRequest,
} from '../config/MaterialRequestApi';
import { handleMtReqActivityLogs, handleResetAllMtReq } from '../config/MaterialRequestSlice';
import { getToday } from 'src/constants/helper';

const MaterialRequestDetails = ({ isViewOnly }) => {
  const [isDraft, setIsDraft] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef();
  const { id } = useParams();

  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [usersList, setUsersList] = useState([]);
  const [referenceId, setReferenceId] = useState(null);
  const [warehouseList, setWarehouseList] = useState(null);
  const { reportBUList } = useSelector((state) => state.ReportsSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { singleMtReq, activityLogs, rowsListAdded } = useSelector((state) => state.MaterialRequestSlice);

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
      transaction_date: getToday(),
      purpose: '',
      required_by: '',
      user_id: '',
      business_unit_id: '',
      scan_barcode: '',
      set_target_warehouse: '',
      comment: '',
      items: [
        {
          id: '',
          product_id: '',
          item_code: '',
          reference_id: '',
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
        if (index === rowsListAdded.length - 1) {
          setValue(`items[${index}].quantity`, item?.quantity || 1);
        }
        if (item?.product_id) {
          setValue(`items.${index}.id`, item?.id)
          setValue(`items.${index}.product_id`, item?.product_id)
        } else {
          setValue(`items.${index}.product_id`, item?.id)
          setValue(`items.${index}.id`, "")
        }
        setValue(`items.${index}.UOM`, item?.unit_of_measure_infromation?.representation || item?.unit_type_information?.representation)
      });

    const items = watch("items");

    if (watch("required_by")) {
      items.forEach((_, index) => {
        setValue(`items.${index}.required_by`, watch("required_by"))
      })
    }

    if (watch("set_target_warehouse")) {
      items.forEach((_, index) => {
        setValue(`items.${index}.target_warehouse`, watch("set_target_warehouse"))
      })
    }
  }, [rowsListAdded, watch('items')]);

  const viewApiCall = (ID) => {
    dispatch(GetSingleMaterialRequest(id || ID))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setValue('transaction_date', data?.data?.transaction_date ? new Date(data?.data?.transaction_date) : getToday());
          setValue('purpose', data?.data?.purpose);
          setValue('required_by', data?.data?.required_by ? new Date(data?.data?.required_by) : '');
          setValue('user_id', data?.data?.user_information || '');
          setValue('scan_barcode', data?.data?.scan_barcode);
          setValue('set_target_warehouse', data?.data?.target_warehouse_information);
          if (data?.data?.items) {
            data?.data &&
              data?.data?.items &&
              data?.data?.items.length > 0 &&
              data?.data?.items.forEach((item, index) => {
                setReferenceId(item.reference_id);
                setValue(`items[${index}].id`, item?.id || "");
                setValue(`items[${index}].reference_id`, item.reference_id);
                setValue(`items[${index}].quantity`, item.quantity);
                setValue(`items.${index}.required_by`, item?.required_by ? new Date(item.required_by) : '');
                setValue(`items.${index}.target_warehouse`, item.target_warehouse_information);
                setValue(`items[${index}].UOM`, item?.unit_of_measure_infromation?.representation);
                // setValue(`items[${index}].rate`, item.price);
              });
          }
        }
        return data;
      });
  };

  useEffect(() => {
    if (id) {
      viewApiCall();
    }
  }, []);


  useEffect(() => {
    if (!id) {
      const items = watch("items");
      if (watch("required_by")) {
        items.forEach((_, index) => {
          setValue(`items.${index}.required_by`, watch("required_by"))
        })
      }

      if (watch("set_target_warehouse")) {
        items.forEach((_, index) => {
          setValue(`items.${index}.target_warehouse`, watch("set_target_warehouse"))
        })
      }
      if (watch("items")) {
        rowsListAdded?.forEach((row, index) => {
          setValue(`items.${index}.UOM`, row?.unit_type_information?.representation)
          // setValue(`items.${index}.id`, row?.id)
        })
      }
    }
    // }, [watch("required_by"), watch("set_target_warehouse")])
  }, [rowsListAdded, watch("items"), watch("required_by"), watch("set_target_warehouse")])

  const handleTransactionDate = (newValue) => {
    if (id) {
      dispatch(
        handleMtReqActivityLogs({
          check: 'addUpdate',
          id: `Transaction Date`,
          newLog: newValue ? moment(newValue).format('DD-MM-YYYY') : 'N/A',
          updatedBy: userData?.name,
          prevValue: singleMtReq?.transaction_date ? moment(singleMtReq?.transaction_date).format('DD-MM-YYYY') : 'N/A',
        })
      );
    }
    setIsDraft(true);
    setValue('transaction_date', newValue);
  };

  const handleRequired = (newValue) => {
    if (id) {
      dispatch(
        handleMtReqActivityLogs({
          check: 'addUpdate',
          id: `Required Date`,
          newLog: newValue ? moment(newValue).format('DD-MM-YYYY') : 'N/A',
          updatedBy: userData?.name,
          prevValue: singleMtReq?.product_type,
          prevValue: singleMtReq?.required_by ? moment(singleMtReq?.required_by).format('DD-MM-YYYY') : 'N/A',
        })
      );
    }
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
              if (data?.success) {
                setWarehouseList(data?.data);
              }
            });

          dispatch(GetBranchUsersMtReq(watch('business_unit_id')?.id))
            .unwrap()
            .then(({ data }) => {
              if (data.success) {
                setUsersList(data?.data);
              }
            });
        });
    }
  }, []);

  const handleAddUpdate = (data) => {
    // Function to check and log errors
    const checkForErrors = () => {
      // Validate inner table fields
      const items = watch('items'); // Get the items array from the form
      for (let i = 0; i < items.length; i++) {
        const { quantity, UOM, required_by, target_warehouse } = items[i];
        const missingField =
          !quantity ? 'Quantity' :
            !UOM ? 'Unit of Measure' :
              !required_by ? 'Required By Date' :
                !target_warehouse ? 'Target Warehouse' :
                  null;

        if (missingField) {
          toast.warn(`Item ${i + 1}: ${missingField} is required.`);
          return true;
        }
      }

      return false;
      // for (let i = 0; i < items.length; i++) {
      //   const item = items[i];

      //   if (!item.quantity || !item.UOM || !item.required_by || !item?.target_warehouse) {
      //     console.log(item,'////item')
      //     console.log('error');
      //     toast.warn(
      //       `Error in item ${i + 1}: ${!item.quantity
      //         ? 'Quantity is required.'
      //         : !item.UOM
      //           ? 'Unit of Measure is required.'
      //           : 'Required by date is required.'
      //       }`
      //     );
      //     return true; // Indicate that errors exist
      //   }
      // }

      // return false; // No errors
    };

    // Check for errors and return if any are found
    if (checkForErrors()) {
      return;
    }

    // Ensure at least one product is added
    if (!rowsListAdded || rowsListAdded.length === 0) {
      toast.error('Please add some items.');
      return;
    }

    const obj = {
      id: id || '',
      user_id: watch('user_id')?.id || '', // need to confirm with rizwanbhai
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
        id: item.id || "",
        product_id: item.product_id,
        required_by: moment(watch(`items[${index}].required_by`)).format('DD-MM-YYYY') || '',
        quantity: rowsListAdded[index]?.quantity || watch(`items[${index}`).quantity || 1,
        target_warehouse_id: item?.target_warehouse?.id || '',
        unit_of_measure_id: rowsListAdded[index]?.unit_type_information?.id || rowsListAdded[index]?.unit_of_measure_infromation?.id || '',
        price: item.rate || '',
      })),
      activity_log: id ? activityLogs : '',
    };

    // Perform API call for update or addition
    if (id) {
      dispatch(UpdateMaterialRequest(obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(handleResetAllMtReq());
            setIsDraft(false);
            viewApiCall(data?.id);
            if (data.success) {
              navigate(isDraft ? `/buying/material-request/${data?.id}` : `/buying/material-request-view/${data?.id}`, {
                replace: true,
              });
            }
          }
        });
    } else {
      dispatch(AddMaterialRequest(obj))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            dispatch(handleResetAllMtReq());
            setIsDraft(false);
            viewApiCall(data?.id);
            navigate(`/buying/material-request/${data?.id}`, { replace: true });
          }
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
            disabled={isViewOnly}
            disableClearable={true}
            list={reportBUList || []}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            value={watch('business_unit_id') || ''}
            getOptionLabel={(option) => option?.name || reportBUList[0]?.name || ''}
            changehandler={(newValue) => {
              if (id) {
                dispatch(
                  handleMtReqActivityLogs({
                    check: 'addUpdate',
                    id: `Business Unit`,
                    newLog: newValue?.name || 'N/A',
                    updatedBy: userData?.name,
                    prevValue: singleMtReq?.business_unit_information?.name || ' N/A',
                  })
                );
                dispatch(
                  handleMtReqActivityLogs({
                    check: 'addUpdate',
                    id: `Target Warehouse`,
                    newLog: 'N/A',
                    updatedBy: userData?.name,
                    prevValue: singleMtReq?.target_warehouse_information?.name || 'N/A',
                  })
                );
                dispatch(
                  handleMtReqActivityLogs({
                    check: 'addUpdate',
                    id: `User`,
                    newLog: 'N/A',
                    updatedBy: userData?.name,
                    prevValue: singleMtReq?.user_information?.name || 'N/A',
                  })
                );
              }
              setValue('business_unit_id', newValue);
              setValue('user_id', '');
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
          <MuiAutoComplete
            name="user_id"
            label={t('users')}
            disabled={isViewOnly}
            list={usersList || []}
            onOpen={() => {
              dispatch(GetBranchUsersMtReq(watch('business_unit_id')?.id || ''))
                .unwrap()
                .then(({ data }) => {
                  if (data.success) {
                    setUsersList(data?.data || []);
                  }
                });
            }}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            value={watch('user_id') || ''}
            getOptionLabel={(option) => option?.name || ''}
            changehandler={(newValue) => {
              dispatch(
                GetStaffWarehouse({
                  user_id: newValue ? newValue?.id : '',
                  business_unit_id: watch('business_unit_id') ? watch('business_unit_id')?.id : '',
                })
              )
                .unwrap()
                .then(({ data }) => {
                  if (data.success) {
                    const Twh = warehouseList.find((v) => Number(v?.id) === Number(data?.data?.room_id));
                    setValue('set_target_warehouse', Twh || '');
                  }
                });
              if (id) {
                dispatch(
                  handleMtReqActivityLogs({
                    check: 'addUpdate',
                    id: `User`,
                    newLog: newValue?.name || 'N/A',
                    updatedBy: userData?.name,
                    prevValue: singleMtReq?.user_information?.name || ' N/A',
                  })
                );
              }
              setValue('user_id', newValue);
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
            disabled={isViewOnly}
            readonly={isViewOnly}
            selected={watch('transaction_date')}
            onChange={(newValue) => handleTransactionDate(newValue)}
            required
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiAutoComplete
            name="purpose"
            label={t('Purpose')}
            disabled={isViewOnly}
            list={['Purchase', 'Material Transfer', 'Material Issue', 'Manufacture', 'Customer Provided']}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option || ''}
            value={watch('purpose') || ''}
            changehandler={(newValue) => {
              if (id) {
                dispatch(
                  handleMtReqActivityLogs({
                    check: 'addUpdate',
                    id: `Purpose`,
                    newLog: newValue,
                    updatedBy: userData?.name,
                    prevValue: singleMtReq?.purpose || 'N/A',
                  })
                );
              }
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
            label={t('Required Date')}
            disabled={isViewOnly}
            readonly={isViewOnly}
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
            disabled={isViewOnly}
            isRequired={false}
            control={control}
            changehandler={(newValue) => {
              if (id) {
                dispatch(
                  handleMtReqActivityLogs({
                    check: 'addUpdate',
                    id: `Scan Barcode`,
                    newLog: newValue || 'N/A',
                    updatedBy: userData?.name,
                    prevValue: singleMtReq?.scan_barcode || 'N/A',
                  })
                );
              }
              setIsDraft(true);
            }}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiAutoComplete
            name={'set_target_warehouse'}
            label={t('Set Target Warehouse')}
            list={warehouseList || []}
            disabled={isViewOnly}
            isOptionEqualToValue={(option, value) => option?.name === value?.name}
            getOptionLabel={(option) => option?.name || ''}
            isRequired={true}
            changehandler={(newValue) => {
              if (id) {
                dispatch(
                  handleMtReqActivityLogs({
                    check: 'addUpdate',
                    id: `Warehouse`,
                    newLog: newValue?.name || 'N/A',
                    updatedBy: userData?.name,
                    prevValue: singleMtReq?.target_warehouse_information?.name || 'N/A',
                  })
                );
              }
              setValue('set_target_warehouse', newValue);

              setIsDraft(true);
            }}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid
          item
          xs={12}
          id="israil"
          className="table-box-container"
          sx={{
            '.MuiBox-root': {
              overflow: 'visible !important',
            },
          }}
        >
          <AddItemsMaterialRequest
            control={control}
            isViewOnly={isViewOnly}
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
          <MuiSubmitBtn
            text="Item"
            variant="text"
            disabled={isViewOnly}
            type="button"
            width="7rem"
            height="2.3rem"
            startIcon={<Add />}
            onClick={() => {
              setOpenModal(true);
            }}
          />

        </Grid>

        {!isViewOnly && (
          <Grid item xs={12} textAlign="right">
            <Button type="submit" disabled={rowsListAdded?.length < 1} sx={{ textTransform: 'capitalize' }} variant="contained">
              {id && !isDraft ? 'Save as Approve' : 'Save as Draft'}
            </Button>
          </Grid>
        )}

        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>Comments & Logs</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              {!isViewOnly && (
                <MuiTextField
                  name="comment"
                  label={t('Comment')}
                  rows={3}
                  disabled={isViewOnly}
                  changehandler={() => setIsDraft(true)}
                  multiline={true}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              )}
              {id && <LogsComponent logsData={singleMtReq?.log || []} />}
            </AccordionDetails>
          </AccordionStyle>
        </Grid>

      </Grid>
      {openModal && (
        <AddNewRowMaterialRequest openModal={openModal} setIsDraft={setIsDraft} setOpenModal={setOpenModal} />
      )}
    </>
  );
};

export default MaterialRequestDetails;
