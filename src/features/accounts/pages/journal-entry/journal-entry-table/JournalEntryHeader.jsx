import React from 'react';
import { t } from 'i18next';
// import { useSelector } from 'react-redux';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
// import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import GoBack from 'src/components/ui/GoBack';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';

const JournalEntryHeader = ({ isShow, setIsShow, handleRefresh }) => {
  const navigate = useNavigate();
  //   const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  //   const { billing_service_orders } = roleHasPermissionList;

  const handleCreateOrder = () => {
    navigate('/accounts/journal-entry/add');
  };

  const handleFilter = () => {
    setIsShow(!isShow);
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/accounts" />
          {t('journal_entry')}
        </HeadTitle>
        <Wrapper>
          <FilterGroupIcons isShow={isShow} handleFilter={handleFilter} handleRefresh={handleRefresh} />
          {/* <PermissionsGate access={billing_service_orders?.add}> */}
          <MuiSubmitBtn
            text={t('new')}
            type="button"
            width="5rem"
            height="2rem"
            textSize="16px"
            startIcon={<AddIcon />}
            onClick={() => handleCreateOrder()}
          />
          {/* </PermissionsGate> */}
        </Wrapper>
      </TitleWrapper>
    </>
  );
};

export default JournalEntryHeader;
