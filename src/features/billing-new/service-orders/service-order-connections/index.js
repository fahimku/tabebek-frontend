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

const ServiceOrderConnections = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { soPatient } = useSelector((state) => state?.ServiceOrderSlice);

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
    {
      label: 'Payments',
      content: <SOPaymentConn />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: 'Invoices',
      content: <SOInvConn />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: 'Advance uses',
      content: <SOAdvanceConn />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: 'Appointments',
      content: <SOApptConn />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: 'Approvals',
      content: <SOApprovalsCon />,
      // isShow: soPatient?.patient_id?.bill_type === 'Insurance',
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
  ];

  return (
    <>
      <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
    </>
  );
};

export default ServiceOrderConnections;
