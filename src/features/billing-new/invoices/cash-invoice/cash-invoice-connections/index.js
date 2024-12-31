import React, { useEffect, useRef } from 'react';
import { useState } from 'react';
import { useMediaQuery } from '@mui/material';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
import InvPaymentConn from './InvPaymentConn';
import { useDispatch } from 'react-redux';
import { GetInvConnections } from '../config/CashInvoiceApi';
import { handleInvConnections } from '../config/CashInvoiceSlice';
import { useParams } from 'react-router-dom';
import InvSOConn from './InvSOConn';
import InvAdvanceConn from './InvAdvanceConn';
import InvApptConn from './InvApptConn';
import InvApprovalsCon from './InvApprovalsCon';
import InvCreditNoteConn from './InvCreditNoteConn';
import InvZatcaInfo from './InvZatcaInfo';

const CashInvoiceConnections = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { id } = useParams();

  const MQ900 = useMediaQuery('(max-width:900px)');

  const [tabIndex, setTabIndex] = useState(0);

  const fetchData = () => {
    dispatch(GetInvConnections(id));
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (id) {
      fetchData();
    } else {
      dispatch(
        handleInvConnections({
          check: 'empty',
        })
      );
    }
  }, []);

  const tabs = [
    {
      label: 'Payments',
      content: <InvPaymentConn />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: 'Service orders',
      content: <InvSOConn />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: 'Credit Notes',
      content: <InvCreditNoteConn />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: 'Advance uses',
      content: <InvAdvanceConn />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: 'Appointments',
      content: <InvApptConn />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: 'Approvals',
      content: <InvApprovalsCon />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    // {
    //   label: 'Zatca Info.',
    //   content: <InvZatcaInfo />,
    //   handleTabChange: (e, index) => {
    //     setTabIndex(index);
    //   },
    // },
  ];

  return (
    <>
      <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
    </>
  );
};

export default CashInvoiceConnections;
