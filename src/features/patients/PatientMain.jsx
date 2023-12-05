import { IconButton, MenuItem, Tab, Tabs } from '@mui/material';
import { Box } from '@mui/system';
import { t } from 'i18next';
import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MuiSubmitBtn from '../../components/form/MuiSubmitBtn';
import MuiTextField from '../../components/form/MuiTextField';
import DropDown from '../../components/ui/DropDown';
import AddIcon from '@mui/icons-material/Add';
import { HeadTitle, TitleWrapper, MoreIcon, Wrapper, boxWrapper } from '../../services/shared/sharedStyle';
import PatientFilterTable from './components/PatientFilterTable';
import { HandleTableFilter, handleSinglePatientView } from './config/PatientSlice';
import { GetPatients } from './config/PatientApi';
import ImportModal from '../../components/ui/ImportModal';
import { ExportFile } from '../../services/shared/SharedApi';
import PermissionsGate from '../../routes/permissions/PermissionsGate';
import { debounceFunc } from '../../constants/helper';
import { TabPanel } from 'src/components/ui/TabPanel';
import PatientFiles from './utils/patients-list-components/patient-files/PatientFiles';
import { useRef } from 'react';
// import { toast } from 'react-toastify';

const PatientMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const searchRef = useRef('');
  const { patientsList } = useSelector((state) => state.PatientSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { patient } = roleHasPermissionList;

  const [show, setShow] = useState(false);
  const [menu1, setMenu1] = useState(null);
  const [openTableFilter, setOpenTableFilter] = useState(false);
  const [search, setSearch] = useState('');
  const [value, setValue] = useState(0);
  const [loading, setLoading] = useState(false);

  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
    type: 'patinetFile',
    search: search,
  };

  const fetchList = () => {
    setLoading(true);
    var fileType = value == 0 ? 'patinetFile' : value == 1 ? 'temporaryFile' : 'deletionRequest';
    body.type = fileType;
    dispatch(GetPatients(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        } else {
          setLoading(false);
          // toast.error('Something Went wrong.');
        }
      });
  };

  useEffect(() => {
    // dispatch(
    //   HandleTableFilter({
    //     check: 'table',
    //   })
    // );
  }, []);

  //  call debounce callback for search
  const handlePatientSearch = useCallback(
    debounceFunc((newValue) => {
      searchRef.current = newValue;
      body.search = newValue;
      return fetchList();
    }, 1000),
    []
  );

  const handlePageChange = (page) => {
    body.start_point = page - 1;
    fetchList();
  };

  const handlePerRowsChange = (newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  };

  const handleChange = (_, newValue) => {
    setLoading(true);
    setValue(newValue);
    setSearch('');
    setRowsPerPage(10);
    fetchList();
  };

  const filters = (
    <MuiTextField
      innerRef={searchRef}
      name="search"
      label={t('')}
      placeholder="search by Name/Mrn/Mobile Number/Email"
      required={false}
      inputValue={search}
      changehandler={(newValue) => {
        setSearch(newValue);
        handlePatientSearch(newValue);
      }}
    />
  );

  return (
    <>
      <Box sx={boxWrapper}>
        <TitleWrapper>
          <HeadTitle>{t('Patients')}</HeadTitle>
          <Wrapper>
            {patient?.add && (
              <MuiSubmitBtn
                text="new"
                type="button"
                width="5rem"
                height="2rem"
                textSize="16px"
                startIcon={<AddIcon />}
                onClick={() => {
                  dispatch(handleSinglePatientView());
                  navigate('/patient/create');
                }}
              />
            )}
            {/* <MuiSubmitBtn text={t('table_filter')} onClick={() => setOpenTableFilter(true)} /> */}
            <IconButton>
              <MoreIcon onClick={(e) => setMenu1(e.currentTarget)} />
            </IconButton>
            <DropDown ddlist={list1} ddWidth="8rem" control={menu1} setcontrol={setMenu1}>
              <MenuItem onClick={() => setShow(true)}>Import</MenuItem>
              <MenuItem onClick={() => dispatch(ExportFile('patient'))}>Export</MenuItem>
            </DropDown>
          </Wrapper>
          <PatientFilterTable open={openTableFilter} close={() => setOpenTableFilter(false)} />
        </TitleWrapper>

        <PermissionsGate access={patient?.view}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
              <Tab label={`${t('patient_file')}(${patientsList?.total_patient_file || 0})`} value={0} />
              <Tab label={`${t('temporary_file')}(${patientsList?.total_temporary_file || 0})`} value={1} />
              <Tab label={`${t('deletion_request')}(${patientsList?.total_deletion_request || 0})`} value={2} />
            </Tabs>
          </Box>
          <Box marginTop={2}>
            <TabPanel value={value} index={0}>
              <PatientFiles
                loading={loading}
                filters={filters}
                fileType="patinetFile"
                searchValue={search}
                tableData={patientsList?.data}
                totalRows={totalRows}
                handlePageChange={handlePageChange}
                handlePerRowsChange={handlePerRowsChange}
              />
            </TabPanel>
            <TabPanel value={value} index={1}>
              <PatientFiles
                loading={loading}
                filters={filters}
                fileType="temporaryFile"
                searchValue={search}
                tableData={patientsList?.data}
                totalRows={totalRows}
                handlePageChange={handlePageChange}
                handlePerRowsChange={handlePerRowsChange}
              />
            </TabPanel>
            <TabPanel value={value} index={2}>
              <PatientFiles
                loading={loading}
                filters={filters}
                fileType="deletionRequest"
                searchValue={search}
                tableData={patientsList?.data}
                totalRows={totalRows}
                handlePageChange={handlePageChange}
                handlePerRowsChange={handlePerRowsChange}
              />
            </TabPanel>
          </Box>
        </PermissionsGate>
      </Box>

      <ImportModal open={show} close={() => setShow(false)} name="patients" type="patient" />
    </>
  );
};

