import PropTypes from 'prop-types';
import React from 'react';
import { Page, Svg, Rect, View, Polygon, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { getDateFormate, getDiscountAmount, getGrossAmount } from 'src/constants/helper';
import { fNumber } from 'src/utils/formatNumber';

import { extractContent, getAlphaLabel, htmlToPdfComponents } from 'src/utils/formatString';

const styles = StyleSheet.create({
  paragraph: {
    marginBottom: 10,
    fontSize: 12,
  },
  bold: {
    fontWeight: 'bold',
  },
  italic: {
    fontStyle: 'italic',
  },
  list: {
    marginLeft: 10,
  },
  listItem: {
    marginBottom: 5,
  },
  orderedListItem: {
    marginBottom: 5,
  },
  link: {
    textDecoration: 'underline',
    color: 'blue',
  },
  // ------------------------------------
  col3: { width: '33.33%' },
  col4: { width: '25%' },
  col8: { width: '100%' },
  col6: { width: '50%' },
  mb2: { marginBottom: 2 },
  mb8: { marginBottom: 8 },
  mb40: { marginBottom: 30 },
  mtb3: { marginBottom: 2, marginTop: 2 },
  headEng: {
    color: '#354058',
    fontSize: 20,
    fontWeight: 700,
  },
  headArabic: {
    color: '#8898B3',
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
    fontWeight: 700,
    lineHeight: 1,
    marginBottom: 3,
  },

  secTitle: {
    marginTop: 2,
    marginBottom: 2,
    color: '#354058',
    fontSize: 12,
  },
  titleArabic1: {
    color: '#8898B3',
    fontSize: 8,
  },
  subTitleArabic: {
    color: '#354058',
    fontSize: 9,
    fontFamily: 'IBM Plex Sans Arabic',
  },
  subTitle: {
    color: '#354058',
    fontSize: 10,
    fontFamily: 'IBM Plex Sans Arabic',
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
  subtitle2: { fontSize: 9, color: '#354058' },
  descStyle: { fontSize: 7, fontWeight: 500 },
  alignRight: { textAlign: 'right' },
  alignCenter: { textAlign: 'center' },
  page: {
    fontSize: 9,
    lineHeight: 1.6,
    fontFamily: 'IBM Plex Sans Arabic',
    backgroundColor: '#fff',
    textTransform: 'capitalize',
    paddingTop: 20, // Space for header
    paddingBottom: 30, // Space for footer
    paddingRight: 10,
    paddingLeft: 10,
  },
  boxingView: {
    paddingHorizontal: 10,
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
  stampImgBox: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  table: { display: 'flex', width: 'auto', marginBottom: 10 },
  tableHeader: {
    backgroundColor: '#EBEAEA',
    padding: 1,
  },
  tableBody: {},
  tableRowDashedBorder: {
    padding: '8px 0',
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#DFE3E8',
  },

  tableRow: {
    padding: '8px 0',
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderStyle: 'solid',
    borderColor: '#DFE3E8',
  },
  tableRowAns: {
    padding: '8px 0',
    display: 'flex',
    borderBottomWidth: 1,
    borderStyle: 'solid',
    borderColor: '#DFE3E8',
  },
  tableRowDashedBorderAns: {
    padding: '8px 0',
    display: 'flex',
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#DFE3E8',
  },

  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 10,
    margin: 10,
  },
  radioButton: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'black',
    marginRight: 5,
    marginTop: -7,
  },
  radioButtonSelected: {
    backgroundColor: 'black',
  },
  radioLabel: {
    fontSize: 12,
  },

  checkBoxOption: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 10,
    margin: 10,
  },
  starsStyle: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    margin: 10,
    margin: 10,
  },
  checkBoxButton: {
    width: 10,
    height: 10,
    // borderRadius: 5,
    borderWidth: 1,
    borderColor: 'black',
    marginRight: 5,
  },
  checkBoxButtonSelected: {
    backgroundColor: 'black',
  },
  checkBoxLabel: {
    fontSize: 12,
    marginBottom: -10,
  },

  tableInnerRow: {
    flexDirection: 'row',
    marginRight: '5px',
  },
  noBorder: { paddingTop: 8, paddingBottom: 0, borderBottomWidth: 0 },
  tableCell_1: { width: '17%' },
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
  matrixTableBorder: {
    borderTopWidth: '.3px',
    borderBottomWidth: '.3px',
    borderLeftWidth: '.3px',
    borderRightWidth: '.3px',
    padding: '0px',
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
  page: {
    padding: 20,
    fontSize: 10,
    lineHeight: 1.5,
  },
  section: {
    marginBottom: 15,
  },
  questionTitle: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  questionDescription: {
    fontStyle: 'italic',
    marginBottom: 5,
  },
  answer: {
    marginBottom: 10,
    color: '#555',
  },
  signatureImage: {
    width: 200,
    height: 100,
  },
});

TemplateInvoicePDF.propTypes = {
  invoice: PropTypes.object.isRequired,
};

const ShowDetail = ({ detailTxt }) => {
  return (
    <View
      style={{
        backgroundColor: '#f4f6f8',
        padding: '8px',
        width: '100%',
      }}
    >
      <View
        style={{
          flexDirection: 'row',
        }}
      >
        <Text style={styles.body1}>{'Details' || ''}</Text>
      </View>
      <View>
        <Text
          style={[
            styles.subtitle2,
            {
              fontWeight: '400',
              fontSize: 9,
              color: '#354058',
            },
          ]}
        >
          {detailTxt || ''}
        </Text>
      </View>
    </View>
  );
};

