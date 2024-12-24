import React, { useEffect, useRef } from 'react';
import { useState } from 'react';
import { useMediaQuery } from '@mui/material';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import CompletedBulkApprovalConn from './CompletedBulkApprovalConn';
import CompletedBulkInvoicesConn from './CompletedBulkInvoicesConn';

const CompletedBulkConnections = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { id } = useParams();

  const MQ900 = useMediaQuery('(max-width:900px)');

  const [tabIndex, setTabIndex] = useState(0);

  //   useEffect(() => {
  //     if (fetchRef.current) return;
  //     fetchRef.current = true;
  //     if (id) {
  //       dispatch(GetSOConnections(id));
  //     } else {
  //       dispatch(
  //         handleSOConnections({
  //           check: 'empty',
  //         })
  //       );
  //     }
  //   }, []);

  const tabs = [
    {
      label: 'Approvals',
      content: <CompletedBulkApprovalConn />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: 'Invoices',
      content: <CompletedBulkInvoicesConn />,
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

export default CompletedBulkConnections;
