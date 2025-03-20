// import PropTypes from 'prop-types';
// import { View, Text, Font, Image, StyleSheet, Document, Page } from '@react-pdf/renderer';
// import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
// import moment from 'moment';

// // utils

// const styles = StyleSheet.create({
//   col3: { width: '33%' },
//   col4: { width: '25%' },
//   col8: { width: '100%' },
//   col6: { width: '50%' },
//   mb8: { marginBottom: 8 },
//   mb40: { marginBottom: 30 },
//   mTB50: { marginBottom: 50, marginTop: 50 },
//   mTB40: { marginBottom: 40, marginTop: 40 },
//   mTB30: { marginBottom: 30, marginTop: 30 },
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
//     paddingTop: 10,
//     paddingBottom: 30,
//     paddingHorizontal: 10,
//     fontSize: 9,
//     lineHeight: 1.6,
//     fontFamily: 'IBM Plex Sans Arabic',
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
//     padding: '10px',
//     backgroundColor: '#f7f7f7',
//     borderRadius: '5px',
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

//   ul: {
//     flexDirection: 'column',
//     margin: 10,
//   },
//   listItem: {
//     flexDirection: 'row',
//     marginBottom: 5,
//   },
//   bullet: {
//     width: 10,
//     marginRight: 5,
//     fontSize: 10,
//   },
//   text: {
//     fontSize: 10,
//   },
//   titleMain: {
//     fontSize: 10,
//     marginBottom: 10,
//   },
//   titleNA: {
//     color: '#69788f',
//     fontSize: 10,
//     fontWeight: 500,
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

// // ----------------------------------------------------------------------

// export default function InvoiceCommonHeader({ invoice, titleEng, titleArab, child, printData, printedName }) {
//   // console.log('printData', printData, 'invoice', invoice);

//   const createdByName = invoice?.created_by_info ? invoice?.created_by_info?.name : printData?.created_by_info?.name;

//   const buStamp = printData?.business_unit_information
//     ? printData?.business_unit_information
//     : invoice?.business_unit_information;

//   const staffInfo = printData?.staff_basic_information
//     ? printData?.staff_basic_information
//     : invoice?.staff_basic_information;

//   return (
//     <Document>
//       <Page style={styles.page}>
//         <View style={styles.tableBorder}>
//           <View style={[styles.gridContainer, styles.mb40]}>
//             <View style={{ alignItems: 'right', flexDirection: 'column' }}>
//               <Text style={[styles.headEng, { lineHeight: 1.2 }]}>{titleEng || '-'}</Text>
//               {/* <Text style={styles.headArabic}>{titleArab || ''} فاتورة ضريبيةالمبسطة</Text> */}
//             </View>
//             <Image
//               source={invoice?.business_unit_information?.image}
//               style={{ height: 50 }}
//               alt="business unit image"
//             />
//           </View>
//           <View style={[styles.gridContainer, { marginTop: -30 }]}>
//             <View style={styles.col3}>
//               {/* <Text style={[styles.titleEng, { marginTop: -5 }]}>Patient Details:</Text> */}
//               <View style={styles.mtb3}>
//                 <Text style={styles.titleEng1}>
//                   Name / <Text style={styles.titleArabic1}>اسم </Text>
//                 </Text>
//                 <Text style={styles.titleArabic1}>
//                   {`${invoice?.patient_information?.first_name || ''} ${invoice?.patient_information?.middle_name || ''} ${invoice?.patient_information?._name || ''} ${invoice?.name || ''}`}
//                 </Text>
//               </View>

//               <View style={styles.mtb3}>
//                 <Text style={styles.titleEng1}>
//                   MRN / <Text style={styles.titleArabic1}>رقم الملف </Text>
//                 </Text>
//                 <Text style={styles.titleArabic1}>{`${invoice?.patient_mrn || '-'}`}</Text>
//               </View>

//               <View style={styles.mtb3}>
//                 <Text style={styles.titleEng1}>
//                   Nationality / <Text style={styles.titleArabic1}>الجنسية</Text>
//                 </Text>
//                 <Text style={styles.titleArabic1}>{`${invoice?.country_name || '-'}`}</Text>
//               </View>

