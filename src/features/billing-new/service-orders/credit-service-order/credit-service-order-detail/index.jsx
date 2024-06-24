import { Grid } from '@mui/material';
import React, { useState } from 'react';
import SOPatientDetail from '../../components/SOPatientDetail';
import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
// import CustomerDetails from '../../cash-service-order/cash-service-order-detail/CustomerDetails';
import CreditCustomerDetails from './CreditCustomerDetails';
import CreditSOAssignedItemsTable from './CreditSOAssignedItemsTable';
import { useSelector } from 'react-redux';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { toast } from 'react-toastify';
import ServiceOrderSideModal from '../../cash-service-order/cash-service-order-side-modal';
import CreditSOSideModal from '../credit-service-order-side-modal';
import CreditSOFooterCalc from './CreditSOFooterCalc';
import { useDispatch } from 'react-redux';

const CreditServiceOrderMain = () => {
  const { state } = useLocation();
  const dispatch = useDispatch();
  const viewOnly = state?.isView;
  const { creditSelectedItems } = useSelector((state) => state.CreditServiceOrderSlice);
  const { fetchObj } = useSelector((state) => state?.ServiceOrderSlice);

  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { service_order_add_item } = roleHasPermissionList;
  const [show, setShow] = useState(false);

  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      customer_id: '',
      date: new Date(),
    },
  });
  const handleAddserviceBtn = () => {
    if (!fetchObj?.patient_id?.id) return toast.warn('Please select patient first.');
    else if (!fetchObj?.staff_id?.id) return toast.warn('Please select doctor first.');
    else setShow(true);
  };

  const handleAdded = (value) => {
    dispatch(handleServiceOrderStatus(value));
  };

  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12} lg={6}>
          <SOPatientDetail setValue={setValue} viewOnly={viewOnly} />
        </Grid>

        <Grid item xs={12} lg={6}>
          <CreditCustomerDetails control={control} viewOnly={viewOnly} watch={watch} />
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="warehouses_id"
            label={t('Warehouse')}
            disabled={viewOnly}
            changehandler={() => {
              dispatch(handleServiceOrderStatus(true));
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <CreditSOAssignedItemsTable tableData={creditSelectedItems} viewOnly={viewOnly} />
        </Grid>
        <Grid item xs={12}>
          {!viewOnly && service_order_add_item?.add && (
            <MuiSubmitBtn
              text="Add Item"
              variant="text"
              type="button"
              width="7rem"
              height="2.3rem"
              startIcon={<AddIcon />}
              onClick={() => handleAddserviceBtn()}
            />
          )}
        </Grid>

        <CreditSOFooterCalc
          viewOnly={viewOnly}
          handleAdded={handleAdded}
          control={control}
          setValue={setValue}
          watch={watch}
        />
      </Grid>
      {show && <CreditSOSideModal open={show} close={() => setShow(false)} />}

      {/* {bulkServiceModal && (
        <ServiceOrderAssignQtyModal
          open={bulkServiceModal}
          close={() => setBulkServiceModal(false)}
          tableData={selectedItemsList}
        />
      )} */}
    </>
  );
};

export default CreditServiceOrderMain;
