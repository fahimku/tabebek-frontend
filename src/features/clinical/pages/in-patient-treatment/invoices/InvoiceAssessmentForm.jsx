import PropTypes from 'prop-types';
// import { View, Text, Font, Image, StyleSheet } from '@react-pdf/renderer';
// import { pdfAbelFont, pdfTajawalFont } from 'src/fonts/fonts';
// import InvoiceCommonHeader from 'src/features/clinical/pages/in-patient-treatment/invoices/InvoiceCommonHeader';
// import { htmlToPdfComponents } from 'src/utils/formatString';
import TreatmentNoteInvoicePDF from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print/treatmentInvoicePDF';
import InvoiceCommonHeaderNew from './InvoiceCommonHeaderNew';
import {
  Box,
  Typography,
} from "@mui/material";
import DiagnosisPatientForm from 'src/features/clinical/pages/in-patient-treatment/components/clinical-forms/DiagnosisPatientForm';

import DynamicFieldPrint from '../../../../schedules/add-update-appt/appt-forms/appt-template-forms/PrintTemplate/DynamicFieldPrint';
// utils

// const styles = StyleSheet.create({
//   col3: { width: '33.33%' },
//   col4: { width: '25%' },
//   col8: { width: '100%' },
//   col6: { width: '50%' },
//   mb8: { marginBottom: 8 },
//   mb40: { marginBottom: 30 },
//   mtb3: { marginBottom: 2, marginTop: 2 },
//   headEng: {
//     color: '#354058',
//     fontSize: 20,
//     fontWeight: 700,
//   },
//   headArabic: {
//     color: '#8898B3',
//     fontSize: 12,
//     fontWeight: 600,
//   },
//   titleEng: {
//     color: '#354058',
//     fontSize: 12,
//     fontWeight: 600,
//   },
//   titleEng1: {
//     color: '#354058',
//     fontSize: 10,
//     fontWeight: 500,
//     lineHeight: 1,
//     marginBottom: 3,
//   },
//   titleArabic1: {
//     color: '#8898B3',
//     fontSize: 8,
//   },
//   subTitleArabic: {
//     color: '#354058',
//     fontSize: 9,
//     fontFamily: 'Tajawal',
//   },
//   subTitle: {
//     color: '#354058',
//     fontSize: 10,
//     fontFamily: 'Abel',
//   },
//   lowerTitle: {
//     color: '#354058',
//     fontSize: 10,
//     fontWeight: 500,
//     lineHeight: 1,
//   },
//   sectionTitle: {
//     width: '100%',
//     fontSize: 8,
//     marginBottom: 8,
//     padding: 5,
//     fontWeight: 700,
//     letterSpacing: 1.2,
//     textTransform: 'uppercase',
//     backgroundColor: 'gray',
//     color: '#fff',
//   },
//   overline: {
//     fontSize: 8,
//     marginBottom: 8,
//     fontWeight: 700,
//     letterSpacing: 1.2,
//     textTransform: 'uppercase',
//   },
//   h3: { fontSize: 16, fontWeight: 700 },
//   h4: { fontSize: 13, fontWeight: 700 },
//   body1: { fontSize: 10 },
//   subtitle2: { fontSize: 9, fontWeight: 700 },
//   descStyle: { fontSize: 7, fontWeight: 500 },
//   alignRight: { textAlign: 'right' },
//   alignCenter: { textAlign: 'center' },
//   page: {
//     paddingTop: 20,
//     paddingBottom: 30,
//     paddingHorizontal: 25,
//     fontSize: 9,
//     lineHeight: 1.6,
//     fontFamily: 'Tajawal',
//     backgroundColor: '#fff',
//     textTransform: 'capitalize',
//   },
//   footer: {
//     left: 0,
//     right: 0,
//     bottom: 0,
//     padding: 24,
//     margin: 'auto',
//     borderTopWidth: 1,
//     borderStyle: 'solid',
//     position: 'absolute',
//     borderColor: '#DFE3E8',
//   },
//   gridContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   table: { display: 'flex', width: 'auto', marginBottom: 10 },
//   tableHeader: {
//     backgroundColor: '#EBEAEA',
//     padding: 1,
//   },
//   tableBody: {},
//   tableRow: {
//     padding: '8px 0',
//     flexDirection: 'row',
//     borderBottomWidth: 1,
//     borderStyle: 'solid',
//     borderColor: '#DFE3E8',
//   },
//   tableInnerRow: {
//     flexDirection: 'row',
//     marginRight: '5px',
//   },
//   noBorder: { paddingTop: 8, paddingBottom: 0, borderBottomWidth: 0 },
//   tableCell_1: { width: '17%' },
//   tableCell_2: { width: '30%' },
//   tableCell_3: { width: '50%' },
//   tableCell_4: { width: '20%' },
//   tableCell_5: { width: '90%' },
//   tableCell_6: { width: '25%' },
//   tableBorder: {
//     borderTopWidth: '.3px',
//     borderBottomWidth: '.3px',
//     borderLeftWidth: '.3px',
//     borderRightWidth: '.3px',
//     padding: '5px',
//     borderColor: '#DFE3E8',
//   },
//   padding_r: {
//     paddingRight: 10,
//   },
//   checkboxStyle: {
//     marginRight: '5px',
//     marginTop: '2.5px',
//     width: '10px',
//     height: '10px',
//   },
//   pageNumber: {
//     position: 'absolute',
//     fontSize: 8,
//     bottom: 5,
//     right: 10,
//     textAlign: 'right',
//     color: '#354058',
//   },
//   createdBy: {
//     position: 'absolute',
//     fontSize: 8,
//     bottom: 5,
//     left: 10,
//     textAlign: 'left',
//     color: '#354058',
//   },
//   titleNA: {
//     color: '#69788f',
//     fontSize: 10,
//     fontWeight: 500,
//   },
//   bgTitle: { backgroundColor: '#d9d9d9', paddingTop: 10, marginBottom: 10, paddingLeft: 5 },
// });

