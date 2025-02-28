import React, { useEffect, useState, useRef } from 'react';
import { Delete, Edit, MoreVert, Print,  } from "@mui/icons-material"
import { Box, IconButton, MenuItem, Typography,Stack } from "@mui/material"
import DropDown from "src/components/ui/DropDown";
import { InvoiceToolbar } from "src/features/patients/utils/patient-treatmentnotes/treatmentnote-print";
import TreatmentNoteInvoicePDF from "../../invoices/Test";
import { useDispatch } from "react-redux";
import { DeleteTreatmentNote, viewAppointmentTemplateNote } from "src/features/clinical/config/ClinicalApi";
import { useSelector } from "react-redux";
import { t } from "i18next";
import { handleTreatmentNoteList } from "src/features/clinical/config/ClinicalSlice";
import MuiModal from "src/components/ui/MuiModal";
import { DeletePatientTemplate, ViewPatientIDTemplate } from "src/features/schedules/add-update-appt/appt-forms/config/ApptFormsApi";
import TemplateInvoicePDF from "src/features/schedules/add-update-appt/appt-forms/appt-template-forms/PrintTemplate/TemplateInvoicePDF";
import { handleApptAttendanceForm } from "src/features/schedules/add-update-appt/appt-forms/config/ApptFormsSlice";
import ShareIcon from '@mui/icons-material/Share';
import SendToPApptTemplateForm from "src/features/schedules/add-update-appt/appt-forms/appt-template-forms/SendToPApptTemplateForm";
import { useReactToPrint } from "react-to-print";
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import TemplatePDFPrint from 'src/features/schedules/add-update-appt/appt-forms/appt-template-forms/PrintTemplate/TemplatePDFPrint';

const ClinicalTreatmentTableAction = ({ row, handleEdit, singleNoteId, handleRefresh, businessUnitId }) => {
    const dispatch = useDispatch();
    const printRef = useRef();  
    const { userData } = useSelector((state) => state.AuthSlice);
    const [invoiceData, setInvoiceData] = useState(null);
    const [isConfirm, setIsConfirm] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);
    const [show, setShow] = useState(false);
    const [menu, setMenu] = useState(null);
    const [isReadyToPrint, setIsReadyToPrint] = useState(false);

    const isEditAssetForm =
        row?.clinic_note_status === 'Finalize' && userData?.user_settings?.allow_edit_assesment_forms === 1;

      const handleOpen = (row) => {
        dispatch(ViewPatientIDTemplate(row?.id))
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
        
        return (
          <div ref={ref} className="print-container">
            <TemplatePDFPrint templateData={templateData} printedName={printedName} />
          </div>
        );
      });

    useEffect(() => {
        if (isConfirm) {
          // dispatch(DeleteTreatmentNote(row?.id))
          dispatch(DeletePatientTemplate(row?.id))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                if (singleNoteId) {
                  handleRefresh();
                }
                // dispatch(handleTreatmentNoteList({ type: 'delete', id: row?.id }));
                dispatch(
                  handleApptAttendanceForm({
                    check: 'DELETE',
                    id: row?.id,
                  })
                );
                setOpenDelete(false);
              }
            });
        }
      }, [isConfirm]);
    
    const handleMenu = (event) => {
        setMenu(event.currentTarget);
        // handleRefresh()
    };

    const handleShareWithPatient = () => {
      setShow(true);
    };
  return (
      <>
          <Box
              sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
              }}
          >
            
              <IconButton onClick={(event) => {
                  handleMenu(event);

              }}>
                  <MoreVert />
              </IconButton>

              {menu && (
                (row.practitioner_status !== 'Approved' && row.share_status !== 'Approved') &&
                  <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
                    {(row.practitioner_status === 'Draft' && row.share_status === 'Draft') &&
                      <MenuItem 
                        onClick={() => handleShareWithPatient()}
                        sx={menuItemStyle} 
                      >
                        <ShareIcon sx={{ mr: 1 }}/> Share
                      </MenuItem>
                    }
                      {/* {(isEditAssetForm || row?.clinic_note_status !== 'Finalize') && */}
                      {/* {(isEditAssetForm || row?.share_status === 'Approved') && */}
                      {((row?.practitioner_status !== 'Approved') || (row?.share_status !== 'Approved' && row?.practitioner_status === 'Draft')) &&
                        <MenuItem sx={menuItemStyle} onClick={() => handleEdit(row)}>
                          <Edit sx={{ mr: 1 }} /> Edit
                        </MenuItem>
                      }
                      {/* {row?.clinic_note_status !== 'Finalize' &&  */}
                      {/* {(row?.share_status === 'Pending' || row?.share_status === 'Draft') &&  */}
                      <MenuItem onClick={() => {
                          setOpenDelete(true);
                      }} sx={menuItemStyle} ><Delete sx={{ mr: 1 }} /> Delete</MenuItem>
                      {/* } */}
                  </DropDown>
              )}
              
              <Box 
                sx={{
                  visibility: row.practitioner_status === 'Approved' || row.share_status === 'Approved' ? 'unset' : 'hidden',
                }}
              >
                <Stack direction="row" justifyContent="center" spacing={1.5}>
                  <IconButton
                    onClick={() => handleOpen(row)}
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
                
              
              {openDelete && (
                    <MuiModal open={openDelete} text1="No" text2="Yes" close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
                        <Typography align="center" fontSize={18}>
                            {t('delete_confirmation_msg')}
                        </Typography>
                    </MuiModal>
              )}
              <SendToPApptTemplateForm open={show} close={() => setShow(false)} row={row} businessUnitId={businessUnitId}/>
              <div style={{ display: "none" }}>
              <PrintForm ref={printRef} invoice={invoiceData} printedName={invoiceData?.template_information?.name} />
              </div>
          </Box>
      </>
  )
}

export default ClinicalTreatmentTableAction

const menuItemStyle = {
    ":hover": {
        color: t => t.palette.primary.main,
        fontWeight:"semibold",
    }
}