import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import AddUpdatePolicyClasses from './AddUpdatePolicyClasses';
import AddUpdatePolicyDetail from './AddUpdatePolicyDetail';
import TabViewComponent from 'src/components/ui/TabViewComponent';

const AddUpdatePolicy = () => {
  const { id } = useParams();
  const [value, setValue] = useState(0);
  const { singlePolicy } = useSelector((state) => state.PolicySlice);

  const contentArr = [
    { label: 'Details', component: <AddUpdatePolicyDetail /> },
    { label: 'Benefits Of Classes', component: <AddUpdatePolicyClasses />, isDisabled: !(id || singlePolicy?.id) },
  ];
  return <TabViewComponent {...{ contentArr, value, setValue, isHidePageChanger: true }} />;
};

export default AddUpdatePolicy;
