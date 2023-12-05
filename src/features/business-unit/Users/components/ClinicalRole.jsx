import React from 'react';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import UserClinicalRoleTable from './blocks/user-clinical-role/main-table/UserClinicalRoleTable';
import AddUpdateUserClinicalRole from './blocks/user-clinical-role/add-update/AddUpdateUserClinicalRole';
import { useDispatch, useSelector } from 'react-redux';
import { SetRoleShowForm } from '../config/UsersSlice';
import AddIcon from '@mui/icons-material/Add';

const ClinicalRole = () => {
  const dispatch = useDispatch();
  const { roleShowForm } = useSelector((state) => state.UsersSlice);

  return (
    <>
      {roleShowForm ? (
        <AddUpdateUserClinicalRole />
      ) : (
        <>
          <TitleWrapper>
            <HeadTitle>{t('clinical_role')}</HeadTitle>
            <Wrapper>
              <MuiSubmitBtn
                text="new"
                type="button"
                width="5rem"
                height="2rem"
                textSize="16px"
                startIcon={<AddIcon />}
                onClick={() => dispatch(SetRoleShowForm(true))}
              />
            </Wrapper>
          </TitleWrapper>
          <UserClinicalRoleTable />
        </>
      )}
    </>
  );
};

export default ClinicalRole;
