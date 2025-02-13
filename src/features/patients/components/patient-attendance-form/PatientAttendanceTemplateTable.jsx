import React, { forwardRef, useCallback, useEffect, useRef, useState } from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate } from 'src/constants/helper';

import {
    LinearIndeterminate,
    customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { Box, Chip, Stack, Tooltip } from '@mui/material';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import { t } from 'i18next';
import moment from 'moment';
import PatientAttendanceFormTableAction from './PatientAttendanceFormTableAction';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useDispatch } from 'react-redux';
import { ViewPatientTemplate } from 'src/features/schedules/add-update-appt/appt-forms/config/ApptFormsApi';
import { useReactToPrint } from 'react-to-print';
import TemplatePDFPrint from 'src/features/schedules/add-update-appt/appt-forms/appt-template-forms/PrintTemplate/TemplatePDFPrint';

const PatientAttendanceTemplateTable = ({
    tableData,
    filters,
    loading,
    totalRows,
    setIsCreate,
    handlePageChange,
    handlePerRowsChange,
    handleRefresh,
    body
}) => {
    const dispatch = useDispatch();
    const [toggledClearRows, setToggleClearRows] = useState(false);
    const [selectedRows, setSelectedRows] = useState([]);
    const [isReadyToPrint, setIsReadyToPrint] = useState(false);
    const [patientAttendanceData, setPatientAttendanceData] = useState(null);
    const printRef = useRef();
    const tableColums = [
        {
            name: 'Form Name',
            sortable: false,
            omit: false,
            selector: (row) => (
                <Tooltip placement="left" title={row?.template_information?.name || ''}>
                    <span>{row?.template_information?.name || ''}</span>
                </Tooltip>
            ),
            width: "12rem",
        },
        {
            name: t('Template Type'),
            sortable: false,
            selector: (row) => (
                "For Attendance"
            ),
            width: "11rem",
        },
        {
            name: 'Create Date',
            sortable: false,
            omit: false,
            selector: (row) => moment(row?.create_date).format("DD-MM-YYYY") || "-",
            width: "9rem"
        },
        // {
        //   name: 'Document Version',
        //   sortable: false,
        //   omit: false,
        //   selector: (row) => row?.version_code || '-',
        // },
        // {
        //   name: 'Document Date',
        //   sortable: false,
        //   omit: false,
        //   selector: (row) => getDateFormate(new Date(row?.version_date)) || '-',
        // },
        {
            name: 'Appt. ID',
            sortable: false,
            omit: false,
            selector: (row) => `${row?.appointment_information?.id || "-"}`,
            width: "9rem"
        },
        {
            name: 'Appt. Date',
            sortable: false,
            omit: false,
            selector: (row) => row?.appointment_information?.appointment_date ? getDateFormate(new Date(row?.appointment_information?.appointment_date)) : "-",
            width: "10rem"
        },
        // {
        //   name: 'Branch',
        //   sortable: false,
        //   omit: false,
        //   selector: (row) => (
        //     <Tooltip placement="left" title={row?.business_unit_information?.name || ''}>
        //       <span>{row?.business_unit_information?.name || ''}</span>
        //     </Tooltip>
        //   ),
        // },
        // {
        //   name: 'Speciality',
        //   sortable: false,
        //   omit: false,
        //   selector: (row) => row?.speciality_information?.speciality_name,
        // },
        {
            name: 'Practitioner',
            sortable: false,
            omit: false,
            selector: (row) => (
                <Tooltip placement="left" title={row?.practitioner_information?.name || ''}>
                    <span>{row?.practitioner_information?.name || ''}</span>
                </Tooltip>
            ),
            width: "11rem"
        },
        {
            name: t('Practitioner Status'),
            sortable: false,
            omit: false,
            selector: (row) => (
                <Stack
                    direction="row"
                    spacing={1}
                    sx={{
                        '.MuiChip-root': {
                            color: (t) => (row?.practitioner_status === 'Approved' ? t.palette.primary.main : '#000'),
                            backgroundColor: (t) => (row?.practitioner_status === 'Approved' ? '#c8f6ff57' : '#d3d3d347'),
                            fontWeight: 600,
                            borderRadius: '5px',
                            height: '25px',
                            '.MuiChip-label': {
                                paddingLeft: '7px',
                                paddingRight: '7px',
                            },
                        },
                    }}
                >
                    {/* <Chip label={row?.clinic_note_status === 'Finalize' ? 'Finalized' : 'Draft'} /> */}
                    <Chip label={row?.practitioner_status} />
                </Stack>
            ),
            width: "16rem"
        },
        {
            name: t('Share Status'),
            sortable: false,
            omit: false,
            selector: (row) => (
                <Stack
                    direction="row"
                    spacing={1}
                    sx={{
                        '.MuiChip-root': {
                            color: (t) => (row?.share_status === 'Approved' ? t.palette.primary.main : '#000'),
                            backgroundColor: (t) => (row?.share_status === 'Approved' ? '#c8f6ff57' : '#d3d3d347'),
                            fontWeight: 600,
                            borderRadius: '5px',
                            height: '25px',
                            '.MuiChip-label': {
                                paddingLeft: '7px',
                                paddingRight: '7px',
                            },
                        },
                    }}
                >
                    {/* <Chip label={row?.clinic_note_status === 'Finalize' ? 'Finalized' : 'Draft'} /> */}
                    <Chip label={row?.share_status} />
                </Stack>
            ),
            width: "11rem"
        },
        // {
        //   name: 'Start Time',
        //   sortable: false,
        //   omit: false,
        //   selector: (row) => row?.start_time,
        // },
        // {
        //   name: 'End Time',
        //   sortable: false,
        //   omit: false,
        //   selector: (row) => row?.end_time,
        // },
        // {
        //   name: 'Status',
        //   sortable: false,
        //   omit: false,
        //   selector: (row) => (
        //     <Stack
        //       direction="row"
        //       spacing={1}
        //       sx={{
        //         '.MuiChip-root': {
        //           color: (t) => (row?.practitioner_status === 'Approved' ? t.palette.primary.main : '#000'),
        //           backgroundColor: (t) => (row?.practitioner_status === 'Approved' ? '#c8f6ff57' : '#d3d3d347'),
        //           fontWeight: 600,
        //           borderRadius: '5px',
        //           height: '25px',
        //           '.MuiChip-label': {
        //             paddingLeft: '7px',
        //             paddingRight: '7px',
        //           },
        //         },
        //       }}
        //     >
        //       {/* <Chip label={row?.clinic_note_status === 'Finalize' ? 'Finalized' : 'Draft'} /> */}
        //       <Chip label={row?.share_status === 'Draft' ? 'Draft' : 'Approved'} />
        //     </Stack>
        //   ),
        // },
        {
            name: 'Action',
            cell: (row) => <PatientAttendanceFormTableAction size="small" singleNote={row} setIsCreate={setIsCreate} handleRefresh={handleRefresh} />,
            allowOverflow: true,
            button: true
        },
    ];
    

    useEffect(() => {
            if (isReadyToPrint) {
                handlePrint();
            }
    }, [isReadyToPrint]);
    

    const contextActions = React.useMemo(() => {
        const handlePrintAppt = () => {
          dispatch(
              ViewPatientTemplate(body)
          )
            .unwrap()
            .then(({ data }) => {
                setToggleClearRows(!toggledClearRows);
              if (data.success) {
                  setPatientAttendanceData(selectedRows);
                  setIsReadyToPrint(true);
              }
            });
        };
        return (
            <>
                <Box sx={{ width: '30rem', display: 'flex', justifyContent: 'flex-end' }}>
                    <MuiSubmitBtn type="button" text={t('print_all')} variant="outlined" onClick={() => handlePrintAppt()}>
                        {t('print_all')}
                    </MuiSubmitBtn>
                </Box>
            </>
        );
    }, [tableData,selectedRows ,patientAttendanceData , setPatientAttendanceData]);
    const handleRowSelected = useCallback(
        (state) => {
          setSelectedRows(state.selectedRows);
        },
        [selectedRows,patientAttendanceData]
      );

    //   const ExpandedComponent = ({ data }) => <ViewUserInfo selectedItem={data} />;

      
    const handlePrint = useReactToPrint({
        content: () => printRef.current,
        documentTitle: patientAttendanceData?.template_information?.name || "Template Form",
        pageStyle: `
          @page {
            margin-top: 0; /* Removes the default header margin */
            margin-bottom: 20mm; /* Keeps space for the footer */
            margin-left: 20mm; /* Optional: Adjust as needed */
            margin-right: 20mm; /* Optional: Adjust as needed */
          }
          body {
            margin: 0; /* Ensure body has no margin */
            -webkit-print-color-adjust: exact; /* Preserve colors in print */
          }
        `,
        onAfterPrint: () => {
            // Reset isReadyToPrint to false after the print dialog is closed
            setIsReadyToPrint(false);
        },
    });
    const PrintForm = forwardRef((props, ref) => {
        const templateData = props?.invoice;
        const printedName = props?.printedName;

        useEffect(() => {
            const style = document.createElement("style");
            style.type = "text/css";
            style.textContent = `
        @media print {
          body {
            margin: 0;
            padding: 0;
            width: 100%;
            font-size: 12px;
            line-height: 1.6;
          }
  
          .print-container {
            padding: 20px;
            margin: 0 auto;
            width: 90%;
            position: relative;
          }
  
          button,
          .MuiIconButton-root,
          .MuiModal-root {
            
          }
  
          .page-break {
            page-break-before: always;
            margin-top: 20px;
            margin-bottom: 20px;
          }
  
          @page {
            margin-top: 0mm; /* Removes the default header */
            margin-bottom: 20mm; /* Leaves space for footer */
            margin-left: 0mm;
            margin-right: 0mm;
            padding-top: 20mm;
          }
  
          @page:first {
            margin-top: 0mm; /* Remove top margin on the first page */
            padding-top: 0mm;
          }
            
        }
      `;
            document.head.appendChild(style);

            return () => {
                document.head.removeChild(style);
            };
        }, []);
        console.log(templateData)
        return (
            <div ref={ref} className="print-container">
                {templateData?.map((item,index) => (
                    <TemplatePDFPrint templateData={item} printedName={patientAttendanceData[index]?.created_by_information?.name || "Ahmed"} />
                ))}
            </div>
        );
    });

    return (
        <>
            
            
            <Box mb={2}>
                {filters}
            </Box>
            <DataTable
                title={selectedRows?.length > 0 ? ' ' : ''}
                columns={tableColums}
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
                // expandableRows
                // expandableRowsComponent={ExpandedComponent}
                contextActions={contextActions}
                selectableRows
                // selectableRowSelected={isSelectedRows}
                // selectableRowDisabled={isSelectedRows}
                onSelectedRowsChange={handleRowSelected}
                clearSelectedRows={toggledClearRows}
                pointerOnHover
                customStyles={customStyles}
            />

            <div style={{ display: "none" }}>
                <PrintForm ref={printRef} invoice={patientAttendanceData} printedName={patientAttendanceData?.template_information?.name} />
            </div>          
        </>
    );
};

export default PatientAttendanceTemplateTable;
