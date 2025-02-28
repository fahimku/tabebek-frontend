import { Box, IconButton, MenuItem, Stack, Typography } from '@mui/material';
import React, { useEffect, useState, useRef } from 'react';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useDispatch, useSelector } from 'react-redux';
import { InvoiceToolbar } from '../../utils/patient-treatmentnotes/treatmentnote-print';
import TreatmentNoteInvoicePDF from '../../utils/patient-treatmentnotes/treatmentnote-print/treatmentInvoicePDF';
import { handlePatientTreatmentForm } from '../../config/PatientSlice';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import { DeletePatientTemplate, ViewPatientIDTemplate } from 'src/features/schedules/add-update-appt/appt-forms/config/ApptFormsApi';
import TemplatePDFPrint from 'src/features/schedules/add-update-appt/appt-forms/appt-template-forms/PrintTemplate/TemplatePDFPrint';
import { useReactToPrint } from "react-to-print";
import { Delete, Edit } from '@mui/icons-material';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from "i18next";
import SendToPApptTemplateForm from 'src/features/schedules/add-update-appt/appt-forms/appt-template-forms/SendToPApptTemplateForm';
import ShareIcon from '@mui/icons-material/Share';
import moment from 'moment';

const PatientAttendanceFormTableAction = ({ singleNote, setIsCreate, handleRefresh }) => {
    const dispatch = useDispatch();
    const printRef = useRef();
    const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
    const businessUnitId = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0].id : null;
    const { userData } = useSelector((state) => state.AuthSlice);
    const [menu, setMenu] = useState(null);
    const [isReadyToPrint, setIsReadyToPrint] = useState(false);
    const [invoiceData, setInvoiceData] = useState(null);
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);
    const [show, setShow] = useState(false);

    useEffect(() => {
        if (isConfirm) {
            // dispatch(DeleteTreatmentNote(row?.id))
            dispatch(DeletePatientTemplate(singleNote?.id))
                .unwrap()
                .then(({ data }) => {
                    if (data?.success) {
                        // if (singleNoteId) {
                        handleRefresh();
                        // }
                        // dispatch(
                        //   handleApptAttendanceForm({
                        //     check: 'DELETE',
                        //     id: singleNote?.id,
                        //   })
                        // );
                        setOpenDelete(false);
                    }
                });
        }
    }, [isConfirm]);

    const handleEdit = () => {
        setIsCreate(true);
        dispatch(
            handlePatientTreatmentForm({
                type: 'edit',
                singleObj: singleNote,
                id: singleNote?.id,
            })
        );
    };

    const handleOpen = (singleNote) => {
        dispatch(ViewPatientIDTemplate(singleNote?.id))
            .unwrap()
            .then(({ data }) => {
                if (data.success) {
                    setInvoiceData(data.data);
                    setIsReadyToPrint(true);
                }
            });
    };

    useEffect(() => {
        if (isReadyToPrint) {
            handlePrint();
        }
    }, [isReadyToPrint]);

    const handlePrint = useReactToPrint({
        content: () => printRef.current,
        documentTitle: invoiceData?.template_information?.name || "Template Form",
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

    const PrintForm = React.forwardRef((props, ref) => {
        const templateData = props?.invoice;
        const printedName = userData?.name || "";
        const created_by = props?.created_by;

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
                    width: 100%;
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
                    /* Ensure footer is at the bottom of every printed page */
                .print-footer {
                  position: fixed;
                  bottom: -20;
                  left: 20;
                  margin-left:40px;
                  width: 100%;
                  text-align: left;
                  font-size: 8px;
                  padding: 5px;
                  background-color: #fff;
                }
        
                /* Force footer to be printed on every page */
                @page {
                  @bottom-left {
                    margin-left:40px;
                    margin-top:40px;
                    font-size:12px;
                    color:#354058;
                    content: "Printed By ${printedName} ${moment().format('lll')}" ;
                  }
                }
                    
                }
              `;
            document.head.appendChild(style);

            return () => {
                document.head.removeChild(style);
            };
        }, []);

        return (
            <div ref={ref} className="print-container">
                <TemplatePDFPrint templateData={templateData} created_by={created_by} />
            </div>
        );
    });

    const handleShareWithPatient = () => {
        setShow(true);
    };

    const deleteIconView = singleNote?.practitioner_status === "Approved" || singleNote?.share_status === "Approved"

    return (
        <>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                {/* <InvoiceToolbar handleOpen={handleOpen}>
          <TreatmentNoteInvoicePDF invoice={singleNote} />
        </InvoiceToolbar> */}

                <IconButton
                    onClick={(event) => {
                        setMenu(event.currentTarget);
                    }}
                    sx={{
                        visibility: singleNote.practitioner_status === 'Approved' && singleNote.share_status === 'Approved' ? 'hidden' : 'unset',
                    }}
                >
                    <MoreVertIcon />
                </IconButton>
                {menu &&
                    <>
                        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
                            {/* {singleNote?.clinic_note_status !== 'Finalize' && <> */}
                            {(singleNote.practitioner_status === 'Draft' && singleNote.share_status === 'Draft') &&
                                <MenuItem
                                    onClick={() => handleShareWithPatient()}
                                    sx={menuItemStyle}
                                >
                                    <ShareIcon sx={{ mr: 1 }} /> Share
                                </MenuItem>
                            }
                            <MenuItem sx={menuItemStyle} onClick={() => handleEdit()}>
                                <Edit sx={{ mr: 1 }} /> Edit
                            </MenuItem>
                            {!deleteIconView && <MenuItem onClick={() => { setOpenDelete(true) }} sx={menuItemStyle} >
                                {/* {<MenuItem onClick={() => { setOpenDelete(true) }} sx={menuItemStyle} > */}
                                <Delete sx={{ mr: 1 }} /> Delete
                            </MenuItem>}
                        </DropDown>
                    </>
                }
                <Box
                    sx={{
                        visibility: 'unset',
                    }}
                >
                    <Stack direction="row" justifyContent="center" spacing={1.5}>
                        <IconButton
                            onClick={() => handleOpen(singleNote)}
                            sx={{
                                ':hover': {
                                    color: (t) => t.palette.primary.main,
                                },
                            }}
                        >
                            <LocalPrintshopTwoToneIcon />
                        </IconButton>
                    </Stack>
                </Box>

                <div style={{ display: "none" }}>
                    <PrintForm ref={printRef} invoice={invoiceData} created_by={invoiceData?.created_by_information?.name} />
                </div>
                {openDelete && (
                    <MuiModal open={openDelete} text1="No" text2="Yes" close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
                        <Typography align="center" fontSize={18}>
                            {t('delete_confirmation_msg')}
                        </Typography>
                    </MuiModal>
                )}
                <SendToPApptTemplateForm open={show} close={() => setShow(false)} row={singleNote} businessUnitId={businessUnitId} />
            </Box>
        </>
    );
};

export default PatientAttendanceFormTableAction;

const menuItemStyle = {
    ":hover": {
        color: t => t.palette.primary.main,
        fontWeight: "semibold",
    }
}