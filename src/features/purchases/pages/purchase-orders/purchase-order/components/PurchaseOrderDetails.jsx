import React, { useEffect, useState } from 'react';
import { AccordionDetails, AccordionSummary, Box, Button, Grid } from '@mui/material';
import { AccordionStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { getToday } from 'src/constants/helper';
import { useSelector } from 'react-redux';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { Add } from '@mui/icons-material';
import ProductMaterialRequestVendorQoutationTable from './ProductMaterialRequestVendorQoutationTable';
import AddProductMaterialRequestVendoeQoutation from './AddProductMaterialRequestVendoeQoutation';
import { toast } from 'react-toastify';
import { AddPurchaseOrder, GetAllVendors, UpdatePurchaseOrder, ViewPurchaseOrder } from '../config/PurchaseOrderApi';
import CalculationPurchaseOrderItems from './CalculationPurchaseOrderItems';
import moment from 'moment';
import { handlePurchaseOrderActivityLogs } from '../config/PurchaseOrderSlice';
import PurchaseOrderslogs from './PurchaseOrderslogs';
import { handleVendorQoutationActivityLogs } from '../../vendor-quotation/config/VendorQoutationSlice';

// import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';

const PurchaseOrderDetails = ({ isViewOnly }) => {
  const dispatch = useDispatch();

  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);
  const { allVendors, productMaterialRequestvendorQoutationData, updateItemData, activityLogs } = useSelector(state => state.PurchaseOrderSlice)
  const [isDraft, setIsDraft] = useState(false);
  const [openNewItemModal, setOpenNewItemModal] = useState(false);
  const { userData } = useSelector((state) => state.AuthSlice);
  console.log(logedinBusinessunitList)

  const navigate = useNavigate();
  const { id } = useParams();

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      code: 'code',
      date: getToday(),
      vendor_id: '',
      business_unit_id: '',
      required_by: '',
      quantity: "",
      gross_amount: "",
      discount_amount: "",
      net_before_vat: "",
      vat_amount: "",
      net_amount: "",
      advance_amount: 0,
      receipt_amount: 0,
      paid_amount: 0,
      paid_status: "Unpaid",
      pending_amount: 0,
      comment: '',
    },
  });

  useEffect(() => {
    if (watch("business_unit_id")?.id) {
      const body = { search: '' }
      dispatch(GetAllVendors(body));
    }
  }, [watch("business_unit_id")])


  useEffect(() => {
    if (id || updateItemData?.id) {
      dispatch(ViewPurchaseOrder(id || updateItemData?.id)).unwrap().then(({ data }) => {
        if (data?.success) {
          setValue("business_unit_id", data?.data?.business_unit_information);
          setValue("vendor_id", data?.data?.vendor_information);
          setValue("date", data?.data?.create_date);
          setValue("required_by", data?.data?.required_by || "");
          setValue("discount_amount", data?.data?.discount_amount);
          setValue("quantity", data?.data?.quantity);
          setValue("gross_amount", data?.data?.gross_amount);
          setValue("net_before_vat", data?.data?.net_before_vat);
          setValue("vat_amount", data?.data?.vat_amount);
          setValue("net_amount", data?.data?.net_amount);
          setValue("advance_amount", data?.data?.advance_amount);
          setValue("receipt_amount", data?.data?.receipt_amount);
          setValue("paid_amount", data?.data?.paid_amount);
          setValue("paid_status", data?.data?.paid_status);
          setValue("pending_amount", data?.data?.pending_amount);
        }
      })
    }
  }, [])

  const handleAddUpdate = () => {
    if (productMaterialRequestvendorQoutationData?.length === 0) {
      toast.warning("Please , add some items first")
      return;
    }
    const obj = {
      id: id ?? "",
      create_date: moment(watch("date")).format("DD-MM-YYYY") || "",
      create_time: moment(new Date()).format("HH:mm") || "",
      required_by: moment(watch("required_by")).format("DD-MM-YYYY") || "",
      business_unit_id: watch("business_unit_id")?.id || "",
      vendor_id: watch("vendor_id")?.id || "",
      quantity: watch("quantity") || "",
      gross_amount: watch("gross_amount") || "",
      discount_amount: watch("discount_amount") || "",
      net_before_vat: watch("net_before_vat") || "",
      vat_amount: watch("vat_amount") || "",
      net_amount: watch("net_amount") || "",
      advance_amount: watch("advance_amount") || 0,
      receipt_amount: watch("receipt_amount") || 0,
      paid_amount: watch("paid_amount") || 0,
      paid_status: "Unpaid",
      pending_amount: watch("net_amount") || 0,
      comment: watch("comment") || "",
      status: id ? (isDraft ? "Draft" : "Approved") : "Draft",
      ...(id && { activity_log: activityLogs ?? "" }),
      ...(!id && updateItemData?.id && { parent_order_id: updateItemData?.id ?? "" }),
      ...(!id && updateItemData?.id && { master_order_id: updateItemData?.amend_from_information?.master_order_id || updateItemData?.id }),
      items: id ? productMaterialRequestvendorQoutationData : productMaterialRequestvendorQoutationData?.map(item => ({
        ...item,
        id: ""
      })),
    }


    dispatch(id ? UpdatePurchaseOrder(obj) : AddPurchaseOrder(obj)).unwrap().then(({ data }) => {
      if (data?.success) {
        if (isDraft) {
          navigate(`/buying/purchase-orders/${data?.id}`);
          dispatch(ViewPurchaseOrder(data?.id)).unwrap().then(({ data }) => {
            if (data?.success) {
              setIsDraft(false)
            }
          })

        } else {
          navigate(`/buying/purchase-orders-view/${data?.id}`);
          dispatch(ViewPurchaseOrder(data?.id))
        }
      }
    })

  };
  const handleAddNewItem = () => {
    if (!watch("business_unit_id")) {
      toast.warning("Please , select a Business unit first")
    } else if (!watch("vendor_id")) {
      toast.warning("Please , select the vendor first ")
    } else {
      setOpenNewItemModal(true)
    }
  }

  return (
    <>
      <Grid
        container
        spacing={2}
        marginBottom
        component={'form'}
        noValidate
        onSubmit={handleSubmit((data) => handleAddUpdate())}
      >
        <Grid item xs={12} sm={6} md={3}>
          <MuiAutoComplete
            name="business_unit_id"
            label={t('Business Unit')}
            list={logedinBusinessunitList}
            disabled={isViewOnly}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('business_unit_id') || ''}
            changehandler={(newValue) => {
              setValue("business_unit_id", newValue)
              setIsDraft(true);
              if (id) {
                dispatch(handlePurchaseOrderActivityLogs({
                  check: "addUpdate",
                  id: "Businees Unit",
                  newLog: newValue?.name,
                  updatedBy: userData?.name,
                  prevValue: updateItemData?.business_unit_information?.name
                }))
              }
            }}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MuiAutoComplete
            size="small"
            name="vendor_id"
            label={t("Vendors")}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            disableClearable={true}
            list={allVendors || []}
            disabled={!watch("business_unit_id")?.id || isViewOnly}
            value={watch("vendor_id")?.id || ""}
            changehandler={newValue => {
              setValue("vendor_id", newValue);
              setIsDraft(true);
              if (id) {
                dispatch(
                  handleVendorQoutationActivityLogs({
                    check: "addUpdate",
                    id: "Vendors",
                    newLog: newValue?.name,
                    updatedBy: userData?.name,
                    prevValue: updateItemData?.vendor_information?.name,
                  })
                )
              }
            }}
            getOptionLabel={option => option?.name || ""}
            isRequired={true}
            control={control}
            rules={{
              required: true
            }}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <CustomDatePicker
            name="date"
            label={t('Date')}
            inputFormat="dd-MM-yyyy"
            selected={watch("date") || ""}
            disabled={isViewOnly}
            onChange={newValue => {
              setValue("date", newValue);
              setIsDraft(true);
              if (id) {
                dispatch(
                  handleVendorQoutationActivityLogs({
                    check: "addUpdate",
                    id: "Date",
                    newLog: moment(newValue).format("DD-MM-YYYY"),
                    updatedBy: userData?.name,
                    prevValue: updateItemData?.create_date
                  })
                )
              }
            }}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <CustomDatePicker
            name="required_by"
            label={t('Required Date')}
            inputFormat="dd-MM-yyyy"
            disabled={isViewOnly}
            selected={watch("required_by") || ""}
            onChange={newValue => {
              setValue("required_by", newValue);
              setIsDraft(true);
              if (id) {
                dispatch(
                  handleVendorQoutationActivityLogs({
                    check: "addUpdate",
                    id: "Date",
                    newLog: moment(newValue).format("DD-MM-YYYY"),
                    updatedBy: userData?.name,
                    prevValue: updateItemData?.required_by
                  })
                )
              }
            }}
            control={control}
            isRequired={false}
            rules={{
              required: false,
            }}
          />
        </Grid>

        {updateItemData?.amend_from_information?.parent_order_id && (
          <Grid item xs={12} sm={6} md={3}>
            <MuiTextField
              type="text"
              label="Amended From"
              disabled={true}
              inputValue={`Order-${updateItemData?.amend_from_information?.parent_order_id}`}
            />
          </Grid>
        )}


        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
          <ProductMaterialRequestVendorQoutationTable setIsDraft={setIsDraft} isViewOnly={isViewOnly} />
          {!isViewOnly && <Button sx={{ mt: 2 }} size='small' variant="outlined" startIcon={<Add />} onClick={handleAddNewItem} >Add Item</Button>}
        </Grid>
        <CalculationPurchaseOrderItems watch={watch} setValue={setValue} />
        <AddProductMaterialRequestVendoeQoutation open={openNewItemModal} setOpenNewItemModal={setOpenNewItemModal} title="Add New Item" watch={watch} setIsDraft={setIsDraft} />
        {!isViewOnly && <Grid item xs={12} textAlign="right">
          <Button
            type="submit"
            sx={{ textTransform: 'capitalize' }}
            variant="contained"
          >
            {id && !isDraft ? 'Save as Approved' : 'Save as Draft'}
          </Button>
        </Grid>}
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>Comments & Logs</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              {!isViewOnly && <MuiTextField
                name="comment"
                label={t('Comment')}
                rows={3}
                multiline={true}
                changehandler={newValue => {
                  setIsDraft(true);
                  if (id) {
                    dispatch(
                      handleVendorQoutationActivityLogs({
                        check: "addUpdate",
                        id: "Comment",
                        newLogs: newValue,
                        updatedBy: userData?.name,
                        prevValue: ""
                      })
                    )
                  }
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />}

              {id && updateItemData?.log && updateItemData?.log?.length > 0 && <Box mt={2} >
                <PurchaseOrderslogs logsData={updateItemData?.log} />
              </Box>}
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
      </Grid>
    </>
  );
};

export default PurchaseOrderDetails;
