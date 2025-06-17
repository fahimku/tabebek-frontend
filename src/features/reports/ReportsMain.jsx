import React, { useEffect } from 'react';
import AssessmentIcon from '@mui/icons-material/Assessment';
import { HeadTitle } from '../../services/shared/sharedStyle';
import { handleSpSubSpStaff } from './config/ReportsSlice';
import { useDispatch, useSelector } from 'react-redux';
import ReportListingCard from './components/ReportListingCard';
import { Grid } from '@mui/material';
import { t } from 'i18next';

const ReportsMain = () => {
  const dispatch = useDispatch();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const {
    cash_collection_summary_report,
    cash_sales_summary_report,
    credit_company_invoice_report,
    insurance_sales_summary_report,
    aging_report,
    invoice_service_sale_report,
    invoice_sale_report,
    discount_report,
    package_summary_report,
    patient_analysis_summary_report,
    patient_clinic_note_summary_report,
    approvals_summary_report,
    approvals_sale_summary_report,
    scheduled_booked_summary_report,
    appointment_summary_report,
    tawuniya_insurance_summary_report,
    bupa_insurance_summary_report,
    al_etihad_insurance_sumamry_report,
    medgulf_insurance_summary_report,
    malath_insurance_summary_report,
    tcs_insurance_summary_report,
    gig_insurance_summary_report,
    incentive_summary_report,
    practitioner_sale_summary_report,
  } = roleHasPermissionList;
  // console.log(roleHasPermissionList);

  useEffect(() => {
    dispatch(
      handleSpSubSpStaff({
        check: 'sp',
        newData: [],
      })
    );
  }, []);

  const reportsData = [
    {
      id: 1,
      name: t('billing'),
      isShow:
        cash_collection_summary_report?.view ||
        cash_sales_summary_report?.view ||
        credit_company_invoice_report?.view ||
        insurance_sales_summary_report?.view ||
        aging_report?.view ||
        invoice_service_sale_report?.view ||
        invoice_sale_report?.view ||
        discount_report?.view,
      reportImg: <AssessmentIcon />,
      reports: [
        {
          id: 1,
          name: t('cash_collection_summary'),
          to: 'daily-cash-collection-summary',
          isShow: cash_collection_summary_report?.view,
        },
        // {
        //   id: 2,
        //   name: 'Cash Sales Summary',
        //   to: 'daily-cash-summary',
        //   isShow: cash_sales_summary_report?.view,
        // },
        // {
        //   id: 3,
        //   name: 'Credit Company Invoice',
        //   to: 'credit-company-invoice-summary',
        //   isShow: credit_company_invoice_report?.view,
        // },
        // {
        //   id: 4,
        //   name: 'Insurance Sales Summary',
        //   to: 'daily-insurance-summary',
        //   isShow: insurance_sales_summary_report?.view,
        // },
        {
          id: 5,
          name: t('aging_summary'),
          to: 'aging-summary',
          isShow: aging_report?.view,
        },
        {
          id: 6,
          name: t('invoice_service_sale_summary'),
          to: 'invoice-service-sale-summary',
          isShow: invoice_service_sale_report?.view,
        },
        // {
        //   id: 7,
        //   name: t('invoice_sale_summary'),
        //   to: 'invoice-sale-summary',
        //   isShow: invoice_sale_report?.view,
        // },
        {
          id: 8,
          name: t('discount_summary'),
          to: 'discount-summary',
          isShow: discount_report?.view,
        },
        {
          id: 9,
          name: t('sale_summary'),
          to: 'sale-summary',
          isShow: discount_report?.view,
        },
        {
          id: 9,
          name: t('monthly_sales_summary'),
          to: 'monthly-sales-summary',
          isShow: discount_report?.view,
        },
        {
          id: 10,
          name: t('Payment Summary'),
          to: 'receipt-payment-summary',
          isShow: true,
        },
        {
          id: 11,
          name: t('Invoice Summary'),
          to: 'invoice-summary',
          isShow: true,
        },
      ],
    },
    {
      id: 2,
      name: t('packages'),
      isShow: package_summary_report?.view,
      reportImg: <AssessmentIcon />,
      reports: [
        {
          id: 1,
          name: t('package_summary'),
          to: 'package-summary',
          isShow: package_summary_report?.view,
        },
        {
          id: 2,
          name: t('package_assignment'),
          to: 'package-assignment',
          isShow: package_summary_report?.view,
        },
        {
          id: 5,
          name: t('package_refund_summary'),
          to: 'package-refund-summary',
          isShow: true,
        },
      ],
    },
    {
      id: 3,
      name: t('patients'),
      isShow: patient_analysis_summary_report?.view || patient_clinic_note_summary_report?.view,
      reportImg: <AssessmentIcon />,
      reports: [
        // {
        //   id: 1,
        //   name: 'Patient Analysis Summary',
        //   to: '/reports',
        //   to: 'patient-analysis-summary',
        //   isShow: patient_analysis_summary_report?.view,
        // },
        {
          id: 2,
          name: t('patient_clinic_note_summary'),
          to: 'patient-clinic-summary',
          isShow: patient_clinic_note_summary_report?.view,
        },
        {
          id: 3,
          name: t('Patient Added By User'),
          to: 'patient-demographics',
          isShow: patient_clinic_note_summary_report?.view,
        },
        {
          id: 4,
          name: t('Patient Files'),
          to: 'patient-files',
          isShow: true,
        },
        // {
        //   id: 3,
        //   name: 'Patient Registration Summary',
        //   to: 'Patient-registration-summary',
        //   isShow: patient_clinic_note_summary_report?.view,
        // },

        {
          id: 5,
          name: t('patient_status_report'),
          to: 'patient-status-report',
          isShow: true,
        },
        {
          id: 6,
          name: t('patient_debit_balances'),
          to: 'patient-balance',
          isShow: patient_clinic_note_summary_report?.view,
        },
        {
          id: 7,
          name: t('patient_balances'),
          to: 'patient-balance-2',
          isShow: patient_clinic_note_summary_report?.view,
        },
      ],
    },
    // {
    //   id: 4,
    //   name: 'Approvals',
    //   isShow: approvals_summary_report?.view || approvals_sale_summary_report?.view,
    //   reportImg: <AssessmentIcon />,
    //   reports: [
    //     {
    //       id: 1,
    //       name: 'Approvals Summary',
    //       to: 'approval-summary',
    //       isShow: approvals_summary_report?.view,
    //     },
    //     {
    //       id: 2,
    //       name: 'Approvals Sale Summary',
    //       to: 'approval-sale-summary',
    //       isShow: approvals_sale_summary_report?.view,
    //     },
    //   ],
    // },
    // {
    //   id: 5,
    //   name: 'Schedules',
    //   isShow: scheduled_booked_summary_report?.view,
    //   reportImg: <AssessmentIcon />,
    //   reports: [
    //     {
    //       id: 1,
    //       name: 'Clinic Accupancy Summary',
    //       to: 'scheduled-booked-summary',
    //       isShow: scheduled_booked_summary_report?.view,
    //     },
    //   ],
    // },
    {
      id: 6,
      name: t('appointments'),
      isShow: appointment_summary_report?.view,
      reportImg: <AssessmentIcon />,
      reports: [
        // {
        //   id: 5,
        //   name: 'Appointment Summary',
        //   to: 'appointment-summary',
        //   isShow: appointment_summary_report?.view,
        // },
        {
          id: 9,
          name: t('all_appointments_summary'),
          to: 'all-appointment-summary',
          isShow: appointment_summary_report?.view,
        },
        {
          id: 8,
          name: t('appointment_daily_summary'),
          to: 'appointment-daily-summary',
          isShow: appointment_summary_report?.view,
        },
        {
          id: 7,
          name: t('appointment_cancellation_summary'),
          to: 'appointment-cancellation',
          isShow: appointment_summary_report?.view,
        },
        {
          id: 10,
          name: t('appointments_analytics_summary'),
          to: 'appointments-analytics',
          isShow: appointment_summary_report?.view,
        },
      ],
    },
    {
      id: 7,
      name: 'Insurance',
      isShow:
        tawuniya_insurance_summary_report?.view ||
        bupa_insurance_summary_report?.view ||
        al_etihad_insurance_sumamry_report?.view ||
        medgulf_insurance_summary_report?.view ||
        malath_insurance_summary_report?.view ||
        tcs_insurance_summary_report?.view ||
        gig_insurance_summary_report?.view,
      reportImg: <AssessmentIcon />,
      reports: [
        {
          id: 0,
          name: 'Insurance Summary',
          to: 'insurance-summary',
          isShow: tawuniya_insurance_summary_report?.view,
        },
        {
          id: 1,
          name: 'Tawuniya Insurance Summary',
          to: 'tawniya-insurance-summary',
          isShow: tawuniya_insurance_summary_report?.view,
        },
        {
          id: 2,
          name: 'Bupa Insurance Summary',
          to: 'bupa-insurance-summary',
          isShow: bupa_insurance_summary_report?.view,
        },
        {
          id: 3,
          name: 'Al Etihad Insurance Sumamry Report',
          to: 'al-etihad-insurance-sumamry',
          isShow: true,
          // isShow: al_etihad_insurance_sumamry_report?.view,
        },
        {
          id: 4,
          name: 'Medgulf Insurance Summary',
          to: 'medgulf-insurance-summary',
          isShow: medgulf_insurance_summary_report?.view,
        },
        {
          id: 5,
          name: 'Malath Insurance Summary',
          to: 'malath-insurance-summary',
          isShow: malath_insurance_summary_report?.view,
        },
        {
          id: 6,
          name: 'TCS Insurance Summary',
          to: 'tcs-insurance-summary',
          isShow: tcs_insurance_summary_report?.view,
        },
        {
          id: 7,
          name: 'GIG Insurance Summary',
          to: 'gig-insurance-summary',
          isShow: gig_insurance_summary_report?.view,
        },
        {
          id: 8,
          name: 'Next Care Health Summary',
          to: 'next-care-health-summary',
          isShow: gig_insurance_summary_report?.view,
        },
        // {
        //   id: 9,
        //   name: 'Al-Rajhi Summary',
        //   to: 'alrajhi-summary',
        //   isShow: discount_report?.view,
        // },
      ],
    },
    {
      id: 8,
      name: 'Users',
      isShow: incentive_summary_report || practitioner_sale_summary_report,
      reportImg: <AssessmentIcon />,
      reports: [
        {
          id: 1,
          name: 'Incentive Summary',
          to: 'incentive-summary',
          isShow: incentive_summary_report,
        },
        {
          id: 2,
          name: 'Practitioner Sale Summary',
          to: 'practitioner-sale-summary',
          to: '/reports',
          isShow: practitioner_sale_summary_report,
        },
      ],
    },
    {
      id: 9,
      name: t('Practitioners'),
      isShow: true,
      reportImg: <AssessmentIcon />,
      reports: [
        {
          id: 1,
          name: 'Internal Referrals',
          to: 'patient-referrals',
          isShow: true,
        },
        {
          id: 2,
          name: 'External Referrals',
          to: 'practitioner-referrals',
          isShow: true,
        },
        {
          id: 3,
          name: t('Practitioner Appointment Clinic Summary'),
          to: 'practitioner-appointment-clinic-summary',
          isShow: true,
        },
        {
          id: 4,
          name: t('Practitioner Occupancy Summary'),
          to: 'practitioner-occupancy-summary',
          isShow: true,
        },
      ],
    },
  ];

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <HeadTitle>Reports</HeadTitle>
        </Grid>
        {reportsData?.map((item) => {
          return (
            item?.isShow && (
              <Grid item xs={12} md={4} xl={3} key={item?.id}>
                <ReportListingCard carditem={item} />
              </Grid>
            )
          );
        })}
      </Grid>
    </>
  );
};

