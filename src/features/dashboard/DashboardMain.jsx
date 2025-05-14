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
import { useNavigate } from 'react-router-dom';

const DashboardMain = () => {
  const dispatch = useDispatch();
  const { themeStretch } = useSettings();
  const fetchRef = useRef();
  const navigate = useNavigate();
  const { dashboardObj } = useSelector((state) => state.DashboardSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  // const { fireBaseData } = useSelector((state) => state.AuthSlice);

  const [loading, setLoading] = useState(false);
  const [loaddd, setloaddd] = useState(false);
  const [mBody, setMBody] = useState({
    start_date: '05-11-2024',
    end_date: '05-11-2024',
    start_point: 0,
    limit: 500,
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

  useEffect(() => {
    if (userData?.user_settings?.is_practitioner) {
      navigate('/doctor-dashboard');
    }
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

  //                 ? 'Relative'
  //                 : i?.sign_relation === 'TPA'
  //                   ? 'Legal Guardian'

  //                   : i?.sign_relation;

  //             const content = {
  //               sections: [
  //                 {
  //                   "id": "9ff06042-41d6-49a8-bc44-ebfa4e439a28",
  //                   "sectionTitle": "Attendance Certificate",
  //                   "sectionDescription": null,
  //                   "isShowSectionDesc": false,
  //                   "type": "question",
  //                   "questionsContent": [
  //                     {
  //                       "id": "57193982-0385-4f32-ad07-4ccb11475fce",
  //                       "questionTitle": "Treatment Agreement",
  //                       "questionDescription": null,
  //                       "isShowQuestionDesc": false,
  //                       "qType": "Terms and Conditions",
  //                       "inputLimit": 0,
  //                       "isRequired": true,
  //                       "questionAns": true,
  //                       "isShowDetail": false,
  //                       "details": null,
  //                       "termsAndConditions": "<p>We would like to inform you that the above patient has visited the center and has taken the treatment session with the given appointment details. Kindly acknowledge the delivery of service by signing below. Your quick response will be appreciated.<\/p>",
  //                       "isAttachBodyChart": false,
  //                       "bodyCharts": [],
  //                       "matrixColumnsArr": [
  //                         "Column 1",
  //                         "Column 2",
  //                         "Column 3"
  //                       ],
  //                       "matrixRowsArr": [
  //                         {
  //                           "id": 1,
  //                           "columns": [
  //                             false,
  //                             false,
  //                             false
  //                           ],
  //                           "name": null
  //                         }
  //                       ],
  //                       "signatureType": "Type",
  //                       "signature": null,
  //                       "alignmentRdoOrChbx": "horizontal",
  //                       "alignmentRdoOrChbxClmns": 3,
  //                       "radioBtnContent": [
  //                         {
  //                           "id": "8f36b5f9-2b9c-451f-8b7d-7cc25fef46a7",
  //                           "isAdd": true,
  //                           "value": null
  //                         },
  //                         {
  //                           "id": "0a5e131e-9db1-4d3d-a7ca-5946c66862c0",
  //                           "isAdd": true,
  //                           "value": null
  //                         },
  //                         {
  //                           "id": "89f8059a-998b-48bb-91d8-6c31a4e5c14d",
  //                           "isAdd": false,
  //                           "value": null
  //                         },
  //                         {
  //                           "id": "7485839c-33d2-4e59-b199-abaa8f91cbb9",
  //                           "isAdd": false,
  //                           "value": "None"
  //                         },
  //                         {
  //                           "id": "5d4e0e66-e27d-4ee8-a9de-f32203200e5a",
  //                           "isAdd": false,
  //                           "value": "Other"
  //                         }
  //                       ],
  //                       "checkBoxContent": [
  //                         {
  //                           "id": "c52e35ec-4162-4b21-9ca8-2e473b2d283e",
  //                           "isAdd": true,
  //                           "value": null,
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "3f03229a-c676-4352-bb58-b4bb51eeaf27",
  //                           "isAdd": true,
  //                           "value": null,
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "6933239a-f855-4835-9249-f8ae99d77b3f",
  //                           "isAdd": false,
  //                           "value": null,
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "daf10794-af0e-4dde-bc35-0790c1be92a6",
  //                           "isAdd": false,
  //                           "value": "None",
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "ab518aab-ebd5-45b9-b0f7-8bfa91ea1226",
  //                           "isAdd": false,
  //                           "value": "Other",
  //                           "valueAns": false
  //                         }
  //                       ],
  //                       "dropDownContent": [
  //                         {
  //                           "id": "52bb631a-43a6-4468-8716-2385c6c970cb",
  //                           "isAdd": true,
  //                           "value": null,
  //                           "subDropDownContent": []
  //                         }
  //                       ],
  //                       "questionTitleArabic": "\u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629 \u0639\u0644\u0649 \u0627\u0644\u0639\u0644\u0627\u062c",
  //                       "termsAndConditionsArabic": "<p class=\"ql-align-right\">\u0646\u0648\u062f \u0625\u0639\u0644\u0627\u0645\u0643\u0645 \u0623\u0646 \u0627\u0644\u0645\u0631\u064a\u0636\u0629 \u0627\u0644\u0645\u0630\u0643\u0648\u0631\u0629 \u0623\u0639\u0644\u0627\u0647 \u0642\u062f \u0642\u0627\u0645\u062a \u0628\u0632\u064a\u0627\u0631\u0629 \u0627\u0644\u0645\u0631\u0643\u0632 \u0648\u0623\u062e\u0630\u062a \u0627\u0644\u062c\u0644\u0633\u0629 \u0627\u0644\u0639\u0644\u0627\u062c\u064a\u0629 \u0645\u0639 \u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u0645\u0648\u0639\u062f \u0627\u0644\u0645\u062d\u062f\u062f. \u064a\u0631\u062c\u0649 \u0627\u0644\u0625\u0642\u0631\u0627\u0631 \u0628\u062a\u0633\u0644\u064a\u0645 \u0627\u0644\u062e\u062f\u0645\u0629 \u0645\u0646 \u062e\u0644\u0627\u0644 \u0627\u0644\u062a\u0648\u0642\u064a\u0639 \u0623\u062f\u0646\u0627\u0647. \u0633\u064a\u0643\u0648\u0646 \u0645\u0648\u0636\u0639 \u062a\u0642\u062f\u064a\u0631 \u0627\u0633\u062a\u062c\u0627\u0628\u062a\u0643 \u0627\u0644\u0633\u0631\u064a\u0639\u0629.<\/p>"
  //                     },
  //                     {
  //                       "id": "23084b25-48a7-4fe6-a92d-34f9ec60402b",
  //                       "questionTitle": "Relationship",
  //                       "questionDescription": null,
  //                       "isShowQuestionDesc": false,
  //                       "qType": "Radio Button",
  //                       "inputLimit": 0,
  //                       "isRequired": true,
  //                       "questionAns": `${sRelation} ?`,
  //                       "isShowDetail": false,
  //                       "details": null,
  //                       "termsAndConditions": null,
  //                       "isAttachBodyChart": false,
  //                       "bodyCharts": [],
  //                       "matrixColumnsArr": [
  //                         "Column 1",
  //                         "Column 2",
  //                         "Column 3"
  //                       ],
  //                       "matrixRowsArr": [
  //                         {
  //                           "id": 1,
  //                           "columns": [
  //                             false,
  //                             false,
  //                             false
  //                           ],
  //                           "name": null
  //                         }
  //                       ],
  //                       "signatureType": "Type",
  //                       "signature": null,
  //                       "alignmentRdoOrChbx": "horizontal",
  //                       "alignmentRdoOrChbxClmns": 3,
  //                       "radioBtnContent": [
  //                         {
  //                           "id": "d9c49874-7916-4254-8cfb-ba895193403f",
  //                           "isAdd": true,
  //                           "value": "Patient ?",
  //                           "valueArabic": "\u0627\u0644\u0645\u0631\u064a\u0636\u061f"
  //                         },
  //                         {
  //                           "id": "e1e78c45-9007-4434-8a73-121fa823258e",
  //                           "isAdd": true,
  //                           "value": "Legal Guardian ?",
  //                           "valueArabic": "\u0648\u0644\u064a \u0627\u0644\u0627\u0645\u0631 \u0627\u0644\u0642\u0627\u0646\u0648\u0646\u064a\u061f"
  //                         },
  //                         {
  //                           "id": "e0b48ae2-94a7-407f-af5e-67002e1c3f82",
  //                           "isAdd": true,
  //                           "value": "Relative ?",
  //                           "valueArabic": "\u0627\u0644\u0642\u0631\u064a\u0628\u061f"
  //                         },
  //                         {
  //                           "id": "6fec2953-d5a4-4fb7-add8-58b9b7d109bd",
  //                           "isAdd": false,
  //                           "value": null
  //                         },
  //                         {
  //                           "id": "1c307d62-5e8d-42e7-aa66-9f825378159e",
  //                           "isAdd": false,
  //                           "value": "None"
  //                         },
  //                         {
  //                           "id": "e3f676f2-06a2-4d09-be80-889f7ec6cca3",
  //                           "isAdd": false,
  //                           "value": "Other"
  //                         }
  //                       ],
  //                       "checkBoxContent": [
  //                         {
  //                           "id": "83cb5aec-46c4-4260-8084-1f1aef98bd99",
  //                           "isAdd": true,
  //                           "value": null,
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "04f24389-957c-4c9c-a2ee-296a1542573b",
  //                           "isAdd": true,
  //                           "value": null,
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "a3b81762-3859-49c2-83bf-1e6211b8a7f1",
  //                           "isAdd": false,
  //                           "value": null,
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "4c75bfe7-86e1-4e90-b069-7329e144160a",
  //                           "isAdd": false,
  //                           "value": "None",
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "b241952c-9bb2-4868-b899-e6c9465701f2",
  //                           "isAdd": false,
  //                           "value": "Other",
  //                           "valueAns": false
  //                         }
  //                       ],
  //                       "dropDownContent": [
  //                         {
  //                           "id": "c90a7fd1-20ef-476f-906c-557339327edb",
  //                           "isAdd": true,
  //                           "value": null,
  //                           "subDropDownContent": []
  //                         }
  //                       ],
  //                       "questionTitleArabic": "\u0635\u0644\u0629 \u0627\u0644\u0642\u0631\u0627\u0628\u0629"
  //                     },
  //                     {
  //                       "id": "a3349ee2-fc8c-4a85-b97e-d9d178ac0890",
  //                       "questionTitle": "Full Name:",
  //                       "questionDescription": null,
  //                       "isShowQuestionDesc": false,
  //                       "qType": "Short Text",
  //                       "inputLimit": 0,
  //                       "isRequired": true,
  //                       "questionAns": i?.sign_name,
  //                       "isShowDetail": false,
  //                       "details": null,
  //                       "termsAndConditions": null,
  //                       "isAttachBodyChart": false,
  //                       "bodyCharts": [],
  //                       "matrixColumnsArr": [
  //                         "Column 1",
  //                         "Column 2",
  //                         "Column 3"
  //                       ],
  //                       "matrixRowsArr": [
  //                         {
  //                           "id": 1,
  //                           "columns": [
  //                             false,
  //                             false,
  //                             false
  //                           ],
  //                           "name": null
  //                         }
  //                       ],
  //                       "signatureType": "Type",
  //                       "signature": null,
  //                       "alignmentRdoOrChbx": "horizontal",
  //                       "alignmentRdoOrChbxClmns": 3,
  //                       "radioBtnContent": [
  //                         {
  //                           "id": "f53faac8-c8d1-48f1-8709-f032916ae96a",
  //                           "isAdd": true,
  //                           "value": null
  //                         },
  //                         {
  //                           "id": "cd16cff3-4859-4605-8b1a-0adebf72494f",
  //                           "isAdd": true,
  //                           "value": null
  //                         },
  //                         {
  //                           "id": "2c6de6f5-86e7-400c-b1fa-7098c1961fca",
  //                           "isAdd": false,
  //                           "value": null
  //                         },
  //                         {
  //                           "id": "1c0f45c2-f339-4e0d-a93f-3fa30d348df7",
  //                           "isAdd": false,
  //                           "value": "None"
  //                         },
  //                         {
  //                           "id": "fce954f3-38f1-4dee-a4c7-7a2b847b3c4b",
  //                           "isAdd": false,
  //                           "value": "Other"
  //                         }
  //                       ],
  //                       "checkBoxContent": [
  //                         {
  //                           "id": "a652720f-666b-4bf0-9c72-03b70c2c5fa1",
  //                           "isAdd": true,
  //                           "value": null,
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "fda796b7-4fca-4eab-a544-59a56a256d0b",
  //                           "isAdd": true,
  //                           "value": null,
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "444bcc9b-f9b6-4cd9-a5b3-ec2485c21fdd",
  //                           "isAdd": false,
  //                           "value": null,
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "d055e3db-3593-4b9b-8caf-3f77f048823b",
  //                           "isAdd": false,
  //                           "value": "None",
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "19f0f0ec-2abf-423d-8901-68e1528aeba8",
  //                           "isAdd": false,
  //                           "value": "Other",
  //                           "valueAns": false
  //                         }
  //                       ],
  //                       "dropDownContent": [
  //                         {
  //                           "id": "b4d88307-bb43-4d45-86e2-11742e923902",
  //                           "isAdd": true,
  //                           "value": null,
  //                           "subDropDownContent": []
  //                         }
  //                       ],
  //                       "questionTitleArabic": "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644:"
  //                     },
  //                     {
  //                       "id": "62e7bc54-824c-43a2-83f3-1e7e542c90e1",
  //                       "questionTitle": "ID No.:",
  //                       "questionDescription": null,
  //                       "isShowQuestionDesc": false,
  //                       "qType": "Short Text",
  //                       "inputLimit": 0,
  //                       "isRequired": true,
  //                       "questionAns": i?.sign_id,
  //                       "isShowDetail": false,
  //                       "details": null,
  //                       "termsAndConditions": null,
  //                       "isAttachBodyChart": false,
  //                       "bodyCharts": [],
  //                       "matrixColumnsArr": [
  //                         "Column 1",
  //                         "Column 2",
  //                         "Column 3"
  //                       ],
  //                       "matrixRowsArr": [
  //                         {
  //                           "id": 1,
  //                           "columns": [
  //                             false,
  //                             false,
  //                             false
  //                           ],
  //                           "name": null
  //                         }
  //                       ],
  //                       "signatureType": "Type",
  //                       "signature": null,
  //                       "alignmentRdoOrChbx": "horizontal",
  //                       "alignmentRdoOrChbxClmns": 3,
  //                       "radioBtnContent": [
  //                         {
  //                           "id": "60391a25-0dd4-4936-8122-e7f4a79ed6cd",
  //                           "isAdd": true,
  //                           "value": null
  //                         },
  //                         {
  //                           "id": "aeca37f1-ce71-401c-ab91-002ca70b770b",
  //                           "isAdd": true,
  //                           "value": null
  //                         },
  //                         {
  //                           "id": "c50d2f82-adbd-42bf-b5cd-1538d6eb39fc",
  //                           "isAdd": false,
  //                           "value": null
  //                         },
  //                         {
  //                           "id": "0a735cac-d915-4645-b5e6-50303d4c8ae2",
  //                           "isAdd": false,
  //                           "value": "None"
  //                         },
  //                         {
  //                           "id": "3330a923-6e7c-4c14-b161-7c3d9c106e50",
  //                           "isAdd": false,
  //                           "value": "Other"
  //                         }
  //                       ],
  //                       "checkBoxContent": [
  //                         {
  //                           "id": "048e293f-9d44-4505-9705-294661be6d87",
  //                           "isAdd": true,
  //                           "value": null,
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "f7110264-f4b8-4467-be4f-8e5a93657f1d",
  //                           "isAdd": true,
  //                           "value": null,
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "90b8ff3b-ce0c-4a8b-a8c8-29a2997ff520",
  //                           "isAdd": false,
  //                           "value": null,
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "2e2adc85-b47a-42f2-b3f9-51ca83ea3412",
  //                           "isAdd": false,
  //                           "value": "None",
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "49df9ec6-54bd-4848-899f-90e94c529266",
  //                           "isAdd": false,
  //                           "value": "Other",
  //                           "valueAns": false
  //                         }
  //                       ],
  //                       "dropDownContent": [
  //                         {
  //                           "id": "7cf38c5c-2f73-42b5-a7d5-eaf3b1b56c8a",
  //                           "isAdd": true,
  //                           "value": null,
  //                           "subDropDownContent": []
  //                         }
  //                       ],
  //                       "questionTitleArabic": "\u0631\u0642\u0645 \u0627\u0644\u0647\u0648\u064a\u0629"
  //                     },
  //                     {
  //                       "id": "b8573396-d812-4ff7-8bea-b0dfc363f397",
  //                       "questionTitle": "Signature of Consenting Person",
  //                       "questionDescription": null,
  //                       "isShowQuestionDesc": false,
  //                       "qType": "Signature",
  //                       "inputLimit": 0,
  //                       "isRequired": true,
  //                       "questionAns": i?.signature,
  //                       "isShowDetail": false,
  //                       "details": null,
  //                       "termsAndConditions": null,
  //                       "isAttachBodyChart": false,
  //                       "bodyCharts": [],
  //                       "matrixColumnsArr": [
  //                         "Column 1",
  //                         "Column 2",
  //                         "Column 3"
  //                       ],
  //                       "matrixRowsArr": [
  //                         {
  //                           "id": 1,
  //                           "columns": [
  //                             false,
  //                             false,
  //                             false
  //                           ],
  //                           "name": null
  //                         }
  //                       ],
  //                       "signatureType": "Draw",
  //                       "signature": null,
  //                       "alignmentRdoOrChbx": "horizontal",
  //                       "alignmentRdoOrChbxClmns": 3,
  //                       "radioBtnContent": [
  //                         {
  //                           "id": "d688ee5d-aa2a-4f2d-ad99-f243fe9bf676",
  //                           "isAdd": true,
  //                           "value": null
  //                         },
  //                         {
  //                           "id": "b8c3c96b-676f-4a3f-9e07-b93982edca73",
  //                           "isAdd": true,
  //                           "value": null
  //                         },
  //                         {
  //                           "id": "d0332de9-a50b-4025-8f35-9e587fdeb1cb",
  //                           "isAdd": false,
  //                           "value": null
  //                         },
  //                         {
  //                           "id": "e6dfae4b-f1b2-4e8e-a6a8-afdac91de1a7",
  //                           "isAdd": false,
  //                           "value": "None"
  //                         },
  //                         {
  //                           "id": "a73271fd-ba3d-489d-946b-7a4e0c2e3222",
  //                           "isAdd": false,
  //                           "value": "Other"
  //                         }
  //                       ],
  //                       "checkBoxContent": [
  //                         {
  //                           "id": "8856cdd5-7bbc-46d8-b5ae-d58bf7a2441a",
  //                           "isAdd": true,
  //                           "value": null,
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "507e083a-031a-4021-9453-1d544a671279",
  //                           "isAdd": true,
  //                           "value": null,
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "3918b908-70c6-4a7b-b3b7-e6046edc8d1e",
  //                           "isAdd": false,
  //                           "value": null,
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "8c6c1db9-0cfc-41ae-94ea-9ba6b0d3cd40",
  //                           "isAdd": false,
  //                           "value": "None",
  //                           "valueAns": false
  //                         },
  //                         {
  //                           "id": "93724bd0-bf9a-41e2-8d31-852bbf4eee63",
  //                           "isAdd": false,
  //                           "value": "Other",
  //                           "valueAns": false
  //                         }
  //                       ],
  //                       "dropDownContent": [
  //                         {
  //                           "id": "4ea47d1a-c263-4c3f-b19c-48371e57c713",
  //                           "isAdd": true,
  //                           "value": null,
  //                           "subDropDownContent": []
  //                         }
  //                       ],
  //                       "questionTitleArabic": "\u062a\u0648\u0642\u064a\u0639 \u0627\u0644\u0634\u062e\u0635 \u0627\u0644\u0645\u0648\u0627\u0641\u0642"
  //                     }
  //                   ],
  //                   "sectionTitleArabic": "\u0634\u0647\u0627\u062f\u0629 \u0627\u0644\u062d\u0636\u0648\u0631"
  //                 }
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
  //               template_id: 75,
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
  //         // const currentStartDate = new Date(mBody.end_date.split('-').reverse().join('-'));
  //         // currentStartDate.setDate(currentStartDate.getDate() + 1);

  //         // const newEndDate = new Date(currentStartDate);

  //         // newEndDate.setDate(currentStartDate.getDate() + 5);

  //         setMBody({
  //           ...mBody,
  //           start_point:mBody.start_point + 1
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

      {/* <button onClick={() => navigate("/doctor-dashboard")} >doctor dashboard</button> */}
      {/* <Box sx={boxWrapper}> */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          paddingBottom: '1rem',
          paddingTop: '1rem',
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
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} lg={3} xl={2}>
          <AnalyticstotalInvoice dataObj={dashboardObj?.total_revenue} />
        </Grid>
        <Grid item xs={12} sm={6} lg={3} xl={2}>
          <AnalyticsWeeklySales dataObj={dashboardObj?.total_invoice} />
        </Grid>
        <Grid item xs={12} sm={6} lg={3} xl={2}>
          <AnalyticsNewUsers dataObj={dashboardObj?.total_receipt} />
        </Grid>
        <Grid item xs={12} sm={6} lg={3} xl={2}>
          <AnalyticsBugReports dataObj={dashboardObj?.total_speciality} />
        </Grid>
        <Grid item xs={12} sm={6} lg={3} xl={2}>
          <AnalyticsItemOrders dataObj={dashboardObj?.total_specialist} />
        </Grid>
        <Grid item xs={12} sm={6} lg={3} xl={2}>
          <AnalyticsTotalPayment dataObj={dashboardObj?.total_appointments} />
        </Grid>
        {loading ? (
          <Grid container spacing={2}>
            {[1]?.map((item) => (
              <Grid item xs={12} sm={6} md={4} lg={2} key={item}>
                <Skeleton
                  variant="rectangular"
                  height={400}
                  sx={{
                    borderRadius: '1rem',
                  }}
                />
              </Grid>
            ))}
          </Grid>
        ) : (
          <>
            <Grid item xs={12} md={12} lg={8}>
              <AnalyticsAppointmentBySpeciality dataList={dashboardObj} />
            </Grid>
          </>
        )}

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
      {/* {loading ? (
          <Grid container spacing={2}>
            {[1, 2, 3, 4, 5, 6]?.map((item) => (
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
          <></>
        )} */}
      {/* </Box> */}
      {/* </Container> */}
    </>
  );
};

export default DashboardMain;
