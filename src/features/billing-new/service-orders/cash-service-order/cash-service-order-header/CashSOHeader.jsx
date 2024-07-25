import { Box } from '@mui/material';
import React from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { handleStatus } from '../../service-order-table';
import { useLocation, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import CashSOHeaderAction from './CashSOHeaderAction';

const CashSOHeader = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { singleServiceOrderObj } = useSelector((state) => state.CashServiceOrderSlice);

  const soTitle = viewOnly
    ? `Service Order - ${singleServiceOrderObj?.order_number || singleServiceOrderObj?.draft_number || ''}`
    : id && !viewOnly
      ? `Update Service Order - ${singleServiceOrderObj?.order_number || singleServiceOrderObj?.draft_number || ''}`
      : 'New Service Order';

  return (
    <>
      <TitleWrapper>
        <GoBack to="/billing/service-orders" />
        <HeadTitle>
          <Box marginRight={1}>{t(soTitle)}</Box>
          {handleStatus(id || viewOnly ? singleServiceOrderObj?.status : 'New')}
        </HeadTitle>
        <Wrapper>{singleServiceOrderObj?.id && <CashSOHeaderAction {...{ singleServiceOrderObj }} />}</Wrapper>
      </TitleWrapper>
    </>
  );
};

export default CashSOHeader;
