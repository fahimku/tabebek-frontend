import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import { useState } from 'react';
import { Grid } from '@mui/material';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

import { t } from 'i18next';

import GoBack from 'src/components/ui/GoBack';
import LocationAddEdit from './components/LocationAddEdit';
import LocationTable from './components/LocationTable';

function LocationsIndex() {
  // hooks
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [actionId, setActionId] = useState({});
  const [show, setShow] = useState(false);
  const [tree, setTree] = useState([]);
  const [item, setItem] = useState({});
  const [mode, setMode] = useState('Add');
  const dispatch = useDispatch();

  const body = {
    start_point: page,
    limit: rowsPerPage,
    search: '',
  };

 

  const reload = () => {
    setShow(false);
    setItem({});
  };

  return (
    <>
      <TitleWrapper>
        {/* <GoBack to="/accounts" /> */}
        <HeadTitle>{t('Location')}</HeadTitle>
        <Wrapper>
          <MuiSubmitBtn
            type="button"
            text={t('New Location')}
            onClick={() => {
              setShow(true);
              setMode('Add');
            }}
          />
        </Wrapper>
      </TitleWrapper>
      <Grid container marginTop spacing={0}>
        <LocationTable setMode={setMode} setShow={setShow} setActionId={setActionId} />
      </Grid>

      {show && (
        <LocationAddEdit
          setMode={setMode}
          mode={mode}
          // addAccount={addAccount}
          setShow={setShow}
          item={item}
          show={show}
          tree={tree}
          actionId={actionId}
          reload={() => reload()}
          body={body}
          isCreate={false}
        />
      )}
    </>
  );
}

export default LocationsIndex;
