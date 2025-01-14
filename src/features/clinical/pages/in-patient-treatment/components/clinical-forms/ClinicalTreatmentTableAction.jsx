import { Delete, Edit, MoreVert, Print } from "@mui/icons-material"
import { Box, IconButton, MenuItem, Typography } from "@mui/material"
import { useEffect, useState } from "react";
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

const ClinicalTreatmentTableAction = ({ row, handleEdit, singleNoteId, handleRefresh }) => {
    const dispatch = useDispatch();
    const { userData } = useSelector((state) => state.AuthSlice);
    const [invoiceData, setInvoiceData] = useState(null);
    const [isConfirm, setIsConfirm] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);
    
    const isEditAssetForm =
        row?.clinic_note_status === 'Finalize' && userData?.user_settings?.allow_edit_assesment_forms === 1;
    const [menu, setMenu] = useState(null);
     const handleOpen = () => {
        // dispatch(viewAppointmentTemplateNote(row?.id))
        dispatch(ViewPatientIDTemplate(row?.id))
          .unwrap()
          .then(({ data }) => {
            if (data.success) {
              setInvoiceData(data.data);
            }
          });
      };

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

    // console.log(row,"row");
    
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
                  <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
                      {(isEditAssetForm || row?.clinic_note_status !== 'Finalize') &&
                      <MenuItem sx={menuItemStyle} onClick={() => handleEdit(row)} ><Edit sx={{ mr: 1 }} /> Edit</MenuItem>}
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
                  visibility: row.share_status === 'Approved' ? 'unset' : 'hidden',
                }}
              >
                  <InvoiceToolbar handleOpen={handleOpen}>
                    {/* <TreatmentNoteInvoicePDF invoice={invoiceData} printedName={userData?.name} /> */}
                    <TemplateInvoicePDF invoice={invoiceData} printedName={invoiceData?.template_information?.name} />
                </InvoiceToolbar>
              </Box>
                
              
                {openDelete && (
                    <MuiModal open={openDelete} text1="No" text2="Yes" close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
                        <Typography align="center" fontSize={18}>
                            {t('delete_confirmation_msg')}
                        </Typography>
                    </MuiModal>
            )}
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