export default function TemplateInvoicePDF({
  show_only_added_clinical_notes,
  invoice,
  printedName,
  isVisitSummary,
}) {

  console.log(invoice,"invoice");

  const isShowNotes = isVisitSummary
    ? !show_only_added_clinical_notes
    : invoice?.template_information?.print_added_notes;

  const newServices = invoice?.appointment_information?.services && invoice?.appointment_information?.services?.map((value) => {
    return { flag: 'SER', ...value };
  });
  const newPackages = invoice?.appointment_information?.packages && invoice?.appointment_information?.packages?.map((value) => {
    return { flag: 'PKG', ...value };
  });
  const serAndPkgs = [...(newServices || []), ...(newPackages || [])];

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

  const handlePkgNetAmount = (row) => {
    var newNetAmt = 0;
    row?.services?.forEach((i) => {
      var nQty = row?.quantity * i?.quantity;
      newNetAmt += handleServiceNetAmt(i, nQty, invoice?.country_id);
    });
    return fNumber(newNetAmt);
  };

  // const MatrixTableCols = ({ questItem, qestIndex }) => {
  //   return (
  //     <>
  //       <View style={{ width: '100%' }}>
  //         <Text style={styles.subtitle2}>{`${qestIndex + 1} ${questItem?.questionTitle || ''}` || ''}</Text>
  //         {questItem?.questionDescription && (
  //           <Text style={styles.descStyle}>{questItem?.questionDescription || ''}</Text>
  //         )}
  //       </View>

  //       <View style={styles.table}>
  //         <View style={styles.tableHeader}>
  //           <View style={styles.tableRow}>
  //             <View style={[styles.tableCell_3, styles.tableBorder]}>
  //               {/* <Text style={styles.subtitle2}> {`${sIndex + 1} - ${qestIndex + 1}` || ''}</Text> */}
  //             </View>
  //             {questItem &&
  //               questItem?.matrixColumnsArr &&
  //               questItem?.matrixColumnsArr.length > 0 &&
  //               questItem?.matrixColumnsArr.map((value, i) => {
  //                 return (
  //                   <View style={[styles.tableCell_3, styles.tableBorder]}>
  //                     <Text style={styles.subtitle2}>{value || ''}</Text>
  //                   </View>
  //                 );
  //               })}
  //           </View>
  //         </View>

  //         {questItem &&
  //           questItem?.matrixRowsArr &&
  //           questItem?.matrixRowsArr?.length > 0 &&
  //           questItem?.matrixRowsArr.map((item, i) => {
  //             return (
  //               <View style={[styles.tableRow, { padding: '0px !important' }]} index={i}>
  //                 <View style={[styles.tableCell_3, styles.matrixTableBorder]}>
  //                   <Text style={[styles.subtitle2, { margin: '12px 0px 0px 10px' }]}>{item?.name || ''}</Text>
  //                 </View>
  //                 {item &&
  //                   item?.columns &&
  //                   item?.columns.length > 0 &&
  //                   item?.columns.map((value, i) => {
  //                     return (
  //                       <View style={[styles.tableCell_3, styles.matrixTableBorder]}>
  //                         <View style={styles.checkBoxOption}>
  //                           <View style={[styles.checkBoxButton, value && styles.checkBoxButtonSelected]} />
  //                         </View>
  //                       </View>
  //                     );
  //                   })}
  //               </View>
  //             );
  //           })}
  //       </View>
  //     </>
  //   );
  // };

  const tablePrintCell = (item) => {
    return (
      <>
        <View
          style={[
            styles.tableRow,
            {
              backgroundColor: item?.flag === 'PKG' && '#f5f7fa',
            },
          ]}
          key={item?.id}
        >
          <View style={[styles.tableCell_3, styles.tableBorder]}>
            <Text style={styles.titleArabic1}>
              {/* {item?.type === 'Service' || item?.service_type === 'Service' */}
              {item?.flag === 'PKG' ? `PKG - ${item?.code}` : `SER - ${item?.code}` || '-'}
            </Text>
          </View>
          <View style={[styles.tableCell_5, styles.tableBorder]}>
            <Text style={styles.titleArabic1}>{item?.english_description || '-'}</Text>
          </View>
          <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
            <Text style={styles.titleArabic1}>{fNumber(item?.quantity)}</Text>
          </View>
          <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
            <Text style={styles.titleArabic1}>{fNumber(item?.price)}</Text>
          </View>
          <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
            <Text style={styles.titleArabic1}>{fNumber(item?.gross_amount)}</Text>
          </View>
          <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
            <Text style={styles.titleArabic1}>{fNumber(item?.discount_amount)}</Text>
          </View>
          <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
            <Text style={styles.titleArabic1}>{fNumber(item?.vat)}</Text>
          </View>
          <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
            <Text style={styles.titleArabic1}>{fNumber(item?.vat_amount)}</Text>
          </View>
          <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
            <Text style={styles.titleArabic1}>
              {item?.flag === 'PKG' ? handlePkgNetAmount(item) : fNumber(item?.net_amount)}
              {/* {handleNetAmount(item)} */}
            </Text>
          </View>
        </View>
        {item?.services?.map((sItem) => tablePrintCell(sItem))}
      </>
    );
  };
  const RenderQuestion = ({ questItem, qestIndex }) => {
    return (
      <View key={questItem.id} style={styles.questionContainer}>
        {/* Question Title */}
        <Text style={styles.questItem.questionTitle}>
          {`${qestIndex}. ${questItem.questionTitle}`}
        </Text>
        {/* Question Description */}
        {questItem.questionDescription && (
          <Text style={styles.questionDescription}>{questItem.questionDescription}</Text>
        )}
        {/* Render question types based on qType */}
        {questItem.qType === "Date" && (
          <Text style={styles.answer}>
            {new Date(questItem.questionAns).toLocaleDateString() || "N/A"}
          </Text>
        )}
        {questItem.qType === "Radio Button" && (
          <Text style={styles.answer}>
            {questItem.questionAns || "No selection"}
          </Text>
        )}
        {questItem.qType === "Terms and Conditions" && (
          <Text style={styles.answer}>
            {questItem.questionAns ? "Accepted" : "Not Accepted"}
          </Text>
        )}
        {questItem.qType === "Signature" && questItem.questionAns && (
          <Image
            source={{ uri: questItem.questionAns }}
            style={styles.signatureImage}
          />
        )}
        {/* Add additional qType handlers as needed */}
      </View>
    );
  };

  const renderQuestions = (question) => {
    return (
      <View key={question.id} style={styles.section}>
        {/* Question Title */}
        <Text style={styles.questionTitle}>
          {question?.questionTitle}
          {question?.isRequired && <Text style={{ color: 'red' }}> *</Text>}
        </Text>

        {/* Question Description */}
        {question?.isShowQuestionDesc && (
          <Text style={styles.questionDescription}>{question?.questionDescription}</Text>
        )}

        {/* Render Answer */}
        <Text style={styles.answer}>
          {question.qType === 'Short Text'
            ? question.questionAns || 'No answer provided' 
            : question.qType === 'Long Text'
            ? question.longText || 'No answer provided'
            : question.qType === 'Drop Down'
            ? question.questionAns || 'No answer provided'
            : question.qType === 'Date'
            ? question.questionAns
              ? new Date(question.questionAns).toLocaleDateString()
              : 'No answer provided'
            : question.qType === 'Checkboxes'
            ? question.checkBoxContent
                ?.filter((checkbox) => checkbox.valueAns)
                ?.map((checkbox) => checkbox.value)
                ?.join(', ') || 'No selections made'
            : question.qType === 'Radio Button'
            ? question.questionAns || 'No selection made'
            : question.qType === 'Yes/No'
            ? question.questionAns || 'No selection made'
            : question.qType === 'Terms and Conditions'
            ? question.questionAns
              ? 'Accepted'
              : 'Not Accepted'
            : question.qType === 'Star Rating'
            ? `Rating: ${question.questionAns || 0}`
            : question.qType === 'Signature'
            ? 'Signature'
            : 'Unsupported question type'}
        </Text>

        {/* Render Image for Signature if available */}
        {question.qType === 'Signature' && question?.questionAns && (
          <Image source={{ uri: question?.questionAns }} style={styles.signatureImage} />
        )}
      </View>
    );
  };

  
  // const RenderQuestion = ({ length, questItem, qestIndex }) => {
  //   const getAnswer = (que) => {
  //     const answer = questItem.qType === 'Signature' ? que?.signature : que?.questionAns;
  //     if (questItem.qType === 'Drop Down') {
  //       if (answer?.subDropDownContent && answer?.subDropDownContent.length > 0) {
  //         return `${answer?.value ? answer?.value : 'N/A'} - ${answer?.subValue ? answer?.subValue : 'N/A'}`;
  //       } else {
  //         return answer?.value || 'N/A';
  //       }
  //     } else if (questItem.qType === 'signature') {
  //       if (answer) {
  //         return `${answer?.value ? answer?.value : 'N/A'} - ${answer?.subValue ? answer?.subValue : 'N/A'}`;
  //       } else {
  //         return answer?.value || 'N/A';
  //       }
  //     } else {
  //       return answer ? answer : 'N/A';
  //     }
  //   };

  //   const showAns = getAnswer(questItem);
  //   const isSkipSection = getAnswer(questItem) === 'N/A' && !isShowNotes;

  //   const checkedArr = questItem?.qType === 'Checkboxes' && getAnswer(questItem?.questionAns)?.split(',');

  //   return (
  //     <>
  //       {isSkipSection ? (
  //         <></>
  //       ) : (
  //         <View style={styles.table}>
  //           <>
  //             {(showAns || questItem.qType === 'Select Matrix' || questItem.qType === 'Signature') &&
  //               (questItem?.qType === 'Radio Button' ? (
  //                 <>
  //                   <View
  //                     style={{
  //                       padding: '8px 0',
  //                       flexDirection: 'row',
  //                       width: '100%',
  //                     }}
  //                     key={questItem?.id}
  //                   >
  //                     <View style={styles.tableCell_2}>
  //                       <Text style={styles.subtitle2}>{`${qestIndex} ${questItem?.questionTitle || ''}`}</Text>
  //                       {questItem?.questionDescription && (
  //                         <Text style={styles.descStyle}>
  //                           {questItem?.questionDescription ? `(${questItem?.questionDescription})` : ''}
  //                         </Text>
  //                       )}
  //                     </View>
  //                     <View
  //                       style={[
  //                         styles.tableCell_2,
  //                         {
  //                           display: 'flex',
  //                           flexDirection: questItem?.alignmentRdoOrChbx === 'horizontal' ? 'row' : 'column',
  //                         },
  //                       ]}
  //                     >
  //                       {questItem?.radioBtnContent?.map((radioItem, index) => {
  //                         const isRadioAns = questItem?.questionAns === radioItem?.value;
  //                         return (
  //                           radioItem?.value &&
  //                           radioItem?.isAdd && (
  //                             <View style={styles.radioOption} key={index}>
  //                               <View style={[styles.radioButton, isRadioAns && styles.radioButtonSelected]} />
  //                               <Text style={(styles.radioLabel, [{ fontWeight: !isRadioAns && 500 }])}>
  //                                 {radioItem?.value}
  //                               </Text>
  //                             </View>
  //                           )
  //                         );
  //                       })}
  //                     </View>
  //                   </View>
  //                   {questItem?.details && <ShowDetail detailTxt={questItem?.details} />}
  //                 </>
  //               ) : questItem?.qType === 'Checkboxes' ? (
  //                 <>
  //                   <View
  //                     style={styles[qestIndex === length - 1 ? 'tableRowAns' : 'tableRowDashedBorderAns']}
  //                     key={questItem?.id}
  //                   >
  //                     <View
  //                       style={styles[{ padding: '0px 0', flexDirection: 'row', width: '100%' }]}
  //                       key={questItem?.id}
  //                     >
  //                       <View style={styles.tableCell_2}>
  //                         <Text style={styles.subtitle2}>{`${qestIndex} ${questItem?.questionTitle || ''}`}</Text>
  //                         {questItem?.questionDescription && (
  //                           <Text style={styles.descStyle}>
  //                             {questItem?.questionDescription ? `(${questItem?.questionDescription})` : ''}
  //                           </Text>
  //                         )}
  //                       </View>
  //                       <View
  //                         style={[
  //                           styles.tableCell_2,
  //                           {
  //                             display: 'flex',
  //                             flexDirection: questItem?.alignmentRdoOrChbx === 'horizontal' ? 'row' : 'column',
  //                             justifyContent:
  //                               questItem?.alignmentRdoOrChbx === 'horizontal' ? 'space-around' : 'flex-end',
  //                             flexWrap: 'nowrap',
  //                             width: '400px', // Adjust based on your layout width
  //                           },
  //                         ]}
  //                       >
  //                         {questItem?.checkBoxContent?.map(
  //                           (checkBoxItem, index) =>
  //                             checkBoxItem?.isAdd && (
  //                               <View
  //                                 key={index}
  //                                 style={{
  //                                   display: 'flex',
  //                                   flexDirection: 'row',
  //                                   alignItems: 'center',
  //                                   width: '300px',
  //                                   marginRight: index < 4 ? '10px' : '0',
  //                                 }}
  //                               >
  //                                 <View
  //                                   style={{
  //                                     width: '20px',
  //                                     height: '20px',
  //                                     display: 'flex',
  //                                     alignItems: 'center',
  //                                     justifyContent: 'center',
  //                                   }}
  //                                 >
  //                                   <Svg width={25} height={25} viewBox="0 0 100 100">
  //                                     <Rect
  //                                       x="10"
  //                                       y="10"
  //                                       width={80}
  //                                       height={80}
  //                                       fill={checkBoxItem?.valueAns ? '#000' : '#ddd'}
  //                                       strokeWidth="1"
  //                                       stroke="#000"
  //                                     />
  //                                   </Svg>
  //                                 </View>
  //                                 <View
  //                                   style={{
  //                                     marginLeft: '10px',
  //                                     padding: '5px',
  //                                   }}
  //                                 >
  //                                   <Text>{checkBoxItem?.value ? `✅ ${checkBoxItem?.value}` : 'N/A'}</Text>
  //                                 </View>
  //                               </View>
  //                             )
  //                         )}
  //                       </View>
  //                     </View>
  //                     {questItem?.details && <ShowDetail detailTxt={questItem?.details} />}
  //                   </View>
  //                 </>
  //               ) : questItem?.qType === 'Terms and Conditions' ? (
  //                 <>
  //                   <View
  //                     style={{
  //                       padding: '0px 0',
  //                       flexDirection: 'row',
  //                     }}
  //                   >
  //                     <Text style={styles.subtitle2}>{`${qestIndex} `}</Text>

  //                     <View
  //                       style={[
  //                         styles.checkBoxButton,
  //                         { margin: '0 5px 5px 0 !important' },
  //                         Boolean(questItem?.questionAns) && styles.checkBoxButtonSelected,
  //                       ]}
  //                     />
  //                     <Text style={styles.subtitle2}>{`${questItem?.questionTitle}`}</Text>
  //                     {questItem?.questionDescription && (
  //                       <Text style={styles.descStyle}>
  //                         {questItem?.questionDescription ? `(${questItem?.questionDescription})` : ''}
  //                       </Text>
  //                     )}
  //                   </View>
  //                   <View
  //                     style={{
  //                       padding: '0px 0',
  //                       flexDirection: 'row',
  //                     }}
  //                     key={questItem?.id}
  //                   >
  //                     <View style={styles['tableRow']}>
  //                       <Text style={[styles.checkBoxLabel, { fontWeight: !Boolean(questItem?.questionAns) && 500 }]}>
  //                         {extractContent(questItem?.termsAndConditions) || 'N/A'}
  //                       </Text>
  //                     </View>
  //                   </View>
  //                 </>
  //               ) : questItem?.qType === 'Select Matrix' ? (
  //                 <MatrixTableCols qestIndex={qestIndex} questItem={questItem} />
  //               ) : questItem?.qType === 'Signature' && questItem.signatureType === 'Draw' ? (
  //                 <View
  //                   style={styles[qestIndex === length - 1 ? 'tableRowAns' : 'tableRowDashedBorderAns']}
  //                   key={questItem?.id}
  //                 >
  //                   {' '}
  //                   <View
  //                     style={{
  //                       padding: '0px 0',
  //                       flexDirection: 'row',
  //                     }}
  //                   >
  //                     <Text style={styles.subtitle2}>{`${qestIndex} ${questItem?.questionTitle}`}</Text>
  //                     {questItem?.questionDescription && (
  //                       <Text style={styles.descStyle}>
  //                         {questItem?.questionDescription ? `(${questItem?.questionDescription})` : ''}
  //                       </Text>
  //                     )}
  //                   </View>
  //                   <View>
  //                     {questItem?.signature && (
  //                       <Image source={questItem.signature || '-'} style={{ height: 100, width: 150 }} />
  //                     )}
  //                   </View>
  //                 </View>
  //               ) : (
  //                 <View
  //                   style={styles[qestIndex === length - 1 ? 'tableRowAns' : 'tableRowDashedBorderAns']}
  //                   key={questItem?.id}
  //                 >
  //                   <View>
  //                     <Text style={styles.subtitle2}>{`${qestIndex} ${questItem?.questionTitle}`}</Text>
  //                     {questItem?.questionDescription && (
  //                       <Text style={styles.descStyle}>
  //                         {questItem?.questionDescription ? `(${questItem?.questionDescription})` : ''}
  //                       </Text>
  //                     )}
  //                   </View>
  //                   {questItem?.qType === 'Long Text' ? (
  //                     <View
  //                       style={{
  //                         padding: '0px 0',
  //                         flexDirection: 'row',
  //                       }}
  //                     >
  //                       <Text style={{ paddingLeft: 10, fontWeight: 'medium' }}>{htmlToPdfComponents(showAns)}</Text>
  //                     </View>
  //                   ) : (
  //                     <View
  //                       style={{
  //                         padding: '0px 0',
  //                         flexDirection: 'row',
  //                       }}
  //                     >
  //                       <Text style={{ paddingLeft: 10, fontWeight: 'medium' }}>{showAns}</Text>
  //                     </View>
  //                   )}
  //                   {questItem?.details && <ShowDetail detailTxt={questItem?.details} />}
  //                 </View>
  //               ))}
  //           </>
  //         </View>
  //       )}
  //     </>
  //   );
  // };

  // const RenderSection = ({ questItem, qestIndex }) => {
  //   function isAnswerValid(questionsContent) {
  //     return questionsContent.map((question) => {
  //       const { qType, questionAns, matrixRowsArr, radioBtnContent, checkBoxContent, dropDownContent, signature } =
  //         question;

  //       switch (qType) {
  //         case 'Short Text':
  //         case 'Long Text':
  //           return !!questionAns; // Check if the answer exists

  //         case 'Signature':
  //           return !!signature; // Check if the answer exists

  //         case 'Drop Down':
  //           return dropDownContent.some(
  //             (item) =>
  //               item?.value && (!item.subDropDownContent?.length || item.subDropDownContent.every((sub) => sub.value))
  //           );

  //         case 'Select Matrix':
  //           return matrixRowsArr.some((row) => row.columns.includes(true)); // Check if any row has a true column

  //         case 'Checkboxes':
  //           return checkBoxContent.some((item) => item.valueAns); // Check if any checkbox is selected

  //         case 'Radio Button':
  //           return radioBtnContent.some((item) => item.value); // Check if any radio button has a value

  //         default:
  //           return false; // Default to false if qType is unknown
  //       }
  //     });
  //   }

  //   // Example usage with both JSON structures
  //   const isSectionValid = (section) => {
  //     const { questionsContent } = section;
  //     if (section.type === 'section') {
  //       return isAnswerValid(questionsContent);
  //     } else {
  //       return isAnswerValid([section]);
  //     }
  //   };

  //   const isFound = questItem?.questionsContent?.some((element) => {
  //     return isSectionValid(element).includes(true);
  //   });

  //   const isAnswerValidForSkipping = () => {
  //     const answer = questItem.qType === 'Signature' ? que?.signature : que?.questionAns;

  //     if (questItem.qType === 'Drop Down') {
  //       if (answer?.subDropDownContent && answer.subDropDownContent.length > 0) {
  //         return !!(answer?.value && answer?.subValue);
  //       } else {
  //         return !!answer?.value;
  //       }
  //     } else if (questItem.qType === 'Signature') {
  //       return !!answer;
  //     } else {
  //       return !!answer;
  //     }
  //   };
  //   const isSkipSection = !isAnswerValidForSkipping && !isShowNotes;

  //   return (
  //     <>
  //       {isSkipSection ? (
  //         <></>
  //       ) : (
  //         <View key={questItem?.id}>
  //           {isFound ||
  //             (isShowNotes && (
  //               <>
  //                 <Text style={[styles.secTitle, styles.mb2]}>
  //                   {`${qestIndex + 1}. ${questItem?.sectionTitle}` || '-----'}
  //                 </Text>
  //                 {questItem?.sectionDescription && (
  //                   <Text style={styles.descStyle}>{questItem?.sectionDescription || ''}</Text>
  //                 )}
  //               </>
  //             ))}

  //           {questItem?.questionsContent?.map((questItem, qstIndex) => {
  //             const innerNo = getAlphaLabel(qstIndex);
  //             return (
  //               <RenderQuestion
  //                 length={questItem?.questionsContent && questItem?.questionsContent?.length}
  //                 questItem={questItem}
  //                 qestIndex={`${innerNo})`}
  //               />
  //             );
  //           })}
  //         </View>
  //       )}
  //     </>
  //   );
  // };  
  // const renderQuestions = (question, sectionIndex, subSectionIndex, questionIndex) => {
  //   return (
  //     <React.Fragment key={question.id}>
  //       {question.qType === 'Short Text' ? (
  //         <Grid container marginTop marginBottom spacing={1}>
  //           <Grid item xs={12}>
  //             <Box sx={{ mb: 0 }}>
  //               <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
  //                 {question?.questionTitle}
  //                 {question?.isRequired && (
  //                   <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
  //                     *
  //                   </Typography>
  //                 )}
  //               </Typography>
  //               {question?.isShowQuestionDesc && (
  //                 <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left', fontSize: '10px' }}>
  //                   {question?.questionDescription}
  //                 </Typography>
  //               )}
  //             </Box>
  //           </Grid>
  //           <Grid item xs={12}>
  //             <Text style={styles.answer}>
  //               {question?.questionAns || ''}
  //             </Text>
  //             {/* <TextField
  //               name=""
  //               label=""
  //               error={question?.isRequired && Boolean(question?.questionAns)}
  //               value={question?.questionAns || ''}
  //               size="small"
  //               // onChange={(e) => {
  //               //   handleAnswer(e.target.value, index);
  //               // }}
  //               // onChange={(e) => {
  //               //   handleAnswer(e.target.value, sectionIndex, subSectionIndex, questionIndex);
  //               // }}
  //               fullWidth
  //             /> */}
  //           </Grid>
  //         </Grid>
  //       ) : question.qType === 'Long Text' ? (
  //         <Grid container spacing={1}>
  //           <Grid item xs={12}>
  //             <Box sx={{ mb: 0 }}>
  //               <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
  //                 {question?.questionTitle}
  //                 {question?.isRequired && (
  //                   <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
  //                     *
  //                   </Typography>
  //                 )}
  //               </Typography>
  //               {question.isShowQuestionDesc && (
  //                 <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left', fontSize: '10px' }}>
  //                   {question?.questionDescription}
  //                 </Typography>
  //               )}
  //             </Box>
  //           </Grid>
  //           <Grid item xs={12}>
  //           <Text style={styles.answer}>
  //             {question.longText || ""}
  //           </Text>
  //             {/* <QuillEditor
  //               style={{ width: '100%' }}
  //               id={`longText${question.id}_${questionIndex}_`}
  //               // reactQuillRef={reactQuillRef}
  //               placeholder="Enter English text..."
  //               value={question.longText || ''}
  //               // onChange={(val) => changeLongTextValue(val, index ,'longText')}
  //               // onChange={(val) => {
  //               //   changeLongTextValue(val, sectionIndex, subSectionIndex, questionIndex);
  //               // }}
  //             /> */}
  //           </Grid>
  //         </Grid>
  //       ) : question.qType === 'Date' ? (
  //         <Grid container spacing={1}>
  //           <Grid item xs={12}>
  //             <Box sx={{ mb: 0 }}>
  //               <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
  //                 {question?.questionTitle}
  //                 {question?.isRequired && (
  //                   <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
  //                     *
  //                   </Typography>
  //                 )}
  //               </Typography>
  //               {question.isShowQuestionDesc && (
  //                 <Typography variant="body1" mb={0} sx={{ textAlign: 'left', fontStyle: 'italic' }}>
  //                   {question?.questionDescription}
  //                 </Typography>
  //               )}
  //             </Box>
  //           </Grid>
  //           <Grid item xs={12}>
  //             <Text style={styles.answer}>
  //               {new Date(question.questionAns).toLocaleDateString() || "N/A"}
  //             </Text>
  //             {/* <CustomDatePicker
  //               label={''}
  //               selected={question?.questionAns || ''} */}
  //               {/* // onChange={(date) => { */}
  //               {/* //   handleAnswer(date, index);
  //               // }}
  //               // onChange={(date) => { */}
  //               {/* //   handleAnswer(date, sectionIndex, subSectionIndex, questionIndex); */}
  //               {/* // }} */}
  //             {/* // /> */}
  //           </Grid>
  //         </Grid>
  //       ) : question.qType === 'Signature' ? (
  //         <Grid container spacing={1}>
  //           <Grid item xs={12}>
  //             <Box sx={{ mb: 0 }}>
  //               <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
  //                 {question?.questionTitle}
  //                 {question?.isRequired && (
  //                   <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
  //                     *
  //                   </Typography>
  //                 )}
  //                 {/* {question.signatureType === 'Draw' && (
  //                   <IconButton onClick={() => clearSignature(sectionIndex, subSectionIndex, questionIndex)}>
  //                     <RefreshIcon />
  //                   </IconButton>
  //                 )} */}
  //               </Typography>
  //               {question.isShowQuestionDesc && (
  //                 <Typography variant="body1" mb={0} sx={{ textAlign: 'left', fontStyle: 'italic' }}>
  //                   {question?.questionDescription}
  //                 </Typography>
  //               )}
  //             </Box>
  //           </Grid>
  //           <Grid item xs={12} display="flex" justifyContent="left">
  //             {question.signatureType === 'Type' ? (
  //               <TextField
  //                 name=""
  //                 label=""
  //                 error={question?.isRequired && Boolean(question?.questionAns)}
  //                 value={question?.questionAns || ''}
  //                 size="small"
  //                 // onChange={(e) => {
  //                 //   handleAnswer(e.target.value, index);
  //                 // }}
  //                 // onChange={(e) => {
  //                 //   handleAnswer(e.target.value, sectionIndex, subSectionIndex, questionIndex);
  //                 // }}
  //               />
  //             ) : (
  //               <Image
  //                 source={{ uri: question?.questionAns }}
  //                 style={styles.signatureImage}
  //               />
  //               // <Paper>
  //               //   <Controller
  //               //     name={`content.questionsContent.${0}.questionAns`}
  //               //     control={control}
  //               //     required={question?.isRequired}
  //               //     render={({ field, fieldState }) => {
  //               //       return (
  //               //         <FormControl
  //               //           sx={{
  //               //             width: '100%',
  //               //             borderRadius: '5px',
  //               //             border: (t) =>
  //               //               // fieldState?.error ? '1px solid red' : `1px solid ${t?.palette?.primary?.main}`,
  //               //               !question?.questionAns ? '1px solid red' : `1px solid ${t?.palette?.primary?.main}`,
  //               //           }}
  //               //         >
  //               //           <ReactSignatureCanvas
  //               //             canvasProps={{
  //               //               width: 250,
  //               //               height: 200,
  //               //               className: 'signature-canvas',
  //               //             }}
  //               //             // ref={signatureRef}
  //               //             // onEnd={() => formatIntoPng(index)}
  //               //             // onEnd={() => formatIntoPng(sectionIndex, subSectionIndex, questionIndex)}
  //               //           />
  //               //         </FormControl>
  //               //       );
  //               //     }}
  //               //     defaultValue=""
  //               //     rules={{
  //               //       required: question?.isRequired,
  //               //     }}
  //               //   />
  //               // </Paper>
  //             )}
  //           </Grid>
  //         </Grid>
  //       ) : question.qType === 'Terms and Conditions' ? (
  //         <Grid container spacing={1}>
  //           <Grid item xs={12}>
  //             <Box sx={{ mb: 0 }}>
  //               <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
  //                 {question?.questionTitle}
  //                 {question?.isRequired && (
  //                   <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
  //                     *
  //                   </Typography>
  //                 )}
  //               </Typography>
  //               {question.isShowQuestionDesc && (
  //                 <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left', fontSize: '10px' }}>
  //                   {question?.questionDescription}
  //                 </Typography>
  //               )}
  //             </Box>
  //           </Grid>
  //           <Grid item xs={12}>
  //             <FormControlLabel
  //               control={
  //                 <Checkbox
  //                   checked={question.questionAns}
  //                   // onChange={(e) => handleAnswer(e.target.checked, index)}
  //                   // onChange={(e) => {
  //                   //   handleAnswer(e.target.checked, sectionIndex, subSectionIndex, questionIndex);
  //                   // }}
  //                   size="small"
  //                 />
  //               }
  //               label={
  //                 <Typography variant="p" fontSize={16} fontWeight="500" color="primary">
  //                   {question?.questionTitle}
  //                   {question?.isRequired && (
  //                     <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
  //                       *
  //                     </Typography>
  //                   )}
  //                   {/* {question.isShowQuestionDesc && (
  //                   <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left',fontSize:"10px" }}>
  //                     {question?.questionDescription}
  //                   </Typography>
  //                   )} */}
  //                 </Typography>
  //               }
  //             />
  //           </Grid>
  //         </Grid>
  //       ) : question.qType === 'Radio Button' ? (
  //         <Grid container spacing={1}>
  //           <Grid item xs={12}>
  //             <Box sx={{ mb: 0 }}>
  //               <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
  //                 {question?.questionTitle}
  //                 {question?.isRequired && (
  //                   <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
  //                     *
  //                   </Typography>
  //                 )}
  //               </Typography>
  //               {question.isShowQuestionDesc && (
  //                 <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left', fontSize: '10px' }}>
  //                   {question?.questionDescription}
  //                 </Typography>
  //               )}
  //             </Box>
  //           </Grid>
  //           <Grid item xs={12}>
  //             <FormControl component="fieldset" required={question?.isRequired} sx={{ textAlign: 'left' }}>
  //               <RadioGroup row>
  //                 {question?.radioBtnContent?.map(
  //                   (radio, radioIndex) =>
  //                     radio?.isAdd && (
  //                       <FormControlLabel
  //                         key={radio.id}
  //                         control={
  //                           <Radio
  //                             value={radio.value} // Use the radio value directly
  //                             checked={question.questionAns === radio.value} // Check if this radio button is selected
  //                             // onChange={(e) => {
  //                             //   const newValue = e.target.value === question.questionAns ? '' : e.target.value;
  //                             //   // handleAnswer(newValue, index, radioIndex);
  //                             //   handleAnswer(newValue, sectionIndex, subSectionIndex, questionIndex);
  //                             // }}
  //                           />
  //                         }
  //                         // label={lang === 'ar' ? radio?.valueArabic : radio?.value}
  //                         label={radio?.value}
  //                         sx={{ textAlign: 'left' }}
  //                       />
  //                     )
  //                 )}
  //               </RadioGroup>
  //             </FormControl>
  //           </Grid>
  //         </Grid>
  //       ) : question.qType === 'Checkboxes' ? (
  //         <Grid container spacing={1}>
  //           <Grid item xs={12}>
  //             <Box sx={{ mb: 0 }}>
  //               <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
  //                 {question?.questionTitle}
  //                 {question?.isRequired && (
  //                   <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
  //                     *
  //                   </Typography>
  //                 )}
  //               </Typography>
  //               {question.isShowQuestionDesc && (
  //                 <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left', fontSize: '10px' }}>
  //                   {question?.questionDescription}
  //                 </Typography>
  //               )}
  //             </Box>
  //           </Grid>
  //           <Grid item xs={12}>
  //             <FormControl component="fieldset" required={question?.isRequired} sx={{ textAlign: 'left' }}>
  //               <FormGroup row sx={{ textAlign: 'left' }}>
  //                 {question?.checkBoxContent?.map((checkbox, checkboxIndex) => 
  //                   checkbox?.isAdd && (
  //                     <FormControlLabel
  //                       key={`${sectionIndex}-${subSectionIndex}-${questionIndex}-${checkboxIndex}`}
  //                       control={
  //                         <Checkbox
  //                           checked={checkbox?.valueAns || false} // Ensure unique binding
  //                           // onChange={(e) => {
  //                           //   const newValue = e.target.checked;
  //                           //   handleCheckboxAnswer(
  //                           //     newValue,
  //                           //     sectionIndex,
  //                           //     subSectionIndex,
  //                           //     questionIndex,
  //                           //     checkboxIndex // Pass the specific checkbox index
  //                           //   );
  //                           // }}
  //                         />
  //                       }
  //                       label={checkbox?.value}
  //                       sx={{ textAlign: 'left' }}
  //                     />
  //                   )
  //                 )}
  //               </FormGroup>
  //             </FormControl>
  //           </Grid>
  //         </Grid>
  //       ) : question.qType === 'Star Rating' ? (
  //         <Grid container spacing={1}>
  //           <Grid item xs={12}>
  //             <Box sx={{ mb: 0 }}>
  //               <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
  //                 {question?.questionTitle}
  //                 {question?.isRequired && (
  //                   <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
  //                     *
  //                   </Typography>
  //                 )}
  //               </Typography>
  //               {question.isShowQuestionDesc && (
  //                 <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left', fontSize: '10px' }}>
  //                   {question?.questionDescription}
  //                 </Typography>
  //               )}
  //             </Box>
  //           </Grid>
  //           <Grid item xs={12}>
  //             <Box>
  //               <StyledRating
  //                 value={question?.questionAns || 0}
  //                 initialValue={question?.questionAns || 0}
  //                 // onClick={(newValue) => {
  //                 //   handleInputAreaChange(newValue, sectionIndex, subSectionIndex, questionIndex, question);
  //                 // }}
  //                 name="customized-color"
  //               />
  //             </Box>
  //           </Grid>
  //         </Grid>
  //       ) : question.qType === 'Drop Down' ? (
  //         <Grid container spacing={1}>
  //           <Grid item xs={12}>
  //             <Box sx={{ mb: 0 }}>
  //               <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
  //                 {question?.questionTitle}
  //                 {question?.isRequired && (
  //                   <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
  //                     *
  //                   </Typography>
  //                 )}
  //               </Typography>
  //               {question.isShowQuestionDesc && (
  //                 <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left', fontSize: '10px' }}>
  //                   {question?.questionDescription}
  //                 </Typography>
  //               )}
  //             </Box>
  //           </Grid>
  //           <Grid item xs={12}>
  //             <Box>
  //               <Select
  //                 size="small"
  //                 id={question.id}
  //                 placeholder={`Choose`}
  //                 fullWidth
  //                 value={question.questionAns}
  //                 // onChange={(e) => {
  //                 //   const newValue = e.target.value === question.questionAns ? '' : e.target.value;
  //                 //   handleAnswer(newValue, sectionIndex, subSectionIndex, questionIndex);
  //                 // }}
  //               >
  //                 {question?.dropDownContent?.map(
  //                   (dropDown, dropDownIndex) =>
  //                     dropDown?.isAdd && (
  //                       <MenuItem key={dropDown.id} value={dropDown.value}>
  //                         {dropDown.value}
  //                       </MenuItem>
  //                     )
  //                 )}
  //                 {/* {defaultCountries.map((c) => {
  //                       const countryData = parseCountry(c);
  //                       return (
  //                         <MenuItem key={countryData.iso2} value={countryData.iso2}>
  //                           <FlagImage iso2={countryData.iso2} style={{ marginRight: '8px' }} />
  //                           <Typography marginRight="8px">{countryData.name}</Typography>
  //                           <Typography color="gray">+{countryData.dialCode}</Typography>
  //                         </MenuItem>
  //                       );
  //                     })} */}
  //               </Select>
  //               {/* <StyledRating
  //                   value={question?.questionAns || 0}
  //                   initialValue={question?.questionAns || 0}
  //                   onClick={(newValue) =>{
  //                     handleInputAreaChange(newValue, sectionIndex, subSectionIndex, questionIndex, question)}
  //                   }
  //                   name="customized-color"
  //                 /> */}
  //             </Box>
  //           </Grid>
  //         </Grid>
  //       ) : question.qType === 'Yes/No' ? (
  //         <Grid container spacing={1}>
  //           <Grid item xs={12}>
  //             <Box sx={{ mb: 0 }}>
  //               <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
  //                 {question?.questionTitle}
  //                 {question?.isRequired && (
  //                   <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
  //                     *
  //                   </Typography>
  //                 )}
  //               </Typography>
  //               {question.isShowQuestionDesc && (
  //                 <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left', fontSize: '10px' }}>
  //                   {question?.questionDescription}
  //                 </Typography>
  //               )}
  //             </Box>
  //           </Grid>
  //           <Grid item xs={12}>
  //             <Box display="flex" width="100%">
  //               <ToggleButtonGroup
  //                 value={question.questionAns}
  //                 exclusive
  //                 // onChange={(e) => {
  //                 //   const newValue = e.target.value === question.questionAns ? '' : e.target.value;
  //                 //   handleAnswer(newValue, sectionIndex, subSectionIndex, questionIndex);
  //                 // }}
  //                 fullWidth
  //               >
  //                 <ToggleButton size="small" value={'yes'} style={{ flex: 1, justifyContent: 'flex-start' }}>
  //                   <Box display="flex" alignItems="center">
  //                     <Radio
  //                       checked={question.questionAns === 'yes'}
  //                       value={'yes'}
  //                       color="primary"
  //                       size="small"
  //                       // disabled={disabled}
  //                       // disableRipple={disableRipple}
  //                     />
  //                     <Typography variant="button">{'Yes'}</Typography>
  //                   </Box>
  //                 </ToggleButton>

  //                 <ToggleButton size="small" value={'no'} style={{ flex: 1, justifyContent: 'flex-start' }}>
  //                   <Box display="flex" alignItems="center">
  //                     <Radio
  //                       checked={question.questionAns === 'no'}
  //                       value={'no'}
  //                       // disabled={disabled}
  //                       color="primary"
  //                       size="small"
  //                       // disableRipple={disableRipple}
  //                     />
  //                     <Typography variant="button">{'No'}</Typography>
  //                   </Box>
  //                 </ToggleButton>
  //               </ToggleButtonGroup>
  //             </Box>
  //           </Grid>
  //         </Grid>
  //       ) : (
  //         ''
  //       )}
  //     </React.Fragment>
  //   );
  // };
  return (
    <>
      {isVisitSummary ? (""
        // <View style={[styles.boxingView, { paddingBottom: 20 }]}>
        //   {invoice?.content?.sections?.map((secItem, sIndex) => {
        //     function isAnswerValid(questionsContent) {
        //       return questionsContent.map((question) => {
        //         const {
        //           qType,
        //           questionAns,
        //           matrixRowsArr,
        //           radioBtnContent,
        //           checkBoxContent,
        //           dropDownContent,
        //           signature,
        //         } = question;

        //         switch (qType) {
        //           case 'Short Text':
        //           case 'Long Text':
        //             return !!questionAns; // Check if the answer exists

        //           case 'Signature':
        //             return !!signature; // Check if the answer exists

        //           case 'Drop Down':
        //             return dropDownContent.some(
        //               (item) =>
        //                 item?.value &&
        //                 (!item.subDropDownContent?.length || item.subDropDownContent.every((sub) => sub.value))
        //             );

        //           case 'Select Matrix':
        //             return matrixRowsArr.some((row) => row.columns.includes(true)); // Check if any row has a true column

        //           case 'Checkboxes':
        //             return checkBoxContent.some((item) => item.valueAns); // Check if any checkbox is selected

        //           case 'Radio Button':
        //             return radioBtnContent.some((item) => item.value); // Check if any radio button has a value

        //           default:
        //             return false; // Default to false if qType is unknown
        //         }
        //       });
        //     }

        //     // Example usage with both JSON structures
        //     const isSectionValid = (section) => {
        //       const { questionsContent } = section;
        //       if (section.type === 'section') {
        //         return isAnswerValid(questionsContent);
        //       } else {
        //         return isAnswerValid([section]);
        //       }
        //     };

        //     const isFound = secItem?.questionsContent?.some((element) => {
        //       return isSectionValid(element).includes(true) && isShowNotes;
        //     });

        //     return (
        //       <View key={secItem?.id}>
        //         <>
        //           {isFound && (
        //             <>
        //               <Text style={[styles.secTitle, styles.mb8]}>{`${secItem?.sectionTitle || ''}` || '-----'}</Text>
        //               {secItem?.sectionDescription && (
        //                 <Text style={styles.descStyle}>{secItem?.sectionDescription || ''}</Text>
        //               )}
        //             </>
        //           )}

        //           {secItem?.questionsContent?.map((questItem, qestIndex) => {
        //             return questItem?.type === 'section' ? (
        //               <>
        //                 <RenderSection isFound={isFound} questItem={questItem} qestIndex={qestIndex} />
        //               </>
        //             ) : (
        //               <RenderQuestion
        //                 length={secItem?.questionsContent && secItem?.questionsContent?.length}
        //                 questItem={questItem}
        //                 qestIndex={`${qestIndex + 1}.`}
        //               />
        //             );
        //           })}
        //         </>
        //       </View>
        //     );
        //   })}

        //   {serAndPkgs && serAndPkgs.length > 0 && (
        //     <View style={styles.table}>
        //       <View style={styles.tableHeader}>
        //         <View style={styles.tableRow}>
        //           <View style={[styles.tableCell_3, styles.tableBorder]}>
        //             <Text style={styles.subtitle2}>Code</Text>
        //             <Text style={styles.titleArabic1}>الرمز</Text>
        //           </View>
        //           <View style={[styles.tableCell_5, styles.tableBorder]}>
        //             <Text style={styles.subtitle2}>Desc.</Text>
        //             <Text style={styles.titleArabic1}> وصف الخدمات</Text>
        //           </View>
        //           <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
        //             <Text style={styles.subtitle2}>Qty</Text>
        //             <Text style={styles.titleArabic1}> العدد</Text>
        //           </View>
        //           <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
        //             <Text style={styles.subtitle2}>price</Text>
        //             <Text style={styles.titleArabic1}> سعر الجلسة</Text>
        //           </View>
        //           <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
        //             <Text style={styles.subtitle2}>Gross</Text>
        //             <Text style={styles.titleArabic1}> القيمة الاجمالية</Text>
        //           </View>

        //           <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
        //             <Text style={styles.subtitle2}>Dis.(Amt)</Text>
        //             <Text style={styles.titleArabic1}> الخصم</Text>
        //           </View>
        //           <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
        //             <Text style={styles.subtitle2}>VAT(%)</Text>
        //             <Text style={styles.titleArabic1}>نسبة ض ق م</Text>
        //           </View>
        //           <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
        //             <Text style={styles.subtitle2}>VAT(Amt)</Text>
        //             <Text style={styles.titleArabic1}> ض ق م</Text>
        //           </View>
        //           <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
        //             <Text style={styles.subtitle2}>Net(Amt)</Text>
        //             <Text style={styles.titleArabic1}> الصافي المبلغ</Text>
        //           </View>
        //         </View>
        //       </View>
        //       <View style={styles.tableBody}>{serAndPkgs?.map((item) => tablePrintCell(item))}</View>
        //     </View>
        //   )}

        //   {invoice?.body_chart?.length > 0 && (
        //     <>
        //       <View style={{ alignItems: 'right', flexDirection: 'column' }}>
        //         <Text style={[styles.sectionTitle, styles.mb8]}>Body Charts</Text>
        //       </View>
        //       <View style={[styles.tableRow, styles.noBorder, styles.mtb3]}>
        //         <View style={{ flexDirection: 'row', justifyContent: 'flex-start', width: '100%' }}>
        //           {invoice?.body_chart?.map((bItem) => (
        //             <View style={{ margin: 1 }}>
        //               <Image source={bItem?.chart || '-'} style={{ height: 150, width: 200 }} alt="chart" />
        //             </View>
        //           ))}
        //         </View>
        //       </View>
        //     </>
        //   )}
        // </View>
      ) : (
        <Document>
          <Page style={styles.page}>
            {/* {isVisitSummary ? (
              <></>
            ) : ( */}
              <View style={[{ backgroundColor: '#f7f7f7', paddingTop: 20, marginBottom: '10px' }, styles.boxingView]}>
                <View style={[styles.gridContainer, styles.mb40]}>
                  <View style={{ alignItems: 'right', flexDirection: 'column' }}>
                    <Text style={styles.h3}>{invoice?.template_information?.name || '-'}</Text>
                  </View>
                  {/* <Image source={logoname} style={{ height: 32 }} /> */}
                  <Image source={invoice?.business_unit_information?.image || '-'} style={{ height: 40 }} />
                </View>

                <View style={[styles.gridContainer, { marginTop: -20, marginBottom: 10 }]}>
                  <View style={styles.col3}>
                    <View style={styles.mtb3}>
                      <Text style={styles.titleEng1}>
                        Name / <Text style={styles.titleArabic1}>اسم </Text>
                      </Text>
                      <Text
                        style={styles.subTitle}
                      >{`${invoice?.patient_information?.first_name || ''} ${invoice?.patient_information?.middle_name || ''} ${
                        invoice?.patient_information?.family_name || ''
                      } `}</Text>
                    </View>

                    <View style={styles.mtb3}>
                      <Text style={styles.titleEng1}>
                        MRN / <Text style={styles.titleArabic1}>رقم الملف </Text>
                      </Text>
                      <Text style={styles.subTitle}>{`${invoice?.patient_information?.patient_mrn || '-'}`}</Text>
                    </View>

                    <View style={styles.mtb3}>
                      <Text style={styles.titleEng1}>
                        Nationality / <Text style={styles.titleArabic1}>الجنسية</Text>
                      </Text>
                      <Text style={styles.subTitle}>{`${invoice?.patient_information?.country_information?.name || '-'}`}</Text>
                    </View>

                    <View style={styles.mtb3}>
                      <Text style={styles.titleEng1}>
                        Identification No / <Text style={styles.titleArabic1}>رقم الهوية / الاقامة</Text>
                      </Text>
                      <Text style={styles.subTitle}>{`${invoice?.patient_information?.iqama_id_no || '-'}`}</Text>
                    </View>
                  </View>

                  <View style={[styles.col3]}>
                    <View style={styles.mtb3}>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Doctor Name / <Text style={styles.titleArabic1}>اسم الطبيب</Text>
                        </Text>
                        <Text style={styles.subTitle}>{`${invoice?.practitioner_information?.name || '-'}`}</Text>
                      </View>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Speciality / <Text style={styles.titleArabic1}>التخصص</Text>
                        </Text>
                        <Text
                          style={styles.subTitle}
                        >{`${invoice?.specialty_information?.name || '-'}`}</Text>
                      </View>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Appointment Date / <Text style={styles.titleArabic1}>تاريخ الموعد</Text>
                        </Text>
                        <Text style={styles.subTitle}>{`${
                          invoice?.appointment_information?.appointment_date ? getDateFormate(new Date(invoice?.appointment_information?.appointment_date)) : ''
                        }`}</Text>
                      </View>

                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Visit No / <Text style={styles.titleArabic1}>رقم الزيارة</Text>
                        </Text>
                        <Text style={styles.subTitle}>{`${invoice?.appointment_information?.appointment_id || '-'}`}</Text>
                      </View>

                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Created by / <Text style={styles.titleArabic1}></Text>
                        </Text>
                        <Text style={styles.subTitle}>{`${invoice?.created_by_information?.name || '-'}`}</Text>
                      </View>
                    </View>
                  </View>
                  <View style={[styles.col3, { textAlign: 'right' }]}>
                    <Text style={styles.subTitleArabic}>{invoice?.business_unit_information?.name || ''}</Text>
                    <Text style={styles.titleEng1}>
                      Doc no:{' '}
                      <Text style={styles.subTitle}>{` ${invoice?.template_information?.template_code}` || '-'}</Text>
                    </Text>
                    <Text style={styles.titleEng1}>
                      Version: <Text style={styles.subTitle}>{invoice?.version_code || '_'}</Text>
                    </Text>
                    <Text style={styles.titleEng1}>
                      Version Date:{' '}
                      <Text style={styles.subTitle}>
                        {invoice?.version_date ? `${getDateFormate(new Date(invoice?.version_date))}` : '_'}
                      </Text>
                    </Text>
                  </View>
                </View>
              </View>
            {/* )} */}

            <View style={[styles.boxingView, { paddingBottom: 20 }]}>
              {/* {invoice?.content?.sections?.map((secItem, sIndex) => {
                function isAnswerValid(questionsContent) {
                  return questionsContent.map((question) => {
                    const {
                      qType,
                      questionAns,
                      matrixRowsArr,
                      radioBtnContent,
                      checkBoxContent,
                      dropDownContent,
                      signature,
                    } = question;

                    switch (qType) {
                      case 'Short Text':
                      case 'Long Text':
                        return !!questionAns; // Check if the answer exists

                      case 'Signature':
                        return !!signature; // Check if the answer exists

                      case 'Drop Down':
                        return dropDownContent.some(
                          (item) =>
                            item?.value &&
                            (!item.subDropDownContent?.length || item.subDropDownContent.every((sub) => sub.value))
                        );

                      case 'Select Matrix':
                        return matrixRowsArr.some((row) => row.columns.includes(true)); // Check if any row has a true column

                      case 'Checkboxes':
                        return checkBoxContent.some((item) => item.valueAns); // Check if any checkbox is selected

                      case 'Radio Button':
                        return radioBtnContent.some((item) => item.value); // Check if any radio button has a value

                      default:
                        return false; // Default to false if qType is unknown
                    }
                  });
                }

                // Example usage with both JSON structures
                const isSectionValid = (section) => {
                  const { questionsContent } = section;
                  if (section.type === 'section') {
                    return isAnswerValid(questionsContent);
                  } else {
                    return isAnswerValid([section]);
                  }
                };

                const isFound = secItem?.questionsContent?.some((element) => {
                  return isSectionValid(element).includes(true) && isShowNotes;
                });

                return (
                  <View key={secItem?.id}>
                    <>
                      {isFound && (
                        <>
                          <Text style={[styles.secTitle, styles.mb8]}>
                            {`${secItem?.sectionTitle || ''}` || '-----'}
                          </Text>
                          {secItem?.sectionDescription && (
                            <Text style={styles.descStyle}>{secItem?.sectionDescription || ''}</Text>
                          )}
                        </>
                      )}

                      {secItem?.questionsContent?.map((questItem, qestIndex) => {
                        return questItem?.type === 'section' ? (
                          <>
                            <RenderSection isFound={isFound} questItem={questItem} qestIndex={qestIndex} />
                          </>
                        ) : (
                          <RenderQuestion
                            length={secItem?.questionsContent && secItem?.questionsContent?.length}
                            questItem={questItem}
                            qestIndex={`${qestIndex + 1}.`}
                          />
                        );
                      })}
                    </>
                  </View>
                );
              })} */}
              {/* {invoice?.content?.sections?.map((section, sectionIndex) => {
                if (section.type === "section") {
                  return (
                    <View key={section.id}>
                      {section.sectionTitle && (
                        <Text style={styles.secTitle}>
                          {`${sectionIndex + 1}. ${section.sectionTitle}`}
                        </Text>
                      )}
                      {section.sectionDescription && (
                        <Text style={styles.descStyle}>{section.sectionDescription}</Text>
                      )}

                      {section.questionsContent?.map((question, questionIndex) => (
                        <RenderQuestion
                          key={question.id}
                          questItem={question}
                          qestIndex={`${sectionIndex + 1}.${questionIndex + 1}`}
                        />
                      ))}
                    </View>
                  );
                } else if (section.type === "question") {
                  return (
                    <View key={section.id}>
                      {section.sectionTitle && (
                        <Text style={styles.secTitle}>
                          {`${sectionIndex + 1}. ${section.sectionTitle}`}
                        </Text>
                      )}
                      {section.sectionDescription && (
                        <Text style={styles.descStyle}>{section.sectionDescription}</Text>
                      )}

                      {section.questionsContent?.map((question, questionIndex) => (
                        <RenderQuestion
                          key={question.id}
                          questItem={question}
                          qestIndex={`${sectionIndex + 1}.${questionIndex + 1}`}
                        />
                      ))}
                    </View>
                  );
                } else {
                  return null;
                }
              })} */}

              {/* {invoice?.content?.sections?.map((section, sectionIndex) => (
                <>
                {renderSections(section)} */}
                  {/* {section?.questionsContent?.map((subSection, subSectionIndex) =>
                    subSection?.type === 'section'
                      ? ''
                      : 
                      renderSections(subSection)
                      // renderQuestions(subSection, sectionIndex, null, subSectionIndex)
                  )} */}
                {/* </>
              ))} */}

              {invoice?.content?.sections?.map((section) => (
                <View key={section.id} style={styles.section}>
                  {/* Render each section */}
                  <Text style={{ fontWeight: 'bold', fontSize: 12, marginBottom: 10 }}>
                    {section.sectionTitle}
                  </Text>
                  {/* Render Questions for this Section */}
                  {section.questionsContent.map((question) => renderQuestions(question))}
                </View>
              ))}


              {serAndPkgs && serAndPkgs.length > 0 && (
                <View style={styles.table}>
                  <View style={styles.tableHeader}>
                    <View style={styles.tableRow}>
                      <View style={[styles.tableCell_3, styles.tableBorder]}>
                        <Text style={styles.subtitle2}>Code</Text>
                        <Text style={styles.titleArabic1}>الرمز</Text>
                      </View>
                      <View style={[styles.tableCell_5, styles.tableBorder]}>
                        <Text style={styles.subtitle2}>Desc.</Text>
                        <Text style={styles.titleArabic1}> وصف الخدمات</Text>
                      </View>
                      <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
                        <Text style={styles.subtitle2}>Qty</Text>
                        <Text style={styles.titleArabic1}> العدد</Text>
                      </View>
                      <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                        <Text style={styles.subtitle2}>price</Text>
                        <Text style={styles.titleArabic1}> سعر الجلسة</Text>
                      </View>
                      <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                        <Text style={styles.subtitle2}>Gross</Text>
                        <Text style={styles.titleArabic1}> القيمة الاجمالية</Text>
                      </View>

                      <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                        <Text style={styles.subtitle2}>Dis.(Amt)</Text>
                        <Text style={styles.titleArabic1}> الخصم</Text>
                      </View>
                      <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
                        <Text style={styles.subtitle2}>VAT(%)</Text>
                        <Text style={styles.titleArabic1}>نسبة ض ق م</Text>
                      </View>
                      <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                        <Text style={styles.subtitle2}>VAT(Amt)</Text>
                        <Text style={styles.titleArabic1}> ض ق م</Text>
                      </View>
                      <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                        <Text style={styles.subtitle2}>Net(Amt)</Text>
                        <Text style={styles.titleArabic1}> الصافي المبلغ</Text>
                      </View>
                    </View>
                  </View>
                  <View style={styles.tableBody}>{serAndPkgs?.map((item) => tablePrintCell(item))}</View>
                </View>
              )}

              {invoice?.body_chart?.length > 0 && (
                <>
                  <View style={{ alignItems: 'right', flexDirection: 'column' }}>
                    <Text style={[styles.sectionTitle, styles.mb8]}>Body Charts</Text>
                  </View>
                  <View style={[styles.tableRow, styles.noBorder, styles.mtb3]}>
                    <View style={{ flexDirection: 'row', justifyContent: 'flex-start', width: '100%' }}>
                      {invoice?.body_chart?.map((bItem) => (
                        <View style={{ margin: 1 }}>
                          <Image source={bItem?.chart || '-'} style={{ height: 150, width: 200 }} alt="chart" />
                        </View>
                      ))}
                    </View>
                  </View>
                </>
              )}
            </View>
            {/* {isVisitSummary ? (
              <></>
            ) : ( */}
              <View style={[styles.stampImgBox, styles.mb40]}>
                {invoice?.practitioner_information?.signature && (
                  <Image
                    source={invoice?.practitioner_information?.signature || '-'}
                    style={{ height: 50, marginRight: 2 }}
                  />
                )}
                {invoice?.practitioner_information?.stamp && (
                  <Image
                    source={invoice?.practitioner_information?.stamp || '-'}
                    style={{ height: 50, marginLeft: 2 }}
                  />
                )}
              </View>
            {/* )} */}
            {/* {isVisitSummary ? (
              <></>
            ) : ( */}
              <>
                {/* page numbering */}
                <Text style={styles.createdBy} fixed>
                  {`Printed By: ${printedName || ''}`}
                </Text>
                <Text
                  style={styles.pageNumber}
                  render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
                  fixed
                />
              </>
            {/* )} */}
          </Page>
        </Document>
      )}
    </>
  );
}
