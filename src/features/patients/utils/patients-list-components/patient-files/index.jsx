import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { GetPatients } from 'src/features/patients/config/PatientApi';
import { debounceFunc } from 'src/constants/helper';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import { GetPatientSettings } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';

import PatientFilesTable from './PatientFilesTable';

const PatientFiles = ({ search, setSearch }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const searchRef = useRef('');
  const { patientsList } = useSelector((state) => state.PatientSlice);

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
    var fileType = 'patinetFile';
    body.type = fileType;
    dispatch(GetPatients(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(GetPatientSettings({
            "keyword": "required_field"
          }))
          setLoading(false);
          setTotalRows(data?.total_rows);
        } else {
          setLoading(false);
          // toast.error('Something Went wrong.');
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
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
    body.start_point = page;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  };

  const filters = (
    <MuiTextField
      innerRef={searchRef}
      name="search"
      label={t('')}
      placeholder="Search by Name/Mrn/Mobile Number/Email"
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
      <PatientFilesTable
        loading={loading}
        filters={filters}
        searchValue={search}
        tableData={patientsList?.data}
        totalRows={totalRows}
        handlePageChange={handlePageChange}
        handlePerRowsChange={handlePerRowsChange}
      />
    </>
  );
};

export default PatientFiles;
