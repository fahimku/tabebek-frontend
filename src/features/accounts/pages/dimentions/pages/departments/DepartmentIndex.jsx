import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import { useState } from 'react';
import { Grid } from '@mui/material';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

import { t } from 'i18next';

import GoBack from 'src/components/ui/GoBack';

import DepartmentAddEdit from './components/DepartmentAddEdit';
import DepartmentTable from './components/DepartmentTable';

function DepartmentIndex() {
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

  // useEffect(() => {
  //   dispatch(GetAllCostCenter(body));
  // }, [page]);

  const reload = () => {
    setShow(false);
    setItem({});
  };

  return (
    <>
      <TitleWrapper>
        {/* <GoBack to="/accounts" /> */}
        <HeadTitle>{t('Department')}</HeadTitle>
        <Wrapper>
          <MuiSubmitBtn
            width={135.5}
            type="button"
            text={t('New Department')}
            onClick={() => {
              setShow(true);
              setMode('Add');
            }}
          />
        </Wrapper>
      </TitleWrapper>
      <Grid container marginTop spacing={0}>
        <DepartmentTable setMode={setMode} setShow={setShow} setActionId={setActionId} />
      </Grid>

      {show && (
        <DepartmentAddEdit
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

export default DepartmentIndex;
