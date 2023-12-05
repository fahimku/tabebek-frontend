import { Box, Tab, Tabs } from '@mui/material';
import React, {
  // useEffect, useRef,
  useState,
} from 'react';
import {
  // useDispatch,
  useSelector,
} from 'react-redux';
import { TabPanel } from '../../components/ui/TabPanel';
import CompleteApprovals from './components/CompleteApprovals';
import InProcessApprovals from './components/InProcessApprovals';
import PendingApprovals from './components/PendingApprovals';
import ReviewedApprovals from './components/ReviewedApprovals';
// import { GetReviewApr } from './config/ApprovalApi';
// import { getDateFormate, getToday } from 'src/constants/helper';

const ApprovalsMain = () => {
  // const dispatch = useDispatch();
  // const dataFetchedRef = useRef();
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

  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          {pending_approval?.view && <Tab label="pending approval" value={0} />}
          {in_process_approval?.view && <Tab label="in-process approval" value={1} />}
          {reviewed_approval?.view && <Tab label="Reviewed Approval" value={2} />}
          {completed_approval?.view && <Tab label="completed approval" value={3} />}
        </Tabs>
      </Box>
      {pending_approval?.view && (
        <TabPanel value={value} index={0}>
          <PendingApprovals />
        </TabPanel>
      )}
      {in_process_approval?.view && (
        <TabPanel value={value} index={1}>
          <InProcessApprovals />
        </TabPanel>
      )}
      {reviewed_approval?.view && (
        <TabPanel value={value} index={2}>
          <ReviewedApprovals />
        </TabPanel>
      )}
      {completed_approval?.view && (
        <TabPanel value={value} index={3}>
          <CompleteApprovals />
        </TabPanel>
      )}
    </>
  );
};

export default ApprovalsMain;

// {reviewed_approval?.view && (
//   <Tab
//     label={
//       <Badge badgeContent={4} color="primary">
//         Reviewed Approval
//       </Badge>
//     }
//     {...a11yProps(2)}
//   />
// )}
