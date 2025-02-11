import React, { useCallback, useState, useMemo, useEffect } from 'react';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { useDispatch } from 'react-redux';
import DataTable from 'react-data-table-component';
import { Box, IconButton, Typography, Checkbox, Button, Tooltip } from '@mui/material';
import i18next from 'i18next';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import { Link, useNavigate } from 'react-router-dom';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

import MuiDialog from 'src/components/form/MuiDialog';
import SettingsIcon from '@mui/icons-material/Settings';
// import { DeleteMultipleService, assignMultipleInventoryService } from '../config/ServicesApi';
// import ActiveTableAction from './TableAction';
import MuiModal from 'src/components/ui/MuiModal';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { fNumber } from 'src/utils/formatNumber';
import moment from 'moment';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import RefrralTableAction from './TableAction';
import ReferralViewModel from './ReferralViewModel';
import { handleReqForQoutStatus } from 'src/features/purchases/pages/purchase-orders/request-quotation/components/AddUpdateRequestQuotation';

const ReferralsTable = ({
  tableData,
  filters,
  totalRows,
  loading,
  handlePerRowsChange,
  handlePageChange,
  fetchList,
}) => {
  const [open, setOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [omittedColumns, setOmittedColumns] = useState(['Referred By Business Unit', 'Note', 'Sub Speciality']);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isConfirmBU, setIsConfirmBU] = useState(false);
  const [openBU, setOpenBU] = useState(false);
  const [isConfirmMD, setIsConfirmMD] = useState(false);
  const [openMD, setOpenMD] = useState(false);
  const [toggleCleared, setToggleCleared] = useState(false);
  const [mdlOpen, setMdlOpen] = useState(false);
  const [row, setRow] = useState(null);

  const { logedinBusinessunitList } = useSelector((s) => s.HeaderSlice);

  // const dispatch = useDispatch();

  // useEffect(() => {
  //   if (isConfirmMD) {
  //     dispatch(
  //       DeleteMultipleService({
  //         service_ids: selectedRows && selectedRows.length > 0 && selectedRows.map(({ id }) => id),
  //         type: 'delete',
  //       })
  //     )
  //       .unwrap()
  //       .then(({ data: { success } }) => {
  //         if (success) {
  //           setOpenMD(false);
  //           setToggleCleared(!toggleCleared);
  //           setSelectedRows([]);
  //           fetchList();
  //         }
  //       });
  //   }
  // }, [isConfirmMD]);

  // useEffect(() => {
  //   if (isConfirmBU) {
  //     dispatch(
  //       assignMultipleInventoryService({
  //         services: selectedRows.map(
  //           ({ id, classification_id, price, discount, discount_amount, net_amount, tax_id }) => {
  //             return {
  //               id,
  //               classification_id,
  //               price,
  //               discount,
  //               discount_amount,
  //               net_amount,
  //               tax_id,
  //             };
  //           }
  //         ),
  //         business_unit_id: [selectedOption.id],
  //       })
  //     )
  //       .unwrap()
  //       .then(({ data: { success } }) => {
  //         if (success) {
  //           setOpenBU(false);
  //           setToggleCleared(!toggleCleared);
  //         }
  //       });
  //   }
  // }, [isConfirmBU]);
  const PatientCell = ({ row }) => {
    const iValue = (
      <Box
        className="styledLink"
        onClick={() => {
          navigate(`/patient/update/${row?.patient_id}`);
        }}
      >
        {`${row?.patient_information?.patient_mrn > 0 ? row?.patient_information?.patient_mrn : row?.patient_information?.patient_temp_mrn || ''} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''
          } ${row?.patient_information?.family_name || ''}`}
      </Box>
    );


    return (
      <Box>
        <Tooltip title="Go to file">
          <CustomTableCell value={iValue} />
        </Tooltip>
        <Typography
          component="span"
          sx={{
            color: (t) => t.palette.primary.main,
            fontWeight: 'bold',
            fontSize: '13px',
          }}
        >
          {row?.patient_information?.phone || ''}
        </Typography>
        
      </Box>
    );
  };

  const handleRowSelected = useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);
  const navigate = useNavigate();

  const tableColums = [
    {
      name: "#",
      sortable: false,
      selector: (row, index) => <Box className="styledLink" onClick={() => {
        navigate(`update/${row.id}`);
      }}> REF-{row?.code }</Box>
  },
    {
      name: 'Date',
      sortable: false,
      selector: (row) => 
        row.referral_date ? moment(row.referral_date).format('DD-MM-YYYY') : '-'
      ,
    },
    {
      name: 'Patient',
      sortable: false,
      minWidth: '200px',
      cell: (row) => <PatientCell row={row} />,
      selector: (row) =>
        `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''
        } ${row?.patient_information?.family_name || ''}`,
    },
    {
      name: 'Speciality ',
      sortable: false,
      minWidth: '200px',
      selector: (row) => row?.speciality_information?.name || '-',
      cell: (row) => <CustomTableCell value={row?.speciality_information?.name || '-'} />,
    },
    {
      name: 'Sub Speciality',
      sortable: false,
      minWidth: '200px',
      selector: (row) => row?.sub_speciality_information?.name || '-',
      cell: (row) => <CustomTableCell value={row?.sub_speciality_information?.name || '-'} />,
    },
    {
      name: 'Practitioner',
      sortable: false,
      minWidth: '180px',
      selector: (row) => row?.to_staff_information?.name || '-',
      cell: (row) => <CustomTableCell value={row?.to_staff_information?.name || '-'} />,
    },
    {
      name: 'Referred By',
      minWidth: '180px',
      sortable: false,
      selector: (row) => row?.from_staff_information?.name || '-',
      cell: (row) => <CustomTableCell value={row?.from_staff_information?.name || '-'} />,
    },
    {
      name: 'Referred By Business Unit',
      minWidth: '220px',
      sortable: false,
      selector: (row) => row?.from_business_unit_information?.name || '-',
      cell: (row) => <CustomTableCell value={row?.from_business_unit_information?.name || '-'} />,
    },
    {
      name: 'Status',
      sortable: false,
      selector: (row) => handleReqForQoutStatus(row?.status || '-'),
    },
    {
      name: 'Note',
      sortable: false,
      minWidth: '180px',
      selector: (row) => row?.note || '-',
      cell: (row) => <CustomTableCell value={row?.note || '-'} />,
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
      cell: (row, index) => (
        <RefrralTableAction
          setRow={setRow}
          fetchList={fetchList}
          open={mdlOpen}
          setOpen={setMdlOpen}
          index={index}
          selectedItem={row}
        />
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const handleDeleteAll = () => {
    setOpenMD(true);
  };

  const contextActions = useMemo(
    () => (
      <Box sx={{ width: '20rem', display: 'flex', justifyContent: 'space-between' }}>
        <Autocomplete
          size="small"
          value={selectedOption}
          sx={{ width: '13rem' }}
          onChange={(event, newValue) => {
            setSelectedOption(newValue);
            if (newValue) {
              setOpenBU(true);
            }
          }}
          options={logedinBusinessunitList}
          getOptionLabel={(option) => option.name}
          renderInput={(params) => (
            <TextField {...params} label="Select Business Unit" InputLabelProps={{ shrink: true }} />
          )}
        />
        <Button variant="outlined" onClick={handleDeleteAll}>
          Delete All
        </Button>
      </Box>
    ),
    [selectedRows, selectedOption]
  );

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <Box pt={1}>{filters}</Box>
      <Box pt={2}>
        <DataTable
          columns={visibleColumns}
          data={tableData}
          pagination
          paginationServer
          paginationTotalRows={totalRows}
          paginationComponent={DataTablePagination}
          progressPending={loading}
          progressComponent={<LinearIndeterminate />}
          onChangeRowsPerPage={handlePerRowsChange}
          onChangePage={handlePageChange}
          direction="auto"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
          onSelectedRowsChange={handleRowSelected}
          // selectableRows
          contextActions={contextActions}
          clearSelectedRows={toggleCleared}
          // selectableRowsNoSelectAll={true}
          // selectableRowSelected={selectedRows}
          customStyles={customStyles}
        />
      </Box>
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        // preDisabled={[]}
        handleCheckboxChange={handleCheckboxChange}
      />
      {openBU && (
        <MuiModal text2={'Assign'} size="xs" open={openBU} close={() => setOpenBU(false)} isdelete={setIsConfirmBU}>
          <Typography align="center">{t('Are you sure to assign selected services to this business unit?')}</Typography>
        </MuiModal>
      )}
      {openMD && (
        <MuiModal size="xs" open={openMD} close={() => setOpenMD(false)} isdelete={setIsConfirmMD}>
          <Typography align="center">{t('Are you sure you want to delete selected services ?')}</Typography>
        </MuiModal>
      )}

      {mdlOpen && <ReferralViewModel open={mdlOpen} setOpen={setMdlOpen} row={row} setRow={setRow} />}
    </>
  );
};

export default ReferralsTable;
