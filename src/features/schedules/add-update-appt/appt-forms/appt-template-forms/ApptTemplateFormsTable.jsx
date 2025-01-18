import React, { useEffect, useState, useRef } from 'react';
import { Box, IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { handleApptAttendanceForm } from '../config/ApptFormsSlice';
import DeleteIcon from '@mui/icons-material/Delete';
import ShareIcon from '@mui/icons-material/Share';
import MuiModal from 'src/components/ui/MuiModal';
import { DeleteAttForm, DeletePatientTemplate, ViewPatientIDTemplate } from '../config/ApptFormsApi';
import SendToPApptAttendanceForm from './SendToPApptTemplateForm';
import { useNavigate } from 'react-router-dom';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import AttendanceCertificateFormPrint from 'src/components/_external-pages/attendance-certificate-print/AttendanceCertificateFormPrint';
import { ConsentSignatureFormPrint } from 'src/components/_external-pages';
import SendToPApptTemplateForm from './SendToPApptTemplateForm';
import TemplateSignatureFormPrint from 'src/components/_external-pages/template-form/TemplateSignatureFormPrint';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import TemplateInvoiceToolbar from './PrintTemplate/TemplateInvoiceToolbar';
import TemplateInvoicePDF from './PrintTemplate/TemplateInvoicePDF';
import { useReactToPrint } from "react-to-print";
import { Button, Grid, TextField, Checkbox, FormControlLabel } from "@mui/material";
import TemplateSignatureForm from 'src/components/_external-pages/template-form/templateSignatureForm';
import TemplatePDFPrint from './PrintTemplate/TemplatePDFPrint';

const ApptFormAction = ({ row }) => {
  const dispatch = useDispatch();
  const [menu, setMenu] = useState(null);
  const navigate = useNavigate();
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  const [invoiceData, setInvoiceData] = useState(null);

  useEffect(() => {
    if (isConfirm) {
      if (row?.hash_id) {
        dispatch(DeletePatientTemplate(row?.id))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              dispatch(
                handleApptAttendanceForm({
                  check: 'DELETE',
                  id: row?.id,
                })
              );
            }
            setIsConfirm(false);
            setOpenDelete(false);
          });
      } else {
        dispatch(
          handleApptAttendanceForm({
            check: 'DELETE',
            id: row?.id,
          })
        );
        setIsConfirm(false);
        setOpenDelete(false);
      }
    }
  }, [isConfirm]);

  const handlePDF = () => {
    setOpen(true);
  };

  const handleShareWithPatient = () => {
    setShow(true);
  };

  const handleDelete = () => {
    setOpenDelete(true);
  };

  const handleOpen = (row) => {
    dispatch(ViewPatientIDTemplate(row?.id))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setInvoiceData(data.data);
        }
      });
  };

  const printRef = useRef();

  console.log(invoiceData,"invoiceData");
  

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    documentTitle: invoiceData?.template_information?.name || "Template Form",
  });
  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          {row?.hash_id && row.share_status === 'Draft' && (
            <>
              <MenuItem onClick={() => handleShareWithPatient()}>
                <ListItemIcon>
                  <ShareIcon />
                </ListItemIcon>
                <ListItemText primary={t('Share')} />
              </MenuItem>
            </>
          )}
          {row.share_status === 'Approved' && (
            <>
              <MenuItem 
              // onClick={() => handlePDF()}
              >
              <TemplateInvoiceToolbar 
                handleOpen={() => handleOpen(row)}
                handlePrint={() => handlePrint()}
              >
                <PrintForm ref={printRef} invoice={invoiceData} printedName={invoiceData?.template_information?.name}/>
                {/* <TemplateInvoicePDF invoice={invoiceData} printedName={invoiceData?.template_information?.name} /> */}
              </TemplateInvoiceToolbar>
                {/* <ListItemIcon> */}
                  {/* <RemoveRedEyeIcon /> */}
                  {/* <LocalPrintshopTwoToneIcon />
                </ListItemIcon>
                <ListItemText primary={t('Print')} /> */}
              </MenuItem>
            </>
          )}
          {(row?.share_status === 'Pending' || row?.share_status === 'Draft') && (
            <MenuItem onClick={() => handleDelete()}>
              <ListItemIcon>
                <DeleteIcon />
              </ListItemIcon>
              <ListItemText primary={t('Delete')} />
            </MenuItem>
          )}
        </DropDown>
      )}
      <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center" fontSize={18}>
          {t('delete_confirmation_msg')}
        </Typography>
      </MuiModal>
      {open && <TemplateSignatureFormPrint row={row} open={open} setOpen={setOpen} />}
      {/* {open && <AttendanceCertificateFormPrint attendanceData={row} open={open} setOpen={setOpen} />} */}

      <SendToPApptTemplateForm open={show} close={() => setShow(false)} row={row} />
    </>
  );
};

const ApptTemplateFormsTable = ({ listDate }) => {
  const dispatch = useDispatch();
  const { singleApptData } = useSelector((state) => state.ApptFormsSlice);  

  const tableColums = [
    {
      name: t('Name'),
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.name || row?.template_information?.name || ''} />,
      selector: (row) => row?.name || row?.template_information?.name || '',
    },
    // {
    //   name: t('Version Code'),
    //   sortable: false,
    //   selector: (row) => row?.version_code || row?.template_information?.version_code || '',
    // },
    // {
    //   name: t('Template Code'),
    //   sortable: false,
    //   selector: (row) => row?.template_code || row?.template_information?.template_code || '',
    // },
    {
      name: t('Template Type'),
      sortable: false,
      selector: (row) => row?.template_type || row?.template_information?.template_type || '',
    },
    {
      name: t('Status'),
      sortable: false,
      selector: (row) => row?.share_status,
    },
    {
      name: t('action'),
      cell: (row, index) => <ApptFormAction row={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={tableColums}
          data={listDate || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          highlightOnHover
          pointerOnHover
        />
      </Box>
    </>
  );
};

export default ApptTemplateFormsTable;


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
      }

      button,
      .MuiIconButton-root,
      .MuiModal-root {
        display: none !important;
      }

      .page-break {
        page-break-before: always; /* Forces a new page */
        margin-top: 20px; /* Adds spacing at the top of the next page */
        margin-bottom: 20px; /* Adds spacing at the bottom of the previous page */
      }

      .print-container:last-of-type {
        margin-bottom: 40px; /* Adds extra spacing for the last page */
      }

      table {
        width: 100%;
        border-collapse: collapse;
      }

      table th,
      table td {
        border: 1px solid #ddd;
        padding: 8px;
        text-align: left;
      }

      table th {
        background-color: #f4f4f4;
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
      <TemplatePDFPrint templateData={templateData} printedName={printedName}/>
    </div>
  );
});
