import React from 'react';
import { IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { HeadTitle, HtmlTooltip, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { handleSOReset } from '../config/ServiceOrderSlice';
import { handleSplitPaymentMode } from '../../payments/config/BillsPaymentSlice';
import SOImportDropdown from './SOImportDropdown';
import GoBack from 'src/components/ui/GoBack';
import { handleInsSOReset } from '../insurance-service-order/config/ServiceOrderInsuranceSlice';
import { handleCreditSOReset } from '../credit-service-order/config/CreditServiceOrderSlice';

const ServiceOrderHeader = ({ isShow, setIsShow, handleRefresh }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_service_orders } = roleHasPermissionList;

  const handleCreateOrder = () => {
    dispatch(
      handleSplitPaymentMode({
        check: 'empty',
      })
    );
    dispatch(handleSOReset());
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
          {t('Service Orders')}
        </HeadTitle>
        <Wrapper>
          <HtmlTooltip
            title={
              <Typography variant="caption" color="inherit">
                Filters
              </Typography>
            }
          >
            <IconButton
              sx={{
                backgroundColor: (t) => (isShow ? t.palette.gray.lighter : ''),
                color: (t) => (isShow ? t.palette.secondary.main : ''),
              }}
              onClick={() => handleFilter()}
            >
              <FilterAltIcon />
            </IconButton>
          </HtmlTooltip>
          <HtmlTooltip
            title={
              <Typography variant="caption" color="inherit">
                Clear Filters
              </Typography>
            }
          >
            <IconButton onClick={() => handleRefresh()}>
              <FilterAltOffIcon />
            </IconButton>
          </HtmlTooltip>
          <PermissionsGate access={billing_service_orders?.add}>
            <MuiSubmitBtn
              text="new"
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
