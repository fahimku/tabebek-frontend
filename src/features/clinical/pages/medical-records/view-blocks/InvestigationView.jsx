import { TableCell, TableRow } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import MuiTable from 'src/components/ui/MuiTable';
import { GetServicesClinicNotes } from 'src/features/clinical/config/ClinicalApi';

const InvestigationView = ({ apptId }) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  // const aptId = pathname?.split('/')[3];
  const { selectedServicesPackages, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dispatch(GetServicesClinicNotes(apptId)).then(() => {
      setLoading(false);
    });
  }, []);

  const serviceTitles = [
    'Service Code',
    'quantity',
    'description',
    'net price',
    SingleAptClinicObj?.patient_type === 'Insurance' && 'Approval Status',
  ];

  const mainContent = (
    <>
      <MuiTable headlist={serviceTitles}>
        {selectedServicesPackages?.map((item, index) => (
          <TableRow key={item?.id}>
            <TableCell>{item?.service_code}</TableCell>
            <TableCell>{item?.quantity}</TableCell>
            <TableCell>{item?.service_description_english}</TableCell>
            <TableCell>{item?.net_amount}</TableCell>
            <TableCell>
              {SingleAptClinicObj?.patient_type === 'Insurance' &&
                (item?.checkbox_status ? item?.approval_status : item?.approval)}
            </TableCell>
          </TableRow>
        ))}
      </MuiTable>
    </>
  );
  return mainContent;
};

export default InvestigationView;
