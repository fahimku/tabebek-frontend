import { Grid, IconButton } from '@mui/material';
import React, { useState } from 'react'
import DataTable from 'react-data-table-component';
import DataTableSettingModal from "src/components/ui/DataTableSettingModal"
import DataTablePagination, { CustomTableCell } from "src/components/ui/DataTablePagination";
import { LinearIndeterminate } from "src/components/ui/LinearIndeterminate"
import { customStyles } from "src/features/billing-new/invoices/invoice-table"
import moment from 'moment';
import { Settings } from '@mui/icons-material';
import PreauthorizationTableAction from './PreauthorizationTableAction';

const PreauthorizationTable = ({ loading, totalRows, handlePageChange, handlePerRowsChange }) => {
    const [omittedColumns, setOmittedColumns] = useState([]);
    const [open, setOpen] = useState(false);

    const columns = [
        {
            name: "#",
            selector: false,
            omit:false,
            selector: (_,index) => index + 1 ,
        },
        {
            name: "Payer",
            selector: false,
            omit: false,
            selector: (row) => (
                <Typography variant="body2" sx={{ width: '100%', textAlign: 'center' }}>
                    {row?.insurance_shname || "-"}
                </Typography>
            ),
        },
        {
            name: "Request Date",
            sortable: false,
            omit: false,
            width: "11rem",
            headerStyle: { textAlign: "center" },
            selector: (row) => (
                <div >
                    {moment(row?.created_at).format("DD-MM-YYYY , hh:MM:ss A") || "-"}
                </div>
            ),
          },
        {
            name: "Payer Ref No",
            sortable: false,
            omit: false,
            selector: (row) => row?.preauthref || "-"
        
          },
        {
            name: "Patient",
            sortable: false,
            omit:false,
            cell: (row) => (
                <Box sx={{ width: '100%' }}>
                    <Typography variant="body2">
                        {`${row.patient_firstname} ${row.patient_familyname}`}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        National ID - {row.patient_nationalid}
                    </Typography>
                </Box>
            ),
        },
        {
            name: "PreAuth Type",
            sortable: false,
            omit:false,
            cell: (row) => {
                const typeConfig = {
                    institutional: { color: 'primary.main' },
                    dental: { color: 'error.main' },
                    pharmacy: { color: 'info.main' },
                    professional: { color: 'success.main' },
                    vision: { color: 'warning.main' },
                };

                const config = typeConfig[row.preauthclmtyp?.toLowerCase()] || { color: 'text.primary' };

                return (
                    <Box sx={{ width: '100%' }}>
                        <Typography variant="body2" color={config.color}>
                            {row?.preauthclmtyp &&
                                row.preauthclmtyp.charAt(0).toUpperCase() +
                                row.preauthclmtyp.slice(1)}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {row?.claimsub_types_disp_name &&
                                row.claimsub_types_disp_name.charAt(0).toUpperCase() +
                                row.claimsub_types_disp_name.slice(1)}
                        </Typography>
                    </Box>
                );
            },
        },
        {
            name: "MRN",
            sortable: false,
            omit:false,
            cell: (row) => (
                <Typography variant="body2" sx={{ width: '100%', textAlign: 'center' }}>
                    {row?.patient_mrn || '-'}
                </Typography>
            ),
        },
        {
            name: "PreAuth Status",
            sortable: false,
            omit:false,
            cell: (row) => {
                const statusConfig = {
                    error: { bg: '#fde6d8', color: '#ac5a2b', Icon: ErrorOutline },
                    Error: { bg: '#fde6d8', color: '#ac5a2b', Icon: ErrorOutline },
                    noresp: { bg: '#08101b', color: '#91979e', Icon: BlockOutlined },
                    approved: { bg: '#d9f8eb', color: '#00894f', Icon: CheckCircleOutline },
                    Cancel: { bg: '#ffe0fe', color: '#da23aa', Icon: CancelOutlined },
                    pended: { bg: '#d9e7fa', color: '#215cac', Icon: BlockOutlined },
                };

                const config = statusConfig[row.pre_auth_status] || {
                    bg: '#f8f9fa',
                    color: '#000',
                    Icon: null
                };

                return (
                    <Chip
                        icon={config.Icon ? <config.Icon fontSize="small" /> : undefined}
                        label={row?.pre_auth_status &&
                            row.pre_auth_status.charAt(0).toUpperCase() +
                            row.pre_auth_status.slice(1)}
                        sx={{
                            backgroundColor: config.bg,
                            color: config.color,
                            border: `1px solid ${config.color}20`,
                            '& .MuiChip-icon': { color: `${config.color} !important` }
                        }}
                        size="small"
                    />
                );
            },
        },
        {
            name: <IconButton size="small"><Settings /></IconButton>,
            button: true,
            allowOverflow:true,
            cell: (row) => (
                    <PreauthorizationTableAction row={row} />
                
            ),
        },
    ];
      

    const visibleColumns = columns.filter((column) => !omittedColumns?.includes(column?.name));
    const handleCheckboxChange = (columnName) => {
        // Toggle the visibility of the column
        setOmittedColumns((prevColumns) =>
            prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
        );
    };
  return (
      <Grid item xs={12}>
          <DataTable
              title=""
              columns={visibleColumns}
              data={[]}
              pagination
              paginationComponent={DataTablePagination}
              progressPending={loading}
              progressComponent={<LinearIndeterminate />}
              paginationServer
              paginationTotalRows={totalRows}
              onChangeRowsPerPage={handlePerRowsChange}
              onChangePage={handlePageChange}
              direction="auto"
              fixedHeaderScrollHeight="75vh"
              responsive
              subHeaderAlign="right"
              subHeaderWrap
              fixedHeader
              highlightOnHover
              pointerOnHover
              customStyles={customStyles}
          />
          <DataTableSettingModal
              open={open}
              close={() => setOpen(false)}
              tableColums={columns}
              omittedColumns={omittedColumns}
              preDisabled={[
                  '#',
                  'Payer',
                  'PreAuth Status',
              ]}
              handleCheckboxChange={handleCheckboxChange}
          />
    </Grid>
  )
}

export default PreauthorizationTable