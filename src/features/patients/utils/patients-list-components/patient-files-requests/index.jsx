import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import PatientTempFilesTable from './PatientFileRequestsTable';
import { GetPatientFileRequest } from 'src/features/patients/config/PatientApi';
import { debounceFunc } from 'src/constants/helper';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';

const PatientFileRequests = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const searchRef = useRef('');
  const { patientFileRequestList } = useSelector((state) => state.PatientSlice);

  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
    search: search,
    status: '',
    business_unit_id: '',
    start_date: '',
    end_date: '',
  };

  const fetchList = () => {
    setLoading(true);
    dispatch(GetPatientFileRequest(body))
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
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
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
      <PatientTempFilesTable
        loading={loading}
        filters={filters}
        searchValue={search}
        tableData={patientFileRequestList?.data}
        totalRows={totalRows}
        handlePageChange={handlePageChange}
        handlePerRowsChange={handlePerRowsChange}
      />
    </>
  );
};

export default PatientFileRequests;
