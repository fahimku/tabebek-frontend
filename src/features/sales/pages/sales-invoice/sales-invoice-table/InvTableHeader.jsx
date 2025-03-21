import { t } from 'i18next';
import React, { useState } from 'react';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { useNavigate } from 'react-router-dom';
import GoBack from 'src/components/ui/GoBack';
import ImportExportDropdown from './ImportExportDropdown';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useSelector } from 'react-redux';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import DropDown from 'src/components/ui/DropDown';
import MenuItem from '@mui/material/MenuItem';
import { toast } from 'react-toastify';

const InvTableHeader = ({ isShow, setIsShow, handleRefresh }) => {
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_performa_invoice } = roleHasPermissionList;

  const [open, setOpen] = useState(false);

  const handleCreateInv = () => {
    // navigate(`/billing/performa/create-simple-invoice`, {
    //   state: {
    //     invoiceType: 'Customer',
    //   },
    // });
    navigate(`/sales/sales-invoices/add`);
    setOpen(false);
  };

  const handleCreateCN = () => {
    // toast.info('Under development');
    navigate(`/sales/sales-credit-note/add`);
    setOpen(false);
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
              variant="contained"
              type="button"
              width="6rem"
              height="2rem"
              textSize="16px"
              endIcon={<UnfoldMoreIcon />}
              onClick={(e) => setOpen(e.currentTarget)}
            />
            <DropDown ddlist={[]} ddWidth="6rem" control={open} setcontrol={setOpen}>
              <MenuItem onClick={() => handleCreateInv()}>Tax Invoice</MenuItem>
              <MenuItem onClick={() => handleCreateCN()}>Credit Note</MenuItem>
            </DropDown>
          </PermissionsGate>
          <ImportExportDropdown />
        </Wrapper>
      </TitleWrapper>
    </>
  );
};

export default InvTableHeader;
