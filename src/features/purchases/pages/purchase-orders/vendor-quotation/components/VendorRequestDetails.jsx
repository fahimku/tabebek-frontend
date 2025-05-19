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
import { useSelector } from 'react-redux';
import { CreateVendorQoutation, GetAllVendors, UpdateVendorQoutation, ViewVendorQoutation } from '../config/VendorQoutationApi';
import CustomDatePickerFrmHok from 'src/components/form/ReactDatePicker/CustomDatePickerFrmHok';
import { getToday } from 'src/constants/helper';
import ProductMaterialRequestQoutationTable from './ProductMaterialRequestQoutationTable';
import { Add } from '@mui/icons-material';
import AddProductMaterialRequestQoutation from './AddProductMaterialRequestQoutation';
import { toast } from 'react-toastify';
import moment from 'moment';
import CalculationItems from './CalculationItems';
import { ClearItems, handleAddProductVendorQoutation, handleVendorQoutationActivityLogs } from '../config/VendorQoutationSlice';
import VendorQoutationLogs from './VendorQoutationLogs';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import TermsAndConditionsDropdown from 'src/components/ui/TermsAndConditionsDropdown';
import { GetFilterProduct } from 'src/features/Inventory/pages/services/stock-entry/config/StockApi';

const VendorRequestDetails = ({ isViewOnly }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const { id } = useParams();

  const { allVendors, productMaterialRequestQoutationVendor, updatedItem, activityLogs } = useSelector(state => state.VendorQoutationSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { productList } = useSelector((state) => state.StockSlice);
  const { userData } = useSelector((state) => state.AuthSlice);


  const [isDraft, setIsDraft] = useState(false);
  const [openNewItemModal, setOpenNewItemModal] = useState(false);

  const { handleSubmit, control, setValue, watch, formState: { errors } } = useForm({
    defaultValues: {
      code: 'code',
      date: getToday(),
      vendor_id: '',
      business_unit_id: '',
      valid_till: '',
      quantity: "",
      gross_amount: "",
      discount_amount: "",
      net_before_vat: "",
      vat_amount: "",
      net_amount: "",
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
    if (id) {
      dispatch(ViewVendorQoutation(id)).unwrap().then(({ data }) => {
        if (data?.success) {
          setValue("business_unit_id", data?.data?.business_unit_information);
          setValue("vendor_id", data?.data?.vendor_information);
          setValue("date", data?.data?.create_date);
          setValue("valid_till", data?.data?.valid_till);
          setValue("discount_amount", data?.data?.discount_amount);
          setValue("quantity", data?.data?.quantity);
          setValue("gross_amount", data?.data?.gross_amount);
          setValue("net_before_vat", data?.data?.net_before_vat);
          setValue("vat_amount", data?.data?.vat_amount);
          setValue("net_amount", data?.data?.net_amount);
        }
      })
    }
  }, [])

  useEffect(() => {
    dispatch(GetFilterProduct({ search: '' })).then((res) => {
      if(res?.payload?.data?.success) {
        
      }
    });
  }, []);

  const handleAddUpdate = () => {
    if (productMaterialRequestQoutationVendor?.length === 0) {
      toast.warning("Please , add some item first");
      return;
    }
    const obj = {
      id: id || "",
      create_date: moment(watch("date")).format("DD-MM-YYYY"),
      create_time: moment(new Date()).format("HH:mm"),
      valid_till: moment(watch("valid_till")).format("DD-MM-YYYY"),
      business_unit_id: watch("business_unit_id")?.id,
      vendor_id: watch("vendor_id")?.id,
      quantity: watch("quantity"),
      gross_amount: watch("gross_amount"),
      discount_amount: watch("discount_amount"),
      net_before_vat: watch("net_before_vat"),
      vat_amount: watch("vat_amount"),
      net_amount: watch("net_amount"),
      comment: watch("comment"),
      status: isDraft ? "Draft" : "Approved",
      ...(id && { activity_log: activityLogs ?? "" }),
      items: productMaterialRequestQoutationVendor
    }
    dispatch(id ? UpdateVendorQoutation(obj) : CreateVendorQoutation(obj)).unwrap().then(({ data }) => {
      if (data?.success) {
        dispatch(ClearItems());
        if (isDraft) {
          navigate(`/buying/vendor-quotations/${data?.id}`);
          dispatch(ViewVendorQoutation(data?.id)).unwrap().then(({ data }) => {
            if (data?.success) {
              setIsDraft(false);
            }
          })
        } else {
          navigate(`/buying/vendor-quotations-view/${data?.id}`);
          dispatch(ViewVendorQoutation(data?.id))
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

  const handleAddNewRow = () => {
    setIsDraft(true)
    const data = {
      quantity: "",
      id: "",
      product_id: "",
      unit_of_measure_id: "",
      gross_amount: "",
      discount_amount: "",
      net_before_vat: "",
      vat_amount: "",
      net_amount: "",
    }
    dispatch(handleAddProductVendorQoutation({
        check: "ADD_NEW_PRODUCT",
        newValue: "",
        // index
    }));
    // append({
    //   id: "",
    //   product_id: "",
    //   reference_section: "",
    //   material_request_id: "",
    //   material_request_item_id: "",
    //   required_by: "",
    //   quantity: 1,
    //   target_warehouse_id: "",
    //   unit_of_measure_id: "",
    //   price: 0
    // });
  };

  console.log(watch(),"watch"); 
  console.log(productMaterialRequestQoutationVendor,"productMaterialRequestQoutationVendor");
  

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
        <Grid item xs={6} md={3}>
          <MuiAutoComplete
            name="business_unit_id"
            label={t('Business Unit')}
            list={logedinBusinessunitList}
            disabled={isViewOnly}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('business_unit_id') || ''}
            changehandler={(newValue) => {
              setValue('business_unit_id', newValue)
              setIsDraft(true);
              if (id) {
                dispatch(handleVendorQoutationActivityLogs({
                  check: "addUpdate",
                  id: "Businees Unit",
                  newLog: newValue?.name,
                  updatedBy: userData?.name,
                  prevValue: updatedItem?.business_unit_information?.name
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
        <Grid item xs={6} md={3}>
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
                    prevValue: updatedItem?.vendor_information?.name,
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
        <Grid item xs={6} md={3}>
          <CustomDatePickerFrmHok
            name="date"
            label={t('Date')}
            inputFormat="dd-MM-yyyy"
            control={control}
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
                    prevValue: updatedItem?.create_date
                  })
                )
              }
            }}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <CustomDatePickerFrmHok
            name="valid_till"
            label={t('Valid Till')}
            errors={errors}
            disabled={isViewOnly}
            inputFormat="dd-MM-yyyy"
            onChange={newValue => {
              setValue("valid_till", newValue);
              setIsDraft(true);
              if (id) {
                dispatch(
                  handleVendorQoutationActivityLogs({
                    check: "addUpdate",
                    id: "Valid Till",
                    newLog: moment(newValue).format("DD-MM-YYYY"),
                    updatedBy: userData?.name,
                    prevValue: updatedItem?.valid_till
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

        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
          <ProductMaterialRequestQoutationTable 
            setIsDraft={setIsDraft} 
            isViewOnly={isViewOnly} 
            watch={watch}
            setValue={setValue} 
            control={control}
            productList={productList}
          />
          {!isViewOnly && <Box sx={{ mt: 2, ml: -1 }} >
            <MuiSubmitBtn
              text="Row"
              variant="text"
              type="button"
              width="7rem"
              height="2.3rem"
              startIcon={<Add />}
              onClick={handleAddNewRow}
              // disabled={!watch("business_unit_id")}
            />
            <MuiSubmitBtn
              text="Item"
              variant="text"
              type="button"
              width="7rem"
              marginLeft={0}
              height="2.3rem"
              startIcon={<Add />}
              onClick={handleAddNewItem}
            />
          </Box>}
        </Grid>

        <CalculationItems 
          watch={watch} 
          setValue={setValue} 
          isViewOnly={isViewOnly} 
        />
        <AddProductMaterialRequestQoutation 
          open={openNewItemModal} 
          setIsDraft={setIsDraft} 
          watch={watch} 
          setOpenNewItemModal={setOpenNewItemModal} 
          title="Add New Items" 
        />

        <Grid item xs={12} textAlign="right">
          {!isViewOnly && <Button
            type="submit"
            sx={{ textTransform: 'capitalize' }}
            variant="contained"
          >
            {id && !isDraft ? 'Save as Approved' : 'Save as Draft'}
          </Button>}
        </Grid>
        <Grid item xs={12}>
          <TermsAndConditionsDropdown
            readOnly={isViewOnly}
            inputValue={watch('term_conditions')}
            handleChange={(val) => {
              console.log(val,"val");
              
              setValue('term_conditions', val);
              // setIsDraft(true)
              // dispatch(handleCashInvoiceStatus(true));
            }}
          />
        </Grid>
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
              {id && updatedItem?.log && updatedItem?.log?.length > 0 && <Box mt={2} >
                <VendorQoutationLogs logsData={updatedItem?.log} />
              </Box>}
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
      </Grid>
    </>
  );
};

export default VendorRequestDetails;
