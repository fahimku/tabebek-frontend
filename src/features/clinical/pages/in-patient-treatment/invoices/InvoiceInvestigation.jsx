import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { currencyFormate, getDateFormate, getDiscountAmount, getGrossAmount, getToday } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { fNumber } from 'src/utils/formatNumber';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import InvoiceCommonHeader from './InvoiceCommonHeader';
import InvoiceCommonHeaderNew from './InvoiceCommonHeaderNew';
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper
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
//   bgTitle: { backgroundColor: '#d9d9d9', paddingTop: 10, paddingLeft: 5 },
// });

// ----------------------------------------------------------------------

export default function InvoiceInvestigation({
  invoice,
  tableData,
  SingleAptClinicObj,
  index,
  isPrintAll,
  printedName,
  show_only_added_clinical_notes,
}) {
  const [displayData, setDisplayData] = useState([]);

  const handleServiceNetAmt = (row, nQty, c_id) => {
    var taxCountryId = row?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
    var sGrossAmt = getGrossAmount(nQty, row?.price);
    var sDiscAmt = getDiscountAmount(row?.discount, nQty, row?.price);
    var sNetBeforeVat = sGrossAmt - sDiscAmt;
    var sVatAmt = (sNetBeforeVat / 100) * row?.tax_information?.precentage;
    var sVatExmpt = taxCountryId ? sVatAmt : 0;
    var sNetAmt = sNetBeforeVat + sVatAmt - sVatExmpt;
    return sNetAmt;
  };

  useEffect(() => {
    const servicesArr = tableData;
    const newArrSer = [];
    servicesArr?.map((val) => {
      if (val?.services && val?.services.length > 0) {
        if (val?.status !== 'Approved') {
          val?.services?.map((itm) => {
            const nQty = itm?.quantity * val?.quantity;
            newArrSer.push({
              isService: false,
              deleteRowID: val.id,
              ...itm,
              net_amount: handleServiceNetAmt(itm, nQty, SingleAptClinicObj?.country_id),
              quantity: nQty,
              flag: 'SER',
            });
          });
        } else {
          newArrSer.push({
            ...val,
            isService: false,
            deleteRowID: val.id,
          });
        }
      } else {
        newArrSer.push({ deleteRowID: val.id, isService: true, ...val, flag: 'PKG' });
      }
    });
    setDisplayData(newArrSer);
  }, [tableData]);

  const handleNetAmount = (row) => {
    if (row?.type === 'Service') {
      var nQty = row?.quantity;
      return handleServiceNetAmt(row, nQty, SingleAptClinicObj?.country_id);
    } else {
      var newNetAmt = 0;
      row?.services?.forEach((i) => {
        var nQty = row?.quantity * i?.quantity;
        newNetAmt += handleServiceNetAmt(i, nQty, SingleAptClinicObj?.country_id);
      });
      return newNetAmt;
    }
  };

  const PrintView = (
    <>
    {displayData && displayData.length === 0 && !show_only_added_clinical_notes ? (
        <></>
      ) : (
    <Box mt={2}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', backgroundColor: '#f5f5f5', p: 1 }}>
        {isPrintAll && `${index}-`} Investigations /{' '}
        <span style={{ fontFamily: 'Arial', fontWeight: 'normal' }}>تاريخ</span>
      </Typography>

      {displayData.length === 0 ? (
        <Box ml={2} mt={2}>
          <Typography variant="subtitle1" color="textSecondary">N/A</Typography>
        </Box>
      ) : (
        <Box mt={2}>
          <Paper variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  {['Code', 'Description', 'Order Qty', 'Consumed Qty', 'Delivery Qty', 'Net Amount', 'Status'].map((head) => (
                    <TableCell key={head}>
                      <Typography variant="body2" fontWeight="bold">{head}</Typography>
                      <Typography variant="caption">وصف</Typography>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {displayData.map((item, idx) => (
                  <TableRow key={idx}>
                    <TableCell>{item?.code || '-'}</TableCell>
                    <TableCell>{item?.english_description || '-'}</TableCell>
                    <TableCell>{Math.round(item?.quantity) || '-'}</TableCell>
                    <TableCell>{item?.delivery_note_quantity || '-'}</TableCell>
                    <TableCell>{item?.status !== 'Approved' ? '-' : item?.deliverd_quantities}</TableCell>
                    <TableCell>{item?.isService ? handleNetAmount(item) : item?.net_amount}</TableCell>
                    <TableCell>
                    {item?.status !== 'Approved'
                      ? 'Draft'
                      : item?.deliverd_quantities > 0
                        ? 'Completed'
                        : Number(item?.quantity) === Number(item?.delivery_note_quantity)
                          ? 'Completed'
                          : 'Pending'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Box>
      )}
    </Box>
      )}
    </>
  );

  // const PrintView = (
  //   <>
  //     {displayData && displayData.length === 0 && !show_only_added_clinical_notes ? (
  //       <></>
  //     ) : (
  //       <>
  //         <View style={{ marginTop: 10 }}>
  //           <Text style={[styles.titleEng, styles.bgTitle]}>
  //             {isPrintAll && `${index}-`} Investigations / <Text style={styles.titleArabic1}>تاريخ </Text>
  //           </Text>
  //         </View>

  //         {displayData && displayData.length === 0 ? (
  //           <View style={{ marginLeft: 10, marginTop: 10 }}>
  //             <Text style={[styles.titleNA]}>N/A</Text>
  //           </View>
  //         ) : (
  //           <View style={{ paddingTop: 10 }}>
  //             <View style={styles.table}>
  //               <View style={styles.tableHeader}>
  //                 <View style={styles.tableRow}>
  //                   <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                     <Text style={styles.subtitle2}>Code</Text>
  //                     <Text style={styles.titleArabic1}> وصف </Text>
  //                   </View>
  //                   <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                     <Text style={styles.subtitle2}>Description</Text>
  //                     <Text style={styles.titleArabic1}> وصف </Text>
  //                   </View>
  //                   <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                     <Text style={styles.subtitle2}>Order Qty</Text>
  //                     <Text style={styles.titleArabic1}> وصف </Text>
  //                   </View>
  //                   <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                     <Text style={styles.subtitle2}>Consumed Qty</Text>
  //                     <Text style={styles.titleArabic1}> وصف </Text>
  //                   </View>
  //                   <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                     <Text style={styles.subtitle2}>Delivery Qty</Text>
  //                     <Text style={styles.titleArabic1}> وصف </Text>
  //                   </View>
  //                   <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                     <Text style={styles.subtitle2}>Net Amount</Text>
  //                     <Text style={styles.titleArabic1}> وصف </Text>
  //                   </View>
  //                   <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                     <Text style={styles.subtitle2}>Status</Text>
  //                     <Text style={styles.titleArabic1}> وصف </Text>
  //                   </View>
  //                 </View>
  //               </View>
  //             </View>
  //             <View style={styles.tableBody}>
  //               {displayData.length > 0 &&
  //                 displayData?.map((item) => (
  //                   <View style={styles.tableRow}>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>{item?.code || '-'}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>{item?.english_description || '-'}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>{Math.round(item?.quantity) || '-'}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}> {item?.delivery_note_quantity || '-'}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>
  //                         {item?.status !== 'Approved' ? '-' : item?.deliverd_quantities}
  //                       </Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       {/* <Text style={styles.subtitle2}>{item?.isService ? handleNetAmount(item) : item?.net_amount}</Text> */}
  //                       <Text style={styles.subtitle2}>{item?.net_amount}</Text>
  //                     </View>
  //                     <View style={[styles.tableCell_5, styles.tableBorder]}>
  //                       <Text style={styles.subtitle2}>
  //                         {' '}
  //                         {item?.status !== 'Approved'
  //                           ? 'Draft'
  //                           : item?.deliverd_quantities > 0
  //                             ? 'Completed'
  //                             : Number(item?.quantity) === Number(item?.delivery_note_quantity)
  //                               ? 'Completed'
  //                               : 'Pending'}
  //                       </Text>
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
      titleEng={'Investigation'}
      child={PrintView}
      printedName={printedName}
    />
  );
}

InvoiceInvestigation.propTypes = {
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
