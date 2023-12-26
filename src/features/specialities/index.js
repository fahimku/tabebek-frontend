import React from 'react';
import SpecialityTable from './speciality-table/SpecialityTable';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';

const SpecialityMain = () => {
  const navigate = useNavigate();
  return (
    <>
      <Box sx={boxWrapper}>
        <TitleWrapper>
          <HeadTitle>{t('Specialities')}</HeadTitle>
          <Wrapper>
            <MuiSubmitBtn
              text="new"
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<AddIcon />}
              onClick={() => navigate('/services/speciality/create')}
            />
          </Wrapper>
        </TitleWrapper>
        <SpecialityTable />
      </Box>
    </>
  );
};

export default SpecialityMain;
