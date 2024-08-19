import React from 'react';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { handleSOReset } from '../config/ServiceOrderSlice';
import SOImportDropdown from './SOImportDropdown';
import GoBack from 'src/components/ui/GoBack';
import { handleInsSOReset } from '../insurance-service-order/config/ServiceOrderInsuranceSlice';
import { handleCreditSOReset } from '../credit-service-order/config/CreditServiceOrderSlice';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import { handleCashSOReset } from '../cash-service-order/config/CashServiceOrderSlice';

const ServiceOrderHeader = ({ isShow, setIsShow, handleRefresh }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_service_orders } = roleHasPermissionList;

  const handleCreateOrder = () => {
    dispatch(handleSOReset());
    dispatch(handleCashSOReset());
    dispatch(handleInsSOReset());
    dispatch(handleCreditSOReset());
    navigate(`/billing/add-service-order`);
  };

  const handleFilter = () => {
    setIsShow(!isShow);
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/billing" />
          {t('service_orders')}
        </HeadTitle>
        <Wrapper>
          <FilterGroupIcons isShow={isShow} handleFilter={handleFilter} handleRefresh={handleRefresh} />
          <PermissionsGate access={billing_service_orders?.add}>
            <MuiSubmitBtn
              text={t('new')}
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<AddIcon />}
              onClick={() => handleCreateOrder()}
            />
          </PermissionsGate>
          <SOImportDropdown />
        </Wrapper>
      </TitleWrapper>
    </>
  );
};

export default ServiceOrderHeader;
