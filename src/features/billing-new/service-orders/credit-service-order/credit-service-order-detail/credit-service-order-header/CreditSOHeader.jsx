import { Box } from '@mui/material';
import React from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { handleStatus } from '../../../service-order-table';
import { useLocation, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import CreditSOHeaderAction from './CreditSOHeaderAction';

const CreditSOHeader = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { singleCreditSOObj } = useSelector((state) => state.CreditServiceOrderSlice);

  const soTitle =
    viewOnly || id
      ? `${t('service_order')} - ${singleCreditSOObj?.order_number || singleCreditSOObj?.draft_number || ''}`
      : t('service_order');

  return (
    <>
      <TitleWrapper>
        <GoBack to="/billing/service-orders" />
        <HeadTitle>
          <Box marginRight={1}>{t(soTitle)}</Box>
          {handleStatus(id || viewOnly ? singleCreditSOObj?.status : 'New')}
        </HeadTitle>
        <Wrapper>{singleCreditSOObj?.id && <CreditSOHeaderAction />}</Wrapper>
      </TitleWrapper>
    </>
  );
};

export default CreditSOHeader;
