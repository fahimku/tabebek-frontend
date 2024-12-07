import React from 'react';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { useNavigate } from 'react-router-dom';
import GoBack from 'src/components/ui/GoBack';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';

const SalesOrderHeader = ({ isShow, setIsShow, handleRefresh }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_service_orders } = roleHasPermissionList;

  const handleFilter = () => {
    setIsShow(!isShow);
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/sales" />
          {t('Sales Orders')}
        </HeadTitle>
        <Wrapper>
          <FilterGroupIcons isShow={isShow} handleFilter={handleFilter} handleRefresh={handleRefresh} />
          {/* <PermissionsGate access={billing_service_orders?.add}>
            <MuiSubmitBtn
              text={t('new')}
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<AddIcon />}
              onClick={() => handleCreateOrder()}
            />
          </PermissionsGate> */}
        </Wrapper>
      </TitleWrapper>
    </>
  );
};

export default SalesOrderHeader;
