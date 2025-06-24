import { useEffect, useState, useRef } from 'react';
import { AccordionDetails, AccordionSummary, Box, Button, Grid } from '@mui/material';
import CustomerDetails from './CustomerDetails';
import VendorDetails from './VendorDetails';
import { useForm, useFieldArray } from 'react-hook-form';
import { currentTime, getToday } from 'src/constants/helper';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  AddPurchaseReceiptOrder,
  ApprovePurchaseReceipt,
  UpdatePurchaseReceipt,
  ViewPurchaseReceipt,
} from '../config/PurchaseReceiptApi';
import { clearItems, handlePurchaseReceiptActivityLogs } from '../config/PurchaseReceiptSlice';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import { ExpandMore, Add } from '@mui/icons-material';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import PurchaseReceiptLogsComponents from './PurchaseReceiptLogsComponents';
import TermsAndConditionsDropdown from 'src/components/ui/TermsAndConditionsDropdown';
import { GetAllVendors } from '../../purchase-order/config/PurchaseOrderApi';
import { GetWarehouseWithBusinessUnit } from 'src/features/Inventory/pages/warehouse/configs/InventoryWhereHouseApi'
import { GetFilterProduct } from 'src/features/Inventory/pages/services/stock-entry/config/StockApi.js';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { toast } from 'react-toastify';
import AddProductPurchaseOrderModal from './AddProductPurchaseOrderModal';
import { getDiscountAmount, getFixedAmount, getGrossAmount } from 'src/constants/helper';
import { v4 as uuidv4 } from 'uuid';
import CalculationPurchaseReceipt from './CalculationPurchaseReceipt';
import PurchaseReceiptItemsTable from './PurchaseReceiptItemsTable';