//               <View style={styles.mtb3}>
//                 <Text style={styles.titleEng1}>
//                   Identification No / <Text style={styles.titleArabic1}>رقم الهوية / الاقامة</Text>
//                 </Text>
//                 <Text style={styles.titleArabic1}>{`${invoice?.iqama_id_no || '-'}`}</Text>
//               </View>
//             </View>
//             <View style={styles.col3}>
//               <View style={styles.mtb3}>
//                 <Text style={styles.titleEng1}>
//                   Specialist / Doctor Name / <Text style={styles.titleArabic1}>اسم الأخصائي / الدكتور</Text>
//                 </Text>
//                 <Text style={styles.titleArabic1}>{`${invoice?.staff_information?.name || '-'}`}</Text>
//               </View>
//               <View style={styles.mtb3}>
//                 <Text style={styles.titleEng1}>
//                   Date / <Text style={styles.titleArabic1}>تاريخ</Text>
//                 </Text>
//                 <Text style={styles.titleArabic1}>{invoice?.appointment_date || '-'}</Text>
//               </View>
//               <View style={styles.mtb3}>
//                 <Text style={styles.titleEng1}>
//                   Speciality / <Text style={styles.titleArabic1}>التخصص </Text>
//                 </Text>
//                 <Text style={styles.titleArabic1}>{invoice?.speciality_information?.speciality_name || '-'}</Text>
//               </View>
//               <View style={styles.mtb3}>
//                 <Text style={styles.titleEng1}>
//                   Visit No / <Text style={styles.titleArabic1}>رقم الزيارة</Text>
//                 </Text>
//                 <Text style={styles.titleArabic1}>{`${invoice?.visit_id || '-'}`}</Text>
//               </View>
//               <View style={styles.mtb3}>
//                 <Text style={styles.titleEng1}>
//                   Created By / <Text style={styles.titleArabic1}></Text>
//                 </Text>
//                 <Text style={styles.titleArabic1}>{`${createdByName || '-'}`}</Text>
//               </View>
//             </View>
//             <View style={styles.col3}>
//               {/* <Text style={styles.titleEng}>{invoice?.business_unit_information?.name}</Text> */}
//               <Text style={styles.titleEng1}>{`${invoice?.business_unit_information?.name}` || '-'}</Text>
//               {/* <Text style={styles.titleEng1}>Vat Registration No.</Text>
//       <Text style={styles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
//       <Text style={styles.titleArabic1}>{`${invoice?.tax_number}` || '-'}</Text>
//       <View style={[{ marginTop: 20 }]}>
//         <Text style={styles.titleEng}>
//           Total due. / <Text style={styles.titleArabic1}>رقم اﻻﺟﻤﺎﻟﻲ اﻟﻤﺴﺘﺤﻖ </Text>
//         </Text>
//       </View> */}
//             </View>
//           </View>
//         </View>
//         <>{child}</>
//         <View style={[styles.tableRow1, styles.noBorder, styles.mtb3]}>
//           <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', width: '100%' }}>
//             {buStamp?.stamp && (
//               <Text>
//                 <Image source={buStamp?.stamp} style={{ height: 70, width: 80 }} alt="stamp" />
//               </Text>
//             )}
//             {staffInfo && staffInfo?.signature && (
//               <Text>
//                 <Image source={staffInfo?.signature} style={{ height: 70, width: 80 }} alt="stamp" />
//               </Text>
//             )}
//             {staffInfo && staffInfo?.stamp && (
//               <Text>
//                 <Image source={staffInfo?.stamp} style={{ height: 70, width: 80 }} alt="stamp" />
//               </Text>
//             )}
//           </View>
//         </View>
//         <Text style={styles.createdBy} fixed>
//           {`Printed by: ${printedName || ''} | ${moment().format('lll')}`}
//         </Text>
//         {/* <Text
//           style={styles.pageNumber}
//           render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
//           fixed
//         /> */}
//       </Page>
//     </Document>
//   );
// }

