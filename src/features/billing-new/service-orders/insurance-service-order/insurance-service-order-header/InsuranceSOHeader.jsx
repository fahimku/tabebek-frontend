import { Box } from '@mui/material';
import React from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { handleStatus } from '../../service-order-table';
import { useLocation, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
// import InsuranceSOHeaderAction from './InsuranceSOHeaderAction';

const InsuranceSOHeader = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { singleServiceOrderObj } = useSelector((state) => state.ServiceOrderSlice);

  const soTitle = id
    ? `Update Service Order - ${singleServiceOrderObj?.order_number || singleServiceOrderObj?.draft_number}`
    : viewOnly
      ? `Service Order - ${singleServiceOrderObj?.order_number || singleServiceOrderObj?.draft_number}`
      : 'New Service Order';

  return (
    <>
      <TitleWrapper>
        <GoBack to="/billings/0" />
        <HeadTitle>
          <Box marginRight={1}>{t(soTitle)}</Box>
          {handleStatus(id || viewOnly ? singleServiceOrderObj?.status : 'New')}
        </HeadTitle>
        {/* <Wrapper>{singleServiceOrderObj?.id && <InsuranceSOHeaderAction {...{ singleServiceOrderObj }} />}</Wrapper> */}
      </TitleWrapper>
    </>
  );
};

export default InsuranceSOHeader;
