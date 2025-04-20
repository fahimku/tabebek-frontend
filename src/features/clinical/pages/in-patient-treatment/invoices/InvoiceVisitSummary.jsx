import React from 'react';
import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { currencyFormate, getDateFormate, getToday } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { fNumber } from 'src/utils/formatNumber';
import InvoiceCommonHeader from './InvoiceCommonHeader';
import VitalSignsPrint from './InvoiceVitalSigns';
import InvoiceAllergies from './InvoiceAllergies';
import InvoiceMedicalHistory from './InvoiceMedicalHistory';
import InvoiceCCHPI from './InvoiceCCHPI';
import InvoiceInvestigation from './InvoiceInvestigation';
import InvoiceDiagnosis from './InvoiceDiagnosis';
import InvoiceSoapNotes from './InvoiceSoapNotes';
import { useSelector } from 'react-redux';
import InvoiceNotes from './InvoiceNotes';
import InvoiceComments from './InvoiceComments';
import InvoiceAssessmentForm from './InvoiceAssessmentForm';
import InvoiceCommonHeaderNew from './InvoiceCommonHeaderNew';
// utils

const styles = StyleSheet.create({
  col3: { width: '33%' },
  col4: { width: '25%' },
  col8: { width: '100%' },
  col6: { width: '50%' },
  mb8: { marginBottom: 8 },
  mb40: { marginBottom: 30 },
  mtb3: { marginBottom: 2, marginTop: 2 },
  headEng: {
    color: '#354058',
    fontSize: 20,
    fontWeight: 700,
  },
  headArabic: {
    color: '#354058',
    fontSize: 12,
    fontWeight: 600,
  },
  titleEng: {
    color: '#354058',
    fontSize: 12,
    fontWeight: 600,
  },
  titleEng1: {
    color: '#354058',
    fontSize: 10,
    fontWeight: 500,
    lineHeight: 1,
    marginBottom: 3,
  },
  titleArabic1: {
    color: '#69788f',
    fontSize: 8,
  },
  subTitle: {
    color: '#354058',
    fontSize: 10,
    fontFamily: 'Abel',
  },
  lowerTitle: {
    color: '#354058',
    fontSize: 10,
    fontWeight: 500,
    lineHeight: 1,
  },
  sectionTitle: {
    width: '100%',
    fontSize: 8,
    marginBottom: 8,
    padding: 5,
    fontWeight: 700,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    backgroundColor: 'gray',
    color: '#fff',
  },
  overline: {
    fontSize: 8,
    marginBottom: 8,
    fontWeight: 700,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  h3: { fontSize: 16, fontWeight: 700 },
  h4: { fontSize: 13, fontWeight: 700 },
  body1: { fontSize: 10 },
  subtitle2: { fontSize: 9, fontWeight: 700 },
  alignRight: { textAlign: 'right' },
  alignCenter: { textAlign: 'center' },
  page: {
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 25,
    fontSize: 9,
    lineHeight: 1.6,
    fontFamily: 'Tajawal',
    backgroundColor: '#fff',
    textTransform: 'capitalize',
  },
  footer: {
    left: 0,
    right: 0,
    bottom: 0,
    padding: 24,
    margin: 'auto',
    borderTopWidth: 1,
    borderStyle: 'solid',
    position: 'absolute',
    borderColor: '#DFE3E8',
  },
  gridContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  table: { display: 'flex', width: 'auto', marginBottom: 10 },
  tableHeader: {
    backgroundColor: '#EBEAEA',
    padding: 1,
  },
  tableBody: {},
  tableRow: {
    flexDirection: 'row',
  },
  tableRow1: {
    padding: '1px 0',
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderStyle: 'solid',
    borderColor: '#DFE3E8',
  },
  tableInnerRow: {
    flexDirection: 'row',
    marginRight: '5px',
  },
  noBorder: { paddingTop: 8, paddingBottom: 0, borderBottomWidth: 0 },
  tableCell_1: { width: '40%' },
  tableCell_2: { width: '30%' },
  tableCell_3: { width: '50%' },
  tableCell_4: { width: '20%' },
  tableCell_5: { width: '90%' },
  tableCell_6: { width: '25%' },
  tableBorder: {
    borderTopWidth: '.3px',
    borderBottomWidth: '.3px',
    borderLeftWidth: '.3px',
    borderRightWidth: '.3px',
    padding: '5px',
    borderColor: '#DFE3E8',
  },
  padding_r: {
    paddingRight: 10,
  },
  checkboxStyle: {
    marginRight: '5px',
    marginTop: '2.5px',
    width: '10px',
    height: '10px',
  },
  pageNumber: {
    position: 'absolute',
    fontSize: 8,
    bottom: 5,
    right: 10,
    textAlign: 'right',
    color: '#354058',
  },
  createdBy: {
    position: 'absolute',
    fontSize: 8,
    bottom: 5,
    left: 10,
    textAlign: 'left',
    color: '#354058',
  },
  bgTitle: { backgroundColor: '#d9d9d9', paddingTop: 10 },
});

// ----------------------------------------------------------------------

export default function InvoiceVisitSummary({
  show_only_added_clinical_notes,
  invoice,
  printData,
  servicesData,
  roleHasPermissionList,
  printedName,
}) {
  const {
    clinical_vital_signs_module,
    clinical_allergies_module,
    clinical_medical_history_module,
    clinical_cchpi_module,
    clinical_investigation_module,
    clinical_prescription_medicine_module,
    clinical_final_diagnosis_module,
    clinical_treatment_forms_module,
    clinical_soap_notes,
    clinical_notes,
    clinical_medicines,
    clinical_documents,
    clinical_comments,
    clinical_consent_forms,
  } = roleHasPermissionList;

  console.log(printData, 'printData');

  const arrCmpnt = [
    {
      component: (
        <InvoiceInvestigation
          invoice={invoice}
          show_only_added_clinical_notes={show_only_added_clinical_notes}
          SingleAptClinicObj={invoice}
          isPrintAll={true}
          tableData={[...(servicesData?.approved_services || []), ...(servicesData?.draft_services || [])]}
          printedName={printedName}
        />
      ),
      hasAccess: clinical_investigation_module.view,
    },
    {
      component: (
        <VitalSignsPrint
          invoice={invoice}
          show_only_added_clinical_notes={show_only_added_clinical_notes}
          tableData={printData?.vital_sign}
          isPrintAll={true}
          printedName={printedName}
        />
      ),
      hasAccess: clinical_vital_signs_module.view,
    },
    {
      component: (
        <InvoiceAllergies
          numTitl={'2'}
          invoice={invoice}
          show_only_added_clinical_notes={show_only_added_clinical_notes}
          tableData={printData?.allergies}
          isPrintAll={true}
          printedName={printedName}
        />
      ),
      hasAccess: clinical_allergies_module.view,
    },
    {
      component: (
        <InvoiceMedicalHistory
          invoice={invoice}
          show_only_added_clinical_notes={show_only_added_clinical_notes}
          data={{
            // past_medical_history: printData?.medical_history?.past_medical_history?.title,
            // past_surgical_history: printData?.medical_history?.past_surgical_history?.title,
            // birth_history: printData?.medical_history?.birth_history?.title,
            // vaccination_history: printData?.medical_history?.vaccination_history?.title,
            // past_dental_history: printData?.medical_history?.past_dental_history?.title,

            diagnosis_medical_history: printData?.medical_history?.diagnosis_medical_history?.title,
            chief_complaint_medical_history: printData?.medical_history?.chief_complaint_medical_history?.title,
            patient_history_medical_history: printData?.medical_history?.patient_history_medical_history?.title,
            patient_illness_medical_history: printData?.medical_history?.patient_illness_medical_history?.title,
            physical_examination_medical_history:
              printData?.medical_history?.physical_examination_medical_history?.title,
            treatment_plan_medical_history: printData?.medical_history?.treatment_plan_medical_history?.title,
          }}
          isPrintAll={true}
          printedName={printedName}
        />
      ),
      hasAccess: clinical_medical_history_module.view,
    },
    {
      component: (
        <InvoiceCCHPI
          invoice={invoice}
          show_only_added_clinical_notes={show_only_added_clinical_notes}
          isPrintAll={true}
          {...{
            hpi_remarks: printData?.hpi_remarks,
            present_illness: printData?.body_site_present_illness?.present_illness,
            body_sites: printData?.body_site_present_illness?.body_sites,
            provisional_diagnosis: printData?.provisional_diagnosis,
            provisional_diagnosis: printData?.provisional_diagnosis,
            chief_complaints: printData?.presenting_complaint,
          }}
          printedName={printedName}
        />
      ),
      hasAccess: clinical_cchpi_module.view,
    },
    {
      component: (
        <InvoiceDiagnosis
          invoice={invoice}
          show_only_added_clinical_notes={show_only_added_clinical_notes}
          tableData={printData?.final_diagnosis}
          isPrintAll={true}
          printedName={printedName}
        />
      ),
      hasAccess: clinical_final_diagnosis_module.view,
    },
    {
      component: (
        <InvoiceAssessmentForm
          invoice={invoice}
          show_only_added_clinical_notes={show_only_added_clinical_notes}
          data={printData?.template_form || []}
          isPrintAll={true}
          printedName={printedName}
        />
      ),
      hasAccess: clinical_treatment_forms_module?.view,
    },
    {
      component: (
        <InvoiceSoapNotes
          invoice={invoice}
          show_only_added_clinical_notes={show_only_added_clinical_notes}
          data={{
            assessment_soap: printData?.soap_note?.assessment_soap?.title,
            objective_soap: printData?.soap_note?.objective_soap?.title,
            plan_soap: printData?.soap_note?.plan_soap?.title,
            subjective_soap: printData?.soap_note?.subjective_soap?.title,
          }}
          isPrintAll={true}
          printedName={printedName}
        />
      ),
      hasAccess: clinical_soap_notes.view,
    },
    {
      component: (
        <InvoiceNotes
          invoice={invoice}
          show_only_added_clinical_notes={show_only_added_clinical_notes}
          data={printData?.clinic_comment && printData?.clinic_comment.length > 0 && printData?.clinic_comment[0]}
          isPrintAll={true}
          printedName={printedName}
        />
      ),
      hasAccess: clinical_notes.view,
    },
    // {
    //   component: (
    //     <InvoiceComments
    //       invoice={invoice}
    //       show_only_added_clinical_notes={show_only_added_clinical_notes}
    //       data={printData?.comments || []}
    //       isPrintAll={true}
    //       printedName={printedName}
    //     />
    //   ),
    //   hasAccess: clinical_comments.view,
    // },
  ];

  return (
    <InvoiceCommonHeaderNew
      invoice={invoice}
      show_only_added_clinical_notes={show_only_added_clinical_notes}
      titleArab={''}
      titleEng={'Clinical Notes'}
      child={
        <>
          {arrCmpnt.map(({ component, hasAccess }, index) =>
            hasAccess ? React.cloneElement(component, { key: index, index: index + 1 }) : <React.Fragment key={index} />
          )}
        </>
      }
      printData={printData}
      printedName={printedName}
    />
  );
}

InvoiceVisitSummary.propTypes = {
  invoice: PropTypes.object.isRequired,
};

Font.register({
  family: 'Abel',
  src: pdfAbelFont,
});

// Register Font
Font.register({
  family: 'Tajawal',
  src: pdfTajawalMediumFont,
});
{
  /* <Image source={invoice?.barcode} style={{ height: 100 }} /> */
}

{
  /* <View
          style={[
            styles.tableCell_5,
            {
              borderBottom: '1px solid #DFE3E8',
              paddingBottom: 5,
            },
          ]}
        >
          <Text style={styles.titleEng1}>
            <Text style={styles.subTitle}>Invoice Created By: </Text>
            {invoice?.created_by}
          </Text>
        </View> */
}
