import React, { useEffect, useRef } from 'react';
import { useState } from 'react';
import { useMediaQuery } from '@mui/material';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import SOPaymentConn from './SOPaymentConn';
import SOInvConn from './SOInvConn';
import SOAdvanceConn from './SOAdvanceConn';
import SOApptConn from './SOApptConn';
import { GetSOConnections } from '../config/ServiceOrderApi';
import { handleSOConnections } from '../config/ServiceOrderSlice';
import SOApprovalsCon from './SOApprovalsCon';
import { useSelector } from 'react-redux';
import SOBlukConn from './SOBlukConn';

const ServiceOrderConnections = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const {
    soPaymentsConnections,
    soInvConnections,
    soAdvanceConnections,
    soApptConnections,
    soApprovalsConnections,
    soBlukConnections,
  } = useSelector((state) => state.ServiceOrderSlice);

  const MQ900 = useMediaQuery('(max-width:900px)');

  const [tabIndex, setTabIndex] = useState(0);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (id) {
      dispatch(GetSOConnections(id));
    } else {
      dispatch(
        handleSOConnections({
          check: 'empty',
        })
      );
    }
  }, []);

  const tabs = [
    soPaymentsConnections?.length > 0 && {
      label: 'Payments',
      // isHideLeftBar: soPaymentsConnections?.length > 0,
      content: <SOPaymentConn />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    soInvConnections?.length > 0 && {
      label: 'Invoices',
      // isHideLeftBar: soInvConnections?.length > 0,
      content: <SOInvConn />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    soAdvanceConnections?.length > 0 && {
      label: 'Advance uses',
      // isHideLeftBar: soAdvanceConnections?.length > 0,
      content: <SOAdvanceConn />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    soApptConnections?.length > 0 && {
      label: 'Appointments',
      // isHideLeftBar: soApptConnections?.length > 0,
      content: <SOApptConn />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    soApprovalsConnections?.length > 0 && {
      label: 'Approvals',
      // isHideLeftBar: soApprovalsConnections?.length > 0,
      content: <SOApprovalsCon />,
      // isShow: soPatient?.patient_id?.bill_type === 'Insurance',
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    soBlukConnections?.length > 0 && {
      label: 'Bluk Appt.',
      content: <SOBlukConn />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
  ].filter(Boolean);

  return <>{tabs?.length > 0 && <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />}</>;
};

export default ServiceOrderConnections;
