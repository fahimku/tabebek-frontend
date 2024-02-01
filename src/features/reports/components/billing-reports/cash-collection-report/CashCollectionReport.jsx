import { Autocomplete, Box, Checkbox, Chip, FormControlLabel, Grid, MenuItem, TextField } from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { getDateFormate, getToday } from 'src/constants/helper';
import {
  ExportCashCollectionSummary,
  GetDailyCashSummary,
  GetReportBUApi,
  GetReportReceptionistUsers,
} from '../../../config/ReportsApi';
import { handleSelectedReceptionist } from '../../../config/ReportsSlice';
import DropDown from 'src/components/ui/DropDown';
import CashCollectionRptTable from './CashCollectionRptTable';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import CashTableFooter from './CashTableFooter';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';

const CashCollectionReport = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      business_unit_id: '',
      staff_id: '',
      start_point: 0,
      limit: 10,
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportBUList, reportReceptionistUsersList, selectedReceptionist, dailyCashSummaryList } = useSelector(
    (state) => state.ReportsSlice
  );

  const [show, setShow] = useState(false);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    business_unit_id: watch('business_unit_id')?.id || '',
    staff_id: watch('staff_id')?.id || '',
    userIds: [],
    start_point: 0,
    limit: rowsPerPage,
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
  };

  const fetchList = () => {
    setLoading(true);
    var arr1 = [];
    selectedReceptionist?.map((item) => {
      arr1.push(item?.id);
    });
    body.business_unit_id = watch('business_unit_id')?.id || reportBUList[0]?.id;
    body.staff_id = watch('staff_id')?.id || '';
    body.userIds = arr1;
    // body.limit = rowsPerPage;
    body.start_date = getDateFormate(watch('start_date'));
    body.end_date = getDateFormate(watch('end_date'));

    dispatch(GetDailyCashSummary(body))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (userData?.id) {
      setLoading(true);
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          var buId = data[0]?.id;
          setValue('business_unit_id', data[0]);
          dispatch(GetReportReceptionistUsers(buId));

          const body = {
            business_unit_id: buId,
            staff_id: watch('staff_id')?.id || '',
            userIds: [],
            start_point: 0,
            limit: 10,
            start_date: getDateFormate(getToday()),
            end_date: getDateFormate(getToday()),
          };
          dispatch(GetDailyCashSummary(body))
            .unwrap()
            .then(({ data }) => {
              setTotalRows(data?.total_rows);
              setLoading(false);
            });
        });
    }
  }, []);

  const handleFilters = () => {
    fetchList();
  };

  const handlePageChange = (page) => {
    body.start_point = page - 1;
    if (reportBUList?.length !== 0) fetchList();
  };

  const handlePerRowsChange = (newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    if (reportBUList?.length !== 0) fetchList();
    setRowsPerPage(newPerPage);
  };

  const downloadExcel = async () => {
    // Flatten the array
    const getSection = (row) => {
      let section = '';
      if (row.section === 'Invoice') {
        row?.receipt_invoice.length > 0 &&
          row?.receipt_invoice.map((v, i, Arr) => {
            if (i === 1 || i === Arr[Arr.length - 1]) {
              section += `INV-${v?.invoice_number || '-'} `;
            } else {
              section += `INV-${v?.invoice_number || '-'}, `;
            }
          });
      } else {
        row?.service_order.length > 0 &&
          row?.service_order.map((v, i, Arr) => {
            if (i === 1 || i === Arr[Arr.length - 1]) {
              section += `SO-${v?.order_number || '-'} `;
            } else {
              section += `SO-${v?.order_number || '-'}, `;
            }
          });
      }
      return section;
    };

    const getRcptAmount = (row) => {
      let amount = 0;
      row?.payment_method.length > 0 &&
        row?.payment_method.map((v) => {
          amount += v.amount;
        });
      return amount || '-';
    };
    const getPmntMethod = (row) => {
      let method = '';
      row?.payment_method.map((v, i, Arr) => {
        if (i === 1 || i === Arr[Arr.length - 1]) {
          method += v.payment_method + ' ';
        } else {
          method += `${v.payment_method || '-'}, `;
        }
      });
      return method || '-';
    };
    const getPmntRefNo = (row) => {
      let tId = '';
      row?.payment_method.map((v, i, Arr) => {
        if (i === 1 || i === Arr[Arr.length - 1]) {
          tId += `${v.payment_transaction_id} ` || '-';
        } else {
          tId += `${v.payment_transaction_id || '-'}, `;
        }
      });
      return tId;
    };

    const flattenedArray =
      dailyCashSummaryList?.data &&
      dailyCashSummaryList?.data.length > 0 &&
      dailyCashSummaryList?.data.reduce((result, row) => {
        // Add speciality to the result array
        result.push([
          row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-',
          row?.receipt_number || '-',
          row?.business_unit_name || '-',
          row?.patient_mrn || '-',
          row?.first_name || '' + row?.middle_name || '' + row?.family_name || '',
          row?.patient_information?.iqama_id_no || '-',
          row?.doctor || '-',
          row?.receipt_type || '-',
          getSection(row) || '-',
          getRcptAmount(row) || '-',
          getPmntMethod(row) || '-',
          getPmntRefNo(row) || '-',
          row?.created_by,
        ]);

        return result;
      }, []);

    await handleDownloadXLSX(
      [
        [
          'Nphies Code',
          'English Description',
          'Arabic Description',
          'Service Type',
          'Classification',
          'Sub Classification',
          'Service Duration',
          'Price',
          'Max Discount',
          'Max Discount Amount',
          'Minimum Price',
          'Discount',
          'Discount Amount',
          'Net Amount',
          'Tax',
          'Number Of Session',
          'Nphies Url',
        ],
        ...(flattenedArray || []),
      ],
      'ServiceList'
    );

    // var arr1 = [];
    // selectedReceptionist?.map((item) => {
    //   arr1.push(item?.id);
    // });
    // const body = {
    //   business_unit_id: watch('business_unit_id')?.id || reportBUList[0]?.id,
    //   userIds: arr1,
    //   start_point: 0,
    //   limit: 10,
    //   start_date: getDateFormate(watch('start_date')),
    //   end_date: getDateFormate(watch('end_date')),
    // };
    // dispatch(ExportCashCollectionSummary(body));
  };

  const filters = (
    <Grid
      container
      spacing={2}
      marginTop
      component="form"
      noValidate
      onSubmit={handleSubmit((data) => handleFilters(data))}
    >
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('Branch')}
          disableClearable={true}
          list={reportBUList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
          changehandler={(newValue) => {
            dispatch(handleSelectedReceptionist([]));
            dispatch(GetReportReceptionistUsers(newValue?.id));
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="staff_id"
          label={t('Doctor')}
          disableClearable={true}
          list={reportBUList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
          changehandler={(newValue) => {
            dispatch(handleSelectedReceptionist([]));
            dispatch(GetReportReceptionistUsers(newValue?.id));
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <Autocomplete
          multiple
          sx={insuranceStyle}
          limitTags={1}
          size="small"
          options={reportReceptionistUsersList}
          disableCloseOnSelect={true}
          value={selectedReceptionist}
          onChange={(_, newValue) => dispatch(handleSelectedReceptionist(newValue))}
          getOptionLabel={(option) => option?.name}
          renderTags={(tagValue, getTagProps) =>
            tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
            </li>
          )}
          renderInput={(params) => (
            <TextField focused {...params} label={t('Receptionist User')} placeholder="Select multiple.." />
          )}
        />
      </Grid>
      <Grid item xs={6} md={2}>
        <MuiDatePicker
          name="start_date"
          label={t('Start date')}
          maxDate={watch('end_date')}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={6} md={2}>
        <MuiDatePicker
          name="end_date"
          label={t('End Date')}
          minDate={watch('start_date')}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={2}>
        <MuiSubmitBtn text={t('filter')} />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Cash Collection Summary
          </HeadTitle>
          <Wrapper>
            <MoreIcon onClick={(event) => setShow(event.currentTarget)} />
            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem>export as pdf</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>export as excel</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        <CashCollectionRptTable
          tableData={dailyCashSummaryList?.data}
          filters={filters}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
        <CashTableFooter calcInfo={dailyCashSummaryList?.calculation_Info} />
      </Box>
    </>
  );
};

export default CashCollectionReport;

const insuranceStyle = {
  '& .MuiAutocomplete-tag': {
    height: '1.4rem',
    fontSize: '12px !important',
    maxWidth: '70px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
};

{
  /* <Autocomplete
          multiple
          sx={insuranceStyle}
          limitTags={1}
          size="small"
          options={reportBUList}
          disableCloseOnSelect={true}
          value={selectedBranches}
          onChange={(_, newValue) => setSelectedBranches(newValue)}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
          renderTags={(tagValue, getTagProps) =>
            tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
            </li>
          )}
          renderInput={(params) => (
            <TextField focused {...params} label={t('Branch')} placeholder="Select multiple.." />
          )}
        /> */
}
