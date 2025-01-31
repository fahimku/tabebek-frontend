import { Box, IconButton, MenuItem, Stack } from '@mui/material';
import React, {useEffect, useState, useRef} from 'react';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useDispatch } from 'react-redux';
import { InvoiceToolbar } from '../../utils/patient-treatmentnotes/treatmentnote-print';
import TreatmentNoteInvoicePDF from '../../utils/patient-treatmentnotes/treatmentnote-print/treatmentInvoicePDF';
import { handlePatientTreatmentForm } from '../../config/PatientSlice';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import { ViewPatientIDTemplate } from 'src/features/schedules/add-update-appt/appt-forms/config/ApptFormsApi';
import TemplatePDFPrint from 'src/features/schedules/add-update-appt/appt-forms/appt-template-forms/PrintTemplate/TemplatePDFPrint';
import { useReactToPrint } from "react-to-print";
import { Edit } from '@mui/icons-material';

const PatientTreatmentNoteAction = ({ singleNote, setIsCreate }) => {
  const dispatch = useDispatch();
  const printRef = useRef();  

  const [menu, setMenu] = useState(null);
  const [isReadyToPrint, setIsReadyToPrint] = useState(false);
  const [invoiceData, setInvoiceData] = useState(null);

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

  // const handleOpen = () => {};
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
  // console.log(singleNote,"singleNote");
  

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
        >
          <MoreVertIcon />
        </IconButton>
        {menu && singleNote?.clinic_note_status !== 'Finalize' && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            {singleNote?.clinic_note_status !== 'Finalize' && 
            // <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
            <MenuItem sx={menuItemStyle} onClick={() => handleEdit()}>
              <Edit sx={{ mr: 1 }} /> Edit
            </MenuItem>
            }
          </DropDown>
        )}
        <Box 
          sx={{
            visibility: singleNote.practitioner_status === 'Approved' && singleNote.share_status === 'Approved' ? 'unset' : 'hidden',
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
        <PrintForm ref={printRef} invoice={invoiceData} printedName={invoiceData?.template_information?.name} />
        </div>
      </Box>
    </>
  );
};

export default PatientTreatmentNoteAction;

const menuItemStyle = {
  ":hover": {
      color: t => t.palette.primary.main,
      fontWeight:"semibold",
  }
}