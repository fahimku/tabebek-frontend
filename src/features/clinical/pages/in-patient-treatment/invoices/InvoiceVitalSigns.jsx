import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { currencyFormate, getDateFormate, getToday } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { fNumber } from 'src/utils/formatNumber';
import InvoiceCommonHeader from './InvoiceCommonHeader';
import InvoiceCommonHeaderNew from './InvoiceCommonHeaderNew';
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

// utils

// const styles = StyleSheet.create({
//   col3: { width: '33%' },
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
//     color: '#354058',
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
//     color: '#69788f',
//     fontSize: 8,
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
//     flexDirection: 'row',
//   },
//   tableRow1: {
//     padding: '1px 0',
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
//   tableCell_1: { width: '40%' },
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
//   bgTitle: { backgroundColor: '#d9d9d9', paddingTop: 10, paddingLeft: 5 },
// });

// ----------------------------------------------------------------------

export default function VitalSignsPrint({
  invoice,
  tableData,
  isPrintAll,
  index,
  printedName,
  show_only_added_clinical_notes,
}) {

  const PrintView = (
    <>
    {tableData && tableData.length === 0 && !show_only_added_clinical_notes ? (
      <></>
    ) : (
      <>
        {/* Title Section */}
        <Box sx={{ mt: 2 }}>
          <Typography
            sx={{
              fontSize: 16,
              fontWeight: 'bold',
              backgroundColor: '#f0f0f0',
              padding: '5px',
            }}
          >
            {isPrintAll && `${index}-`} Vital Signs / <span style={{ color: '#69788f' }}>العلامات الحيوية</span>
          </Typography>
        </Box>

        {/* Empty Data Message */}
        {tableData && tableData.length === 0 ? (
          <Box sx={{ ml: 2, mt: 2 }}>
            <Typography sx={{ color: '#69788f', fontSize: 14, fontWeight: 500 }}>N/A</Typography>
          </Box>
        ) : (
          <TableContainer component={Paper} sx={{ mt: 2, boxShadow: 1 }}>
            <Table>
              {/* Table Header */}
              <TableHead>
                <TableRow sx={{ backgroundColor: '#EBEAEA' }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>AVPU <br /><span style={{ color: '#69788f', fontSize: "13px", fontWeight: 'normal' }}>الرمز</span></TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Blood Group <br /><span style={{ color: '#69788f', fontSize: "13px", fontWeight: 'normal' }}>وصف الخدمات</span></TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Blood Sugar <br /><span style={{ color: '#69788f', fontSize: "13px", fontWeight: 'normal' }}>وصف الخدمات</span></TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>BMI <br /><span style={{ color: '#69788f', fontSize: "13px", fontWeight: 'normal' }}>وصف</span></TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>BP Diastolic <br /><span style={{ color: '#69788f', fontSize: "13px", fontWeight: 'normal' }}>وصف</span></TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>BP Systolic <br /><span style={{ color: '#69788f', fontSize: "13px", fontWeight: 'normal' }}>وصف</span></TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>EMI Status <br /><span style={{ color: '#69788f', fontSize: "13px", fontWeight: 'normal' }}>وصف</span></TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Heart Rate <br /><span style={{ color: '#69788f', fontSize: "13px", fontWeight: 'normal' }}>وصف</span></TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Pulse <br /><span style={{ color: '#69788f', fontSize: "13px", fontWeight: 'normal' }}>وصف</span></TableCell>
                </TableRow>
              </TableHead>

              {/* Table Body */}
              <TableBody>
                {tableData.map((item, i) => (
                  <TableRow key={i}>
                    <TableCell>{item?.avpu || '-'}</TableCell>
                    <TableCell>{item?.blood_group || '-'}</TableCell>
                    <TableCell>{item?.blood_sugar || '-'}</TableCell>
                    <TableCell>{item?.bmi || '-'}</TableCell>
                    <TableCell>{item?.bp_diastolic || '-'}</TableCell>
                    <TableCell>{item?.bp_systollc || '-'}</TableCell>
                    <TableCell>{item?.emi_status || '-'}</TableCell>
                    <TableCell>{item?.heart_rate || '-'}</TableCell>
                    <TableCell>{item?.pulse || '-'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </>
    )}
  </>
  );
  // const PrintView = (
  //   <>
  //     {tableData && tableData.length === 0 && !show_only_added_clinical_notes ? (
  //       <></>
  //     ) : (
  //       <>
  //         <View style={{ marginTop: 10 }}>
  //           <Text style={[styles.titleEng, styles.bgTitle]}>
  //             {isPrintAll && `${index}-`} Vital Signs/ <Text style={styles.titleArabic1}>العلامات الحيوية </Text>
  //           </Text>
  //         </View>

  //         {tableData && tableData.length === 0 ? (
  //           <View style={{ marginLeft: 10, marginTop: 10 }}>
  //             <Text style={[styles.titleNA]}>N/A</Text>
  //           </View>
  //         ) : (
  //           <View style={styles.table}>
  //             <View style={styles.tableHeader}>
  //               <View style={styles.tableRow}>
  //                 <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                   <Text style={styles.subtitle2}>AVPU</Text>
  //                   <Text style={styles.titleArabic1}>الرمز</Text>
  //                 </View>
  //                 <View style={[styles.tableCell_3, styles.tableBorder]}>
  //                   <Text style={styles.subtitle2}>Blo. Group</Text>
  //                   <Text style={styles.titleArabic1}> وصف الخدمات</Text>
  //                 </View>
  //                 <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                   <Text style={styles.subtitle2}>Blo. Sugar</Text>
  //                   <Text style={styles.titleArabic1}> وصف الخدمات</Text>
  //                 </View>
  //                 <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                   <Text style={styles.subtitle2}>BMI</Text>
  //                   <Text style={styles.titleArabic1}> وصف </Text>
  //                 </View>
  //                 <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                   <Text style={styles.subtitle2}>BP Diastolic</Text>
  //                   <Text style={styles.titleArabic1}> وصف </Text>
  //                 </View>
  //                 <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                   <Text style={styles.subtitle2}>BP Systolic</Text>
  //                   <Text style={styles.titleArabic1}> وصف </Text>
  //                 </View>
  //                 <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                   <Text style={styles.subtitle2}>EMI Status</Text>
  //                   <Text style={styles.titleArabic1}> وصف </Text>
  //                 </View>
  //                 <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                   <Text style={styles.subtitle2}>Heart Rate</Text>
  //                   <Text style={styles.titleArabic1}> وصف </Text>
  //                 </View>
  //                 <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                   <Text style={styles.subtitle2}>Pluse</Text>
  //                   <Text style={styles.titleArabic1}> وصف </Text>
  //                 </View>
  //               </View>
  //             </View>
  //             <View style={styles.tableBody}>
  //               {tableData.length > 0 &&
  //                 tableData?.map((item) => (
  //                   <View style={styles.tableRow}>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>{item?.avpu}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_3, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>{item?.blood_group}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>{item?.blood_sugar}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>{item?.bmi}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>{item?.bp_diastolic}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>{item?.bp_systollc}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>{item?.emi_status}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>{item?.heart_rate}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>{item?.pulse}</Text>
  //                     </View>
  //                   </View>
  //                 ))}
  //             </View>
  //           </View>
  //         )}
  //       </>
  //     )}
  //   </>
  // );
  return isPrintAll ? (
    PrintView
  ) : (
    <InvoiceCommonHeaderNew
      invoice={invoice}
      titleArab={''}
      titleEng={'Current Vitals'}
      child={<>{PrintView}</>}
      printedName={printedName}
    />
  );
}

VitalSignsPrint.propTypes = {
  invoice: PropTypes.object.isRequired,
};

// Font.register({
//   family: 'Abel',
//   src: pdfAbelFont,
// });

// // Register Font
// Font.register({
//   family: 'Tajawal',
//   src: pdfTajawalMediumFont,
// });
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