// ----------------------------------------------------------------------

InvoiceAssessmentForm.propTypes = {
  invoice: PropTypes.object.isRequired,
};

export default function InvoiceAssessmentForm({
  invoice,
  data,
  isPrintAll,
  index,
  printedName,
  show_only_added_clinical_notes,
}) {
  const updatedData = data?.map((item) => {
    const obj = { ...item };
    // obj.content = JSON.parse(item.content);
    obj.content = item?.content || item?.content?.sections;
    return obj;
  });

  console.log(updatedData, "updatedData");

  const PrintView = (
    <>
      {updatedData && updatedData.length === 0 && !show_only_added_clinical_notes ? (
        <></>
      ) : (
        <>
          {/* Title Section */}
          <Box sx={{ mt: 2 }}>
            <Typography
              sx={{
                fontSize: 16,
                fontWeight: "bold",
                backgroundColor: "#d9d9d9",
                padding: "10px 5px",
              }}
            >
              {isPrintAll && `${index}-`} Assessment Forms
            </Typography>
          </Box>
          {/* {updatedData?.template_information?.attach_diagnosis && <DiagnosisPatientForm view={true} templateData={updatedData} />} */}
          {/* {updatedData?.template_information?.attach_diagnosis && <>Ahmed</>} */}
          {updatedData?.map((template) => (
            <>
              {/* {template?.template_information?.attach_diagnosis && <DiagnosisPatientForm view={true} templateData={template} />} */}
              <DynamicFieldPrint templateData={template} content={template?.content} isShowNotes={template?.template_information?.print_added_notes} />
            </>
          ))}
        </>
      )}
    </>
  )

  // const RenderQuestion = ({ questItem, qestIndex }) => {
  //   const showAns = questItem?.qType === 'Yes/No' ? (questItem?.questionAns ? 'Yes' : 'No') : questItem?.questionAns;
  //   return (
  //     <>
  //       <View style={styles.table}>
  //         <>
  //           {questItem?.questionAns && (
  //             <View style={styles.tableRow} key={questItem?.id}>
  //               <View style={styles.tableCell_2}>
  //                 <Text style={styles.subtitle2}>{questItem?.questionTitle || ''}</Text>
  //                 {questItem?.questionDescription && (
  //                   <Text style={styles.descStyle}>{questItem?.questionDescription || ''}</Text>
  //                 )}
  //               </View>

  //               <View style={styles.tableCell_3}>
  //                 <Text>{questItem?.qType === 'Long Text' ? htmlToPdfComponents(showAns) : showAns || ''}</Text>
  //               </View>
  //             </View>
  //           )}
  //           {questItem?.bodyCharts && questItem?.bodyCharts?.length > 0 && (
  //             <>
  //               <Text style={[styles.subtitle2, styles.mtb3]}>Body Charts</Text>
  //               <View style={[styles.tableRow, styles.noBorder, styles.mtb3]}>
  //                 <View style={{ flexDirection: 'row', justifyContent: 'flex-start', width: '100%' }}>
  //                   {questItem?.bodyCharts?.map((bItem) => (
  //                     <View style={{ margin: 1 }}>
  //                       <Image source={bItem} style={{ height: 150, width: 200 }} alt="chart" />
  //                     </View>
  //                   ))}
  //                 </View>
  //               </View>
  //             </>
  //           )}
  //         </>
  //       </View>
  //     </>
  //   );
  // };

  // const RenderSection = ({ secItem, sIndex }) => {
  //   const isFound = secItem?.questionsContent?.some((element) => element?.questionAns);
  //   return (
  //     <>
  //       <View key={secItem?.id}>
  //         {isFound && (
  //           <>
  //             <Text style={[styles.titleEng1, styles.mb8]}>{`${sIndex + 1}. ${secItem?.sectionTitle}` || '-----'}</Text>
  //             {secItem?.sectionDescription && <Text style={styles.descStyle}>{secItem?.sectionDescription || ''}</Text>}
  //           </>
  //         )}
  //         <View style={styles.table}>
  //           {secItem?.questionsContent?.map((questItem, qestIndex) => {
  //             return <RenderQuestion questItem={questItem} qestIndex={qestIndex} />;
  //           })}
  //         </View>
  //       </View>
  //     </>
  //   );
  // };

  // const PrintView = (
  //   <>
  //     <View style={{ marginTop: 10 }}>
  //       <Text style={[styles.titleEng, styles.bgTitle]}>{isPrintAll && `${index}-`} Assessment Forms</Text>
  //     </View>

  //     {data?.length > 0 ? (
  //       data?.map((item, mIndex) => {
  //         const notesSections = JSON.parse(item?.content || null);
  //         // console.log(notesSections, 'notesSections');
  //         return (
  //           <>
  //             <View style={[styles.mtb3]}>
  //               <Text style={styles.titleArabic1}>{`${item?.template_informaion?.name}`}</Text>
  //             </View>

  //             {notesSections?.sections?.map((secItem, sIndex) => {
  //               const isFound = secItem?.questionsContent?.some((element) => element?.questionAns);
  //               return (
  //                 <View key={secItem?.id}>
  //                   {isFound && (
  //                     <>
  //                       <Text style={[styles.titleEng1, styles.mb8]}>
  //                         {`${sIndex + 1}. ${secItem?.sectionTitle}` || '-----'}
  //                       </Text>
  //                       {secItem?.sectionDescription && (
  //                         <Text style={styles.descStyle}>{secItem?.sectionDescription || ''}</Text>
  //                       )}
  //                       {secItem?.questionsContent?.map((questItem, qestIndex) =>
  //                         questItem?.type === 'section' ? (
  //                           <RenderSection secItem={secItem} sIndex={sIndex} />
  //                         ) : (
  //                           <RenderQuestion questItem={questItem} qestIndex={qestIndex} />
  //                         )
  //                       )}
  //                     </>
  //                   )}
  //                 </View>
  //               );
  //             })}

  //             <View style={[styles.mtb3]}>
  //               <Text style={styles.titleEng1}>Body Charts</Text>
  //             </View>
  //             {item?.body_chart && item?.body_chart?.length > 0 ? (
  //               <>
  //                 <View style={[styles.tableRow, styles.noBorder, styles.mtb3]}>
  //                   <View style={{ flexDirection: 'row', justifyContent: 'flex-start', width: '100%' }}>
  //                     {item?.body_chart?.map((bItem) => (
  //                       <View style={{ margin: 1 }}>
  //                         <Image source={bItem?.chart} style={{ height: 150, width: 200 }} alt="chart" />
  //                       </View>
  //                     ))}
  //                   </View>
  //                 </View>
  //               </>
  //             ) : (
  //               <View style={{ marginLeft: 10 }}>
  //                 <Text style={[styles.titleNA]}>N/A</Text>
  //               </View>
  //             )}
  //           </>
  //         );
  //       })
  //     ) : (
  //       <View style={{ marginLeft: 10 }}>
  //         <Text style={[styles.titleNA]}>N/A</Text>
  //       </View>
  //     )}

  //     {/* page numbering */}
  //     <Text style={styles.createdBy} fixed>
  //       {`Printed By: ${printedName || ''}`}
  //     </Text>
  //     <Text
  //       style={styles.pageNumber}
  //       render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
  //       fixed
  //     />
  //   </>
  // );

  // const P1rintView = <TreatmentNoteInvoicePDF invoice={invoice} printedName={printedName} isVisitSummary={true} />;

  return isPrintAll ? (
    <>
      {PrintView}
      {/* {updatedData && updatedData.length === 0 && !show_only_added_clinical_notes ? (
        <></>
      ) : (
        <>
          <Box sx={{ mt: 2 }}>
            <Typography
              sx={{
                fontSize: 16,
                fontWeight: "bold",
                backgroundColor: "#d9d9d9",
                padding: "10px 5px",
              }}
            >
              {isPrintAll && `${index}-`} Assessment Forms
            </Typography>
          </Box>

          {updatedData && updatedData.length === 0 ? (
            <Box sx={{ ml: 2, mt: 2 }}>
              <Typography sx={{ color: '#69788f', fontSize: 14, fontWeight: 500 }}>N/A</Typography>
            </Box>
          ) : (
            updatedData?.map((v) => {
              return (
                <TreatmentNoteInvoicePDF
                  show_only_added_clinical_notes={show_only_added_clinical_notes}
                  key={v.id}
                  invoice={v}
                  printedName={printedName}
                  isVisitSummary={true}
                />
              );
            })
          )}
        </>
      )} */}
    </>
  ) : (
    <InvoiceCommonHeaderNew
      invoice={invoice}
      titleArab={'مذكرة ذاتية وموضوعية وتقييم وخطة'}
      titleEng={'Assessment Forms'}
      child={PrintView}
      // child={updatedData?.map((v) => (
      //   PrintView
      // <TreatmentNoteInvoicePDF
      //   show_only_added_clinical_notes={show_only_added_clinical_notes}
      //   key={v.id}
      //   invoice={v}
      //   printedName={printedName}
      //   isVisitSummary={true}
      // />
      // ))}
      printedName={printedName}
    />
  );
}

// Font.register({
//   family: 'Abel',
//   src: pdfAbelFont,
// });

// // Register Font
// Font.register({
//   family: 'Tajawal',
//   src: pdfTajawalFont,
// });
