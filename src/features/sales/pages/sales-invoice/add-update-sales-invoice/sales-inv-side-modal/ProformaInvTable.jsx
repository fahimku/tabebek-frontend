import React, { useEffect, useRef, useState } from 'react';
import DataTable from 'react-data-table-component';
import { Box, Grid, IconButton, Tooltip, Typography } from '@mui/material';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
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

const ProformaInvTable = ({ watch, close }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const fetchRef = useRef(false);
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { PerformaInvIdsArr, proformaInvoices } = useSelector((state) => state?.SalesInvoiceSlice);
  // console.log(PerformaInvIdsArr);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

  var isDisable = selectedItems?.length < 1;

  const fetchList = () => {
    const body = {
      type: 'Insurance', //
      customer_id: watch('customer_id')?.id || '',
      policy_id: '',
      class_id: '',
      patient_id: '',
      staff_id: '',
      performa_number: '',
      start_date: '',
      end_date: '',
      business_unit_id: watch('business_unit_id')?.id || '',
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
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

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
      name: 'Net Amount',
      sortable: false,
      fixed: true,
      selector: (row) => getFixedAmount(row?.net_receivable || 0) || '-',
    },
    {
      name: 'Vat',
      sortable: false,
      fixed: true,
      selector: (row) =>
        getFixedAmount(row?.vat_on_insurance_credit_receivable - row?.vat_exemption_insurance_credit_receivable) || '-',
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
      <Grid container spacing={2}>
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