const PurchaseReceiptDetails = ({ isViewOnly }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const { purchaseOrderReceiptItems, purchaseOrderReceipt, activityLogs, viewPurchaseReceipt } = useSelector((state) => state.PurchaseReceiptSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);
  const { allVendors } = useSelector(state => state.PurchaseOrderSlice)
  const { userData } = useSelector((state) => state.AuthSlice);
  const { wareHouseBusinessUnit } = useSelector(state => state.InventoryWhereHouseSlice);
  const { productList } = useSelector((state) => state.StockSlice);

  const [isDraft, setIsDraft] = useState(false);
  const [openNewItemModal, setOpenNewItemModal] = useState(false);

  const { watch, setValue, control, handleSubmit, reset } = useForm({
    defaultValues: {
      business_unit_id: '',
      customer_name: '',
      vendor_name: '',
      vendor_email: '',
      vendor_phone: '',
      vendor_id: '',
      edit_date_time: false,
      create_date: getToday(),
      create_time: currentTime(),
      gross_amount: 0,
      quantity: 0,
      discount_amount: 0,
      net_before_vat: 0,
      total_vat: 0,
      net_amount: 0,
      vat_amount: 0,
      advance_amount: 0,
      receipt_amount: 0,
      paid_amount: 0,
      account_date: '',
      comment: "",
      due_date: '',
      term_conditions: "",
      update_stock: false,
      general_ledger: null,
      stock_ledger: null
    },
  });

  const { fields, append, remove } = useFieldArray({
      control,
      name: 'items',
  });

  useEffect(() => {
    if (watch("business_unit_id")?.id) {
      const body = { search: '' }
      dispatch(GetAllVendors(body));
      dispatch(GetWarehouseWithBusinessUnit(watch("business_unit_id")?.id))   
      dispatch(GetFilterProduct({ search: '' }))
      // remove();
      // dispatch(clearItems());
      // setIsDraft(false);
    }
  }, [watch("business_unit_id")])

    useEffect(() => {
      // remove();
      // dispatch(clearItems());
      // setIsDraft(false);
  }, [watch("vendor_id")]);

  useEffect(() => {
    return () => {
      dispatch(clearItems());
      reset();
      setIsDraft(false);
    };
  }, [dispatch, reset]);

  useEffect(() => {
    if (id) {
      dispatch(ViewPurchaseReceipt(id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const item = data?.data;      
            setValue('account_date', item?.account_date || '');
            setValue('advance_amount', item?.advance_amount || 0);
            setValue('business_unit_id', item?.business_unit_information || {});
            setValue('create_date', item?.create_date || '');
            setValue('create_time', moment(item?.create_date).format('HH:mm') || '');
            setValue('customer_name', item?.name || '');
            setValue('discount_amount', item?.discount_amount || 0);
            setValue('due_date', item?.due_date || '');
            setValue('gross_amount', item?.gross_amount || 0);
            setValue('quantity', item?.quantity || 0);
            setValue('update_stock', item?.update_stock || false);
            setValue('net_amount', item?.net_amount || 0);
            setValue('net_before_vat', item?.net_before_vat || 0);
            setValue('paid_amount', item?.paid_amount || 0);
            setValue('receipt_amount', item?.receipt_amount || 0);
            setValue('vat_amount', item?.vat_amount || 0);
            setValue('vendor_email', item?.vendor_information?.email);
            setValue('vendor_id', item?.vendor_information?.id);
            setValue('vendor_name', item?.vendor_information);
            setValue('vendor_phone', item?.vendor_information?.phone);
            setValue('term_conditions', item?.term_conditions || '');
            setValue('general_ledger', item?.general_ledger || null);
            setValue('stock_ledger', item?.stock_ledger || null);
            data?.data?.items.map((item, index) => {
            const matchedProduct = productList.find(p => p.id === item?.product_id);
            const matchedWarehouse = wareHouseBusinessUnit.find(p => p.id === item?.target_warehouse_id);

            setValue(`items[${index}].id`, item?.id)
            setValue(`items[${index}].item_id`, item?.id)
            setValue(`items[${index}].product_id`, item?.product_id);
            setValue(`items[${index}].product_name`, item?.product_name);
            setValue(`items[${index}].product_code`, item?.product_code);
            setValue(`items[${index}].code`, data?.data?.code);
            setValue(`items[${index}].po_id`, item?.po_id || null);
            setValue(`items[${index}].po_item_id`, item?.po_item_id || null);
            setValue(`items[${index}].reference_section`, item?.po_id ? "Purchase Order" : "Product");
            setValue(`items[${index}].price`, item?.price);
            setValue(`items[${index}].quantity`, item?.stock_quantity || 0);
            setValue(`items[${index}].received_qty`, item?.received_qty || 0);
            setValue(`items[${index}].gross_amount`, item?.gross_amount);
            setValue(`items[${index}].discount`, item?.discount);
            setValue(`items[${index}].discount_amount`, item?.discount_amount);
            setValue(`items[${index}].vat`, item?.vat);
            setValue(`items[${index}].discount_type`, item?.discount_type);
            setValue(`items[${index}].net_before_vat`, item?.net_before_vat);
            setValue(`items[${index}].vat_amount`, item?.vat_amount);
            setValue(`items[${index}].tax_id`, item?.tax_id);
            setValue(`items[${index}].net_amount`, item?.net_amount);
            setValue(`items[${index}].cost_center_id`, item?.cost_center_id);
            setValue(`items[${index}].target_warehouse_id`, matchedWarehouse || item?.target_warehouse_information || "");
            // setValue(`items[${index}].unit_of_measure_id`, matchedProduct?.unit_types
            // ? matchedProduct?.unit_types.find(u => u.unit_type_id === item?.unit_of_measure_id)
            // : item?.unit_of_measure_infromation || "");

            setValue(`items[${index}].unit_of_measure_id`, item?.product_information?.unit_types
            ? item?.product_information?.unit_types.find(u => u.unit_type_id === item?.unit_of_measure_id)
            : "");

            // setValue(`items[${index}].item_code`, matchedProduct || item?.product_information || "");
            setValue(`items[${index}].item_code`, item?.product_information || "");

          
            // setValue(`items[${index}].target_warehouse_id`, item?.target_warehouse_information);
            // setValue(`items[${index}].material_request_id`, item?.material_request_id || "");
            // setValue(`items[${index}].material_request_item_id`, item?.material_request_item_id || "")
            // const matchedUOM = item?.unit_types.find(
            //     (unit) => unit?.unit_type_id === item?.unit_of_measure_id
            //   );
            //   setValue(`items[${index}].unit_of_measure_id`, matchedUOM);
            //   setValue(`items[${index}].item_code`, 
            //     {
            //       buying_price: item?.buying_price || "",
            //       id: item?.product_code || "",
            //       product_code: item?.product_code || "",
            //       product_id: item?.product_id || "",
            //       product_name: item?.product_name || "",
            //       unit_type: item?.unit_type || "",
            //       unit_type_id: item?.unit_type_id || "",
            //       unit_types : item?.unit_types || [],
            //     }
            //   );
            })
          }
        });
    } else if (!id) {
      setValue('business_unit_id', purchaseOrderReceipt?.business_unit_information);
      setValue('vendor_name', purchaseOrderReceipt?.vendor_information);
      setValue('vendor_email', purchaseOrderReceipt?.vendor_information?.email || "");
      setValue('vendor_phone', purchaseOrderReceipt?.vendor_information?.phone || "");
      setValue('vendor_id', purchaseOrderReceipt?.vendor_information?.id || "");
      setValue('business_unit_id', purchaseOrderReceipt?.business_unit_information);
      setValue('customer_name', '');
      setIsDraft(true);
    }
  }, []);
  
  const appendedItemIds = useRef(new Set());

  // useEffect(() => {
  //   // if (!id &&
  //   if (
  //     wareHouseBusinessUnit.length > 0 &&
  //     productList.length > 0 &&
  //     purchaseOrderReceiptItems.length > 0
  //   ) {
  //     purchaseOrderReceiptItems.forEach((item) => {
  //       const itemId = item?.id || item?.product_id;
  //       if (appendedItemIds.current.has(itemId)) {
  //         // toast.warning("Item Already Added");
  //         return; 
  //       } // Already appended, skip

  //       const matchedProduct = productList.find(p => p.id === item?.product_id);
  //       const matchedWarehouse = wareHouseBusinessUnit.find(p => p.id === item?.target_warehouse_id);
  //       const vat = matchedProduct?.tax_information?.precentage || 0;
  //       const tax_id = matchedProduct?.tax_information?.id || "";

  //       const price = item?.price || 0;
  //       const quantity = item?.stock_quantity || 0;
  //       const gross_amount = getGrossAmount(quantity, price);

  //       const discount = item?.discount || 0;
  //       const discount_amount = item?.discount_amount || 0;
  //       const discount_type = item?.discount_type || '%';

  //       const net_before_vat =
  //         discount_type === '%'
  //           ? discount === 0 || discount_amount === 0
  //             ? gross_amount
  //             : getFixedAmount(gross_amount - (gross_amount * discount) / 100)
  //           : getFixedAmount(gross_amount - discount_amount);

  //       const vat_amount = getFixedAmount((net_before_vat * vat) / 100);
  //       const net_amount = getFixedAmount(net_before_vat + vat_amount);

  //       append({
  //         id: itemId,
  //         item_id: item?.id || "",
  //         product_id: item?.product_id || "",
  //         product_name: item?.product_name || "",
  //         product_code: item?.product_code || "",
  //         po_id: item?.po_id || null,
  //         po_item_id: item?.po_item_id || null,
  //         reference_section: item?.po_id ? "Purchase Order" : "Product",
  //         received_qty: item?.received_qty || "",
  //         price,
  //         quantity,
  //         gross_amount,
  //         discount,
  //         discount_amount,
  //         vat,
  //         discount_type,
  //         vat_amount,
  //         tax_id,
  //         net_amount,
  //         cost_center_id: '',
  //         net_before_vat,
  //         target_warehouse_id: matchedWarehouse,
  //         unit_of_measure_id: matchedProduct?.unit_types
  //           ? matchedProduct?.unit_types.find(u => u.unit_type_id === item?.unit_of_measure_id)
  //           : "",
  //         item_code: matchedProduct,
  //         isNew: true,
  //       });

  //       appendedItemIds.current.add(itemId); // Mark as added
  //     });
  //   }
  // }, [purchaseOrderReceiptItems, wareHouseBusinessUnit, productList]);

  useEffect(() => {
  if (
    wareHouseBusinessUnit.length > 0 &&
    productList.length > 0 &&
    purchaseOrderReceiptItems.length > 0
  ) {
    const existingItemIds = new Set((watch("items") || []).map(item => item.item_id || item.id));

    purchaseOrderReceiptItems.forEach((item) => {
      const itemId = item?.id || item?.product_id;

      if (existingItemIds.has(itemId)) {
        toast.warning(`Item already added`);
        return;
      }

      const matchedProduct = productList.find(p => p.id === item?.product_id);
      const matchedWarehouse = wareHouseBusinessUnit.find(p => p.id === item?.target_warehouse_id);
      const vat = matchedProduct?.tax_information?.precentage || 0;
      const tax_id = matchedProduct?.tax_information?.id || "";

      const price = item?.price || 0;
      const quantity = item?.stock_quantity || 0;
      const gross_amount = getGrossAmount(quantity, price);

      const discount = item?.discount || 0;
      const discount_amount = item?.discount_amount || 0;
      const discount_type = item?.discount_type || '%';

      const net_before_vat =
        discount_type === '%'
          ? discount === 0 || discount_amount === 0
            ? gross_amount
            : getFixedAmount(gross_amount - (gross_amount * discount) / 100)
          : getFixedAmount(gross_amount - discount_amount);

      const vat_amount = getFixedAmount((net_before_vat * vat) / 100);
      const net_amount = getFixedAmount(net_before_vat + vat_amount);

      append({
        id: itemId,
        item_id: item?.id || "",
        product_id: item?.product_id || "",
        product_name: item?.product_name || "",
        product_code: item?.product_code || "",
        po_id: item?.po_id || null,
        po_item_id: item?.po_item_id || null,
        reference_section: item?.po_id ? "Purchase Order" : "Product",
        received_qty: item?.received_qty || "",
        price,
        quantity,
        gross_amount,
        discount,
        discount_amount,
        vat,
        discount_type,
        vat_amount,
        tax_id,
        net_amount,
        cost_center_id: '',
        net_before_vat,
        target_warehouse_id: matchedWarehouse,
        unit_of_measure_id: matchedProduct?.unit_types
          ? matchedProduct?.unit_types.find(u => u.unit_type_id === item?.unit_of_measure_id)
          : "",
        item_code: matchedProduct,
        isNew: true,
      });
    });
  }
  }, [purchaseOrderReceiptItems, wareHouseBusinessUnit, productList]);

  const handleAddUpdate = (data) => {

     const items = watch('items') || [];

    if (items.length === 0) {
      toast.warning("Please, add some item first");
      return;
    }

    const checkForErrors = () => {
      // Validate inner table fields
      const items = watch('items'); // Get the items array from the form
      for (let i = 0; i < items.length; i++) {
        const { quantity, unit_of_measure_id, item_code ,target_warehouse_id, price } = items[i];
        const missingField =
        !target_warehouse_id ? 'Target Warehouse' :
          !item_code ? 'Item Code' :
            !unit_of_measure_id ? 'Unit of Measure' :
              !quantity ? 'Quantity' :
                !price ? 'Price' :
                  null;
  
        if (missingField) {
          toast.warn(`Item ${i + 1}: ${missingField} is required.`);
          return true;
        }
      }
  
      return false;
    };
    
    // Check for errors and return if any are found
    if (checkForErrors()) {
      return;
    }

    const formattedItems = items.map((item) => {
      const uom = item.unit_of_measure_id;
      return {
        id: id && !item.isNew ? item?.id : "",
        product_id: item?.product_id || item?.item_code?.product_id || "",
        po_id: item?.po_id || "",
        po_item_id: item?.po_item_id || "",
        product_code: item?.product_code || "",
        name : item?.product_name || "",
        other_name: "",
        // reference_id: item?.reference_id || "",
        // material_request_id: item?.material_request_id,
        // material_request_item_id: item?.material_request_item_id,
        // reference_item_id: item?.reference_item_id || item?.material_request_item_id || "",
        // reference_section: item?.reference_section || "Product",
        unit_of_measure_id: uom?.unit_type_id || "",
        target_warehouse_id: item?.target_warehouse_id?.id || "",
        price: Number(item?.price || 0),
        stock_quantity: Number(item?.quantity || 0),
        conversion: Number(uom?.number || 1),
        quantity: Number(item?.quantity || 0) * Number(uom?.number || 1),
        gross_amount: Number(item?.gross_amount || 0),
        discount: Number(item?.discount || 0),
        discount_amount: Number(item?.discount_amount || 0),
        discount_type: item?.discount_type || "%",
        net_before_vat: Number(item?.net_before_vat || 0),
        vat: Number(item?.vat || 0),
        vat_amount: Number(item?.vat_amount || 0),
        tax_id: item?.tax_id || "",
        net_amount: Number(item?.net_amount || 0),
        cost_center_id: item?.cost_center_id || "",
        received_qty : item?.received_qty || 0
      };
    });

    var generalLedgerArr = [];
    var itemBalance = 0;

    items?.map((itm, rIndex) => {
          var rateAmt = Number(itm?.quantity) * Number(itm?.price) || 0;
          var lgArr = watch('general_ledger')?.ledger || [];
          var debitObj = {
            id: !itm?.isNew && id && lgArr?.length > 0 ? lgArr[rIndex]?.id : '',
            reference_id: '',
            reference_section: '',
            against_voucher_type: '',
            against_voucher_id: '',
            account_id: itm?.target_warehouse_id?.account_id || '',
            warehouse_id: itm?.target_warehouse_id?.id || '',
            debit: 0,
            credit: 0,
            balance: 0,
            description: itm?.description || '',
            party_type: !itm?.partyType || itm?.partyType === 'none' ? '' : itm?.partyType,
            party_id: itm?.party?.id || '',
            cost_center_id: itm?.costCenter?.id || '',
            dimension_type: !itm?.dimensionType || itm?.dimensionType === 'none' ? '' : itm?.dimensionType,
            dimension_id: itm?.dimensions?.id || '',
          };
          debitObj.debit = rateAmt;
          debitObj.credit = 0;
          itemBalance += rateAmt;
          debitObj.balance = itemBalance;

          var creditObj = {
            id: !itm?.isNew && id && lgArr?.length > 0 ? lgArr[rIndex]?.id : '',
            reference_id: '',
            reference_section: '',
            against_voucher_type: '',
            against_voucher_id: '',
            account_id: itm?.target_warehouse_id?.account_id || '',
            warehouse_id: itm?.target_warehouse_id?.id || '',
            debit: 0,
            credit: 0,
            balance: 0,
            description: '',
            party_type: '',
            party_id: '',
            cost_center_id: '',
            dimension_type: '',
            dimension_id: '',
          };
          creditObj.debit = 0;
          creditObj.credit = rateAmt;
          itemBalance -= rateAmt;
          creditObj.balance = itemBalance;
          generalLedgerArr.push(debitObj, creditObj);
    });
    //stockLedgerArr
    var stockLedgerArr = items?.map((itm, rIndex) => {
      var stockLgArr = watch('stock_ledger')?.ledger || [];
      return {
        id: !itm?.isNew && id && stockLgArr?.length > 0 ? stockLgArr[rIndex]?.id : '',
        description: itm?.description || '',
        source_warehouse_id: '',
        target_warehouse_id: itm?.target_warehouse_id?.id || '',
        reference_id: itm?.item_code?.id || '',
        reference_section: itm?.reference_section|| '',
        unit_of_measure_id: itm?.unit_of_measure_id?.unit_type_id || '',
        stock_quantity: Number(itm?.quantity || 0),
        conversion: Number(itm?.unit_of_measure_id?.number || 0),
        quantity: Number(itm?.quantity || 0) * Number(itm?.unit_of_measure_id?.number || 0) || 0,
        in_qty: Number(itm?.quantity || 0) * Number(itm?.unit_of_measure_id?.number || 0) || 0,
        out_qty: 0,
        incoming_rate: Number(itm?.price || 0),
        balance_value: Number(itm?.quantity) * Number(itm?.price) || 0,
        cost_center_id: itm?.costCenter?.id || null,
      };
    });

    const obj = {
      id: id || '',
      create_date: watch("create_date") ? moment(watch("create_date")).format("DD-MM-YYYY") : "",
      create_time: watch("create_time") || "",
      account_date: watch('account_date') ? moment(watch('account_date')).format('DD-MM-YYYY') : '',
      due_date: watch('due_date') ? moment(watch('due_date')).format('DD-MM-YYYY') : '',
      business_unit_id: watch('business_unit_id')?.id,
      vendor_id: watch('vendor_id') || "",
      gross_amount: watch('gross_amount') || 0,
      discount_amount: watch('discount_amount') || 0,
      net_before_vat: watch('net_before_vat') || 0,
      vat_amount: watch('vat_amount') || 0,
      net_amount: watch('net_amount') || 0,
      quantity: watch('quantity') || 0,
      advance_amount: watch('advance_amount') || 0,
      receipt_amount: watch('receipt_amount') || 0,
      paid_amount: watch('paid_amount') || 0,
      pending_amount: watch('net_amount') || 0,
      paid_status: 'Unpaid',
      update_stock: watch('update_stock') || "",
      comment: data?.comment || "",
      term_conditions: watch("term_conditions") || "",
      ...(id && { activity_log: activityLogs ?? '' }),
      items: formattedItems,
      // general_ledger: null,
      // stock_ledger: null,
      general_ledger: { 
        id: id || '',
        uuid: id && watch("general_ledger") ? watch("general_ledger")?.uuid : uuidv4(),
        ledger: generalLedgerArr,
      },
      stock_ledger: {
        id: id || '',
        uuid: id && watch("stock_ledger") ? watch("stock_ledger")?.uuid : uuidv4(),
        ledger: stockLedgerArr,
      },
       // is_po: true,
      // is_prod: false,
    };

    // console.log(obj, 'obj');

    dispatch(id ? (isDraft ? UpdatePurchaseReceipt(obj) : ApprovePurchaseReceipt(obj)) : AddPurchaseReceiptOrder(obj))
    .unwrap()
    .then(({ data }) => {
      if (data?.success) {
        dispatch(clearItems());
        if (isDraft) {
          navigate(`/buying/purchase-receipt/${data?.id}`);
          setValue('comment', "");
          setIsDraft(false)
          dispatch(ViewPurchaseReceipt(data?.id)).unwrap().then(({ data }) => {
            if (data?.success) {
              setIsDraft(false)
            }
          })
        } else {
          setValue('comment', "");
          appendedItemIds.current = new Set();
          navigate(`/buying/purchase-view-receipt/${data?.id}`);
          dispatch(ViewPurchaseReceipt(data?.id))
        }
      }
    });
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

  const handleAddRow = () => {
     setIsDraft(true)
     append({
      id: Date.now(),
      product_id: "",
      // reference_id: '',
      // reference_item_id: '',
      product_name: "",
      product_code: "",
      reference_section: 'Product',
      unit_of_measure_id: "",
      target_warehouse_id: '',
      price: "",
      quantity: 1,
      gross_amount: "",
      discount: 0,
      discount_amount: 0,
      vat:  0,
      discount_type: '%',
      net_before_vat: "",
      vat_amount: "",
      tax_id: "",
      net_amount: "",
      cost_center_id: '',
      isNew: true,
    });
  };

  console.log(watch(),"watch");
  // console.log(purchaseOrderReceiptItems,"purchaseOrderReceiptItems");
  // console.log(viewPurchaseReceipt,"viewPurchaseReceipt");
  
  
  return (
    <>
      <Grid container spacing={2} component="form" p={2} noValidate onSubmit={handleSubmit((data) => handleAddUpdate(data))}>
        <Grid item xs={12} lg={6}>
          <VendorDetails 
            watch={watch} 
            control={control} 
            logedinBusinessunitList={logedinBusinessunitList}
            allVendors={allVendors}
            isViewOnly={isViewOnly}
            setIsDraft={setIsDraft}
            setValue={setValue}
          />
        </Grid>
        <Grid item xs={12} lg={6}>
          <CustomerDetails
            watch={watch}
            setValue={setValue}
            isViewOnly={isViewOnly}
            setIsDraft={setIsDraft}
            control={control}
          />
        </Grid>
        <Grid item xs={12}>
          <PurchaseReceiptItemsTable 
            isViewOnly={isViewOnly} 
            setIsDraft={setIsDraft} 
            wareHouseBusinessUnit={wareHouseBusinessUnit || []}
            control={control}
            productList={productList || []}
            tableData={watch('items') || []}
            remove={remove}
            setValue={setValue}
            watch={watch} 
          />
           {!isViewOnly && 
          <Box sx={{ mt: 2, ml: -1 }} >
            <MuiSubmitBtn
                disabled={!watch("business_unit_id")}
                text="Row"
                variant="text"
                type="button"
                width="7rem"
                marginLeft={0}
                height="2.3rem"
                startIcon={<Add />}
                onClick={handleAddRow}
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
            
          </Box>
          }
        </Grid>
        {watch('items') && watch('items')?.length ?
          <CalculationPurchaseReceipt 
            watch={watch} 
            setValue={setValue} 
            tableData={watch('items') || []} 
            isViewOnly={isViewOnly} 
          />
          : null 
        }
        <AddProductPurchaseOrderModal 
          open={openNewItemModal} 
          setOpenNewItemModal={setOpenNewItemModal} 
          title="Add New Item" 
          watch={watch} 
          setIsDraft={setIsDraft} 
        />

        <Grid item xs={12} textAlign="right">
          {!isViewOnly && (
            <Button type="submit" sx={{ textTransform: 'capitalize' }} variant="contained">
              {id && !isDraft ? 'Save as Approved' : 'Save as Draft'}
            </Button>
          )}
        </Grid>
        <Grid item xs={12}>
          <TermsAndConditionsDropdown
            readOnly={isViewOnly}
            inputValue={watch('term_conditions')}
            handleChange={(val) => {
              setValue('term_conditions', val);
              setIsDraft(true)
              // dispatch(handleCashInvoiceStatus(true));
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMore />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>Comments & Logs</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              {!isViewOnly && (
                <MuiTextField
                  name="comment"
                  label={t('Comment')}
                  rows={3}
                  multiline={true}
                  changehandler={(newValue) => {
                    setIsDraft(true);
                    if (id) {
                      dispatch(
                        handlePurchaseReceiptActivityLogs({
                          check: 'addUpdate',
                          id: 'Comment',
                          newLogs: newValue,
                          updatedBy: userData?.name,
                          prevValue: '',
                        })
                      );
                    }
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              )}
              {id && viewPurchaseReceipt?.log && viewPurchaseReceipt?.log?.length > 0 && (
                <Box mt={2}>
                  <PurchaseReceiptLogsComponents logsData={viewPurchaseReceipt?.log} />
                </Box>
              )}
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
      </Grid>
    </>
  );
};

export default PurchaseReceiptDetails;
