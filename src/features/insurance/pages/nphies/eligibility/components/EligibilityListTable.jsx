import DataTablePagination, { CustomTableCell } from "src/components/ui/DataTablePagination";
import DataTable from 'react-data-table-component'
import { LinearIndeterminate } from "src/components/ui/LinearIndeterminate"
import { customStyles } from "src/features/billing-new/invoices/invoice-table"
import { Box, Chip, Grid, IconButton } from "@mui/material";
import { Settings } from "@mui/icons-material";
import EligibilityCheckAction from "./EligibilityCheckAction";
import { useState } from "react";
import DataTableSettingModal from "src/components/ui/DataTableSettingModal"
const EligibilityListTable = ({ loading, totalRows, handlePageChange , handlePerRowsChange}) => {
    const [omittedColumns, setOmittedColumns] = useState([]);
    const [open, setOpen] = useState(false);
    const columns = [
        {
            name: "#",
            sortable: false,
            omit: false,
            selector: (_, index) => index + 1,
            width:"60px",
        },
        {
            name: "Payer",
            sortable: false,
            omit: false,
            selector: row => row?.payer_name || '-',
            width:"8rem"
        },
        {
            
            name: "Eligibility ID",
            sortable: false,
            omit: false,
            // width: "10rem",
            selector: (row) => (
                <div className="text-center fs-11 w-100">
                    {`ELIGB - ${row?.eligibility_checks_id}` || "-"}
                </div>
            ),
              
        },
        {
            name: "Date",
            sortable: false,
            omit: false,
            width: "11rem",
            selector: (row) => (
                <div className=" fs-11 w-100">
                    {moment(row?.created_at).format("DD-MM-YYYY , hh:MM:ss A") || "-"}
                </div>
            ),
        },
        {
            name: "Policy Header",
            sortable: false,
            omit: false,
            // width: "200px",
            selector: (row) => (
                <div className="fs-11 d-flex flex-column align-items-center w-100">
                    <div>{row?.policy_holder || "-"}</div>
                    {row?.class_name && (
                        <div className="d-flex align-items-center gap-1">
                            <span className="text-success">Class -</span>
                            <span>{row?.class_name}</span>
                        </div>
                    )}
                </div>
            ),
        },
        {
            name: "Patient",
            sortable: false,
            omit: false,
            // width: "14rem",
            selector: (row) => (
                <div className="d-flex flex-column  w-100">
                    <div className="fs-11">
                        {`${row?.eligibility_checks_patientfirstname} ${row?.eligibility_checks_patientfamilyname}`}
                    </div>
                    <div className="text-500 fs-11">
                        National ID - {row?.eligibility_checks_patientiqama}
                    </div>
                </div>
            ),
        },
        {
            name: "Status",
            sortable: false,
            omit: false,
            width: "7rem",
            headerAlign: 'center',
            renderCell: (params) => {
                const statusConfig = {
                    eligible: {
                        bg: "#d9f8eb",
                        color: "#00894f",
                        Icon: CheckCircleOutline,
                    },
                    ineligible: {
                        bg: "#fde6d8",
                        color: "#ac5a2b",
                        Icon: CancelOutlined,
                    },
                    error: {
                        bg: "#fbdbe1",
                        color: "#b82c46",
                        Icon: ErrorOutline,
                    },
                    Error: {
                        bg: "#fbdbe1",
                        color: "#b82c46",
                        Icon: ErrorOutline,
                    },
                    NoResponse: {
                        bg: "#08101b",
                        color: "#91979e",
                        Icon: BlockOutlined,
                    },
                };

                const status = params.row?.eligibility_checks_status?.replace(/\s+/g, "") || '';
                const { bg, color, Icon } = statusConfig[status] || {
                    bg: "#f8f9fa",
                    color: "#000",
                    Icon: null
                };

                return (
                    <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                        <Chip
                            icon={Icon ? <Icon fontSize="small" /> : null}
                            label={params.row?.eligibility_checks_status ?
                                params.row.eligibility_checks_status.charAt(0).toUpperCase() +
                                params.row.eligibility_checks_status.slice(1) :
                                'Unknown'
                            }
                            sx={{
                                backgroundColor: bg,
                                color: color,
                                border: `1px solid ${color}20`,
                                width: 90,
                                '& .MuiChip-icon': {
                                    color: `${color} !important`,
                                    marginLeft: '4px',
                                    fontSize: '16px'
                                },
                                '& .MuiChip-label': {
                                    paddingRight: '8px',
                                    fontSize: '0.75rem'
                                }
                            }}
                            variant="outlined"
                            size="small"
                        />
                    </Box>
                );
            },
        },
        {
            name: "Requested By",
            sortable: false,
            omit: false,
            width: "9rem",
            headerStyle: { textAlign: "center" },
            selector: (row) => (
                <div className="d-flex flex-column align-items-center w-100">
                    <div className="text-500 fs-11">
                        {`${row?.employees_firstname} ${row?.employees_familyname}`}
                    </div>
                </div>
            ),
        },
        {
            name: <IconButton onClick={() => setOpen(true)}>
                <Settings />
            </IconButton>,
            allowOverflow: true,
            button: true,
            width: "4rem",
            cell: (row, index) => (
                <div className="d-flex">
                    <EligibilityCheckAction row={row} index={index} />
                </div>
            ),
          },
    ]

    const visibleColumns = columns.filter((column) => !omittedColumns?.includes(column?.name));
    const handleCheckboxChange = (columnName) => {
        // Toggle the visibility of the column
        setOmittedColumns((prevColumns) =>
            prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
        );
    };
  
    return (
      <Grid item xs={12} marginTop>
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
                              'Requested By',
                          ]}
                          handleCheckboxChange={handleCheckboxChange}
                      />
      </Grid>
  )
}

export default EligibilityListTable