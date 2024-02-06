import React, { useEffect, useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { TabPanel } from 'src/components/ui/TabPanel';
import AllServices from './AllServices';
// import AllPackages from './AllPackages';
import AssignedServices from './AssignedServices';
// import AssignedPackages from './AssignedPackages';
import { useSelector } from 'react-redux';
import { tabBox } from 'src/services/shared/sharedStyle';
import { handleOpenServiceModel, handleSinglePatientObj } from '../../../config/ApptClassSlice';
import { useDispatch } from 'react-redux';

const AssignServicesModel = () => {
  const { billAssignServicesList } = useSelector((state) => state.AppointmentSlice);
  const { isOpenServiceModel, clsServicesApiCallingObj, cAssignSerList } = useSelector((state) => state.ApptClassSlice);

  const [value, setValue] = useState(cAssignSerList?.allow_service ? 0 : 1);
  const dispatch = useDispatch();

  // useEffect(() => {
  //   if (pType !== 'Cash' && billAssignServicesList?.allow_service && billAssignServicesList?.allow_package) {
  //     setValue(2);
  //   }
  // }, [billAssignServicesList]);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <MuiSideModal
      open={isOpenServiceModel.open}
      close={() => {
        dispatch(
          handleOpenServiceModel({
            open: false,
            isForGlobal: false,
          })
        );
        dispatch(handleSinglePatientObj(null));
      }}
      title="services"
    >
      {clsServicesApiCallingObj?.practitioner_id ? (
        <>
          <Box sx={tabBox}>
            <Tabs value={value} onChange={handleChange} aria-label="services">
              {clsServicesApiCallingObj?.practitioner_id && cAssignSerList?.allow_service && (
                <Tab label="assigned services" value={0} />
              )}
              <Tab label="services" value={1} />
            </Tabs>
          </Box>

          <TabPanel index={0} value={value}>
            <AssignedServices />
          </TabPanel>

          <TabPanel index={1} value={value}>
            <AllServices />
          </TabPanel>
        </>
      ) : (
        <AllServices />
      )}
    </MuiSideModal>
  );
};

export default AssignServicesModel;
