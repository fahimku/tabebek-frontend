import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { GetClassification } from '../../config/BusinessUnitApi';
import { useParams } from 'react-router-dom';
import PermissionsGate from '../../../../../routes/permissions/PermissionsGate';
import AddUpdateBUClassificaiton from './AddUpdateBUClassificaiton';
import BUClassificationTable from './BUClassificationTable';
import { handleBUClassification } from '../../config/BusinessUnitSlice';

const Classifications = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const fetchRef = useRef(false);
  const { classificationsList, singleBusinessUnitData } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { business_unit_classification } = roleHasPermissionList;

  const fetchData = () => {
    dispatch(GetClassification(id || singleBusinessUnitData?.id));
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(
      handleBUClassification({
        check: 'stash',
      })
    );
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
