import { Grid } from '@mui/material';
import React, { useState } from 'react';
import SOPatientDetail from '../../components/SOPatientDetail';
import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
import InsuranceSOCustomerDetail from './InsuranceSOCustomerDetail';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import InsuranceSOAssignedItemsTable from './InsuranceSOAssignedItemsTable';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import InsuranceSOSideModal from '../insurance-service-order-side-modal';
import { toast } from 'react-toastify';
import InsuranceSOFooterCalc from './InsuranceSOFooterCalc';
// import ServiceOrderAdvancePayment from '../../cash-service-order/cash-service-order-detail/ServiceOrderAdvancePayment';

const InsuranceSODetails = () => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_service_order, approve_service_order, service_order_add_item } = roleHasPermissionList;
  const { insSelectedItems } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  const { fetchObj } = useSelector((state) => state.ServiceOrderSlice);

  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      customer_id: '',
      date: new Date(),
      warehouses_id: '',
    },
  });

  const [show, setShow] = useState(false);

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
          <InsuranceSOCustomerDetail control={control} viewOnly={viewOnly} watch={watch} />
        </Grid>
        {/* {!viewOnly && (
          <Grid item xs={12}>
            <ServiceOrderAdvancePayment setValue={setValue} viewOnly={viewOnly} />
          </Grid>
        )} */}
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
          <InsuranceSOAssignedItemsTable tableData={insSelectedItems} viewOnly={viewOnly} />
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
        <InsuranceSOFooterCalc
          viewOnly={viewOnly}
          handleAdded={handleAdded}
          control={control}
          setValue={setValue}
          watch={watch}
        />
      </Grid>
      {show && <InsuranceSOSideModal open={show} close={() => setShow(false)} />}
    </>
  );
};

export default InsuranceSODetails;
