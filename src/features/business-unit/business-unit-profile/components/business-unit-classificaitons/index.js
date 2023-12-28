import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { GetClassification } from '../../config/BusinessUnitApi';
import { useParams } from 'react-router-dom';
import PermissionsGate from '../../../../../routes/permissions/PermissionsGate';
import AddUpdateBUClassificaiton from './AddUpdateBUClassificaiton';
import BUClassificationTable from './BUClassificationTable';

const Classifications = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const fetchRef = useRef(false);
  const { classificationsList, singleBusinessUnitData } = useSelector(
    (state) => state.BusinessUnitProfileSlice
  );
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { business_unit_classification } = roleHasPermissionList;

  const body = {
    id: id || singleBusinessUnitData?.id,
    pagination: {
      start_point: 0,
      limit: 10,
    },
  };

  const fetchData = () => {
    dispatch(GetClassification(body));
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchData();
  }, []);

  return (
    <>
      <PermissionsGate access={business_unit_classification?.edit || business_unit_classification?.add}>
        <AddUpdateBUClassificaiton fetchData={fetchData} />
      </PermissionsGate>
      <BUClassificationTable tableData={classificationsList} fetchData={fetchData} />
    </>
  );
};

export default Classifications;