// InvoiceCommonHeader.propTypes = {
//   invoice: PropTypes.object.isRequired,
// };

// Font.register({
//   family: 'Abel',
//   src: pdfAbelFont,
// });

// // Register Font
// Font.register({
//   family: 'Tajawal',
//   src: pdfTajawalMediumFont,
// });


import PropTypes from 'prop-types';
import { Box, Typography, Grid, Paper } from '@mui/material';
import moment from 'moment';

const styles = {
  col3: { width: '33%' },
  col4: { width: '25%' },
  col8: { width: '100%' },
  col6: { width: '50%' },
  mb8: { mb: 1 },
  mb40: { mb: 4 },
  mTB50: { my: 5 },
  mTB40: { my: 4 },
  mTB30: { my: 3 },
  mtb3: { my: 0.5 },
  headEng: {
    color: '#354058',
    fontSize: 24,
    fontWeight: "500 !important",
  },
  headArabic: {
    color: '#354058',
    fontSize: 12,
    fontWeight: "600 !important",
  },
  titleEng: {
    color: '#354058',
    fontSize: 12,
    fontWeight: "600 !important",
  },
  titleEng1: {
    color: '#354058',
    fontSize: 14,
    fontWeight: "500 !important",
    lineHeight: 1,
    // mb: 0.5,
  },
  titleArabic1: {
    color: '#69788f',
    fontSize: 12,
    mb: 1,
  },
  subTitle: {
    color: '#354058',
    fontSize: 10,
    fontFamily: 'Abel',
  },
  lowerTitle: {
    color: '#354058',
    fontSize: 10,
    fontWeight: "500 !important",
    lineHeight: 1,
  },
  sectionTitle: {
    width: '100%',
    fontSize: 8,
    mb: 1,
    p: 0.5,
    fontWeight: "700 !important",
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    backgroundColor: 'gray',
    color: '#fff',
  },
  overline: {
    fontSize: 8,
    mb: 1,
    fontWeight: "700 !important",
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  h3: { fontSize: 16, fontWeight: "700 !important" },
  h4: { fontSize: 13, fontWeight: "700 !important" },
  body1: { fontSize: 10 },
  subtitle2: { fontSize: 9, fontWeight: "700 !important" },
  alignRight: { textAlign: 'right' },
  alignCenter: { textAlign: 'center' },
  page: {
    pt: 2,
    pb: 4,
    px: 2,
    fontSize: 13,
    lineHeight: 1.6,
    backgroundColor: '#fff',
    textTransform: 'capitalize',
    width: "900px",
    margin: "0 auto",
    // fontFamily: 'IBM Plex Sans Arabic',
    position: "relative",
    height: "100%",
    fontWeight: "500 !important"
  },
  footer: {
    left: 0,
    right: 0,
    bottom: 0,
    p: 3,
    mx: 'auto',
    borderTop: '1px solid #DFE3E8',
    position: 'absolute',
  },
  tableBorder: {
    p: 2,
    backgroundColor: '#f7f7f7',
    borderRadius: '5px',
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
    position: 'relative',
    fontSize: 10,
    top: 10,
    left: 10,
    textAlign: 'left',
    color: '#354058',
    fontWeight: "500 !important",
  },
};

export default function InvoiceCommonHeaderNew({ invoice, titleEng, titleArab, child, printData, printedName }) {
  const createdByName = invoice?.created_by_info?.name || printData?.created_by_info?.name || '-';

  const buStamp = printData?.business_unit_information || invoice?.business_unit_information;
  const staffInfo = printData?.staff_basic_information || invoice?.staff_basic_information;
  console.log(invoice,"invoice");
  
  return (
    <Paper sx={styles.page}>
      {/* Header */}
      <Box sx={{ ...styles.tableBorder, mb: 4 }}>
        <Grid sx={{ mb: 2 }} container justifyContent="space-between" alignItems="center">
          <Grid item>
            <Typography sx={styles.headEng}>{titleEng || '-'}</Typography>
          </Grid>
          {invoice?.business_unit_information?.image && (
            <Grid item>
              <img src={invoice.business_unit_information.image} alt="Business Logo" style={{ height: 66 }} />
            </Grid>
          )}
        </Grid>
      

      {/* Details Section */}
      <Grid container spacing={2}>
        <Grid item xs={4}>
          <Typography sx={styles.titleEng1}>Name / <span style={styles.titleArabic1}>اسم </span></Typography>
          <Typography sx={styles.titleArabic1}>
            {`${invoice?.patient_information?.first_name || ''} ${invoice?.patient_information?.middle_name || ''} ${invoice?.patient_information?._name || ''} ${invoice?.name || ''}`}
          </Typography>

          <Typography sx={styles.titleEng1}>MRN / <span style={styles.titleArabic1}>رقم الملف </span></Typography>
          <Typography sx={styles.titleArabic1}>{invoice?.patient_mrn || '-'}</Typography>

          <Typography sx={styles.titleEng1}>Nationality / <span style={styles.titleArabic1}>الجنسية </span></Typography>
          <Typography sx={styles.titleArabic1}>{invoice?.country_name || '-'}</Typography>

          <Typography sx={styles.titleEng1}>Identification No / <span style={styles.titleArabic1}>الاقامة</span></Typography>
          <Typography sx={styles.titleArabic1}>{invoice?.iqama_id_no || '-'}</Typography>
        </Grid>

        <Grid item xs={4}>
          <Typography sx={styles.titleEng1}>Doctor Name / <span style={styles.titleArabic1}>اسم الأخصائي / الدكتور</span></Typography>
          <Typography sx={styles.titleArabic1}>{invoice?.staff_information?.name || '-'}</Typography>

          <Typography sx={styles.titleEng1}>Date / <span style={styles.titleArabic1}>تاريخ </span></Typography>
          <Typography sx={styles.titleArabic1}>{invoice?.appointment_date || '-'}</Typography>

          <Typography sx={styles.titleEng1}>Specialty / <span style={styles.titleArabic1}>التخصص</span></Typography>
          <Typography sx={styles.titleArabic1}>{invoice?.speciality_information?.speciality_name || '-'}</Typography>

          <Typography sx={styles.titleEng1}>Visit No / <span style={styles.titleArabic1}>رقم الزيارة</span></Typography>
          <Typography sx={styles.titleArabic1}>{invoice?.visit_id || '-'}</Typography>

          <Typography sx={styles.titleEng1}>Created By</Typography>
          <Typography sx={styles.titleArabic1}>{createdByName}</Typography>
        </Grid>

        <Grid item xs={4}>
          <Typography sx={styles.titleEng1}>Business Unit:</Typography>
          <Typography sx={styles.titleArabic1}>{invoice?.business_unit_information?.name || '-'}</Typography>
        </Grid>
      </Grid>
      </Box>

      {/* Additional Content */}
      <Box sx={styles.mb40}>{child}</Box>

      {/* Stamps & Signatures */}
      <Box sx={{ display: 'flex', justifyContent: 'space-evenly', mt: 4, pt: 2, borderTop: '1px solid #ddd' }}>
        {buStamp?.stamp && <img src={buStamp.stamp} alt="Stamp" style={{ height: 70, width: 80 }} />}
        {staffInfo?.signature && <img src={staffInfo.signature} alt="Signature" style={{ height: 70, width: 80 }} />}
        {staffInfo?.stamp && <img src={staffInfo.stamp} alt="Staff Stamp" style={{ height: 70, width: "auto" }} />}
      </Box>

      {/* Footer */}
      <Box sx={{ textAlign: 'center', fontSize: 12, color: '#354058', mt: 4 }}>
        <Typography sx={styles.createdBy}>
          Printed by: {printedName || ''} | {moment().format('lll')}
        </Typography>
      </Box>
    </Paper>
  );
}

InvoiceCommonHeaderNew.propTypes = {
  invoice: PropTypes.object.isRequired,
};