export default PatientMain;

const list1 = [
  // {
  //   id: 1,
  //   title: 'patient flags',
  //   to: '',
  // },
];
{
  /* <Grid container marginTop marginBottom>
          <Grid item xs={12}>
            <MuiTextField
              name="search"
              label={t("search")}
              placeholder="Name/Mrn/Mobile Number/Email"
              required={false}
              inputValue={search}
              changehandler={(newValue) => {
                setSearch(newValue);
                handlePatientSearch(newValue);
              }}
            />
          </Grid>
        </Grid> */
}

{
  /* <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
<Tab
  label={(<span>{t('patient_file')}</span>)(<sub>{`(${patientsList?.total_patient_file || 0})`}</sub>)}
  {...a11yProps(0)}
/>
<Tab
  label={(<span>{t('temporary_file')}</span>)(<sub>{`(${patientsList?.total_temporary_file || 0})`}</sub>)}
  {...a11yProps(1)}
/>
<Tab
  label={(<span>{t('deletion_request')}</span>)(
    <sub>{`(${patientsList?.total_deletion_request || 0})`}</sub>
  )}
  {...a11yProps(2)}
/>
</Tabs> */
}
{
  /* <Box mt={1}>
          <MuiToggle>
            <ToggleButton value="active" onClick={() => setPatientType('patinetFile')}>
              {t('patient_file')}
              <sub>{`(${patientsList?.total_patient_file || 0})`}</sub>
            </ToggleButton>
            <ToggleButton value="temporary" onClick={() => setPatientType('temporaryFile')}>
              {t('temporary_file')}
              <sub>{`(${patientsList?.total_temporary_file || 0})`}</sub>
            </ToggleButton>
            <ToggleButton value="deletion" onClick={() => setPatientType('deletionRequest')}>
              {t('deletion_request')}
              <sub>{`(${patientsList?.total_deletion_request || 0})`}</sub>
            </ToggleButton>
          </MuiToggle>
          {patientsList?.total_rows !== 0 ? (
            <>
              <MuiTable headlist={patientTableHeadList}>
                {patientsList?.data?.map((item, index) => (
                  <TableRow key={item?.id}>
                    <TableCell>{item?.patient_mrn}</TableCell>
                    <TableCell>{item?.name}</TableCell>
                    <TableCell>{item?.gender}</TableCell>
                    <TableCell>{item?.phone}</TableCell>
                    <TableCell>{item?.nationality}</TableCell>
                    <TableCell>{item?.date_of_birth}</TableCell>
                    <TableCell align="center">
                      {patient?.edit && (
                        <MuiIcon statusImage={<BorderColorIcon onClick={() => navigate(`update/${item?.id}`)} />} />
                      )}
                      {patient?.delete && (
                        <MuiIcon
                          statusImage={
                            <DeleteIcon
                              onClick={() => {
                                setActionId(item?.id);
                                setOpenDelete(true);
                              }}
                            />
                          }
                        />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </MuiTable>
              <MuiPagination
                page={page1}
                rowsPerPage={rowsPerPage1}
                setPage={setPage1}
                setRowsPerPage={setRowsPerPage1}
                label={t('Patients per page')}
                count={patientsList?.total_rows}
              />
            </>
          ) : (
            <NoData
              value={
                patientType === 'patinetFile'
                  ? t('patient files')
                  : patientType === 'temporaryFile'
                  ? t('temporary Files')
                  : t('deletion requests')
              }
            />
          )}
        </Box> */
}
