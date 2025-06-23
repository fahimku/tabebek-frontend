import React, { useEffect, useRef, useState } from 'react';
import { Box, IconButton, MenuItem, Tooltip, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { ViewSingleAppointmentPrint } from '../../../../config/AppointmentApi';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
// import { handleCleanData } from 'src/features/schedules/pages/appointment-classes/config/ApptClassSlice';
// import { handleClsObj } from 'src/features/schedules/class-appointments/config/ClassApptSlice';
import AddUpdateClassAppointment from 'src/features/schedules/class-appointments/add-update-class-appointment';
import PrintApt from '../print-appt';
import PaymentsIcon from '@mui/icons-material/Payments';
// import LowPriorityIcon from '@mui/icons-material/LowPriority';
import PrintComponent from 'src/components/ui/PrintComponent';
import SvgIconStyle from 'src/components/SvgIconStyle';
import {
  handleAptFrom,
  handleCalSlot,
  setApptModal,
} from 'src/features/schedules/add-update-appt/config/AddUpdateApptSlice';
import { fTimeString } from 'src/utils/formatTime';
import moment from 'moment';
import { handleInvFilters } from 'src/features/billing-new/invoices/config/InvoiceSlice';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { ViewPatientIDTemplate } from 'src/features/schedules/add-update-appt/appt-forms/config/ApptFormsApi';
import TemplatePDFPrint from 'src/features/schedules/add-update-appt/appt-forms/appt-template-forms/PrintTemplate/TemplatePDFPrint';
import { useReactToPrint } from 'react-to-print';

const SearchAppTableAction = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const printRef = useRef();
  const { userData, roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const apptPermissions = roleHasPermissionList?.appointment_information || null;
  const apptPrints = roleHasPermissionList?.appointment_print || null;
  const apptSendWhatsapp = roleHasPermissionList?.appointment_send_whatsapp || null;
  const apptInvoices = roleHasPermissionList?.appointment_invoice || null;
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const setting = logedinBusinessunitList[0]?.setting;

  const [menu, setMenu] = useState(null);
  const [invoiceData, setInvoiceData] = useState(null);
  const [attData, setAttData] = useState(null);
  const [attDataNew, setAttDataNew] = useState(null);

  const [openClassAppt, setOpenClassAppt] = useState(false);
  const [open, setOpen] = useState(false);
  const [isReadyToPrint, setIsReadyToPrint] = useState(false); // Track when print is ready
  var invQtySum = 0;
  selectedItem?.services?.map((i) => (invQtySum += i?.pending_inv_qty));

  const isShowCreateInv = invQtySum > 0;

  var grandAmt = selectedItem?.inv_receipt_information?.net_amount || 0;
  var sumTotal =
    Number(selectedItem?.inv_receipt_information?.receipt_amount || 0) +
    Number(selectedItem?.inv_receipt_information?.credit_applied || 0);

  // console.log(
  //   sumTotal,
  //   grandAmt,
  //   selectedItem?.inv_receipt_information?.receipt_amount,
  //   selectedItem?.inv_receipt_information?.credit_applied
  // );

  var paidStatus = isShowCreateInv
    ? ''
    : grandAmt === 0
      ? 'Paid'
      : sumTotal === 0
        ? 'Unpaid'
        : sumTotal < grandAmt
          ? 'Partially Paid'
          : sumTotal >= grandAmt
            ? 'Paid'
            : '';

  const paidStatusColor =
    paidStatus === 'Paid'
      ? '#49d364'
      : paidStatus === 'Unpaid'
        ? '#FF706F'
        : paidStatus === 'Partially Paid'
          ? '#f8a103'
          : '';

  const riyalIcon = (name, paidStatusColor, isShowCreateInv) => (
    <SvgIconStyle
      src={`/assets/icons/${name}.svg`}
      sx={{
        width: '20px',
        height: '20px',
        color: paidStatusColor ? `${paidStatusColor} !important` : '',
        '&:hover': {
          backgroundColor: !paidStatusColor && !isShowCreateInv ? 'transparent' : '',
          '.MuiSvgIcon-root': {
            color: `${paidStatusColor || 'currentColor'} !important`,
          },
        },
      }}
    />
  );

  const handleViewAppointment = () => {
    setMenu(null);
    dispatch(setApptModal(true));
    dispatch(handleAptFrom('apptList'));
    dispatch(
      handleCalSlot({
        check: 'event',
        sObj: selectedItem,
      })
    );
  };

  const handleSinglePrint = () => {
    setMenu(null);
    dispatch(ViewSingleAppointmentPrint(selectedItem.id))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          var newObj = data?.data;
          console.log({ newObj });
          const servicesArr = [...(newObj?.assign_services || [])];
          setAttData({
            ...newObj,
            services: servicesArr,
          });
        }
      });
  };

  const handleCreateInv = () => {
    if (isShowCreateInv) {
      navigate(`/billing/invoices/add-invoice`, {
        state: {
          appointment_id: selectedItem?.id,
          patient_id: selectedItem?.patient_id,
          aptType: selectedItem?.class_relation_id ? 'Class' : 'Appointment',
          section_type: selectedItem?.invoice_section === 'Parent' ? '' : 'Calendar',
          inv_section: 'Invoice',
        },
      });
    }
  };

  const handleInvListing = () => {
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'appointment_number',
        value: selectedItem?.appointment_id,
      })
    );
    navigate(`/billing/invoices`, {
      state: {
        appointment_id: selectedItem?.appointment_id,
      },
    });
  };

  const handleMenu = (event) => {
    setMenu(event?.currentTarget);
  };

  const handleWhatsappLink = () => {
    const pName = [
      selectedItem?.patient_information?.first_name || '',
      selectedItem?.patient_information?.middle_name || '',
      selectedItem?.patient_information?.family_name || '',
    ]
      .filter(Boolean)
      .join(' ');

    const pPhone = selectedItem?.patient_information?.phone || '';
    const ApptTime = fTimeString(selectedItem?.start_time) || '';
    const apptDate = moment(selectedItem?.appointment_date).format('DD-MM-YYYY');

    const arabicPart = `عميلنا العزيز ${pName}\n
  مرحباً بك في مركز الأفق المشرق للخدمات الطبية.\n
  نذكركم بوجود موعد لجلسة في ${apptDate}\n
  جلسة    ${selectedItem?.service_type_information?.name || ''} ${selectedItem?.duration}m\n
  الساعة ${ApptTime}\n
  مع أطيب التحيات - مركز الأفق المشرق`;

    window.open(`https://api.whatsapp.com/send?phone=${pPhone}&text=${encodeURIComponent(arabicPart)}`);
  };

  const handleSowtWhatsappLink = async () => {
    const pPhone = selectedItem?.patient_information?.phone || '';
    const ApptTime = fTimeString(selectedItem?.start_time) || '';
    const apptDate = moment(selectedItem?.appointment_date).format('DD-MM-YYYY');

    const arabicPart = ` 
  مرحبا, تم تأكيد موعدكم .
  تاريخ ${apptDate}
  الساعة ${ApptTime}
  *يرجى منكم تأكيد او الغاء الحضور للموعد, نشكر تعاونكم`;
    var engPart = `Hello, your appointment has been confirmed for ${apptDate}  at ${ApptTime}. *Please confirm or cancel attendance for the appointment. We thank you for your cooperation.`;
    var totalPart = `${arabicPart} \n ${engPart}`;

    window.open(`https://api.whatsapp.com/send?phone=${pPhone}&text=${encodeURIComponent(totalPart)}`);
  };

  const handleAttendance = () => {
    dispatch(ViewPatientIDTemplate(selectedItem?.appointment_attendance?.id))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setAttDataNew(data?.data);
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
    documentTitle: attData?.template_information?.name || 'Template Form',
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
      setAttDataNew(null);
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

  const isViewAppt = apptPermissions?.view;
  const isViewPrint = apptPrints?.view;
  const isViewWhtsap = apptSendWhatsapp?.view;
  const isViewInv = apptInvoices?.view;

  return (
    <>
      <div style={{ display: 'none' }}>
        <PrintForm ref={printRef} invoice={attDataNew} printedName={attDataNew?.template_information?.name} />
      </div>
      <Box display="flex" justifyContent="center" alignItems="center">
        {/* invoice icon */}
        {selectedItem?.services?.length > 0 ? (
          setting?.create_invoice_from_appointment ? (
            <HtmlTooltip
              title={
                <Typography variant="caption" color="inherit">
                  {isShowCreateInv > 0 ? t('create_invoice') : t(paidStatus)}
                </Typography>
              }
            >
              <IconButton
                onClick={() => {
                  handleCreateInv();
                }}
              >
                {riyalIcon('ic_riyal_240', paidStatusColor, isShowCreateInv)}
              </IconButton>
            </HtmlTooltip>
          ) : !isShowCreateInv ? (
            <HtmlTooltip
              title={
                <Typography variant="caption" color="inherit">
                  {isShowCreateInv > 0 ? t('create_invoice') : t(paidStatus)}
                </Typography>
              }
            >
              <IconButton
                onClick={() => {
                  // Handle invoice creation
                  handleCreateInv();
                }}
              >
                {riyalIcon('ic_riyal_240', paidStatusColor, isShowCreateInv)}
              </IconButton>
            </HtmlTooltip>
          ) : (
            <Tooltip title="This permission is closed by admin">
              <span>
                <IconButton disabled>{riyalIcon('ic_riyal_240', paidStatusColor, isShowCreateInv)}</IconButton>
              </span>
            </Tooltip>
          )
        ) : (
          <IconButton disabled>{riyalIcon('ic_riyal_240')}</IconButton>
        )}

        {/* credit note icon */}
        {selectedItem?.credit_note_qty > 0 && (
          <Tooltip placement="left" title={t('credit_note_issued')}>
            <IconButton disabled={selectedItem?.credit_note_qty > 0}>
              <PaymentsIcon />
            </IconButton>
          </Tooltip>
        )}

        {/* three dot icon */}
        {(isViewAppt || isViewPrint || isViewWhtsap || isViewInv) && (
          <IconButton onClick={(event) => setMenu(event.currentTarget)}>
            <MoreVertIcon />
          </IconButton>
        )}
      </Box>

      {/* three dot dropdown */}
      {menu && (
        <DropDown ddlist={[]} ddWidth="6rem" control={menu} setcontrol={setMenu}>
          {isViewAppt && <MenuItem onClick={() => handleViewAppointment()}>{t('view_appt')}</MenuItem>}
          {/* {isViewPrint && ( */}
          <MenuItem onClick={handleSinglePrint}>{t('print_appt')}</MenuItem>
          {/* )} */}
          {window.location.origin === 'https://bhcfms.tabebek.com' && isViewWhtsap && (
            <MenuItem onClick={() => handleWhatsappLink()}>{t('send_whatsapp')}</MenuItem>
          )}
          {window.location.origin === 'https://sowt.tabebek.com' && isViewWhtsap && (
            <MenuItem onClick={() => handleSowtWhatsappLink()}>{t('send_whatsapp')}</MenuItem>
          )}
          {/* <MenuItem onClick={() => handleWhatsappLink()}>{t('send_whatsapp')}</MenuItem> */}
          <MenuItem disabled={!selectedItem?.appointment_attendance?.id} onClick={() => handleAttendance()}>
            {t('Print Attendance')}
          </MenuItem>
          {isViewInv && <MenuItem onClick={() => handleInvListing()}>{t('view_invoice')}</MenuItem>}
        </DropDown>
      )}

      {attData && (
        <PrintComponent
          text={t('print_appt')}
          onPrintOpen={() => setAttData(null)}
          child={<PrintApt invoice={attData} printedName={userData?.name} />}
        />
      )}
      {openClassAppt && (
        <AddUpdateClassAppointment
          open={openClassAppt}
          close={() => setOpenClassAppt(false)}
          id={selectedItem?.class_appt_id}
        />
      )}
    </>
  );
};

export default SearchAppTableAction;

// const handleWhatsappLink = () => {
//   var pName = `${selectedItem?.patient_information?.first_name || ''} ${
//     selectedItem?.patient_information?.middle_name || ''
//   } ${selectedItem?.patient_information?.family_name || ''}`;
//   var pPhone = selectedItem?.patient_information?.phone || '';
//   var ApptTime = fTimeString(selectedItem?.start_time) || '';
//   var apptDate = moment(selectedItem?.appointment_date).format('DD-MM-YYYY');
//   var arabicPart = `عميلنا العزيز ${pName}
// مرحباً بك في مركز الأفق المشرق للخدمات الطبية.
// نذكركم بوجود موعد لجلسة في ${apptDate}
// جلسة    ${selectedItem?.service_type || ''} ${selectedItem?.duration}m
// الساعة ${ApptTime}
// مع أطيب التحيات - مركز الأفق المشرق`;

//   // window.open(`https://api.whatsapp.com/send?phone=+966565625980&text=${encodeURIComponent(arabicPart)}`);
//   window.open(`https://api.whatsapp.com/send?phone=+${pPhone}&text=${encodeURIComponent(arabicPart)}`);
// };
