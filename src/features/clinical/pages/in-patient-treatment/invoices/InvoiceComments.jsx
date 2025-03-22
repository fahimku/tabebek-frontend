import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { currencyFormate, getDateFormate, getToday } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { fNumber } from 'src/utils/formatNumber';
import InvoiceCommonHeader from './InvoiceCommonHeader';
import moment from 'moment';
import InvoiceCommonHeaderNew from './InvoiceCommonHeaderNew';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell
} from '@mui/material';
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
//   bgTitle: { backgroundColor: '#d9d9d9', paddingTop: 10, marginBottom: 10, paddingLeft: 5 },
// });

// ----------------------------------------------------------------------

export default function InvoiceComments({
  invoice,
  data,
  isPrintAll,
  index,
  printedName,
  show_only_added_clinical_notes,
}) {

  // const PrintView = (
  //   <>
  //     {data?.length === 0 && !show_only_added_clinical_notes ? (
  //       <></>
  //     ) : (
  //       <>
  //         <View style={{ marginTop: 10 }}>
  //           <Text style={[styles.titleEng, styles.bgTitle]}>{isPrintAll && `${index}-`} Comments</Text>
  //         </View>
  //         {data.length > 0 ? (
  //           <>
  //             <View style={styles.tableHeader}>
  //               <View style={styles.tableRow}>
  //                 <View style={[styles.tableCell_3, styles.tableBorder]}>
  //                   <Text style={styles.subtitle2}>comment </Text>
  //                   <Text style={styles.titleArabic1}> التاريخ</Text>
  //                 </View>
  //                 <View style={[styles.tableCell_1, styles.tableBorder]}>
  //                   <Text style={styles.subtitle2}>Created at</Text>
  //                   <Text style={styles.titleArabic1}>معرف الموعد</Text>
  //                 </View>
  //                 <View style={[styles.tableCell_2, styles.tableBorder]}>
  //                   <Text style={styles.subtitle2}>Created by</Text>
  //                   <Text style={styles.titleArabic1}> نوع الخدمة</Text>
  //                 </View>
  //               </View>
  //             </View>
  //             <View style={styles.tableBody}>
  //               {data.map(({ comment, create_date, created_information }) => {
  //                 return (
  //                   <View style={[styles.tableRow]}>
  //                     <View style={[styles.tableCell_3, styles.tableBorder]}>
  //                       <Text style={styles.titleArabic1}>{comment}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_1, styles.tableBorder]}>
  //                       <Text style={styles.titleArabic1}>{moment(create_date).format('DD-MM-YYYY')}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_2, styles.tableBorder]}>
  //                       <Text style={styles.titleArabic1}>{created_information?.name}</Text>
  //                     </View>
  //                   </View>
  //                 );
  //               })}
  //             </View>
  //           </>
  //         ) : (
  //           <View style={{ marginLeft: 10 }}>
  //             <Text style={[styles.titleNA]}>N/A</Text>
  //           </View>
  //         )}

  //         {/* <View style={[styles.mtb3]}>
  //       <Text style={styles.titleEng1}>
  //         Subjective / <Text style={styles.titleArabic1}>ملاحظة ذاتية</Text>
  //       </Text>
  //       {data?.subjective_soap ? (
  //         <View style={{ border: '1px dashed #cccccc !important', padding: 10, marginBottom: 10, minHeight: '20rem' }}>
  //           <Text style={[styles.titleArabic1]}>{data?.subjective_soap}</Text>
  //         </View>
  //       ) : (
  //         <View style={{ marginLeft: 10 }}>
  //           <Text style={[styles.titleNA]}>N/A</Text>
  //         </View>
  //       )}
  //     </View> */}
  //       </>
  //     )}
  //   </>
  // );

  const PrintView = (
  <>
  {data?.length === 0 && !show_only_added_clinical_notes ? (
      <></>
    ) : (
    <Box mt={2}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5', p: 1 }}>
        {isPrintAll && `${index}-`} Comments
      </Typography>

      {data.length > 0 ? (
        <Paper variant="outlined" sx={{ mt: 2 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ width: '50%' }}>
                  <Typography variant="body2" fontWeight="bold">Comment</Typography>
                  <Typography variant="caption">التاريخ</Typography>
                </TableCell>
                <TableCell sx={{ width: '25%' }}>
                  <Typography variant="body2" fontWeight="bold">Created at</Typography>
                  <Typography variant="caption">معرف الموعد</Typography>
                </TableCell>
                <TableCell sx={{ width: '25%' }}>
                  <Typography variant="body2" fontWeight="bold">Created by</Typography>
                  <Typography variant="caption">نوع الخدمة</Typography>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map(({ comment, create_date, created_information }, idx) => (
                <TableRow key={idx}>
                  <TableCell>
                    <Typography variant="body2">{comment || '-'}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {create_date ? moment(create_date).format('DD-MM-YYYY') : '-'}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {created_information?.name || '-'}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      ) : (
        <Typography variant="body2" color="text.secondary" sx={{ ml: 2, mt: 1 }}>
          N/A
        </Typography>
      )}
    </Box>
  )}
  </>
  );
  return isPrintAll ? (
    PrintView
  ) : (
    <InvoiceCommonHeaderNew
      invoice={invoice}
      titleArab={'مذكرة ذاتية وموضوعية وتقييم وخطة'}
      titleEng={'Comments'}
      child={PrintView}
      printedName={printedName}
    />
  );
}

InvoiceComments.propTypes = {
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
