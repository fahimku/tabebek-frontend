import { useState } from 'react';
import { useDispatch, } from 'react-redux';
import { t } from 'i18next';
import { Box } from '@mui/material';

import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import GoBack from 'src/components/ui/GoBack';
import ProjectAddEdit from './components/ProjectAddEdit';
import ProjectsTable from './components/ProjectsTable';

function ProjectsIndex() {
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
        <HeadTitle>{t('Projects')}</HeadTitle>
        <Wrapper>
          <MuiSubmitBtn
            type="button"
            text={t('New Project')}
            onClick={() => {
              setShow(true);
              setMode("Add")
            }}
          />
        </Wrapper>
      </TitleWrapper>
      
      <Box container marginTop spacing={0} sx={boxWrapper}>
        <ProjectsTable setMode={setMode} setShow={setShow} setActionId={setActionId} />
      </Box>

      {show && (
        <ProjectAddEdit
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




export default ProjectsIndex