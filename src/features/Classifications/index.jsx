import React, { useEffect, useState } from 'react';
import SpecialityTable from './classification-table/ClassificationTable';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { t, use } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import MuiDialog from 'src/components/form/MuiDialog';
import AddUpdateClassification from './add-update-Classification/AddUpdateClassification';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { GetClassifications } from './config/ClassificationApi';

const ClassificationMain = () => {
  const [show, setShow] = useState(false);
  const [mode, setMode] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch =  useDispatch()
  // const dispatch =  useSelector((s)=>)

  useEffect(()=>{
    dispatch(GetClassifications())
  },[])

  return (
    <>
      <Box sx={boxWrapper}>
        <TitleWrapper>
          <HeadTitle>{t('Classifications')}</HeadTitle>
          <Wrapper>
            <MuiSubmitBtn
              text="new"
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<AddIcon />}
              onClick={() => setShow(true)}
            />
          </Wrapper>
        </TitleWrapper>
        <SpecialityTable />
      </Box>

      <AddUpdateClassification {...{ show, setShow, mode, setMode, loading, setLoading }} />
    </>
  );
};

export default ClassificationMain;
