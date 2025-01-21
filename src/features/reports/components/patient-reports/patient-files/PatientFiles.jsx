import { useForm } from 'react-hook-form'
import { Box, Grid } from '@mui/material'
import SearchInvoicePatient from 'src/features/billing-new/components/SearchInvoicePatient'
import { reportTableWrapper } from '../../insuranceCompanyReports/alrajhi-report/AlrajhiReport'
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle'
import GoBack from 'src/components/ui/GoBack'
import { useSelector } from 'react-redux'
import PatientFilesTable from './PatientFilesTable'
import { useEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import { GetPatients } from 'src/features/patients/config/PatientApi'
import PatienFilesFilters from './PatienFilesFilters'

const PatientFiles = () => {
    const dispatch = useDispatch();
    const { patientsList } = useSelector((state) => state.PatientSlice);

    const [loading, setLoading] = useState(false);
    const [totalRows, setTotalRows] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const fetchRef = useRef();

    const {handleSubmit, setValue,control, watch } = useForm({
        defaultValues: {
        patient_id: "",
          nationality:""
        }
    });
    const body = {
        start_point: 0,
        limit: rowsPerPage,
        type: 'patinetFile',
        search: "",
      };
    
      const fetchList = () => {
        setLoading(true);
        var fileType = 'patinetFile';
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
        if (fetchRef.current) return;
        fetchRef.current = true;
        fetchList();
        // dispatch(
        //   HandleTableFilter({
        //     check: 'table',
        //   })
        // );
      }, []);
    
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

  const handleFilters = () => { }

  return (
      <>
          <Box sx={reportTableWrapper}>
            <TitleWrapper>
                <HeadTitle>
                    <GoBack to="/reports" />
                    Patient Files
                </HeadTitle>
                <Wrapper>
                </Wrapper>
            </TitleWrapper>
            <Grid container spacing={2} marginTop component="form" noValidate onSubmit={handleSubmit(handleFilters)} >
              <PatienFilesFilters setValue={setValue}  watch={watch} control={control} />
            <Grid item xs={12}>
                <PatientFilesTable
                    tableData={patientsList?.data}
                    totalRows={patientsList?.total_rows}
                    handlePageChange={handlePageChange}
                    handlePerRowsChange={handlePerRowsChange}
                    fetchList={fetchList}
                    loading={loading}
                />          
            </Grid>
        </Grid>
        </Box>
      </>
  )
}

export default PatientFiles