export default ReportsMain;

// import React, { useEffect } from "react";
// import Box from "@mui/material/Box";
// import List from "@mui/material/List";
// import ListItem from "@mui/material/ListItem";
// import ListItemButton from "@mui/material/ListItemButton";
// import ListItemIcon from "@mui/material/ListItemIcon";
// import ListItemText from "@mui/material/ListItemText";
// import Divider from "@mui/material/Divider";
// import { Link } from "react-router-dom";
// import AssessmentIcon from "@mui/icons-material/Assessment";
// import { HeadTitle, TitleWrapper } from "../../services/shared/sharedStyle";
// import { handleSpSubSpStaff } from "./config/ReportsSlice";
// import { useDispatch } from "react-redux";

// const ReportsMain = () => {
//   const dispatch = useDispatch();

//   useEffect(() => {
//     dispatch(
//       handleSpSubSpStaff({
//         check: "sp",
//         newData: [],
//       })
//     );
//   }, []);

//   return (
//     <>
//       <TitleWrapper>
//         <HeadTitle>Reports Dashboard</HeadTitle>
//       </TitleWrapper>
//       <Box sx={{ width: "100%", bgcolor: "background.paper" }}>
//         <nav aria-label="main mailbox folders">
//           <List>
//             {reportList?.map((item) => (
//               <>
//                 <ListItem
//                   disablePadding
//                   component={Link}
//                   to={item?.to}
//                   key={item?.id}
//                 >
//                   <ListItemButton>
//                     <ListItemIcon>{item?.icon}</ListItemIcon>
//                     <ListItemText primary={item?.name} />
//                   </ListItemButton>
//                 </ListItem>
//                 <Divider />
//               </>
//             ))}
//           </List>
//         </nav>
//       </Box>
//     </>
//   );
// };

