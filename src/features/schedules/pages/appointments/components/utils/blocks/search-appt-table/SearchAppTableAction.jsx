import React, { useState } from 'react';
import { IconButton, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { GetCodeAndComplaints, ViewSingleAppointment } from '../../../../config/AppointmentApi';
import {
  handleAppointmentData,
  handleAptTimeList,
  handleBillPackageService,
  openCreateAppointment,
} from '../../../../config/AppointmentSlice';
import { GetSingleBillingAppointment } from 'src/features/billing/config/BillingApi';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';

const SearchAppTableAction = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const { createAptStaffList } = useSelector((state) => state.AppointmentSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const [menu, setMenu] = useState(null);
  // console.log(selectedItem);

  const handleViewAppointment = () => {
    setMenu(null);
    dispatch(ViewSingleAppointment(selectedItem?.id))
      .unwrap()
      .then(({ data: { data } }) => {
        // cheif complaint and icd code list
        dispatch(GetCodeAndComplaints(selectedItem?.id));
        const index = createAptStaffList.findIndex((i) => i.id === data?.staff_id?.id);
        const docObj = createAptStaffList[index];

        dispatch(
          handleAppointmentData({
            check: 'spec',
            value: data?.speciality_information?.id,
          })
        );
        dispatch(
          handleAppointmentData({
            check: 'subspec',
            value: data?.sub_specialty_id?.id,
          })
        );

        dispatch(
          handleAppointmentData({
            check: 'doctor',
            value: docObj,
          })
        );
        dispatch(
          handleAptTimeList({
            doctor: docObj,
          })
        );

        dispatch(
          handleAppointmentData({
            check: 'startTime',
            value: {
              status: false,
              start_time: data?.start_time?.start_time?.slice(0, 5),
            },
          })
        );
        dispatch(
          handleAppointmentData({
            check: 'duration',
            value: data?.start_time?.duration,
          })
        );
        const billBody = {
          appointment_id: selectedItem?.id,
          business_unit_id: userData?.default_login_business_unit_id,
          bill_type: selectedItem?.patient_type,
          practitioner_id: selectedItem?.staff_id?.id,
          patient_id: selectedItem?.patient_id?.id,
          gender: selectedItem?.patient_id?.gender,
        };
        dispatch(GetSingleBillingAppointment(billBody))
          .unwrap()
          .then(({ data }) => {
            dispatch(
              handleBillPackageService({
                check: 'list',
                newList: data?.data?.draft_services?.map(({ service_order_id, ...keepAttrs }) => keepAttrs),
              })
            );
          });

        dispatch(openCreateAppointment(true));
      });
  };

  return (
    <>
      <IconButton onClick={(event) => setMenu(event?.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {/* three dot dropdown */}
      <DropDown ddlist={[]} control={menu} setcontrol={setMenu}>
        <MenuItem onClick={() => handleViewAppointment()}>View Appointment</MenuItem>
      </DropDown>
    </>
  );
};

export default SearchAppTableAction;
