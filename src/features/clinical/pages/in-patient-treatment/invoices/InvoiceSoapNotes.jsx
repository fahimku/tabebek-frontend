import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { currencyFormate, getDateFormate, getToday } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { fNumber } from 'src/utils/formatNumber';
import InvoiceCommonHeader from './InvoiceCommonHeader';
import { parseHTML } from 'src/utils/formatString';
import InvoiceCommonHeaderNew from './InvoiceCommonHeaderNew';
import React, { useRef } from 'react';
import ReactQuill from 'react-quill';
import styled from "styled-components";
import { Box, Typography } from '@mui/material';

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
//   text: {
//     color: '#69788f',
//     fontSize: 8,
//   },
//   bold: {
//       fontSize: 8,
//       fontWeight: "bold",
//       color: "#000",
//   },
//   italic: {
//       fontSize: 8,
//       fontStyle: "italic",
//       color: "#000",
//   },
//   paragraph: {
//       fontSize: 8,
//       marginBottom: 2,
//       color: "#000",
//   },
//   list: {
//       marginVertical: 5,
//   },
//   listItem: {
//       flexDirection: "row",
//       alignItems: "center",
//       marginLeft: 8,
//       marginVertical: 2,
//   },
//   bullet: {
//       fontSize: 8,
//       marginRight: 8,
//   },
//   listText: {
//       fontSize: 8,
//   },
// });

// ----------------------------------------------------------------------

