import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { GetBusinessUnitSpecialities } from '../../config/BusinessUnitApi';
import { useParams } from 'react-router-dom';
import PermissionsGate from '../../../../../routes/permissions/PermissionsGate';
// import AddUpdateBUSpeciality from './AddUpdateBUSpeciality';
import BUSpecialityTable from './BUSpecialityTable';
import AddUpdateBUSpeciality from './AddUpdateBUSpeciality';

const BusinessUnitSpecialities = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const fetchRef = useRef(false);
  const { businessUnitSpecialitiesList, singleBusinessUnitData } = useSelector(
    (state) => state.BusinessUnitProfileSlice
  );
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { business_unit_speciality } = roleHasPermissionList;

  const fetchData = () => {
    dispatch(GetBusinessUnitSpecialities(id || singleBusinessUnitData?.id));
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchData();
  }, []);

  return (
    <>
      <PermissionsGate access={business_unit_speciality?.edit || business_unit_speciality?.add}>
        <AddUpdateBUSpeciality fetchData={fetchData} />
      </PermissionsGate>
      <BUSpecialityTable tableData={businessUnitSpecialitiesList} fetchData={fetchData} />
    </>
  );
};

export default BusinessUnitSpecialities;
