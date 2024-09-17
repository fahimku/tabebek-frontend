import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import AddUpdatePolicyClasses from './AddUpdatePolicyClasses';
import AddUpdatePolicyDetail from './AddUpdatePolicyDetail';
import TabViewComponent from 'src/components/ui/TabViewComponent';
import { Box } from '@mui/material';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { t } from 'i18next';

const AddUpdatePolicy = () => {
  const { id } = useParams();
  const [value, setValue] = useState(0);
  const { singlePolicy } = useSelector((state) => state.PolicySlice);

  const contentArr = [
    { label: 'Details', component: <AddUpdatePolicyDetail /> },
    { label: 'Benefits Of Classes', component: <AddUpdatePolicyClasses />, isDisabled: !(id || singlePolicy?.id) },
  ];
  return (
    <Box>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/insurance/policy" />
          {t(id ? 'update_policy' : 'add_policy')}
        </HeadTitle>
      </TitleWrapper>
      <TabViewComponent {...{ contentArr, value, setValue, isHidePageChanger: true }} />{' '}
    </Box>
  );
};

export default AddUpdatePolicy;
