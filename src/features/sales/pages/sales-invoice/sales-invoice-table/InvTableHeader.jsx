import { t } from 'i18next';
import React from 'react';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { useNavigate } from 'react-router-dom';
import GoBack from 'src/components/ui/GoBack';
import ImportExportDropdown from './ImportExportDropdown';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useSelector } from 'react-redux';
import AddIcon from '@mui/icons-material/Add';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';

const InvTableHeader = ({ isShow, setIsShow, handleRefresh }) => {
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_performa_invoice } = roleHasPermissionList;

  const handleCreateInv = () => {
    // navigate(`/billing/performa/create-simple-invoice`, {
    //   state: {
    //     invoiceType: 'Customer',
    //   },
    // });
    navigate(
      `/sales/sales-invoices/add`
    );
  };

  const handleFilter = () => {
    setIsShow(!isShow);
  };
  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/sales" />
          {t('sales_invoices')}
        </HeadTitle>
        <Wrapper>
          <FilterGroupIcons isShow={isShow} handleFilter={handleFilter} handleRefresh={handleRefresh} />
          <PermissionsGate access={billing_performa_invoice?.add}>
            <MuiSubmitBtn
              text="new"
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<AddIcon />}
              onClick={() => handleCreateInv()}
            />
          </PermissionsGate>
          <ImportExportDropdown />
        </Wrapper>
      </TitleWrapper>
    </>
  );
};

export default InvTableHeader;
