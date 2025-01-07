import { Box, Tab, Tabs } from '@mui/material';
import React, {
  useEffect,
  // useEffect, useRef,
  useState,
} from 'react';
import {
  // useDispatch,
  useSelector,
} from 'react-redux';
import { TabPanel } from '../../components/ui/TabPanel';
import PendingApproval from './pending-approval';
import InProcessApproval from './in-process-approval';
import ReviewedApproval from './reviewed-approval';
import CompletedApproval from './completed-approval';
import RejectedApproval from './rejected-approval';
import { useNavigate } from 'react-router-dom';
// import { GetReviewApr } from './config/ApprovalApi';
// import { getDateFormate, getToday } from 'src/constants/helper';

const ApprovalsMain = () => {
  // const dispatch = useDispatch();
  // const dataFetchedRef = useRef();
  const navigate = useNavigate();
  // Extract tab index from query params
  const queryParams = new URLSearchParams(location.search);
  const initialTab = parseInt(queryParams.get('tab')) || 0;
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { pending_approval, in_process_approval, reviewed_approval, completed_approval } = roleHasPermissionList;
  // const { reviewAprList } = useSelector((state) => state.ApprovalSlice);

  // useEffect(() => {
  //   if (dataFetchedRef.current) return;
  //   dataFetchedRef.current = true;
  //   dispatch(
  //     GetReviewApr({
  //       start_point: 0,
  //       limit: 10,
  //       start_date: getDateFormate(getToday()),
  //       end_date: getToday(getToday()),
  //       search: '',
  //     })
  //   );
  // }, []);

  const [value, setValue] = useState(initialTab);

  useEffect(() => {
    // Update URL query param whenever the tab changes
    navigate(`?tab=${value}`, { replace: true });
  }, [value, navigate]);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          {pending_approval?.view && <Tab label="pending approvals" value={0} />}
          {in_process_approval?.view && <Tab label="in-process approvals" value={1} />}
          {reviewed_approval?.view && <Tab label="Reviewed Approvals" value={2} />}
          {completed_approval?.view && <Tab label="Rejected approvals" value={3} />}
          {completed_approval?.view && <Tab label="approvals" value={4} />}
        </Tabs>
      </Box>
      {pending_approval?.view && (
        <TabPanel value={value} index={0}>
          <PendingApproval />
        </TabPanel>
      )}
      {in_process_approval?.view && (
        <TabPanel value={value} index={1}>
          <InProcessApproval />
        </TabPanel>
      )}
      {reviewed_approval?.view && (
        <TabPanel value={value} index={2}>
          <ReviewedApproval />
        </TabPanel>
      )}
      {completed_approval?.view && (
        <TabPanel value={value} index={3}>
          <RejectedApproval />
        </TabPanel>
      )}
      {completed_approval?.view && (
        <TabPanel value={value} index={4}>
          <CompletedApproval />
        </TabPanel>
      )}
    </>
  );
};

export default ApprovalsMain;
