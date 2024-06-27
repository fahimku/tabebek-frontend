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
  const { insSOObj } = useSelector((state) => state.ServiceOrderInsuranceSlice);

  const soTitle = id
    ? `Update Service Order - ${insSOObj?.order_number || insSOObj?.draft_number}`
    : viewOnly
      ? `Service Order - ${insSOObj?.order_number || insSOObj?.draft_number}`
      : 'New Service Order';

  return (
    <>
      <TitleWrapper>
        <GoBack to="/billings/0" />
        <HeadTitle>
          <Box marginRight={1}>{t(soTitle)}</Box>
          {handleStatus(id || viewOnly ? insSOObj?.status : 'New')}
        </HeadTitle>
        {/* <Wrapper>{insSOObj?.id && <InsuranceSOHeaderAction {...{ insSOObj }} />}</Wrapper> */}
      </TitleWrapper>
    </>
  );
};

export default InsuranceSOHeader;
