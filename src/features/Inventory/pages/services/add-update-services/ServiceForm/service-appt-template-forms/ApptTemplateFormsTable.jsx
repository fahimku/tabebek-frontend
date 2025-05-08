import React, { useEffect, useState, useRef } from 'react';
import { Box, IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import DeleteIcon from '@mui/icons-material/Delete';
import ShareIcon from '@mui/icons-material/Share';
import MuiModal from 'src/components/ui/MuiModal';
// import { DeleteAttForm, DeletePatientTemplate, ViewPatientIDTemplate } from '../config/ApptFormsApi';
// import SendToPApptAttendanceForm from './SendToPApptTemplateForm';
import { useNavigate } from 'react-router-dom';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import AttendanceCertificateFormPrint from 'src/components/_external-pages/attendance-certificate-print/AttendanceCertificateFormPrint';
import { ConsentSignatureFormPrint } from 'src/components/_external-pages';
import SendToPApptTemplateForm from './SendToPApptTemplateForm';
import TemplateSignatureFormPrint from 'src/components/_external-pages/template-form/TemplateSignatureFormPrint';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import TemplateInvoiceToolbar from './PrintTemplate/TemplateInvoiceToolbar';
import TemplateInvoicePDF from './PrintTemplate/TemplateInvoicePDF';
import { useReactToPrint } from 'react-to-print';
import { Button, Grid, TextField, Checkbox, FormControlLabel } from '@mui/material';
import TemplateSignatureForm from 'src/components/_external-pages/template-form/templateSignatureForm';
import TemplatePDFPrint from './PrintTemplate/TemplatePDFPrint';
import { handleServiceApptForm } from '../../../config/ServiceSlice';
import { DeletePackageTemplateNote, DeleteServiceTemplateNote } from '../../../config/ServicesApi';
import { useParams } from 'react-router-dom';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';

const ApptFormAction = ({ row, type }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const [menu, setMenu] = useState(null);
  const navigate = useNavigate();
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  const [invoiceData, setInvoiceData] = useState(null);
  const [isReadyToPrint, setIsReadyToPrint] = useState(false); // Track when print is ready

  // const apptFormStatus = row?.template_type === 'For Attendance' ? row?.share_status : row?.practitioner_status;

  useEffect(() => {
    if (isConfirm) {
      if (row?.share_status !== 'Draft') {
        dispatch(
          type === "package" ? 
          DeletePackageTemplateNote({
            package_id: id,
            template_id: row?.id
        }) 
        : 
          DeleteServiceTemplateNote({
            service_id: id,
            template_id: row?.id
          }
        ))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              dispatch(
                handleServiceApptForm({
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
          handleServiceApptForm({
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
    setInvoiceData(null);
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

  const printRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    documentTitle: invoiceData?.template_information?.name || 'Template Form',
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
      const style = document.createElement('style');
      style.type = 'text/css';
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
            display: none !important;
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
  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>
      <div style={{ display: 'none' }}>
        <PrintForm ref={printRef} invoice={invoiceData} printedName={invoiceData?.template_information?.name} />
      </div>
      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          {/* {row?.hash_id && row?.share_status !== "Approved" && row?.practitioner_status !== "Approved" && (
            <>
              <MenuItem onClick={() => handleShareWithPatient()}>
                <ListItemIcon>
                  <ShareIcon />
                </ListItemIcon>
                <ListItemText primary={t('Share')} />
              </MenuItem>
            </>
          )} */}
          {row?.share_status !== 'Draft' && (
            <>
               {/* <MenuItem onClick={() => handleShareWithPatient()}>
                <ListItemIcon>
                  <ShareIcon />
                </ListItemIcon>
                <ListItemText primary={t('Share')} />
              </MenuItem>
              <MenuItem
                onClick={() => handleOpen(row)}
              > 
                <ListItemIcon>
                  <LocalPrintshopTwoToneIcon />
                </ListItemIcon>
                <ListItemText primary={t('Print')} />
              </MenuItem> */}
              <MenuItem onClick={() => handleDelete()}>
              <ListItemIcon>
                <DeleteIcon />
              </ListItemIcon>
              <ListItemText primary={t('Delete')} />
            </MenuItem>
            </>
          )}
          {(row?.share_status === "Draft") && (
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

const ApptTemplateFormsTable = ({ listDate, type }) => {
  const dispatch = useDispatch();
  const { singleApptData } = useSelector((state) => state.ApptFormsSlice);

  const tableColums = [
    {
      name: t('Name'),
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.name || row?.template_information?.name || ''} />,
      selector: (row) => row?.name || row?.template_information?.name || '',
    },
    {
      name: t('Version Code'),
      sortable: false,
      selector: (row) => row?.version_code || '',
    },
    {
      name: t('Template Code'),
      sortable: false,
      selector: (row) => row?.template_code || '',
    },
    {
      name: t('Template Type'),
      sortable: false,
      selector: (row) => row?.template_type || row?.template_information?.template_type || '',
    },
    // {
    //   name: t("Share Status"),
    //   sortable: false,
    //   selector: (row) => row?.share_status || '',
    // },
    // {
    //   name: t("Practitioner Status"),
    //   sortable: false,
    //   selector: (row) => {
    //     const apptFormStatus = row?.practitioner_status || "";
    //     return apptFormStatus;
    //   },
    // },
    {
      name: t('action'),
      cell: (row, index) => <ApptFormAction row={row} type={type}/>,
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
          pagination
          paginationComponent={DataTablePagination}
        />
      </Box>
    </>
  );
};

export default ApptTemplateFormsTable;
