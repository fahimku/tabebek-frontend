import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { currencyFormate, getDateFormate, getToday } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { fNumber } from 'src/utils/formatNumber';
import InvoiceCommonHeader from './InvoiceCommonHeader';
import InvoiceCommonHeaderNew from './InvoiceCommonHeaderNew';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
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
//   titleNA: {
//     color: '#69788f',
//     fontSize: 10,
//     fontWeight: 500,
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
// });

// ----------------------------------------------------------------------

export default function InvoiceAllergies({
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
                fontWeight: "bold",
                backgroundColor: "#d9d9d9",
                padding: "10px 5px",
              }}
            >
              {isPrintAll && `${index}-`} Allergies / <span style={{ color: "#69788f" }}>تاريخ</span>
            </Typography>
          </Box>

          {/* Empty Data Message */}
          {tableData && tableData.length === 0 ? (
            <Box sx={{ ml: 2, mt: 2 }}>
              <Typography sx={{ color: "#69788f", fontSize: 14, fontWeight: 500 }}>N/A</Typography>
            </Box>
          ) : (
            <TableContainer component={Paper} sx={{ mt: 2, boxShadow: 1 }}>
              <Table>
                {/* Table Header */}
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#EBEAEA" }}>
                    <TableCell sx={{ fontWeight: "bold" }}>SN <br /><span style={{ color: '#69788f', fontSize: "13px", fontWeight: 'normal' }}>وصف</span></TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Allergy Type <br /><span style={{ color: '#69788f', fontSize: "13px", fontWeight: 'normal' }}>وصف</span></TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Allergy <br /><span style={{ color: '#69788f', fontSize: "13px", fontWeight: 'normal' }}>وصف</span></TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Reaction <br /><span style={{ color: '#69788f', fontSize: "13px", fontWeight: 'normal' }}>وصف</span></TableCell>
                  </TableRow>
                </TableHead>

                {/* Table Body */}
                <TableBody>
                  {tableData.map((item, i) => (
                    <TableRow key={i}>
                      <TableCell>{i + 1}</TableCell>
                      <TableCell>{item?.allergy_type || "-"}</TableCell>
                      <TableCell>{item?.allergen || "-"}</TableCell>
                      <TableCell>{item?.reaction || "-"}</TableCell>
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
  //     {tableData && tableData?.length === 0 && !show_only_added_clinical_notes ? (
  //       <></>
  //     ) : (
  //       <>
  //         <View style={{ marginTop: 10 }}>
  //           <Text style={[styles.titleEng, { backgroundColor: '#d9d9d9', paddingTop: 10, paddingLeft: 5 }]}>
  //             {isPrintAll && `${index}-`} Allergies/ <Text style={styles.titleArabic1}>تاريخ </Text>
  //           </Text>
  //         </View>
  //         {tableData && tableData?.length === 0 ? (
  //           <View style={{ marginLeft: 10, marginTop: 10 }}>
  //             <Text style={[styles.titleNA]}>N/A</Text>
  //           </View>
  //         ) : (
  //           <View style={styles.table}>
  //             <View style={styles.tableHeader}>
  //               <View style={styles.tableRow}>
  //                 <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                   <Text style={styles.subtitle2}>SN</Text>
  //                   <Text style={styles.titleArabic1}> وصف </Text>
  //                 </View>
  //                 <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                   <Text style={styles.subtitle2}>Allergy Type</Text>
  //                   <Text style={styles.titleArabic1}> وصف </Text>
  //                 </View>
  //                 <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                   <Text style={styles.subtitle2}>Allergy</Text>
  //                   <Text style={styles.titleArabic1}> وصف </Text>
  //                 </View>
  //                 <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                   <Text style={styles.subtitle2}>Reaction</Text>
  //                   <Text style={styles.titleArabic1}> وصف </Text>
  //                 </View>
  //               </View>
  //             </View>
  //             <View style={styles.tableBody}>
  //               {tableData.length > 0 &&
  //                 tableData?.map((item, i) => (
  //                   <View style={styles.tableRow}>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>{i + 1}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>{item?.allergy_type || '-'}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>{item?.allergen || '-'}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>{item?.reaction || '-'}</Text>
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
      titleEng={'Allergies'}
      child={PrintView}
      printedName={printedName}
    />
  );
}

InvoiceAllergies.propTypes = {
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
