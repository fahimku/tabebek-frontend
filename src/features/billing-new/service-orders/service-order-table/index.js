import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import { Box, IconButton, Typography } from '@mui/material';
import { dataTableStyle, HtmlTooltip } from 'src/services/shared/sharedStyle';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import ServiceOrderAccordion from './ServiceOrderAccordion';
import { useNavigate } from 'react-router-dom';
import MuiChip from 'src/components/form/MuiChip';
import { useSelector } from 'react-redux';
import { handleServiceOrderStatus } from '../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import SettingsIcon from '@mui/icons-material/Settings';
import moment from 'moment';
import { t } from 'i18next';
import SOTableAction from './SOTableAction';

export const handleStatus = (status) => {
  var color = '';
  var bgColor = '';
  if (status === 'Approved') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'Completed' || status === 'Approved') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'To Deliver and Bill' || status === 'To Deliver' || status === 'To Bill') {
    color = '#9c4621';
    bgColor = '#fff5f0';
  } else if (status === 'Cancelled') {
    color = 'rgb(183, 29, 24)';
    bgColor = 'rgba(255, 86, 48, 0.16)';
  } else if (status === 'Reviewed') {
    color = 'rgb(243 206 25)';
    bgColor = 'rgb(255 239 97 / 26%)';
  } else if (status === 'In-Process') {
    color = 'rgb(183, 110, 0)';
    bgColor = 'rgba(255, 171, 0, 0.16)';
  } else if (status === 'Rejected') {
    color = 'rgb(183, 29, 24)';
    bgColor = 'rgba(255, 86, 48, 0.16)';
  } else if (status === 'Not Required') {
    color = '';
    bgColor = '';
  } else {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)';
  }

  return (
    <>
      {status ? (
        <MuiChip color={color} bgColor={bgColor} label={status === 'Approved' ? t('completed') : t(status)} />
      ) : (
        ''
      )}
    </>
  );
};

const ServiceOrderTable = ({ tableData, loading, totalRows, handlePageChange, handlePerRowsChange }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_service_order } = roleHasPermissionList;

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const handleNavigate = (row) => {
    dispatch(handleServiceOrderStatus(false));
    if (billing_service_order?.edit && row?.status === 'Draft') {
      navigate(`/billing/update-service-order/${row?.id}`, {
        state: {
          isView: false,
          status: row?.status,
          billType: row?.bill_type,
        },
      });
    }
    if (billing_service_order?.view && row?.status !== 'Draft') {
      navigate(`/billing/view-service-order/${row?.id}`, {
        state: {
          isView: true,
          status: row?.status,
        },
      });
    }
  };

  const tableColums = [
    {
      name: t('no'),
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <Box className="styledLink" onClick={() => handleNavigate(row)}>
            {row?.order_number ? `SO - ${row?.order_number}` : `DRFT - ${row?.draft_number}` || '-'}
          </Box>
        );
      },
    },
    {
      name: t('date'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-'} />,
      selector: (row) => (row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-'),
      // selector: (row) => Changed by bagicha sir
      //   row?.appt_class_information?.appointment_date
      //     ? getDateFormate(new Date(row?.appt_class_information?.appointment_date))
      //     : '-',
    },
    {
      name: t('appt_id'),
      sortable: false,
      omit: false,
      cell: (row) => row?.appt_class_information?.appointment_id || '-',
      selector: (row) => row?.appt_class_information?.appointment_id,
    },
    {
      name: t('qty'),
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || '-',
    },
    {
      name: t('Remaining qty'),
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity - row?.consume_quantity || 0,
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
              className="styledLink"
              onClick={() => {
                navigate(`/patient/update/${row?.patient_id}`);
              }}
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
      name: t('practitioner'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={`${row?.practitioners?.map((i) => i?.name)?.toString() || ''} `} />,
    },
    {
      name: t('bill_type'),
      sortable: false,
      omit: false,
      cell: (row) => row?.bill_type,
      selector: (row) => row?.bill_type,
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: t('Exp. Date'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.expiry_date ? moment(row?.expiry_date).format('DD-MM-YYYY') : '-'),
      width: '10rem',
    },
    {
      name: t('order_type'),
      sortable: false,
      omit: false,
      cell: (row) => (row?.so_section ? row?.so_section : 'Single'),
      selector: (row) => (row?.so_section ? row?.so_section : 'Single'),
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Approval No.',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.approval?.map((i) => i?.approval_number || '')?.toString() || '-'} />,
      selector: (row) => row?.approval?.map((i) => i?.approval_number || '')?.toString() || '-',
      fixed: true,
    },
    {
      name: t('status'),
      sortable: false,
      omit: false,
      cell: (row) => handleStatus(row?.status) || '',
      style: {
        minWidth: '0 !important',
      },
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
      cell: (row) => <SOTableAction row={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = useCallback(({ data }) => <ServiceOrderAccordion selectedItem={data} />, [tableData]);

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <DataTable
        title=""
        columns={visibleColumns}
        data={tableData}
        pagination
        progressPending={loading}
        paginationComponent={DataTablePagination}
        progressComponent={<LinearIndeterminate />}
        paginationServer
        paginationTotalRows={totalRows}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        pointerOnHover
        customStyles={dataTableStyle}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={[t('no'), t('date'), t('appt_id'), t('patient'), t('bill_type')]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default ServiceOrderTable;
