import React, { useEffect, useRef, useState } from 'react';
import DataTable from 'react-data-table-component';
import {
  Autocomplete,
  Box,
  Chip,
  CircularProgress,
  Grid,
  IconButton,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import { debounceFunc, getDateFormate, getFixedAmount } from 'src/constants/helper';
import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import SettingsIcon from '@mui/icons-material/Settings';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { GetProformaInvoices } from '../../config/SalesInvoiceApi';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { handleSaleInvStatus, handleSalesInvTableData } from '../../config/SalesInvoiceSlice';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import SearchInvoiceDoctor from 'src/features/billing-new/invoices/invoice-table/SearchInvoiceDoctor';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { useForm } from 'react-hook-form';
import { FindPatient } from 'src/features/billing-new/proforma-invoices/config/ProformaInvoiceApi';
import parse from 'autosuggest-highlight/parse';
import match from 'autosuggest-highlight/match';
import moment from 'moment';
import { GetInsPolicy } from 'src/features/billing/config/BillingApi';
import SearchInvoicePatient from '../../sales-invoice-table/SearchInvoicePatient';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const Tags = (tagValue, getTagProps) =>
  tagValue?.slice(0, 1)?.map((option, index) => {
    return (
      <>
        <Chip {...getTagProps({ index })} label={`${option?.policy_holder_name}(${option?.policy_number})`} />
        {tagValue?.length > 1 ? `+${tagValue?.length - 1}..` : null}
      </>
    );
  });

const CustomOptions = (props, option, { inputValue }) => {
  const matches = match(`${option?.policy_holder_name}(${option?.policy_number})`, inputValue, {
    insideWords: true,
  });
  const parts = parse(`${option?.policy_holder_name}(${option?.policy_number})`, matches);

  return (
    <li {...props} key={option?.id}>
      <div>
        {parts?.map((part, index) => (
          <span
            key={index}
            style={{
              fontWeight: part.highlight ? 700 : 400,
            }}
          >
            {part.text}
          </span>
        ))}
      </div>
    </li>
  );
};

const InputField = (params) => <TextField focused {...params} label="Policy Name" placeholder="Choose" />;

const ProformaInvTable = ({ customerID, buID, close }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const patientRef = useRef();
  const fetchRef = useRef(false);
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { PerformaInvIdsArr, proformaInvoices } = useSelector((state) => state?.SalesInvoiceSlice);
  // console.log(PerformaInvIdsArr);
  const { control, setValue, watch, reset } = useForm({
    defaultValues: {
      performa_id: '',
      patient_id: '',
      staff_id: '',
      start_date: null,
      end_date: null,
    },
  });
  const { insPolicyList } = useSelector((state) => state.BillingSlice);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [patientList, setPatientList] = useState([]);
  const [selectedPolicy, setSelectedPolicy] = useState([]);

  var isDisable = selectedItems?.length < 1;

  const fetchList = () => {
    var arr = [];
    selectedPolicy?.map((i) => {
      arr.push(i?.id);
    });
    const body = {
      type: 'Insurance', //
      customer_id: customerID,
      policy_id: arr || [],
      class_id: '',
      patient_id: watch('patient_id') || '',
      staff_id: watch('staff_id')?.id || '',
      performa_number: '',
      start_date: watch('start_date') ? moment(watch('start_date')).format('DD-MM-YYYY') : '',
      end_date: watch('end_date') ? moment(watch('end_date')).format('DD-MM-YYYY') : '',
      business_unit_id: buID,
      start_point: 0,
      limit: 10,
      invoice_ids: [],
      invoice_id: id || '',
    };
    setLoading(true);
    dispatch(GetProformaInvoices(body)).then(() => {
      setLoading(false);
    });
  };

  useEffect(() => {
    if (insPolicyList?.length === 0) dispatch(GetInsPolicy(customerID));
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
    // fetchList();
  };

  const handleDocName = (newValue) => {
    setValue('staff_id', newValue);
    // fetchList();
  };

  const handlePolicy = (e, newValue) => {
    setSelectedPolicy(newValue);
    // fetchList(newValue);
  };

  const handleStartDate = (newValue) => {
    setValue('start_date', newValue);
    // fetchList();
  };

  const handleEndDate = (newValue) => {
    setValue('end_date', newValue);
    // fetchList();
  };

  const handleFilter = () => {
    fetchList();
  };

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      fixed: true,
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'),
    },
    {
      name: 'Proforma',
      sortable: false,
      fixed: true,
      selector: (row) => `PRO - ${row?.performa_number}` || '-',
    },
    {
      name: t('patient'),
      sortable: false,
      omit: false,
      cell: (row) => {
        const iValue = (
          <HtmlTooltip
            title={
              <Typography variant="caption" color="inherit">
                {t('go_to_file')}
              </Typography>
            }
          >
            <Box
            //   className="styledLink"
            //   onClick={() => {
            //     navigate(`/patient/update/${row?.patient_id}`);
            //   }}
            >
              {`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
                row?.patient_information?.middle_name || ''
              } ${row?.patient_information?.family_name || ''} `}
            </Box>
          </HtmlTooltip>
        );
        return <CustomTableCell value={iValue} />;
      },
    },
    {
      name: 'Receivable',
      sortable: false,
      fixed: true,
      selector: (row) => getFixedAmount(row?.receivable_amount || 0) || '-',
    },
    {
      name: 'Vat',
      sortable: false,
      fixed: true,
      selector: (row) => getFixedAmount(row?.vat_amount || 0 - row?.vat_exemption_amount || 0) || '-',
    },
    {
      name: 'Net Receivable',
      sortable: false,
      fixed: true,
      selector: (row) => getFixedAmount(row?.net_receivable || 0) || '-',
    },
    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      omit: viewOnly,
      allowOverflow: true,
      button: true,
    },
  ];

  const handleRowSelected = useCallback(({ selectedRows }) => {
    setSelectedItems(selectedRows);
    if (selectedRows?.length >= 0) {
      //   dispatch(
      //     handlePerformaInvoice({
      //       check: 'idsArr',
      //       idArr: selectedRows?.map((item) => item?.brach_invoice_id),
      //     })
      //   );
    }
  }, []);

  const rowSelectCritera = useCallback((row) => row?.checked_status, []);

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  const handlePerformaCalc = () => {
    dispatch(handleSaleInvStatus(true));
    dispatch(handleSalesInvTableData({ check: 'proformaItem', pArr: selectedItems }));
    close();
  };

  return (
    <>
      <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
        {/* <Grid item xs={12} md={4}>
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
        </Grid> */}
        <Grid item xs={12} md={4}>
          <SearchInvoicePatient fetchData={handlePatientName} />
          {/* <MuiAutoComplete
            ref={patientRef}
            name="patient_id"
            label={t('patient_name')}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            placeholder="search patient by name/ MRN/ Phone/ ID"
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
          /> */}
        </Grid>
        {/* <Grid item xs={12} md={4}>
          <SearchInvoiceDoctor fetchData={handleDocName} />
        </Grid> */}
        <Grid item xs={12} md={4}>
          <Autocomplete
            multiple
            sx={policyListStyl}
            limitTags={1}
            size="small"
            disableCloseOnSelect
            options={insPolicyList || []}
            isOptionEqualToValue={(option, value) =>
              `${option?.policy_holder_name}(${option?.policy_number})` ===
              `${value?.policy_holder_name}(${value?.policy_number})`
            }
            getOptionLabel={(option) => `${option?.policy_holder_name || ''}(${option?.policy_number || ''})` || ''}
            value={selectedPolicy}
            onChange={(e, newValue) => handlePolicy(e, newValue)}
            renderTags={Tags}
            renderOption={CustomOptions}
            renderInput={InputField}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <CustomDatePicker
            label={t('start_date')}
            selected={watch('start_date')}
            onChange={(date) => handleStartDate(date)}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <CustomDatePicker
            label={t('end_date')}
            selected={watch('end_date')}
            onChange={(date) => handleEndDate(date)}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSubmitBtn
            variant="contained"
            type="button"
            width="5.5rem"
            height="2.2rem"
            text="Filter"
            onClick={() => handleFilter()}
          />
        </Grid>
        <Grid item xs={12}>
          <DataTable
            columns={visibleColumns}
            data={proformaInvoices}
            pagination
            paginationComponent={DataTablePagination}
            progressPending={loading}
            progressComponent={<LinearIndeterminate />}
            direction="auto"
            fixedHeaderScrollHeight="600px"
            responsive
            fixedHeader
            highlightOnHover
            selectableRows
            selectableRowSelected={rowSelectCritera}
            onSelectedRowsChange={handleRowSelected}
            pointerOnHover
            customStyles={customStyles}
          />
        </Grid>
        {proformaInvoices && (
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn
              variant="contained"
              type="button"
              width="10rem"
              disabled={isDisable}
              text="Calculate & close"
              onClick={() => handlePerformaCalc()}
            />
          </Grid>
        )}
      </Grid>

      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={[]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default ProformaInvTable;
const policyListStyl = {
  // '& .MuiOutlinedInput-root': {
  //   height: '2rem',
  // },
  // '&  .MuiAutocomplete-input': {
  //   height: '1rem',
  // },
  '& .MuiAutocomplete-tag': {
    height: '100%',
    fontSize: '12px !important',
    maxWidth: '70px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
};
