import React from 'react';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import GoBack from 'src/components/ui/GoBack';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import PerformaInvoiceHeader from './PerformaInvoiceHeader';

const ProformaTableHeader = ({ isShow, setIsShow, handleRefresh, totalRows, watch }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_performa_invoice } = roleHasPermissionList;

  const handleFilter = () => {
    setIsShow(!isShow);
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/billing" />
          {t('Proforma Invoices')}
        </HeadTitle>
        <Wrapper>
          <FilterGroupIcons isShow={isShow} handleFilter={handleFilter} handleRefresh={handleRefresh} />
          <PermissionsGate access={billing_performa_invoice?.add}>
            <MuiSubmitBtn
              text={t('new')}
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<AddIcon />}
              // onClick={() =>
              //   navigate(`/performa/create-simple-invoice`, {
              //     state: {
              //       invoiceType: 'Customer',
              //     },
              //   })
              // }
            />
          </PermissionsGate>
          <PerformaInvoiceHeader totalRows={totalRows} />
        </Wrapper>
      </TitleWrapper>
    </>
  );
};

export default ProformaTableHeader;
