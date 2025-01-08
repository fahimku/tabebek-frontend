import { Settings } from "@mui/icons-material"
import { Box, IconButton, Tooltip } from "@mui/material"
import { useState } from "react"
import DataTable from "react-data-table-component"
import { useNavigate } from "react-router-dom"
import DataTablePagination, { CustomTableCell } from "src/components/ui/DataTablePagination"
import DataTableSettingModal from "src/components/ui/DataTableSettingModal"
import { LinearIndeterminate } from "src/components/ui/LinearIndeterminate"
import { ageCalculator, getFixedAmount } from "src/constants/helper"
import { customStyles } from "src/features/billing-new/invoices/invoice-table"

const AlEtihadRptTable = ({ tableDate, loading, totalRows, handlePerRowsChange, handlePageChange, fetchList, rowsPerPage }) => {
    
    const navigate = useNavigate();

    const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
    const policyInfo = (row) => JSON.parse(row?.invoice_information?.policy_info);
const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);
    const tableColumns = [
        {
            name: "PROVIDER ID",
            sortable:false,
            omit:false,
            selector: row => row?.provider_id || "-",
            width:"8rem",
        },
        {
            name: "Performa Number",
            sortable:false,
            omit:false,
            cell: row => {
                const iValue = (
                    <Box
                        className="styledLink"
                        onClick={() => {
                            navigate(`/billing/invoices/view-invoice/${row?.brach_invoice_id}`);
                        }}
                    >
                        {row?.performa_number}
                    </Box>
                );
                return (
                    <Tooltip title="Go to file">
                        <CustomTableCell value={iValue} />
                    </Tooltip>
                );
            },
            width:"10rem",
        },
        {
            name: 'PROV. CLAIM NO.',
            sortable: false,
            omit: false,
            selector: (_, index) => {
                const currentPage = 1;
                const rowNumber = (currentPage - 1) * rowsPerPage + index + 1;
                return rowNumber || '-';
            },
            width: '11rem',
        },
        {
            name: 'MEMBER ID',
            sortable: false,
            omit: false,
            selector: (row) => row?.invoice_information?.member_id || '-',
            width: '9rem',
        },
        {
            name: 'NATIONAL ID',
            sortable: false,
            omit: false,
            selector: (row) => row?.patient_information?.iqama_id_no || '-',
            width: '9rem',
        },
        {
            name: 'FULL NAME',
            sortable: false,
            omit: false,
            cell: (row) => {
                const iValue = (
                    <Box
                        className="styledLink"
                        onClick={() => {
                            navigate(`/patient/update/${row?.patient_information?.id}`);
                        }}
                    >
                        {`${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ""} ${row?.patient_information?.family_name || ''}`}
                    </Box>
                );
                return (
                    <Tooltip title="Go to file">
                        <CustomTableCell value={iValue} />
                    </Tooltip>
                );
            },
            selector: (row) => `${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ""} ${row?.patient_information?.family_name || ''}`,

            width: '10rem',
        },
        {
            name: 'PAT. FILE NO.',
            sortable: false,
            omit: false,
            selector: (row) => row?.patient_information?.patient_mrn || '-',
            width: '10rem',
        },
        {
            name: 'MEMBER AGE',
            sortable: false,
            omit: false,
            selector: (row) =>
                row?.patient_information?.date_of_birth
                    ? ageCalculator(row?.patient_information?.date_of_birth)?.age?.years
                    : '-',
            width: '10rem',
        },
        {
            name: 'UNIT AGE',
            sortable: false,
            omit: false,
            selector: (row) => 'Year' || '-',
        },
        {
            name: 'GENDER',
            sortable: false,
            omit: false,
            selector: (row) => row?.patient_information?.gender || '-',
        },
        {
            name: 'NATIONALITY',
            sortable: false,
            omit: false,
            selector: (row) => row?.patient_information?.country_information?.name || '-',
            width: '9rem',
        },
        {
              name: 'PHY. ID',
              sortable: false,
              omit: false,
              selector: (row) => row?.practitioners[0]?.staff_information?.id || '-',
            },
            {
              name: 'PHY. NAME', 
              sortable: false,
              omit: false,
              selector: (row) => (
                <Tooltip placement="bottom" title={row?.invoice_information?.practitioner_info || row?.practitioners[0]?.staff_information?.name}>
                  <span>{row?.invoice_information?.practitioner_info || row?.practitioners[0]?.staff_information?.name}</span>
                </Tooltip>
              ),
              width: '10rem',
            },
            {
              name: 'PHY. CATEGORY',
              sortable: false,
              omit: false,
              selector: (row) => row?.phycategory || 'SPECIALIST',
              width: '9rem',
            },
            {
              name: 'DEPT. CODE',
              sortable: false,
              omit: false,
              selector: (row) => row?.deptcode || '69',
              width: '8rem',
            },
            {
              name: 'VISIT TYPE',
              sortable: false,
              omit: false,
              selector: (row) => row?.visitType || 'NEW',
              width: '8rem',
            },
            {
              name: 'CLAIM DATE',
              sortable: false,
              omit: false,
              selector: (row) => new Date(row?.approval_information?.approval_date)?.toLocaleDateString() || '-',
              width: '9rem',
            },
            {
              name: 'CLAIM TYPE',
              sortable: false,
              omit: false,
              selector: (row) => 'OUTPATIENT',
              width: '9rem',
            },
            {
              name: 'APPREF NO.',
              sortable: false,
              omit: false,
              selector: (row) => row?.approval_information?.approval_number || '-',
              width: '8rem',
        },
        {
            name: 'MAIN SYMPTOM',
            sortable: false,
            omit: false,
            selector: (row) => (
            <Tooltip placement="left" title={row?.chief_complaints[0]?.chief_complaint}>
                <span>{row?.chief_complaints[0]?.chief_complaint || '-'}</span>
            </Tooltip>
            ),
            width: '9rem',
        },
        {
            name: 'DURATION OF ILLNESS',
            sortable: false,
            omit: false,
            selector: (row) => '1',
            width: '12rem',
        },
        {
            name: 'UNIT OF ILLNESS DURATION',
            sortable: false,
            omit: false,
            selector: (row) => row?.unitofillnessduration || 'DAY',
            width: '14rem',
        },
        {
            name: 'TEMPERATURE',
            sortable: false,
            omit: false,
            selector: (row) => row?.temperature || '36',
            width: '9rem',
        },
        {
              name: 'DIAGNOSIS CODE', 
              sortable: false,
              omit: false,
              selector: (row) => {
                // Extract all icd_code values from global_diagnosis
                const diagnosisCodes = row?.global_diagnosis?.map(diagnosis => diagnosis?.icd_code).filter(Boolean);
                const diagnosisCodeString = diagnosisCodes.join(", ") || '-';  // Join them or show '-' if there are none
        
                return (
                  <Tooltip placement="bottom" title={diagnosisCodeString || '-'}>
                    <span>{diagnosisCodeString}</span>
                  </Tooltip>
                );
              },
              width: '10rem',
        },
        {
              name: 'DIAGNOSIS DESC', 
              sortable: false,
              omit: false,
              selector: (row) => {
                // Extract all code_description values from global_diagnosis
                const descriptionCodes = row?.global_diagnosis?.map(diagnosis => diagnosis?.code_description).filter(Boolean);
                const descriptionCodeString = descriptionCodes.join(", ") || '-';
        
                return (
                  <Tooltip placement="bottom" title={descriptionCodes[0] || '-'}>
                    <span>{descriptionCodeString}</span>
                  </Tooltip>
                );
              },
              width: '10rem',
        },
        {
              name: 'INVOICE NO.',
              sortable: false,
              omit: false,
              selector: (row) => row?.performa_number || row?.invoice_number || row?.draft_number ||"-" ,
              width: '9rem',
            },
            {
              name: 'SERVICE  CODE',
              sortable: false,
              omit: false,
              selector: (row) => (
                <Tooltip placement="left" title={row?.service_code}>
                  <span>{row?.service_code || '-'}</span>
                </Tooltip>
              ),
              width: '11rem',
            },
            {
              name: 'SERVICE DATE',
              sortable: false,
              omit: false,
              selector: (row) => new Date(row?.approval_information?.approval_date)?.toLocaleDateString() || '-',
              width: '9rem',
            },
            {
              name: 'SERVICE DESC',
              sortable: false,
              omit: false,
              selector: row => <Tooltip placement="left" title={row?.service_description_english}>
                    <span>{row?.service_description_english || '-'}</span>
                </Tooltip>,
              width: '10rem',
            },
            {
              name: 'UNIT SERVICE PRICE',
              sortable: false,
              omit: false,
              selector: (row) => getFixedAmount(row?.unit_price) || '-',
              width: '12rem',
            },
            {
              name: 'UNIT SERVICE TYPE',
              sortable: false,
              omit: false,
              selector: (row) => 'N/A',
              width: '11rem',
            },
            {
              name: 'QTY',
              sortable: false,
              omit: false,
              selector: (row) => row?.quantity || '-',
              width: '2rem',
        },
        {
            name: 'QTY',
            sortable: false,
            omit: false,
            selector: (row) => row?.quantity || '-',
            width: '2rem',
        },
        {
              name: 'TOT. SERVICE PAT. SHARE',
              sortable: false,
              omit: false,
              selector: (row) => getFixedAmount(row?.deductible_co_insurance_amount) || '-',
              width: '13rem',
        },
        {
              name: 'TOT. SERVICE NET VAT RATE',
              sortable: false,
              omit: false,
              selector: (row) => getFixedAmount(row?.vat) || '-',
              width: '14rem',
            },
            {
              name: 'TOT. SERVICE PAT. SHARE VAT RATE',
              sortable: false,
              omit: false,
              selector: (row) => getFixedAmount(row?.vat) || '-',
              width: '17rem',
        },
        {
            name: (
                <IconButton onClick={() => setOpen(true)}>
                    <Settings />
                </IconButton>
            ),
            button: true,
            sortable: false,
            omit: false,
            selector: (_) => '-',
        },
    ]
    const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));
    const handleCheckboxChange = (columnName) => {
        // Toggle the visibility of the column
        setOmittedColumns((prevColumns) =>
            prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
        );
    };
  return (
      <>
          <DataTable
              title={''}
              columns={visibleColumns}
              data={tableDate}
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
              tableColums={tableColumns}
              omittedColumns={omittedColumns}
              preDisabled={[
                  'VISIT TYPE',
                  'NATIONALITY',
                  'MEMBER AGE',
                  'FULL NAME',
                  'POLICY NO.',
                  'MEMBER ID',
                  'PAYER ID',
                  'PROVIDER ID',
                  'PHY. ID',
                  'PHY. NAME',
              ]}
              handleCheckboxChange={handleCheckboxChange}
          />
      </>
  ) 
}

export default AlEtihadRptTable