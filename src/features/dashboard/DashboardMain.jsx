import { Box, Container, Grid, Skeleton, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { AnalyticsWeeklySales } from './components/dashboard-main';
import AnalyticsNewUsers from './components/dashboard-main/AnalyticsNewUsers';
import AnalyticsItemOrders from './components/dashboard-main/AnalyticsItemOrders';
import AnalyticsBugReports from './components/dashboard-main/AnalyticsBugReports';
import AnalyticsWebsiteVisits from './components/dashboard-main/AnalyticsWebsiteVisits';
import AnalyticsCurrentVisits from './components/dashboard-main/AnalyticsCurrentVisits';
import AnalyticsConversionRates from './components/dashboard-main/AnalyticsConversionRates';
import AnalyticsCurrentSubject from './components/dashboard-main/AnalyticsCurrentSubject';
import AnalyticsNewsUpdate from './components/dashboard-main/AnalyticsNewsUpdate';
import AnalyticsOrderTimeline from './components/dashboard-main/AnalyticsOrderTimeline';
import AnalyticsTrafficBySite from './components/dashboard-main/AnalyticsTrafficBySite';
import { useDispatch, useSelector } from 'react-redux';
import {
  GetDashboardOverview,
  ManageApptAtt,
  ManagePreviousApptAtt,
  SubmitApptAtt,
  SubmitPreviousApptAtt,
} from './config/DashboardApi';
import { useRef } from 'react';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import axios from 'axios';
// import AdapterJalali from './HijriDatePicker';
// import Demo from 'src/components/form/Demo/Demo';
// import TestUse from 'src/fireBase/TestUse';
import AnalyticsTasks from './components/dashboard-main/AnalyticsTasks';
import useSettings from 'src/hooks/useSettings';
import { toast } from 'react-toastify';
import AnalyticsSchedualeHours from './components/dashboard-main/AnalyticsSchedualeHours';
import AnalyticsAppointmentsServiceType from './components/dashboard-main/AnalyticsAppointmentsServiceType';
import AnalyticsAppointmentStatus from './components/dashboard-main/AnalyticsAppointmentStatus';
import AnalyticsRevenueServiceType from './components/dashboard-main/AnalyticsRevenueServiceType';
import AnalyticspatientsBillType from './components/dashboard-main/AnalyticspatientsBillType';
import AnalyticsRevenueDoctors from './components/dashboard-main/AnalyticsRevenueDoctors';
import AnalyticsRevenueSpeciality from './components/dashboard-main/AnalyticsRevenueSpeciality';
import AnalyticsPatientFileCompletetion from './components/dashboard-main/AnalyticsPatientFileCompletetion';
import AnalyticsPatientsGender from './components/dashboard-main/AnalyticsPatientsGender';
import AnalyticsPatientServiceOrders from './components/dashboard-main/AnalyticsPatientServiceOrders';
import AnalyticstotalInvoice from './components/dashboard-main/AnlayticsTotalInvoice';
import AnalyticsTotalPayment from './components/dashboard-main/AnalyticsTotalPayment';
import AnalyticsAppointmentBySpeciality from './components/dashboard-main/AnalyticsAppointmentBySpeciality';
import AnalyticsTotalSession from './components/dashboard-main/AnalyticsTotalSession';
import AnalyticsClinicalNotes from './components/dashboard-main/AnalyticsClinicalNotes';

const DashboardMain = () => {
  const dispatch = useDispatch();
  const { themeStretch } = useSettings();
  const fetchRef = useRef();
  const { dashboardOverviewList } = useSelector((state) => state.DashboardSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  // const { fireBaseData } = useSelector((state) => state.AuthSlice);
  console.log(dashboardOverviewList);

  const [loading, setLoading] = useState(false);
  const [loaddd, setloaddd] = useState(false);
  const [mBody, setMBody] = useState({
    start_date: '21-12-2024',
    end_date: '21-12-2024',
  });

  useEffect(() => {
    setLoading(true);
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetDashboardOverview())
      .unwrap()
      .then(({ data }) => {
        setLoading(false);
      });
  }, []);

  // const handleClickd = () => {
  //   console.log('Updated mBody:', mBody);

  //   setloaddd(true);
  //   dispatch(ManageApptAtt(mBody))
  //     .unwrap()
  //     .then(({ data }) => {
  //       if (data?.success) {
  //         var atts = [];
  //         if (data?.data?.length > 0) {
  //           data?.data?.map((i) => {
  //             const sRelation =
  //               i?.sign_relation === 'Creditor'
  //                 ? 'Relative ?'
  //                 : i?.sign_relation === 'TPA'
  //                   ? 'Legal Guardian ?'
  //                   : i?.sign_relation;
  //             const content = {
  //               sections: [
  //                 {
  //                   id: '4d142683-1f61-4bee-a58e-294822dbbfaa',
  //                   sectionTitle: 'Certificate',
  //                   sectionDescription: null,
  //                   isShowSectionDesc: false,
  //                   type: 'question',
  //                   questionsContent: [
  //                     {
  //                       id: 'ad215e0f-7cd2-465f-86a3-223d760fd799',
  //                       questionTitle: 'Treatment Agreement',
  //                       questionDescription: null,
  //                       isShowQuestionDesc: false,
  //                       qType: 'Terms and Conditions',
  //                       inputLimit: 0,
  //                       isRequired: true,
  //                       questionAns: true,
  //                       isShowDetail: false,
  //                       details: null,
  //                       termsAndConditions:
  //                         '<p>We would like to inform you that the above patient has visited the center and has taken the treatment session with the given appointment details. Kindly acknowledge the delivery of service by signing below. Your quick response will be appreciated.</p>',
  //                       isAttachBodyChart: false,
  //                       bodyCharts: [],
  //                       matrixColumnsArr: ['Column 1', 'Column 2', 'Column 3'],
  //                       matrixRowsArr: [
  //                         {
  //                           id: 1,
  //                           columns: [false, false, false],
  //                           name: null,
  //                         },
  //                       ],
  //                       signatureType: 'Type',
  //                       signature: null,
  //                       alignmentRdoOrChbx: 'horizontal',
  //                       alignmentRdoOrChbxClmns: 3,
  //                       radioBtnContent: [
  //                         {
  //                           id: '422a5b6b-5cd0-42a3-a155-46367a04bfe1',
  //                           isAdd: true,
  //                           value: null,
  //                         },
  //                         {
  //                           id: 'b5df85ef-78de-46ef-b67a-6e489e9693f3',
  //                           isAdd: true,
  //                           value: null,
  //                         },
  //                         {
  //                           id: '4ad283a7-1fde-4bf4-9c66-20f1f2b43e44',
  //                           isAdd: false,
  //                           value: null,
  //                         },
  //                         {
  //                           id: 'cf9e0f51-cf85-47fb-82b4-ff827ae519d2',
  //                           isAdd: false,
  //                           value: 'None',
  //                         },
  //                         {
  //                           id: '2ad98370-aee1-4af4-8af5-e57752e94d56',
  //                           isAdd: false,
  //                           value: 'Other',
  //                         },
  //                       ],
  //                       checkBoxContent: [
  //                         {
  //                           id: '26a7b684-e913-4e66-ab0e-5a74646dc993',
  //                           isAdd: true,
  //                           value: null,
  //                           valueAns: false,
  //                         },
  //                         {
  //                           id: 'b0b83cbe-df70-4c4f-ac58-59c04db2d0a9',
  //                           isAdd: true,
  //                           value: null,
  //                           valueAns: false,
  //                         },
  //                         {
  //                           id: 'd37a254f-65c1-4fad-baf3-327f2145e3cd',
  //                           isAdd: false,
  //                           value: null,
  //                           valueAns: false,
  //                         },
  //                         {
  //                           id: '643f226c-f752-40e4-8337-00a292459ee6',
  //                           isAdd: false,
  //                           value: 'None',
  //                           valueAns: false,
  //                         },
  //                         {
  //                           id: '49d28247-ced3-43ed-8f0b-81d71e3e7b74',
  //                           isAdd: false,
  //                           value: 'Other',
  //                           valueAns: false,
  //                         },
  //                       ],
  //                       dropDownContent: [
  //                         {
  //                           id: 'a0dc98ca-6f0f-45eb-b925-cf1d853ca0e4',
  //                           isAdd: true,
  //                           value: null,
  //                           subDropDownContent: [],
  //                         },
  //                       ],
  //                       questionTitleArabic: 'الموافقة على العلاج',
  //                       termsAndConditionsArabic:
  //                         '<p class="ql-align-right">نود إعلامكم أن المريضة المذكورة أعلاه قد قامت بزيارة المركز وأخذت الجلسة العلاجية مع تفاصيل الموعد المحدد. يرجى الإقرار بتسليم الخدمة من خلال التوقيع أدناه. سيكون موضع تقدير استجابتك السريعة.</p>',
  //                     },
  //                     {
  //                       id: 'f858a0bf-898c-4a2c-928b-1647a8876691',
  //                       questionTitle: 'RelationShip',
  //                       questionDescription: null,
  //                       isShowQuestionDesc: false,
  //                       qType: 'Radio Button',
  //                       inputLimit: 0,
  //                       isRequired: true,
  //                       questionAns: sRelation,
  //                       isShowDetail: false,
  //                       details: null,
  //                       termsAndConditions: null,
  //                       isAttachBodyChart: false,
  //                       bodyCharts: [],
  //                       matrixColumnsArr: ['Column 1', 'Column 2', 'Column 3'],
  //                       matrixRowsArr: [
  //                         {
  //                           id: 1,
  //                           columns: [false, false, false],
  //                           name: null,
  //                         },
  //                       ],
  //                       signatureType: 'Type',
  //                       signature: null,
  //                       alignmentRdoOrChbx: 'horizontal',
  //                       alignmentRdoOrChbxClmns: 3,
  //                       radioBtnContent: [
  //                         {
  //                           id: 'f46b3b78-944c-488b-b074-e1e3ee42662a',
  //                           isAdd: true,
  //                           value: 'Patient ?',
  //                           valueArabic: 'المريض؟',
  //                         },
  //                         {
  //                           id: '56d1a56e-fe30-4a56-8144-0d0562d511bb',
  //                           isAdd: true,
  //                           value: 'Legal Guardian ?',
  //                           valueArabic: 'ولي الامر القانوني؟',
  //                         },
  //                         {
  //                           id: '243dff2c-a54a-4b99-8cd2-7243e62f9d01',
  //                           isAdd: true,
  //                           value: 'Relative ?',
  //                           valueArabic: 'القريب؟',
  //                         },
  //                         {
  //                           id: '3a16f6b2-bd01-4c5d-b7e4-a73cfa634e0d',
  //                           isAdd: false,
  //                           value: null,
  //                         },
  //                         {
  //                           id: '3bb1714b-c9a8-4cc1-81d0-d1279b798830',
  //                           isAdd: false,
  //                           value: 'None',
  //                         },
  //                         {
  //                           id: 'b23e27d6-732e-4adb-a776-914b79a58417',
  //                           isAdd: false,
  //                           value: 'Other',
  //                         },
  //                       ],
  //                       checkBoxContent: [
  //                         {
  //                           id: 'e8820171-10a6-47b8-9d94-9c9a7963311e',
  //                           isAdd: true,
  //                           value: 'Patient ?',
  //                           valueAns: false,
  //                           valueArabic: 'المريض؟',
  //                         },
  //                         {
  //                           id: '8ff07150-5665-4320-a7d2-10113560f425',
  //                           isAdd: true,
  //                           value: 'Legal Guardian ?',
  //                           valueAns: false,
  //                           valueArabic: 'ولي الامر القانوني؟',
  //                         },
  //                         {
  //                           id: '369eb317-4b16-483e-a7a9-2358cb6d46a0',
  //                           isAdd: true,
  //                           value: 'Relative ?',
  //                           valueAns: false,
  //                           valueArabic: 'القريب؟',
  //                         },
  //                         {
  //                           id: '2cef7c5f-02e0-4bd5-bb76-a933f852dfd9',
  //                           isAdd: false,
  //                           value: null,
  //                         },
  //                         {
  //                           id: '4c3e84d8-3e22-4f6d-88eb-80e8cc2f0a22',
  //                           isAdd: false,
  //                           value: 'None',
  //                           valueAns: false,
  //                         },
  //                         {
  //                           id: 'ce227ae5-0d28-43e3-8a4a-f411b5d36991',
  //                           isAdd: false,
  //                           value: 'Other',
  //                           valueAns: false,
  //                         },
  //                       ],
  //                       dropDownContent: [
  //                         {
  //                           id: 'f2b9e592-42d6-46ae-9765-600d6532a0af',
  //                           isAdd: true,
  //                           value: null,
  //                           subDropDownContent: [],
  //                         },
  //                       ],
  //                       questionTitleArabic: 'صلة القرابة',
  //                     },
  //                     {
  //                       id: '532e4332-a18b-416a-adab-dbffa6648bc4',
  //                       questionTitle: 'Full Name:',
  //                       questionDescription: null,
  //                       isShowQuestionDesc: false,
  //                       qType: 'Short Text',
  //                       inputLimit: 0,
  //                       isRequired: true,
  //                       questionAns: i?.sign_name,
  //                       isShowDetail: false,
  //                       details: null,
  //                       termsAndConditions: null,
  //                       isAttachBodyChart: false,
  //                       bodyCharts: [],
  //                       matrixColumnsArr: ['Column 1', 'Column 2', 'Column 3'],
  //                       matrixRowsArr: [
  //                         {
  //                           id: 1,
  //                           columns: [false, false, false],
  //                           name: null,
  //                         },
  //                       ],
  //                       signatureType: 'Draw',
  //                       signature: null,
  //                       alignmentRdoOrChbx: 'horizontal',
  //                       alignmentRdoOrChbxClmns: 3,
  //                       radioBtnContent: [
  //                         {
  //                           id: 'b3312e37-abaa-49f7-85f1-c48bdb3c7784',
  //                           isAdd: true,
  //                           value: null,
  //                         },
  //                         {
  //                           id: 'a1a21187-daed-433e-9c45-39d1d8b1db85',
  //                           isAdd: true,
  //                           value: null,
  //                         },
  //                         {
  //                           id: '5945917e-9ca2-44c5-afc6-9a58a7200d50',
  //                           isAdd: false,
  //                           value: null,
  //                         },
  //                         {
  //                           id: '9bfd978f-d3d0-43d5-846a-ef7305f5b10b',
  //                           isAdd: false,
  //                           value: 'None',
  //                         },
  //                         {
  //                           id: '79c5ac59-7177-49f2-b014-63ee9f3ee2a2',
  //                           isAdd: false,
  //                           value: 'Other',
  //                         },
  //                       ],
  //                       checkBoxContent: [
  //                         {
  //                           id: 'b0c7034b-8773-4628-a6b0-7d3fe3ef5ab6',
  //                           isAdd: true,
  //                           value: null,
  //                           valueAns: false,
  //                         },
  //                         {
  //                           id: '362ba1da-3448-4b47-96de-020e8329155f',
  //                           isAdd: true,
  //                           value: null,
  //                           valueAns: false,
  //                         },
  //                         {
  //                           id: 'fbf1c0ec-ae44-4263-90e9-da66d8fe3cbf',
  //                           isAdd: false,
  //                           value: null,
  //                           valueAns: false,
  //                         },
  //                         {
  //                           id: '0f61d374-4f88-44ee-ac1e-0d8efe1b74d3',
  //                           isAdd: false,
  //                           value: 'None',
  //                           valueAns: false,
  //                         },
  //                         {
  //                           id: 'f500b418-1775-4dee-ad52-f0d1542ff65a',
  //                           isAdd: false,
  //                           value: 'Other',
  //                           valueAns: false,
  //                         },
  //                       ],
  //                       dropDownContent: [
  //                         {
  //                           id: 'df3f05f1-c192-4fbc-823e-b2cc118d47e2',
  //                           isAdd: true,
  //                           value: null,
  //                           subDropDownContent: [],
  //                         },
  //                       ],
  //                       questionTitleArabic: 'الاسم الكامل:',
  //                     },
  //                     {
  //                       id: '36c7befe-4465-47b1-b234-caa10d5cff4c',
  //                       questionTitle: 'ID No.:',
  //                       questionDescription: null,
  //                       isShowQuestionDesc: false,
  //                       qType: 'Short Text',
  //                       inputLimit: 0,
  //                       isRequired: false,
  //                       questionAns: i?.sign_id,
  //                       isShowDetail: false,
  //                       details: null,
  //                       termsAndConditions: null,
  //                       isAttachBodyChart: false,
  //                       bodyCharts: [],
  //                       matrixColumnsArr: ['Column 1', 'Column 2', 'Column 3'],
  //                       matrixRowsArr: [
  //                         {
  //                           id: 1,
  //                           columns: [false, false, false],
  //                           name: null,
  //                         },
  //                       ],
  //                       signatureType: 'Type',
  //                       signature: null,
  //                       alignmentRdoOrChbx: 'horizontal',
  //                       alignmentRdoOrChbxClmns: 3,
  //                       radioBtnContent: [
  //                         {
  //                           id: 'ee01b4c6-bd55-458e-9172-f590bf8b8c59',
  //                           isAdd: true,
  //                           value: null,
  //                         },
  //                         {
  //                           id: 'd78febf1-aa94-4472-a98b-8d38b80530ea',
  //                           isAdd: true,
  //                           value: null,
  //                         },
  //                         {
  //                           id: '19709006-f4ce-4d80-9607-129ac7340477',
  //                           isAdd: false,
  //                           value: null,
  //                         },
  //                         {
  //                           id: 'e0b37735-ffc5-4eaf-9aca-f25c41c68dcc',
  //                           isAdd: false,
  //                           value: 'None',
  //                         },
  //                         {
  //                           id: '2edbafbb-1dff-4d64-ad89-b3c42b5809c2',
  //                           isAdd: false,
  //                           value: 'Other',
  //                         },
  //                       ],
  //                       checkBoxContent: [
  //                         {
  //                           id: '770f2030-20d8-41dd-9b0d-17cabb68c38a',
  //                           isAdd: true,
  //                           value: null,
  //                           valueAns: false,
  //                         },
  //                         {
  //                           id: 'f7890859-e2cf-4e3a-8ec4-c8845a51dd37',
  //                           isAdd: true,
  //                           value: null,
  //                           valueAns: false,
  //                         },
  //                         {
  //                           id: '19de790c-6103-4ba2-bb04-889636514e40',
  //                           isAdd: false,
  //                           value: null,
  //                           valueAns: false,
  //                         },
  //                         {
  //                           id: '5fc69172-b2c9-43ba-9287-e22dc67a58ca',
  //                           isAdd: false,
  //                           value: 'None',
  //                           valueAns: false,
  //                         },
  //                         {
  //                           id: '53ae01f7-5950-4327-8f50-d0512e71541a',
  //                           isAdd: false,
  //                           value: 'Other',
  //                           valueAns: false,
  //                         },
  //                       ],
  //                       dropDownContent: [
  //                         {
  //                           id: '4a586d3c-b971-465e-a6d9-d801b1692d01',
  //                           isAdd: true,
  //                           value: null,
  //                           subDropDownContent: [],
  //                         },
  //                       ],
  //                       questionTitleArabic: 'رقم الهوية',
  //                     },
  //                     {
  //                       id: '840a318a-0c53-4c09-974f-659a920d8049',
  //                       questionTitle: 'Signature of Consenting Person',
  //                       questionDescription: null,
  //                       isShowQuestionDesc: false,
  //                       qType: 'Signature',
  //                       inputLimit: 0,
  //                       isRequired: false,
  //                       questionAns: i?.signature,
  //                       isShowDetail: false,
  //                       details: null,
  //                       termsAndConditions: null,
  //                       isAttachBodyChart: false,
  //                       bodyCharts: [],
  //                       matrixColumnsArr: ['Column 1', 'Column 2', 'Column 3'],
  //                       matrixRowsArr: [
  //                         {
  //                           id: 1,
  //                           columns: [false, false, false],
  //                           name: null,
  //                         },
  //                       ],
  //                       signatureType: 'Draw',
  //                       signature: null,
  //                       alignmentRdoOrChbx: 'horizontal',
  //                       alignmentRdoOrChbxClmns: 3,
  //                       radioBtnContent: [
  //                         {
  //                           id: '7ed155d6-0b37-4ba5-a3e7-3fba4aa32e03',
  //                           isAdd: true,
  //                           value: null,
  //                         },
  //                         {
  //                           id: 'c5f39d44-cee1-4f48-8cc8-ec5a9a6e48c5',
  //                           isAdd: true,
  //                           value: null,
  //                         },
  //                         {
  //                           id: 'e9c4d4d3-c888-40ae-ad40-a24028de220a',
  //                           isAdd: false,
  //                           value: null,
  //                         },
  //                         {
  //                           id: '84f13790-d88b-4543-9c7c-f508322f4190',
  //                           isAdd: false,
  //                           value: 'None',
  //                         },
  //                         {
  //                           id: 'aedf52e0-5190-4ea2-8d88-84453161ed4d',
  //                           isAdd: false,
  //                           value: 'Other',
  //                         },
  //                       ],
  //                       checkBoxContent: [
  //                         {
  //                           id: 'e7ac942a-1e33-462b-ae8a-b353e2194baa',
  //                           isAdd: true,
  //                           value: null,
  //                           valueAns: false,
  //                         },
  //                         {
  //                           id: '5c0aed34-5fc5-42b8-9b49-98f8921e32a9',
  //                           isAdd: true,
  //                           value: null,
  //                           valueAns: false,
  //                         },
  //                         {
  //                           id: '02c83b6f-9bd9-466d-bc52-ce9ce4fa8ab1',
  //                           isAdd: false,
  //                           value: null,
  //                           valueAns: false,
  //                         },
  //                         {
  //                           id: 'aebbbc38-ce33-4be9-a8e2-417bf862141f',
  //                           isAdd: false,
  //                           value: 'None',
  //                           valueAns: false,
  //                         },
  //                         {
  //                           id: '8bfb5be8-373e-42f8-a1bb-f79eb6d26914',
  //                           isAdd: false,
  //                           value: 'Other',
  //                           valueAns: false,
  //                         },
  //                       ],
  //                       dropDownContent: [
  //                         {
  //                           id: '8543c139-a944-4219-b1a9-bc1393061d9e',
  //                           isAdd: true,
  //                           value: null,
  //                           subDropDownContent: [],
  //                         },
  //                       ],
  //                       questionTitleArabic: 'توقيع الشخص الموافق',
  //                     },
  //                   ],
  //                   sectionTitleArabic: '',
  //                 },
  //               ],
  //             };

  //             atts.push({
  //               appointment_id: i?.appointment_id,
  //               business_unit_id: i?.business_unit_id,
  //               patient_id: i?.patient_id,
  //               staff_id: i?.staff_id,
  //               specialty_id: '',
  //               template_type: 'For Attendance',
  //               version_code: 'V3',
  //               version_date: '2025-01-15T10:11:49.000000Z',
  //               template_id: 13,
  //               create_date: i?.create_date,
  //               created_at: i?.created_at,
  //               content,
  //             });
  //           });
  //           const sBody = {
  //             attendances: atts,
  //           };
  //           // return;
  //           dispatch(SubmitApptAtt(sBody)).then(() => {
  //             setloaddd(false);
  //           });
  //         } else {
  //           toast.warn('No Templates');
  //           setloaddd(false);
  //         }
  //         const currentStartDate = new Date(mBody.end_date.split('-').reverse().join('-'));
  //         currentStartDate.setDate(currentStartDate.getDate() + 1);

  //         const newEndDate = new Date(currentStartDate);
  //         newEndDate.setDate(currentStartDate.getDate() + 10);

  //         setMBody({
  //           start_date: currentStartDate.toISOString().slice(0, 10).split('-').reverse().join('-'),
  //           end_date: newEndDate.toISOString().slice(0, 10).split('-').reverse().join('-'),
  //         });
  //       }
  //     });
  // };

  // const handlePreviousClickd = () => {
  //   setloaddd(true);
  //   dispatch(ManagePreviousApptAtt(mBody))
  //     .unwrap()
  //     .then(({ data }) => {
  //       if (data?.success) {
  //         var atts = [];

  //         if (data?.data?.length > 0) {
  //           data?.data?.map((item, sIdx) => {
  //             var content = null;
  //             var questionsContent = [];
  //             item?.content?.sections?.map((i) => {
  //               if (i?.qType == 'Terms and Conditions') {
  //                 questionsContent.push({
  //                   id: 'ad215e0f-7cd2-465f-86a3-223d760fd799',
  //                   questionTitle: 'Treatment Agreement',
  //                   questionDescription: null,
  //                   isShowQuestionDesc: false,
  //                   qType: 'Terms and Conditions',
  //                   inputLimit: 0,
  //                   isRequired: true,
  //                   questionAns: i?.questionAns || false,
  //                   isShowDetail: false,
  //                   details: null,
  //                   termsAndConditions:
  //                     '<p>We would like to inform you that the above patient has visited the center and has taken the treatment session with the given appointment details. Kindly acknowledge the delivery of service by signing below. Your quick response will be appreciated.</p>',
  //                   isAttachBodyChart: false,
  //                   bodyCharts: [],
  //                   matrixColumnsArr: ['Column 1', 'Column 2', 'Column 3'],
  //                   matrixRowsArr: [
  //                     {
  //                       id: 1,
  //                       columns: [false, false, false],
  //                       name: null,
  //                     },
  //                   ],
  //                   signatureType: 'Type',
  //                   signature: null,
  //                   alignmentRdoOrChbx: 'horizontal',
  //                   alignmentRdoOrChbxClmns: 3,
  //                   radioBtnContent: [
  //                     {
  //                       id: '422a5b6b-5cd0-42a3-a155-46367a04bfe1',
  //                       isAdd: true,
  //                       value: null,
  //                     },
  //                     {
  //                       id: 'b5df85ef-78de-46ef-b67a-6e489e9693f3',
  //                       isAdd: true,
  //                       value: null,
  //                     },
  //                     {
  //                       id: '4ad283a7-1fde-4bf4-9c66-20f1f2b43e44',
  //                       isAdd: false,
  //                       value: null,
  //                     },
  //                     {
  //                       id: 'cf9e0f51-cf85-47fb-82b4-ff827ae519d2',
  //                       isAdd: false,
  //                       value: 'None',
  //                     },
  //                     {
  //                       id: '2ad98370-aee1-4af4-8af5-e57752e94d56',
  //                       isAdd: false,
  //                       value: 'Other',
  //                     },
  //                   ],
  //                   checkBoxContent: [
  //                     {
  //                       id: '26a7b684-e913-4e66-ab0e-5a74646dc993',
  //                       isAdd: true,
  //                       value: null,
  //                       valueAns: false,
  //                     },
  //                     {
  //                       id: 'b0b83cbe-df70-4c4f-ac58-59c04db2d0a9',
  //                       isAdd: true,
  //                       value: null,
  //                       valueAns: false,
  //                     },
  //                     {
  //                       id: 'd37a254f-65c1-4fad-baf3-327f2145e3cd',
  //                       isAdd: false,
  //                       value: null,
  //                       valueAns: false,
  //                     },
  //                     {
  //                       id: '643f226c-f752-40e4-8337-00a292459ee6',
  //                       isAdd: false,
  //                       value: 'None',
  //                       valueAns: false,
  //                     },
  //                     {
  //                       id: '49d28247-ced3-43ed-8f0b-81d71e3e7b74',
  //                       isAdd: false,
  //                       value: 'Other',
  //                       valueAns: false,
  //                     },
  //                   ],
  //                   dropDownContent: [
  //                     {
  //                       id: 'a0dc98ca-6f0f-45eb-b925-cf1d853ca0e4',
  //                       isAdd: true,
  //                       value: null,
  //                       subDropDownContent: [],
  //                     },
  //                   ],
  //                   questionTitleArabic: 'الموافقة على العلاج',
  //                   termsAndConditionsArabic:
  //                     '<p class="ql-align-right">نود إعلامكم أن المريضة المذكورة أعلاه قد قامت بزيارة المركز وأخذت الجلسة العلاجية مع تفاصيل الموعد المحدد. يرجى الإقرار بتسليم الخدمة من خلال التوقيع أدناه. سيكون موضع تقدير استجابتك السريعة.</p>',
  //                 });
  //               } else if (i?.qType == 'Radio Button') {
  //                 questionsContent.push({
  //                   id: 'f858a0bf-898c-4a2c-928b-1647a8876691',
  //                   questionTitle: 'RelationShip',
  //                   questionDescription: null,
  //                   isShowQuestionDesc: false,
  //                   qType: 'Radio Button',
  //                   inputLimit: 0,
  //                   isRequired: true,
  //                   questionAns: i?.questionAns,
  //                   isShowDetail: false,
  //                   details: null,
  //                   termsAndConditions: null,
  //                   isAttachBodyChart: false,
  //                   bodyCharts: [],
  //                   matrixColumnsArr: ['Column 1', 'Column 2', 'Column 3'],
  //                   matrixRowsArr: [
  //                     {
  //                       id: 1,
  //                       columns: [false, false, false],
  //                       name: null,
  //                     },
  //                   ],
  //                   signatureType: 'Type',
  //                   signature: null,
  //                   alignmentRdoOrChbx: 'horizontal',
  //                   alignmentRdoOrChbxClmns: 3,
  //                   radioBtnContent: [
  //                     {
  //                       id: 'f46b3b78-944c-488b-b074-e1e3ee42662a',
  //                       isAdd: true,
  //                       value: 'Patient ?',
  //                       valueArabic: 'المريض؟',
  //                     },
  //                     {
  //                       id: '56d1a56e-fe30-4a56-8144-0d0562d511bb',
  //                       isAdd: true,
  //                       value: 'Legal Guardian ?',
  //                       valueArabic: 'ولي الامر القانوني؟',
  //                     },
  //                     {
  //                       id: '243dff2c-a54a-4b99-8cd2-7243e62f9d01',
  //                       isAdd: true,
  //                       value: 'Relative ?',
  //                       valueArabic: 'القريب؟',
  //                     },
  //                     {
  //                       id: '3a16f6b2-bd01-4c5d-b7e4-a73cfa634e0d',
  //                       isAdd: false,
  //                       value: null,
  //                     },
  //                     {
  //                       id: '3bb1714b-c9a8-4cc1-81d0-d1279b798830',
  //                       isAdd: false,
  //                       value: 'None',
  //                     },
  //                     {
  //                       id: 'b23e27d6-732e-4adb-a776-914b79a58417',
  //                       isAdd: false,
  //                       value: 'Other',
  //                     },
  //                   ],
  //                   checkBoxContent: [
  //                     {
  //                       id: 'e8820171-10a6-47b8-9d94-9c9a7963311e',
  //                       isAdd: true,
  //                       value: 'Patient ?',
  //                       valueAns: false,
  //                       valueArabic: 'المريض؟',
  //                     },
  //                     {
  //                       id: '8ff07150-5665-4320-a7d2-10113560f425',
  //                       isAdd: true,
  //                       value: 'Legal Guardian ?',
  //                       valueAns: false,
  //                       valueArabic: 'ولي الامر القانوني؟',
  //                     },
  //                     {
  //                       id: '369eb317-4b16-483e-a7a9-2358cb6d46a0',
  //                       isAdd: true,
  //                       value: 'Relative ?',
  //                       valueAns: false,
  //                       valueArabic: 'القريب؟',
  //                     },
  //                     {
  //                       id: '2cef7c5f-02e0-4bd5-bb76-a933f852dfd9',
  //                       isAdd: false,
  //                       value: null,
  //                     },
  //                     {
  //                       id: '4c3e84d8-3e22-4f6d-88eb-80e8cc2f0a22',
  //                       isAdd: false,
  //                       value: 'None',
  //                       valueAns: false,
  //                     },
  //                     {
  //                       id: 'ce227ae5-0d28-43e3-8a4a-f411b5d36991',
  //                       isAdd: false,
  //                       value: 'Other',
  //                       valueAns: false,
  //                     },
  //                   ],
  //                   dropDownContent: [
  //                     {
  //                       id: 'f2b9e592-42d6-46ae-9765-600d6532a0af',
  //                       isAdd: true,
  //                       value: null,
  //                       subDropDownContent: [],
  //                     },
  //                   ],
  //                   questionTitleArabic: 'صلة القرابة',
  //                 });
  //               } else if (i?.qType == 'Short Text' && i?.questionTitle == 'Full Name:') {
  //                 questionsContent.push({
  //                   id: '532e4332-a18b-416a-adab-dbffa6648bc4',
  //                   questionTitle: 'Full Name:',
  //                   questionDescription: null,
  //                   isShowQuestionDesc: false,
  //                   qType: 'Short Text',
  //                   inputLimit: 0,
  //                   isRequired: true,
  //                   questionAns: i?.questionAns,
  //                   isShowDetail: false,
  //                   details: null,
  //                   termsAndConditions: null,
  //                   isAttachBodyChart: false,
  //                   bodyCharts: [],
  //                   matrixColumnsArr: ['Column 1', 'Column 2', 'Column 3'],
  //                   matrixRowsArr: [
  //                     {
  //                       id: 1,
  //                       columns: [false, false, false],
  //                       name: null,
  //                     },
  //                   ],
  //                   signatureType: 'Draw',
  //                   signature: null,
  //                   alignmentRdoOrChbx: 'horizontal',
  //                   alignmentRdoOrChbxClmns: 3,
  //                   radioBtnContent: [
  //                     {
  //                       id: 'b3312e37-abaa-49f7-85f1-c48bdb3c7784',
  //                       isAdd: true,
  //                       value: null,
  //                     },
  //                     {
  //                       id: 'a1a21187-daed-433e-9c45-39d1d8b1db85',
  //                       isAdd: true,
  //                       value: null,
  //                     },
  //                     {
  //                       id: '5945917e-9ca2-44c5-afc6-9a58a7200d50',
  //                       isAdd: false,
  //                       value: null,
  //                     },
  //                     {
  //                       id: '9bfd978f-d3d0-43d5-846a-ef7305f5b10b',
  //                       isAdd: false,
  //                       value: 'None',
  //                     },
  //                     {
  //                       id: '79c5ac59-7177-49f2-b014-63ee9f3ee2a2',
  //                       isAdd: false,
  //                       value: 'Other',
  //                     },
  //                   ],
  //                   checkBoxContent: [
  //                     {
  //                       id: 'b0c7034b-8773-4628-a6b0-7d3fe3ef5ab6',
  //                       isAdd: true,
  //                       value: null,
  //                       valueAns: false,
  //                     },
  //                     {
  //                       id: '362ba1da-3448-4b47-96de-020e8329155f',
  //                       isAdd: true,
  //                       value: null,
  //                       valueAns: false,
  //                     },
  //                     {
  //                       id: 'fbf1c0ec-ae44-4263-90e9-da66d8fe3cbf',
  //                       isAdd: false,
  //                       value: null,
  //                       valueAns: false,
  //                     },
  //                     {
  //                       id: '0f61d374-4f88-44ee-ac1e-0d8efe1b74d3',
  //                       isAdd: false,
  //                       value: 'None',
  //                       valueAns: false,
  //                     },
  //                     {
  //                       id: 'f500b418-1775-4dee-ad52-f0d1542ff65a',
  //                       isAdd: false,
  //                       value: 'Other',
  //                       valueAns: false,
  //                     },
  //                   ],
  //                   dropDownContent: [
  //                     {
  //                       id: 'df3f05f1-c192-4fbc-823e-b2cc118d47e2',
  //                       isAdd: true,
  //                       value: null,
  //                       subDropDownContent: [],
  //                     },
  //                   ],
  //                   questionTitleArabic: 'الاسم الكامل:',
  //                 });
  //               } else if (i?.qType == 'Short Text' && i?.questionTitle == 'ID No.:') {
  //                 questionsContent.push({
  //                   id: '36c7befe-4465-47b1-b234-caa10d5cff4c',
  //                   questionTitle: 'ID No.:',
  //                   questionDescription: null,
  //                   isShowQuestionDesc: false,
  //                   qType: 'Short Text',
  //                   inputLimit: 0,
  //                   isRequired: false,
  //                   questionAns: i?.questionAns,
  //                   isShowDetail: false,
  //                   details: null,
  //                   termsAndConditions: null,
  //                   isAttachBodyChart: false,
  //                   bodyCharts: [],
  //                   matrixColumnsArr: ['Column 1', 'Column 2', 'Column 3'],
  //                   matrixRowsArr: [
  //                     {
  //                       id: 1,
  //                       columns: [false, false, false],
  //                       name: null,
  //                     },
  //                   ],
  //                   signatureType: 'Type',
  //                   signature: null,
  //                   alignmentRdoOrChbx: 'horizontal',
  //                   alignmentRdoOrChbxClmns: 3,
  //                   radioBtnContent: [
  //                     {
  //                       id: 'ee01b4c6-bd55-458e-9172-f590bf8b8c59',
  //                       isAdd: true,
  //                       value: null,
  //                     },
  //                     {
  //                       id: 'd78febf1-aa94-4472-a98b-8d38b80530ea',
  //                       isAdd: true,
  //                       value: null,
  //                     },
  //                     {
  //                       id: '19709006-f4ce-4d80-9607-129ac7340477',
  //                       isAdd: false,
  //                       value: null,
  //                     },
  //                     {
  //                       id: 'e0b37735-ffc5-4eaf-9aca-f25c41c68dcc',
  //                       isAdd: false,
  //                       value: 'None',
  //                     },
  //                     {
  //                       id: '2edbafbb-1dff-4d64-ad89-b3c42b5809c2',
  //                       isAdd: false,
  //                       value: 'Other',
  //                     },
  //                   ],
  //                   checkBoxContent: [
  //                     {
  //                       id: '770f2030-20d8-41dd-9b0d-17cabb68c38a',
  //                       isAdd: true,
  //                       value: null,
  //                       valueAns: false,
  //                     },
  //                     {
  //                       id: 'f7890859-e2cf-4e3a-8ec4-c8845a51dd37',
  //                       isAdd: true,
  //                       value: null,
  //                       valueAns: false,
  //                     },
  //                     {
  //                       id: '19de790c-6103-4ba2-bb04-889636514e40',
  //                       isAdd: false,
  //                       value: null,
  //                       valueAns: false,
  //                     },
  //                     {
  //                       id: '5fc69172-b2c9-43ba-9287-e22dc67a58ca',
  //                       isAdd: false,
  //                       value: 'None',
  //                       valueAns: false,
  //                     },
  //                     {
  //                       id: '53ae01f7-5950-4327-8f50-d0512e71541a',
  //                       isAdd: false,
  //                       value: 'Other',
  //                       valueAns: false,
  //                     },
  //                   ],
  //                   dropDownContent: [
  //                     {
  //                       id: '4a586d3c-b971-465e-a6d9-d801b1692d01',
  //                       isAdd: true,
  //                       value: null,
  //                       subDropDownContent: [],
  //                     },
  //                   ],
  //                   questionTitleArabic: 'رقم الهوية',
  //                 });
  //               } else if (i?.qType == 'Signature') {
  //                 questionsContent.push({
  //                   id: '840a318a-0c53-4c09-974f-659a920d8049',
  //                   questionTitle: 'Signature of Consenting Person',
  //                   questionDescription: null,
  //                   isShowQuestionDesc: false,
  //                   qType: 'Signature',
  //                   inputLimit: 0,
  //                   isRequired: false,
  //                   questionAns: i?.questionAns,
  //                   isShowDetail: false,
  //                   details: null,
  //                   termsAndConditions: null,
  //                   isAttachBodyChart: false,
  //                   bodyCharts: [],
  //                   matrixColumnsArr: ['Column 1', 'Column 2', 'Column 3'],
  //                   matrixRowsArr: [
  //                     {
  //                       id: 1,
  //                       columns: [false, false, false],
  //                       name: null,
  //                     },
  //                   ],
  //                   signatureType: 'Draw',
  //                   signature: null,
  //                   alignmentRdoOrChbx: 'horizontal',
  //                   alignmentRdoOrChbxClmns: 3,
  //                   radioBtnContent: [
  //                     {
  //                       id: '7ed155d6-0b37-4ba5-a3e7-3fba4aa32e03',
  //                       isAdd: true,
  //                       value: null,
  //                     },
  //                     {
  //                       id: 'c5f39d44-cee1-4f48-8cc8-ec5a9a6e48c5',
  //                       isAdd: true,
  //                       value: null,
  //                     },
  //                     {
  //                       id: 'e9c4d4d3-c888-40ae-ad40-a24028de220a',
  //                       isAdd: false,
  //                       value: null,
  //                     },
  //                     {
  //                       id: '84f13790-d88b-4543-9c7c-f508322f4190',
  //                       isAdd: false,
  //                       value: 'None',
  //                     },
  //                     {
  //                       id: 'aedf52e0-5190-4ea2-8d88-84453161ed4d',
  //                       isAdd: false,
  //                       value: 'Other',
  //                     },
  //                   ],
  //                   checkBoxContent: [
  //                     {
  //                       id: 'e7ac942a-1e33-462b-ae8a-b353e2194baa',
  //                       isAdd: true,
  //                       value: null,
  //                       valueAns: false,
  //                     },
  //                     {
  //                       id: '5c0aed34-5fc5-42b8-9b49-98f8921e32a9',
  //                       isAdd: true,
  //                       value: null,
  //                       valueAns: false,
  //                     },
  //                     {
  //                       id: '02c83b6f-9bd9-466d-bc52-ce9ce4fa8ab1',
  //                       isAdd: false,
  //                       value: null,
  //                       valueAns: false,
  //                     },
  //                     {
  //                       id: 'aebbbc38-ce33-4be9-a8e2-417bf862141f',
  //                       isAdd: false,
  //                       value: 'None',
  //                       valueAns: false,
  //                     },
  //                     {
  //                       id: '8bfb5be8-373e-42f8-a1bb-f79eb6d26914',
  //                       isAdd: false,
  //                       value: 'Other',
  //                       valueAns: false,
  //                     },
  //                   ],
  //                   dropDownContent: [
  //                     {
  //                       id: '8543c139-a944-4219-b1a9-bc1393061d9e',
  //                       isAdd: true,
  //                       value: null,
  //                       subDropDownContent: [],
  //                     },
  //                   ],
  //                   questionTitleArabic: 'توقيع الشخص الموافق',
  //                 });
  //               }
  //               content = {
  //                 sections: [
  //                   {
  //                     id: '4d142683-1f61-4bee-a58e-294822dbbfaa',
  //                     sectionTitle: 'Certificate',
  //                     sectionDescription: null,
  //                     isShowSectionDesc: false,
  //                     type: 'question',
  //                     questionsContent: questionsContent,
  //                     sectionTitleArabic: '',
  //                   },
  //                 ],
  //               };
  //             });
  //             atts.push({
  //               created_by: item?.created_by,
  //               appointment_id: item?.appointment_id,
  //               business_unit_id: item?.business_unit_id,
  //               patient_id: item?.patient_id,
  //               staff_id: item?.staff_id,
  //               specialty_id: item?.specialty_id || '',
  //               template_type: 'For Attendance',
  //               version_code: 'V3',
  //               version_date: '2025-01-15T10:11:49.000000Z',
  //               template_id: 13,
  //               create_date: item?.create_date,
  //               submit_date: item?.submit_date,
  //               created_at: item?.created_at,
  //               content,
  //             });
  //           });

  //           const sBody = {
  //             attendances: atts,
  //           };
  //           // console.log(sBody);
  //           // return;
  //           dispatch(SubmitPreviousApptAtt(sBody)).then(() => {
  //             setloaddd(false);
  //           });
  //         } else {
  //           toast.warn('No Templates');
  //           setloaddd(false);
  //         }
  //       }

  //       const currentStartDate = new Date(mBody.end_date.split('-').reverse().join('-'));
  //       currentStartDate.setDate(currentStartDate.getDate() + 1);

  //       const newEndDate = new Date(currentStartDate);
  //       newEndDate.setDate(currentStartDate.getDate() + 1);

  //       setMBody({
  //         start_date: currentStartDate.toISOString().slice(0, 10).split('-').reverse().join('-'),
  //         end_date: newEndDate.toISOString().slice(0, 10).split('-').reverse().join('-'),
  //       });
  //     });
  // };

  return (
    <>
      {/* TO MANAGE PREVIOUS ATTENDANCES  */}
      {/* <button onClick={() => handleClickd()}>{loaddd ? 'Loading..' : 'click'}</button> */}
      {/* TO MANAGE PREVIOUS ATTENDANCES FROM 21-12-2024  */}
      {/* <button onClick={() => handlePreviousClickd()}>{loaddd ? 'Loading..' : 'click'}</button> */}
      {/* <Demo /> */}
      {/* <TestUse /> */}
      {/* <AdapterJalali /> */}
      {/* <Container maxWidth={themeStretch ? false : 'xl'}> */}
      <Box sx={boxWrapper}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            paddingBottom: '1rem',
            fontWeight: '600',
            '.text1': {
              color: '#000',
            },
            '.text2': {
              margin: '0 5px',
              fontWeight: 'bold',
              color: (t) => t?.palette.secondary.main,
            },
          }}
        >
          <Typography variant="h6" className="text1">
            Hi,{' '}
          </Typography>
          <Typography component="h6" className="text2">
            {' '}
            {userData?.name}{' '}
          </Typography>
          <Typography variant="h6" className="text1">
            {' '}
            Welcome back
          </Typography>
        </Box>
        {loading ? (
          <Grid container spacing={2}>
            {[1, 2, 3, 4,5,6]?.map((item) => (
              <Grid item xs={12} sm={6} md={4} lg={2} key={item}>
                <Skeleton
                  variant="rectangular"
                  height={250}
                  sx={{
                    borderRadius: '1rem',
                  }}
                />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} lg={3} xl={2}>
                <AnalyticstotalInvoice dataObj={dashboardOverviewList?.invoice_summary} />
            </Grid>
            <Grid item xs={12} sm={6} lg={3} xl={2}>
              <AnalyticsWeeklySales dataObj={dashboardOverviewList?.appointment_summary} />
            </Grid>
            <Grid item xs={12} sm={6} lg={3} xl={2}>
              <AnalyticsNewUsers dataObj={dashboardOverviewList?.patient_category_summary} />
            </Grid>
            <Grid item xs={12} sm={6} lg={3} xl={2}>
              <AnalyticsBugReports dataObj={dashboardOverviewList?.speciality_summary} />
            </Grid>
            <Grid item xs={12} sm={6} lg={3} xl={2}>
              <AnalyticsItemOrders dataObj={dashboardOverviewList?.doctor_summary} />
            </Grid>
            <Grid item xs={12} sm={6} lg={3} xl={2}>
                <AnalyticsTotalPayment dataObj={dashboardOverviewList?.payment} />
            </Grid>

              <Grid item xs={12} md={12} lg={8}>
                {/* <AnalyticsConversionRates /> */}
                <AnalyticsAppointmentBySpeciality />
              </Grid>

              <Grid item xs={12} md={6} lg={4}>
                <AnalyticsSchedualeHours />

              </Grid>
              
              {/* <Grid item xs={12} lg={6} xl={4}>
                <AnalyticsRevenueServiceType />
              </Grid>
              <Grid item xs={12} lg={6} xl={4}>
                <AnalyticsConversionRates />
              </Grid> */}

              <Grid item xs={12} md={6} lg={4}>
                <AnalyticsCurrentVisits />

              </Grid>

              
              <Grid item xs={12} md={12} lg={8}>
                <AnalyticsRevenueSpeciality />

              </Grid>
              <Grid item xs={12} md={6} lg={4}> 
                <AnalyticsTotalSession />

              </Grid>


              
              {/* <Grid item xs={12} md={8} lg={4}>
                <AnalyticsRevenueDoctors />
              </Grid>
              <Grid item xs={12} md={8} lg={4}>
                <AnalyticsAppointmentsServiceType />

              </Grid> */}
              <Grid item xs={12} md={6} lg={4}>
                <AnalyticsClinicalNotes />
              </Grid>


              {/* <Grid item xs={12} md={8} lg={8}>
              <AnalyticsNewsUpdate />

              </Grid> */}
              <Grid item xs={12} md={6} lg={4}>
                <AnalyticsPatientFileCompletetion />
              </Grid>
              
              
            
            {/* <Grid item xs={12} md={6} lg={4}>
              <AnalyticsPatientsGender />
              </Grid> */}
            {/* <Grid item xs={12} md={6} lg={8}>
              <AnalyticsWebsiteVisits />
              </Grid> */}
            {/* <Grid item xs={12} md={6} lg={4}>
                <AnalyticsPatientServiceOrders />
            </Grid> */}

              
              {/* <Grid item xs={12} md={6} lg={4}>
                {/* <AnalyticsCurrentVisits /> 
                <AnalyticsAppointmentStatus />


              </Grid> */}
              
              {/* <Grid item xs={12} md={6} lg={4}>
                <AnalyticspatientsBillType />
              </Grid> */}
              
            {/* <Grid item xs={12} md={6} lg={4}>
              <AnalyticsOrderTimeline />
            </Grid>

            <Grid item xs={12} md={6} lg={4}>
              <AnalyticsTrafficBySite />
            </Grid> */}
           

            {/* <Grid item xs={12} md={6} lg={8}>
          <AnalyticsTasks />
        </Grid> */}
          </Grid>
        )}
      </Box>
      {/* </Container> */}
    </>
  );
};

export default DashboardMain;
