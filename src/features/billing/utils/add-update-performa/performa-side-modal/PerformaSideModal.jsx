import React, { useEffect, useRef, useState } from 'react';
import { CircularProgress, Grid } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import AddIcon from '@mui/icons-material/Add';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import PerformaSideTable from './PerformaSideTable';
import SearchInvoiceDoctor from '../../../blocks/invoice-blocks/invoice-table/SearchInvoiceDoctor';
import { useParams } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { debounceFunc } from 'src/constants/helper';
import { FindPatient, PerformaCalcApi } from 'src/features/billing/config/BillingApi';
import { handlePerformaInvoice, handlePerformaStatus } from 'src/features/billing/config/BillingSlice';

const PerformaSideModal = ({ isCompany, filteredList, setFilteredList }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const patientRef = useRef();
  const { control, setValue, watch, reset } = useForm({
    defaultValues: {
      performa_id: '',
      patient_id: '',
      staff_id: '',
      start_date: null,
      end_date: null,
    },
  });

  const { PerformaInvoicesOrServicesList, PerformaInvIdsArr } = useSelector((state) => state.BillingSlice);

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  // const [filteredList, setFilteredList] = useState([]);
  const [patientList, setPatientList] = useState([]);
  var isDisable = PerformaInvIdsArr?.length < 1;

  useEffect(() => {
    setFilteredList(PerformaInvoicesOrServicesList);
  }, []);

  Date.prototype.withoutTime = function () {
    var d = new Date(this);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  useEffect(() => {
    isDisable = PerformaInvIdsArr?.length < 1;
  }, [PerformaInvIdsArr]);

  const fetchList = () => {
    dispatch(
      handlePerformaInvoice({
        check: 'clear_table',
      })
    );
    setLoading(true);
    const performaId = watch('performa_id') || null;
    const patientId = watch('patient_id')?.id || null;
    const staffId = watch('staff_id') || null;
    const startDate = watch('start_date') ? new Date(watch('start_date')).withoutTime() : null;
    const endDate = watch('end_date') ? new Date(watch('end_date')).withoutTime() : null;

    const newArr = PerformaInvoicesOrServicesList?.filter((item) => {
      var invDate = new Date(item?.invoice_date).withoutTime();
      var isPerformaNumber =
        !performaId || item?.performa_number?.toString()?.toLowerCase().includes(performaId?.toString());
      var isPatientId = !patientId || item?.patient_id?.toString()?.includes(patientId?.toString());
      var isStaffId = !staffId || item?.staff_id?.toString()?.includes(staffId?.toString());
      var isStartDate = !startDate || invDate >= startDate;
      var isEndDate = !endDate || invDate <= endDate;

      if (isPerformaNumber && isPatientId && isStaffId && isStartDate && isEndDate) {
        return item;
      }
    });
    setFilteredList(newArr);
    setInterval(() => {
      setLoading(false);
    }, 1000);
  };

  const handlePerformaNo = (newValue) => {
    setValue('performa_id', newValue);
    fetchList();
  };

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc(() => {
      if (patientRef.current) {
        setSearchLoading(true);
        return dispatch(
          FindPatient({
            search: patientRef.current,
          })
        )
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setPatientList(data?.data);
              setSearchLoading(false);
            }
          });
      }
    }, 1000),
    []
  );

  const handlePatient = (newValue) => {
    setValue('patient_id', newValue);
    fetchList();
  };

  const handleDocName = (newValue) => {
    setValue('staff_id', newValue);
    fetchList();
  };

  const handleStartDate = (newValue) => {
    setValue('start_date', newValue);
    fetchList();
  };

  const handleEndDate = (newValue) => {
    setValue('end_date', newValue);
    fetchList();
  };

  const handleAddItem = () => {
    reset();
    setOpen(true);
  };

  const handlePerformaCalc = () => {
    dispatch(handlePerformaStatus(true));
    const body = {
      customer_id: isCompany?.id,
      type: isCompany?.company_type,
      multi_select: PerformaInvIdsArr?.length > 1,
      invoice_ids: PerformaInvIdsArr,
    };
    dispatch(PerformaCalcApi(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setOpen(false);
        }
      });
  };

  return (
    <>
      <MuiSubmitBtn
        variant="text"
        textSize="1rem"
        marginLeft="0px"
        width="7rem"
        type="button"
        startIcon={<AddIcon />}
        text={t('Add Item')}
        onClick={() => handleAddItem()}
      />
      <MuiSideModal open={open} close={() => setOpen(false)} title="Performa Invoices">
        <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="performa_id"
              label={t('Performa No.')}
              changehandler={(newValue) => handlePerformaNo(newValue)}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              ref={patientRef}
              name="patient_id"
              label={t('patient_name')}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              placeholder="Search patient by name/ MRN/ Phone/ ID"
              list={patientList}
              getOptionLabel={(option) => option?.name || ''}
              onInputChange={(newValue) => {
                patientRef.current = newValue;
              }}
              changehandler={(newValue) => handlePatient(newValue)}
              handleKeyDown={(e) => handlePatientSearch(e)}
              endIcon={searchLoading && <CircularProgress color="inherit" size={20} />}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <SearchInvoiceDoctor fetchData={handleDocName} />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiDatePicker
              name="start_date"
              label={t('Start Date')}
              maxDate={watch('end_date')}
              inputFormat="dd-MM-yyyy"
              handleChange={(newValue) => handleStartDate(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiDatePicker
              name="end_date"
              label={t('End Date')}
              minDate={watch('start_date')}
              inputFormat="dd-MM-yyyy"
              handleChange={(newValue) => handleEndDate(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <PerformaSideTable data={filteredList} loading={loading} />
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn
              variant="contained"
              type="button"
              width="9rem"
              disabled={isDisable}
              text="Calculate & close"
              onClick={() => handlePerformaCalc()}
            />
          </Grid>
        </Grid>
      </MuiSideModal>
    </>
  );
};

export default PerformaSideModal;