// export default ReportsMain;

// const reportList = [
//   {
//     id: 1,
//     name: "Cash Collection Summary",
//     to: "daily-cash-collection-summary",
//   },
//   {
//     id: 2,
//     name: "Cash Sales Summary",
//     to: "daily-cash-summary",
//   },
//   {
//     id: 3,
//     name: "Credit Company Invoice",
//     to: "credit-company-invoice-summary",
//   },
//   {
//     id: 4,
//     name: "Insurance Sales Summary",
//     to: "daily-insurance-summary",
//   },
//   {
//     id: 5,
//     name: "Appointment Summary",
//     to: "appointment-summary",
//   },
//   {
//     id: 6,
//     name: "Package Summary",
//     to: "package-summary",
//   },
//   {
//     id: 7,
//     name: "Patient Analysis Summary",
//     to: "patient-analysis-summary",
//   },
//   {
//     id: 8,
//     name: "Scheduled Booked Summary",
//     to: "scheduled-booked-summary",
//   },
//   {
//     id: 9,
//     name: "Approvals Summary",
//     to: "approval-summary",
//   },
//   {
//     id: 10,
//     name: "Tawuniya Insurance Summary",
//     to: "tawniya-insurance-summary",
//   },
//   {
//     id: 11,
//     name: "Bupa Insurance Summary",
//     to: "bupa-insurance-summary",
//   },
//   {
//     id: 12,
//     name: "Medgulf Insurance Summary",
//     to: "medgulf-insurance-summary",
//   },
//   {
//     id: 13,
//     name: "Malath Insurance Summary",
//     to: "malath-insurance-summary",
//   },
//   {
//     id: 14,
//     name: "TCS Insurance Summary",
//     to: "tcs-insurance-summary",
//   },
//   {
//     id: 15,
//     name: "GIG Insurance Summary",
//     to: "axa-insurance-summary",
//   },
// ];
