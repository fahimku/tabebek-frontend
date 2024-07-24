import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { AccordionStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import SOPatientDetail from '../../components/SOPatientDetail';
import CustomerDetails from '../cash-service-order-detail/CustomerDetails';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { currentTime } from 'src/constants/helper';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { handleServiceOrderStatus } from '../config/CashServiceOrderSlice';
import ServiceOrderActivityLogs from '../../components/ServiceOrderActivityLogs';
import ServiceOrderSideModal from '../cash-service-order-side-modal';
import ServiceOrderAssignQtyModal from '../cash-service-order-detail/ServiceOrderAssignQtyModal';
import MuiTextField from 'src/components/form/MuiTextField';

const CashSOMultiDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { control, reset, setValue, watch } = useForm({
    defaultValues: {
      customer_id: '',
      date: new Date(),
      customer_purchase_order: '',
      order_type: '',
      delivery_date: new Date(),
      create_date: new Date(),
      create_time: currentTime(),
      warehouses_id: '',
      comment: '',
      cost_center_id: '',
      advance_amount: 0,
      receipt_amount: 0,
    },
  });

  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { practitionerList } = useSelector((state) => state.CashServiceOrderSlice);
  const {
    serviceOrderStatus,
    selectedItemsList,
    footerTotalObj,
    singleServiceOrderObj,
    totalUnallocatedAmt,
    unallocatedPaymentList,
    soPatient,
  } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_service_order, approve_service_order, service_order_add_item } = roleHasPermissionList;
  const logedInBUObj = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0];

  const [show, setShow] = useState(false);
  const [bulkServiceModal, setBulkServiceModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isCheckedApptQty, setCheckedApptQty] = useState(false);

  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12} lg={6}>
          <SOPatientDetail viewOnly={viewOnly} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <CustomerDetails control={control} viewOnly={viewOnly} watch={watch} />
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
        </Grid>

        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>Accounting Dimentions</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <MuiTextField name="cost_center" disabled={viewOnly} label={t('Cost Center')} rows={3} />
            </AccordionDetails>
          </AccordionStyle>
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
                disabled={viewOnly}
                multiline={true}
                changehandler={() => {
                  dispatch(handleServiceOrderStatus(true));
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
              <ServiceOrderActivityLogs />
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
      </Grid>
      {show && <ServiceOrderSideModal open={show} close={() => setShow(false)} />}
      {bulkServiceModal && (
        <ServiceOrderAssignQtyModal
          open={bulkServiceModal}
          close={() => setBulkServiceModal(false)}
          tableData={selectedItemsList}
        />
      )}
    </>
  );
};

export default CashSOMultiDetails;