export default function InvoiceSoapNotes({
  invoice,
  data,
  isPrintAll,
  index,
  printedName,
  show_only_added_clinical_notes,
}) {
    const reactQuillRef = useRef(null);

    console.log(data,"data");
    
  
  // const PrintView = (
  //   <>
  //     {!data?.plan_soap &&
  //     !data?.subjective_soap &&
  //     !data?.objective_soap &&
  //     !data?.assessment_soap &&
  //     !show_only_added_clinical_notes ? (
  //       <></>
  //     ) : (
  //       <>
  //         <View style={{ marginTop: 10 }}>
  //           <Text style={[styles.titleEng, styles.bgTitle]}>{isPrintAll && `${index}-`} SOAP NOTES</Text>
  //         </View>

  //         {/* Subjective Section */}
  //         {!data?.subjective_soap && !show_only_added_clinical_notes ? (
  //           <></>
  //         ) : (
  //           <View style={[styles.mtb3]}>
  //             <Text style={styles.titleEng1}>
  //               Subjective / <Text style={styles.titleArabic1}>ملاحظة ذاتية</Text>
  //             </Text>
  //             {data?.subjective_soap ? (
  //               <View
  //                 style={{
  //                   border: '1px dashed #cccccc !important',
  //                   padding: 10,
  //                   marginBottom: 10,
  //                   minHeight: '20rem',
  //                 }}
  //               >
  //                 <Text style={styles.titleArabic1}>{data?.subjective_soap}</Text>
  //                 {/* {parseHTML(data?.subjective_soap )} */}
  //               </View>
  //             ) : (
  //               <View style={{ marginLeft: 10 }}>
  //                 <Text style={[styles.titleNA]}>N/A</Text>
  //               </View>
  //             )}
  //           </View>
  //         )}

  //         {/* Objective Section */}
  //         {!data?.objective_soap && !show_only_added_clinical_notes ? (
  //           <></>
  //         ) : (
  //           <View style={styles.mtb3}>
  //             <Text style={styles.titleEng1}>
  //               Objective / <Text style={styles.titleArabic1}>ملاحظة موضوعية </Text>
  //             </Text>
  //             {data?.objective_soap ? (
  //               <View
  //                 style={{
  //                   border: '1px dashed #cccccc !important',
  //                   padding: 10,
  //                   marginBottom: 10,
  //                 }}
  //               >
  //                 <Text style={styles.titleArabic1}>{data?.objective_soap}</Text>
  //                 {/* {parseHTML(data?.objective_soap )} */}
  //               </View>
  //             ) : (
  //               <View style={{ marginLeft: 10 }}>
  //                 <Text style={[styles.titleNA]}>N/A</Text>
  //               </View>
  //             )}
  //           </View>
  //         )}

  //         {/* Assessment Section */}
  //         {!data?.assessment_soap && !show_only_added_clinical_notes ? (
  //           <></>
  //         ) : (
  //           <View style={styles.mtb3}>
  //             <Text style={styles.titleEng1}>
  //               Assessment / <Text style={styles.titleArabic1}>ملاحظة التقييم </Text>
  //             </Text>
  //             {data?.assessment_soap ? (
  //               <View
  //                 style={{
  //                   border: '1px dashed #cccccc !important',
  //                   padding: 10,
  //                   marginBottom: 10,
  //                 }}
  //               >
  //                 <Text style={styles.titleArabic1}>{data?.assessment_soap}</Text>
  //                 {/* {parseHTML(data?.assessment_soap )} */}
  //               </View>
  //             ) : (
  //               <View style={{ marginLeft: 10 }}>
  //                 <Text style={[styles.titleNA]}>N/A</Text>
  //               </View>
  //             )}
  //           </View>
  //         )}

  //         {/* Plan Section */}
  //         {!data?.plan_soap && !show_only_added_clinical_notes ? (
  //           <></>
  //         ) : (
  //           <View style={styles.mtb3}>
  //             <Text style={styles.titleEng1}>
  //               Plan / <Text style={styles.titleArabic1}>ملاحظة الخطة </Text>
  //             </Text>
  //             {data?.plan_soap ? (
  //               <View
  //                 style={{
  //                   border: '1px dashed #cccccc !important',
  //                   padding: 10,
  //                   marginBottom: 10,
  //                 }}
  //               >
  //                 <Text style={styles.titleArabic1}>{data?.plan_soap}</Text>
  //                 {/* {parseHTML(data?.plan_soap )} */}
  //               </View>
  //             ) : (
  //               <View style={{ marginLeft: 10 }}>
  //                 <Text style={[styles.titleNA]}>N/A</Text>
  //               </View>
  //             )}
  //           </View>
  //         )}
  //       </>
  //     )}
  //   </>
  // );
  const PrintView = (
    <>
      <>
      {!data?.plan_soap &&
      !data?.subjective_soap &&
      !data?.objective_soap &&
      !data?.assessment_soap &&
      !show_only_added_clinical_notes ? (
        <></>
      ) : (
        <>
          {/* Header Section */}
          <Box sx={{ mt: 2, mb: 2 }}>
            <Typography
             sx={{
              fontSize: 17,
              fontWeight: '500',
              backgroundColor: '#f0f0f0',
              padding: '7px',
            }}
            >
              {isPrintAll && `${index}-`} SOAP NOTES
            </Typography>
          </Box>

          {/* Content Section */}
          {data?.subjective_soap && 
          (data?.subjective_soap !== "<p><br></p>" && data?.subjective_soap !== "<p class=\"ql-align-right\"><br></p>") && 
          !show_only_added_clinical_notes ? (
            <Box
              sx={{
                mb: 2,
              }}
            >
              <Typography style={{ fontWeight: '500', fontSize: "14px" }}>Subjective / <span style={{ color: '#69788f' }}>ملاحظة ذاتية</span></Typography>
              <StyledQuillWrapper>
                <ReactQuill
                  name="title"
                  ref={reactQuillRef}
                  style={{ width: "100%" }}
                  id={`Subjective-title`}
                  value={data?.subjective_soap}
                  readOnly={true}
                  modules={{ toolbar: false }} 
                  sx={{
                    direction: "ltr",
                  }}
                />
              </StyledQuillWrapper>
          
            </Box>
          ) : (
          <>
            <Typography style={{ fontWeight: '500', fontSize: "14px" }}>Subjective / <span style={{ color: '#69788f' }}>ملاحظة ذاتية</span></Typography>
              <Box
                  sx={{
                    border: '1px dashed #cccccc',
                    padding: "10px",
                    marginBottom: "10px",
                  }}
                >
              <Typography sx={{ color: '#69788f', fontSize: 14, fontWeight: 500 }}>N/A</Typography>
            </Box>
          </>
          )}

          {data?.objective_soap && 
          (data?.objective_soap !== "<p><br></p>" && data?.objective_soap !== "<p class=\"ql-align-right\"><br></p>") && 
          !show_only_added_clinical_notes ? (
            <Box
              sx={{
                mb: 2,
              }}
            >
              <Typography style={{ fontWeight: '500', fontSize: "14px" }}>Objective / <span style={{ color: '#69788f' }}>ملاحظة موضوعية</span></Typography>
              <StyledQuillWrapper>
                <ReactQuill
                  name="title"
                  ref={reactQuillRef}
                  style={{ width: "100%" }}
                  id={`objective_soap-title`}
                  value={data?.objective_soap}
                  readOnly={true}
                  modules={{ toolbar: false }} 
                  sx={{
                    direction: "ltr",
                  }}
                />
              </StyledQuillWrapper>
            </Box>
          ) : (
          <>
              <Typography style={{ fontWeight: '500', fontSize: "14px" }}>Objective / <span style={{ color: '#69788f' }}>ملاحظة موضوعية</span></Typography>
              <Box
                  sx={{
                    border: '1px dashed #cccccc',
                    padding: "10px",
                    marginBottom: "10px",
                  }}
                >
              <Typography sx={{ color: '#69788f', fontSize: 14, fontWeight: 500 }}>N/A</Typography>
            </Box>
          </>
          )}

          {data?.assessment_soap && 
          (data?.assessment_soap !== "<p><br></p>" && data?.assessment_soap !== "<p class=\"ql-align-right\"><br></p>") && 
          !show_only_added_clinical_notes ? (
            <Box
              sx={{
                mb: 2,
              }}
            >
              <Typography style={{ fontWeight: '500', fontSize: "14px" }}>Assessment / <span style={{ color: '#69788f' }}>ملاحظة التقييم</span></Typography>
              <StyledQuillWrapper>
                <ReactQuill
                  name="title"
                  ref={reactQuillRef}
                  style={{ width: "100%" }}
                  id={`assessment_soap-title`}
                  value={data?.assessment_soap}
                  readOnly={true}
                  modules={{ toolbar: false }} 
                  sx={{
                    direction: "ltr",
                  }}
                />
              </StyledQuillWrapper>
            </Box>
          ) : (
          <>
              <Typography style={{ fontWeight: '500', fontSize: "14px" }}>Assessment / <span style={{ color: '#69788f' }}>ملاحظة التقييم</span></Typography>
              <Box
                  sx={{
                    border: '1px dashed #cccccc',
                    padding: "10px",
                    marginBottom: "10px",
                  }}
                >
              <Typography sx={{ color: '#69788f', fontSize: 14, fontWeight: 500 }}>N/A</Typography>
            </Box>
          </>
          )}

          {data?.plan_soap && 
          (data?.plan_soap !== "<p><br></p>" && data?.plan_soap !== "<p class=\"ql-align-right\"><br></p>") && 
          !show_only_added_clinical_notes ? (
            <Box
              sx={{
                mb: 2,
              }}
            >
              <Typography style={{ fontWeight: '500', fontSize: "14px" }}>Plan / <span style={{ color: '#69788f' }}>ملاحظة الخطة</span></Typography>
              <StyledQuillWrapper>
                <ReactQuill
                  name="title"
                  ref={reactQuillRef}
                  style={{ width: "100%" }}
                  id={`plan_soap-title`}
                  value={data?.plan_soap}
                  readOnly={true}
                  modules={{ toolbar: false }} 
                  sx={{
                    direction: "ltr",
                  }}
                />
              </StyledQuillWrapper>
            </Box>
          ) : (
          <>
              <Typography style={{ fontWeight: '500', fontSize: "14px" }}>Plan / <span style={{ color: '#69788f' }}>ملاحظة الخطة</span></Typography>
              <Box
                  sx={{
                    border: '1px dashed #cccccc',
                    padding: "10px",
                    marginBottom: "10px",
                  }}
                >
              <Typography sx={{ color: '#69788f', fontSize: 14, fontWeight: 500 }}>N/A</Typography>
            </Box>
          </>
          )}
        </>
      )}
    </>
    </>
  )
  return isPrintAll ? (
    PrintView
  ) : (
    <InvoiceCommonHeaderNew
      invoice={invoice}
      titleArab={'مذكرة ذاتية وموضوعية وتقييم وخطة'}
      titleEng={'SOAP NOTES'}
      child={PrintView}
      printedName={printedName}
    />
  );
}

InvoiceSoapNotes.propTypes = {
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

const StyledQuillWrapper = styled.div`
  .ql-toolbar {
    background-color: #F4F6F8 !important;
    padding-top: 2px;
    padding-bottom: 2px;
    border-bottom: none;
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;
  }
    .quill {
    transition: box-shadow 0.3s ease;
    border: 1px dashed #cccccc;
    border-radius: 5px;
    }
    .ql-container.ql-snow {
    border-bottom-left-radius: 5px;
    border-bottom-right-radius: 5px;
    border: none;
    }

    & .quill:focus-within {
    box-shadow: 0 0 0 2px rgba(79, 182, 187, 0.5);
    border-color: #4fb6bb;
  }
  .ql-container, .ql-editor {
    min-height: auto !important;
  }

`;