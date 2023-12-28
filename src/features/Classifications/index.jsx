import React, { useEffect, useState } from 'react';
import SpecialityTable from './classification-table/ClassificationTable';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { Box, IconButton } from '@mui/material';
import AddUpdateClassification from './add-update-Classification/AddUpdateClassification';
import { useDispatch } from 'react-redux';
import { GetClassifications } from './config/ClassificationApi';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import GoBack from 'src/components/ui/GoBack';
import OptionsDropdown from './components/OptionsDropdown';

const ClassificationMain = () => {
  const [show, setShow] = useState(false);
  const [mode, setMode] = useState('');
  const [loading, setLoading] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(GetClassifications());
  }, []);

  return (
    <>
      <Box sx={boxWrapper}>
        <TitleWrapper>
          <GoBack to="/services" />

          <HeadTitle>{t('Classifications')}</HeadTitle>
          <Wrapper>
            <IconButton
              sx={{
                mt: '0.125rem',
                p: '0.37rem',
                ml: '0.3125rem',
                ':hover': {
                  backgroundColor: (t) => t.palette.primary.main,
                  color: (t) => t.palette.common.white,
                },
              }}
              onClick={() => setIsShowFilter((o) => !o)}
            >
              <FilterAltIcon />
            </IconButton>
            <IconButton
              sx={{
                mt: '0.125rem',
                p: '0.37rem',
                ml: '0.3125rem',
                ':hover': {
                  backgroundColor: (t) => t.palette.primary.main,
                  color: (t) => t.palette.common.white,
                },
              }}
              onClick={() => setSearchTerm('')}
            >
              <FilterAltOffIcon />
            </IconButton>
            <MuiSubmitBtn
              text="new"
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<AddIcon />}
              onClick={() => {
                setShow(true);
                setMode('Add');
              }}
            />
            <Box ml={0.5}>
              <OptionsDropdown />
            </Box>
          </Wrapper>
        </TitleWrapper>
        <Box sx={{ mt: 2 }}>
          <SpecialityTable
            {...{ show, setShow, mode, setMode, loading, setLoading, isShowFilter, searchTerm, setSearchTerm }}
          />
        </Box>
      </Box>

      <AddUpdateClassification {...{ show, setShow, mode, setMode, loading, setLoading }} />
    </>
  );
};

export default ClassificationMain;
