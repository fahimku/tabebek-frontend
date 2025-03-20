import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { currencyFormate, getDateFormate, getToday } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { fNumber } from 'src/utils/formatNumber';
import InvoiceCommonHeader from './InvoiceCommonHeader';
import { useSelector } from 'react-redux';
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
//   bgTitle: { backgroundColor: '#d9d9d9', paddingTop: 10, paddingLeft: 5 },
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

export default function InvoiceMedicalHistory({
  invoice,
  data,
  isPrintAll,
  index,
  printedName,
  show_only_added_clinical_notes,
}) {
  const reactQuillRef = useRef(null);
  
  // const PrintView = (
  //   <>
  //     {!data?.past_medical_history &&
  //     !data?.past_surgical_history &&
  //     !data?.birth_history &&
  //     !data?.vaccination_history &&
  //     !data?.past_dental_history &&
  //     !show_only_added_clinical_notes ? (
  //       <></>
  //     ) : (
  //       <>
  //         <View style={{ marginTop: 10, marginBottom: 10 }}>
  //           <Text style={[styles.titleEng, styles.bgTitle]}>
  //             {isPrintAll && `${index}-`} Medical History/ <Text style={styles.titleArabic1}> </Text>
  //           </Text>
  //         </View>

  //         <View>
  //           <View style={[styles.mtb3]}>
  //             {!data?.past_medical_history && !show_only_added_clinical_notes ? null : (
  //               <Text style={styles.titleEng1}>
  //                 Past medical history / <Text style={styles.titleArabic1}> </Text>
  //               </Text>
  //             )}
  //             {data?.past_medical_history ? (
  //               <View style={{ border: '1px dashed #cccccc !important', width: '100%', padding: 10, marginBottom: 10 }}>
  //                 <Text style={[styles.titleArabic1]}>{data?.past_medical_history}</Text>
  //                 {/* {parseHTML(data?.past_medical_history, styles )} */}
  //               </View>
  //             ) : (
  //               <>
  //                 {!show_only_added_clinical_notes ? (
  //                   <></>
  //                 ) : (
  //                   <View style={{ marginLeft: 10 }}>
  //                     <Text style={[styles.titleNA]}>N/A</Text>
  //                   </View>
  //                 )}
  //               </>
  //             )}
  //           </View>

  //           <View style={styles.mtb3}>
  //             {!data?.past_surgical_history && !show_only_added_clinical_notes ? null : (
  //               <Text style={styles.titleEng1}>
  //                 Past surgical history / <Text style={styles.titleArabic1}> </Text>
  //               </Text>
  //             )}
  //             {data?.past_surgical_history ? (
  //               <View style={{ border: '1px dashed #cccccc !important', width: '100%', padding: 10, marginBottom: 10 }}>
  //                 <Text style={styles.titleArabic1}>{data?.past_surgical_history}</Text>
  //                 {/* {parseHTML(data?.past_surgical_history, styles )} */}
  //               </View>
  //             ) : (
  //               <>
  //                 {!show_only_added_clinical_notes ? (
  //                   <></>
  //                 ) : (
  //                   <View style={{ marginLeft: 10 }}>
  //                     <Text style={[styles.titleNA]}>N/A</Text>
  //                   </View>
  //                 )}
  //               </>
  //             )}
  //           </View>

  //           <View style={styles.mtb3}>
  //             {!data?.birth_history && !show_only_added_clinical_notes ? null : (
  //               <Text style={styles.titleEng1}>
  //                 Past birth history / <Text style={styles.titleArabic1}> </Text>
  //               </Text>
  //             )}
  //             {data?.birth_history ? (
  //               <View style={{ border: '1px dashed #cccccc !important', width: '100%', padding: 10, marginBottom: 10 }}>
  //                 <Text style={styles.titleArabic1}>{data?.birth_history}</Text>
  //                 {/* {parseHTML(data?.birth_history, styles )} */}
  //               </View>
  //             ) : (
  //               <>
  //                 {!show_only_added_clinical_notes ? (
  //                   <></>
  //                 ) : (
  //                   <View style={{ marginLeft: 10 }}>
  //                     <Text style={[styles.titleNA]}>N/A</Text>
  //                   </View>
  //                 )}
  //               </>
  //             )}
  //           </View>

  //           <View style={styles.mtb3}>
  //             {!data?.vaccination_history && !show_only_added_clinical_notes ? null : (
  //               <Text style={styles.titleEng1}>
  //                 Past vaccination history / <Text style={styles.titleArabic1}> </Text>
  //               </Text>
  //             )}
  //             {data?.vaccination_history ? (
  //               <View style={{ border: '1px dashed #cccccc !important', width: '100%', padding: 10, marginBottom: 10 }}>
  //                 <Text style={styles.titleArabic1}>{data?.vaccination_history}</Text>
  //                 {/* {parseHTML(data?.vaccination_history, styles )} */}
  //               </View>
  //             ) : (
  //               <>
  //                 {!show_only_added_clinical_notes ? (
  //                   <></>
  //                 ) : (
  //                   <View style={{ marginLeft: 10 }}>
  //                     <Text style={[styles.titleNA]}>N/A</Text>
  //                   </View>
  //                 )}
  //               </>
  //             )}
  //           </View>

  //           <View style={styles.mtb3}>
  //             {!data?.past_dental_history && !show_only_added_clinical_notes ? null : (
  //               <Text style={styles.titleEng1}>
  //                 Past dental history / <Text style={styles.titleArabic1}> </Text>
  //               </Text>
  //             )}
  //             {data?.past_dental_history ? (
  //               <View style={{ border: '1px dashed #cccccc !important', width: '100%', padding: 10, marginBottom: 10 }}>
  //                 <Text style={styles.titleArabic1}>{data?.past_dental_history}</Text>
  //                 {/* {parseHTML(data?.past_dental_history, styles )} */}
  //               </View>
  //             ) : (
  //               <>
  //                 {!show_only_added_clinical_notes ? (
  //                   <></>
  //                 ) : (
  //                   <View style={{ marginLeft: 10 }}>
  //                     <Text style={[styles.titleNA]}>N/A</Text>
  //                   </View>
  //                 )}
  //               </>
  //             )}
  //           </View>
  //         </View>
  //       </>
  //     )}
  //   </>
  // );
  
   const PrintView = (
      <>
        <>
        {!data?.past_medical_history &&
        !data?.past_surgical_history &&
        !data?.birth_history &&
        !data?.vaccination_history &&
        !data?.past_dental_history &&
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
                {isPrintAll && `${index}-`} Medical History
              </Typography>
            </Box>
  
            {/* Content Section */}
            {data?.past_medical_history && 
            (data?.past_medical_history !== "<p><br></p>" && data?.past_medical_history !== "<p class=\"ql-align-right\"><br></p>") && 
            !show_only_added_clinical_notes ? (
              <Box
                sx={{
                  mb: 2,
                }}
              >
                <Typography style={{ fontWeight: '500', fontSize: "14px", textTransform: "capitalize" }}>Past medical history 
                  {/* / <span style={{ color: '#69788f' }}>ملاحظة ذاتية</span> */}
                  </Typography>
                <StyledQuillWrapper>
                  <ReactQuill
                    name="title"
                    ref={reactQuillRef}
                    style={{ width: "100%" }}
                    id={`past_medical_history-title`}
                    value={data?.past_medical_history}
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
                <Typography style={{ fontWeight: '500', fontSize: "14px", textTransform: "capitalize" }}>Past medical history </Typography>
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
  
            {data?.past_surgical_history && 
            (data?.past_surgical_history !== "<p><br></p>" && data?.past_surgical_history !== "<p class=\"ql-align-right\"><br></p>") && 
            !show_only_added_clinical_notes ? (
              <Box
                sx={{
                  mb: 2,
                }}
              >
                <Typography style={{ fontWeight: '500', fontSize: "14px", textTransform: "capitalize" }}>Past surgical history</Typography>
                <StyledQuillWrapper>
                  <ReactQuill
                    name="title"
                    ref={reactQuillRef}
                    style={{ width: "100%" }}
                    id={`past_surgical_history-title`}
                    value={data?.past_surgical_history}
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
                <Typography style={{ fontWeight: '500', fontSize: "14px", textTransform: "capitalize" }}>Past surgical history</Typography>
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
  
            {data?.birth_history && 
            (data?.birth_history !== "<p><br></p>" && data?.birth_history !== "<p class=\"ql-align-right\"><br></p>") && 
            !show_only_added_clinical_notes ? (
              <Box
                sx={{
                  mb: 2,
                }}
              >
                <Typography style={{ fontWeight: '500', fontSize: "14px", textTransform: "capitalize" }}>Past birth history</Typography>
                <StyledQuillWrapper>
                  <ReactQuill
                    name="title"
                    ref={reactQuillRef}
                    style={{ width: "100%" }}
                    id={`birth_history-title`}
                    value={data?.birth_history}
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
                <Typography style={{ fontWeight: '500', fontSize: "14px", textTransform: "capitalize" }}>Past birth history</Typography>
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

            {data?.vaccination_history && 
            (data?.vaccination_history !== "<p><br></p>" && data?.vaccination_history !== "<p class=\"ql-align-right\"><br></p>") && 
            !show_only_added_clinical_notes ? (
              <Box
                sx={{
                  mb: 2,
                }}
              >
                <Typography style={{ fontWeight: '500', fontSize: "14px", textTransform: "capitalize" }}>Past vaccination history</Typography>
                <StyledQuillWrapper>
                  <ReactQuill
                    name="title"
                    ref={reactQuillRef}
                    style={{ width: "100%" }}
                    id={`vaccination_history-title`}
                    value={data?.vaccination_history}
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
                <Typography style={{ fontWeight: '500', fontSize: "14px", textTransform: "capitalize" }}>Past vaccination history</Typography>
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
  
            {data?.past_dental_history && 
            (data?.past_dental_history !== "<p><br></p>" && data?.past_dental_history !== "<p class=\"ql-align-right\"><br></p>") && 
            !show_only_added_clinical_notes ? (
              <Box
                sx={{
                  mb: 2,
                }}
              >
                <Typography style={{ fontWeight: '500', fontSize: "14px", textTransform: "capitalize" }}>Past dental history</Typography>
                <StyledQuillWrapper>
                  <ReactQuill
                    name="title"
                    ref={reactQuillRef}
                    style={{ width: "100%" }}
                    id={`past_dental_history-title`}
                    value={data?.past_dental_history}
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
      titleArab={''}
      titleEng={'Medical History'}
      child={PrintView}
      printedName={printedName}
    />
  );
}

InvoiceMedicalHistory.propTypes = {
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