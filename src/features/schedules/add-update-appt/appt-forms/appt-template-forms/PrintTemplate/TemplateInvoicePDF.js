import PropTypes from 'prop-types';
import React from 'react';
import { Page, Svg, Rect, View, Polygon, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { getDateFormate, getDiscountAmount, getGrossAmount } from 'src/constants/helper';
import { fNumber } from 'src/utils/formatNumber';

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
    borderRadius: "50%",
    borderWidth: 1,
    borderColor: 'black',
    marginRight: 15,
    marginTop: -2,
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
  section: {
    padding: '8px 0',
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#DFE3E8',
  },
  questionTitle: {
    marginBottom: 5,
  },
  questionDescription: {
    marginBottom: 5,
  },
  answer: {
    marginBottom: 5,
    color: '#555',
  },
  signatureImage: {
    width: 200,
    height: 100,
  },
  matrixContainer: {
    border: '1px solid black',
    marginVertical: 5,
    padding: 5,
  },
  matrixHeaderRow: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    borderBottom: '1px solid black',
  },
  matrixRow: {
    flexDirection: 'row',
    borderBottom: '1px solid black',
  },
  matrixCell: {
    padding: 5,
    flex: 1,
    textAlign: 'center',
    borderRight: '1px solid black',
  },
  lastCell: {
    borderRight: 'none', // Remove right border for the last column
  },
});

TemplateInvoicePDF.propTypes = {
  invoice: PropTypes.object.isRequired,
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

  const language = invoice?.template_information?.language;

  console.log(language,"language");
  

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

  const stripHtmlTags = (html) => {
    if (!html) return '';
    return html.replace(/<\/?[^>]+(>|$)/g, '');
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Intl.DateTimeFormat('en-GB', options).format(date);
  };

  // const renderQuestions = (question) => {
  //   return (
  //     <View key={question.id} style={styles.section}>
  //       {/* Question Title */}
  //       <Text style={styles.questionTitle}>
  //         {question?.questionTitle}
  //         {question?.isRequired && <Text style={{ color: 'red' }}> *</Text>}
  //       </Text>

  //       {/* Question Description */}
  //       {question?.isShowQuestionDesc && (
  //         <Text style={styles.questionDescription}>{question?.questionDescription}</Text>
  //       )}

  //       {/* Render Answer */}
  //       <Text style={styles.answer}>
  //         {question.qType === 'Short Text'
  //           ? question.questionAns || 'No answer provided'
  //           : question.qType === 'Drop Down'
  //           ? question.questionAns || 'No answer provided'
  //           : question.qType === 'Date'
  //           ? question.questionAns
  //             ? new Date(question.questionAns).toLocaleDateString()
  //             : 'No answer provided'
  //           : question.qType === 'Checkboxes'
  //           ? question.checkBoxContent
  //               ?.filter((checkbox) => checkbox.valueAns)
  //               ?.map((checkbox) => checkbox.value)
  //               ?.join(', ') || 'No selections made'
  //           : question.qType === 'Radio Button'
  //           ? question.questionAns || 'No selection made'
  //           : question.qType === 'Yes/No'
  //           ? question.questionAns || 'No selection made'
  //           : question.qType === 'Terms and Conditions'
  //           ? question.questionAns
  //             ? 'Accepted'
  //             : 'Not Accepted'
  //           : question.qType === 'Star Rating'
  //           ? `Rating: ${question.questionAns || 0}`
  //           : question.qType === 'Signature'
  //           ? ''
  //           : ''}
  //       </Text>

  //       {/* Render Image for Signature if available */}
  //       {question.qType === 'Signature' && question?.questionAns && (
  //         <Image source={{ uri: question?.questionAns }} style={styles.signatureImage} />
  //       )}
  //       {/* Render Image for Signature if available */}
  //       {question.qType === 'Long Text' && question?.longText && (
  //         <Text style={styles.answer}>{stripHtmlTags(question.longText)}</Text>
  //       )}
  //     </View>
  //   );
  // };
  const renderQuestions = (question) => {
    return (
      <View key={question.id} style={styles.section}>
        {/* Question Title */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          {/* English Title */}
          {language !== "arabic" &&
          question?.questionTitle &&
          <Text style={styles.questionTitle}>{question?.questionTitle}</Text>
          }

          {/* Arabic Title */}
          {language !== "english" && 
          question?.questionTitleArabic &&
          <Text style={[styles.questionTitle, { textAlign: 'right', writingDirection: 'rtl' }]}>
            {question?.questionTitleArabic}
          </Text>
          }
        </View>
  
        {/* Question Description */}
        {question?.isShowQuestionDesc && (
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            {/* English Description */}
            {language !== "arabic" && 
            question?.questionDescription &&
            <Text style={styles.questionDescription}>{question?.questionDescription}</Text>
            }
  
            {/* Arabic Description */}
            {language !== "english" && 
            question?.questionDescriptionArabic &&
            <Text style={[styles.questionDescription, { textAlign: 'right', writingDirection: 'rtl' }]}>
              {question?.questionDescriptionArabic}
            </Text>
            }
          </View>
        )}
  
        {/* Render Answer */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {language !== "arabic" && 
          <Text style={styles.answer}>
            {question.qType === 'Short Text'
              ? question.questionAns || 'No answer provided'
              : question.qType === 'Drop Down'
              ? question.questionAns || 'No answer provided'
              : question.qType === 'Date'
              ? question.questionAns
                ? formatDate(question.questionAns)
                : 'No answer provided'
              : question.qType === 'Yes/No'
              ? question.questionAns || 'No selection'
              : question.qType === 'Star Rating'
              ? `Rating: ${question.questionAns || 0}`
              : question.qType === 'Signature'
              ? ''
              : ''}
          </Text>
        }
  
        {/* Arabic Answer */}
        {language !== "english" && question?.questionTitleArabic &&
          <Text style={[styles.answer, { textAlign: 'right', writingDirection: 'rtl' }]}>
            {question.qType === 'Short Text'
              ? question.questionAnsArabic || ''
              : question.qType === 'Drop Down'
              ? question.questionAnsArabic || ''
              : question.qType === 'Date'
              ? question.questionAnsArabic
                ? formatDate(question.questionAnsArabic)
                : ''
              : question.qType === 'Yes/No'
              ? question.questionAnsArabic || ''
              : question.qType === 'Star Rating'
              ? `Rating: ${question.questionAnsArabic || 0}`
              : question.qType === 'Signature'
              ? ''
              : ''}
          </Text>
        }
        </View>
  
        {/* Render Image for Signature if available */}
        {question.qType === 'Signature' && question?.questionAns && (
          <Image source={{ uri: question?.questionAns }} style={styles.signatureImage} />
        )}
  
        {/* Render Long Text */}
        {question.qType === 'Long Text' && question?.longText && (
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            {/* English Long Text */}
            <Text style={styles.answer}>{stripHtmlTags(question.longText)}</Text>
  
            {/* Arabic Long Text */}
            <Text style={[styles.answer, { textAlign: 'right', writingDirection: 'rtl' }]}>
              {stripHtmlTags(question.longTextArabic)}
            </Text>
          </View>
        )}

        {/* Render Radio Button */}
        {question.qType === 'Radio Button' && question?.questionAns && ( 
          <View
            style={styles[{ padding: '0px 0', flexDirection: 'row', width: '100%' }]}
            key={question?.id}
          >
          <View
            style={[
              styles.tableCell_2,
              {
                display: 'flex',
                flexDirection:  'column',
                justifyContent:'flex-end',
                flexWrap: 'nowrap',
                width: '400px',
              },
            ]}
          >
            {question.radioBtnContent?.map((radioItem, index) => {
              const isRadioAns = question?.questionAns === radioItem?.value;
              return (
                radioItem?.value &&
                radioItem?.isAdd && (
                  <View
                   key={index}
                   style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: '300px',
                    marginRight: '10px',
                  }}
                   >
                    <View 
                      style={[
                        styles.radioButton, 
                        isRadioAns && styles.radioButtonSelected
                      ]} 
                    />
                    <Text style={(styles.radioLabel, [{ fontWeight: !isRadioAns && 500 }])}>
                      {radioItem?.value}
                    </Text>
                  </View>
                )
              );
            })}
          </View>      
          </View> 
        )}

        {/* Render Checkboxes */}
        {question.qType === 'Checkboxes' && ( 
            <View
              style={styles[{ padding: '0px', flexDirection: 'row', width: '100%' }]}
              key={question?.id}
            >
              <View
                style={[
                  styles.tableCell_2,
                  {
                    display: 'flex',
                    flexDirection:  'column',
                    justifyContent:'flex-end',
                    flexWrap: 'nowrap',
                    width: '400px',
                  },
                ]}
              >
                {question?.checkBoxContent?.map(
                  (checkBoxItem, index) =>
                    checkBoxItem?.isAdd && (
                      <View
                        key={index}
                        style={{
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                          width: '300px',
                          marginRight: '10px',
                        }}
                      >
                        <View
                          style={{
                            width: '10px',
                            height: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Svg width={25} height={25} viewBox="0 0 100 100">
                            <Rect
                              x="10"
                              y="10"
                              width={80}
                              height={80}
                              fill={checkBoxItem?.valueAns ? '#000' : '#ddd'}
                              strokeWidth="1"
                              stroke="#000"
                            />
                          </Svg>
                        </View>
                        <View
                          style={{
                            marginLeft: '10px',
                            padding: '5px',
                          }}
                        >
                          <Text>{checkBoxItem?.value ? `✅ ${checkBoxItem?.value}` : 'N/A'}</Text>
                        </View>
                      </View>
                    )
                )}
              </View>
            </View>    
        )}

        {/* Render Terms and Conditions */}
        {question.qType === 'Terms and Conditions' && question?.questionAns && (
          <View
          style={{
            padding: '0px 0',
            flexDirection: 'row',
          }}
          key={question?.id}
        >
          <View
            style={[
              styles.checkBoxButton,
              { margin: '0 5px 5px 0 !important' },
              Boolean(question?.questionAns) && styles.checkBoxButtonSelected,
            ]}
          />
           <Text style={styles.subtitle2}>{`${question?.questionTitle}`}</Text>
            {question?.questionDescription && (
              <Text style={styles.descStyle}>
                {question?.questionDescription ? `(${question?.questionDescription})` : ''}
              </Text>
            )}
        </View>
        )}        

       {/* Render Select Matrix */}
      {question.qType === 'Select Matrix' && (
        <View style={styles.matrixContainer}>
          {/* Render Matrix Header */}
          <View style={styles.matrixHeaderRow}>
            {/* Empty Cell for Row Headers */}
            <Text style={[styles.matrixCell, styles.lastCell]}> </Text>
            {question?.matrixColumnsArr.map((column, colIndex) => (
              <Text key={colIndex} style={[styles.matrixCell, colIndex === question.matrixColumnsArr.length - 1 && styles.lastCell]}>
                {column}
              </Text>
            ))}
          </View>

          {/* Render Matrix Rows */}
          {question?.matrixRowsArr.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.matrixRow}>
              {/* Render Row Header */}
              <Text style={[styles.matrixCell, styles.lastCell]}>{row.name}</Text>

              {/* Render Row Columns */}
              {row.columns.map((colValue, colIndex) => (
                <Text
                  key={colIndex}
                  style={[styles.matrixCell, colIndex === row.columns.length - 1 && styles.lastCell]}
                >
                  {colValue ? '✔️' : ''}
                </Text>
              ))}
            </View>
          ))}
        </View>
      )}
      </View>
    );
  };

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
                    {language !== "arabic" && "Name"}
                    {language !== "english" && <>/ <Text style={styles.titleArabic1}>اسم </Text></>}
                    </Text>
                    <Text
                      style={styles.subTitle}
                    >{`${invoice?.patient_information?.first_name || ''} ${invoice?.patient_information?.middle_name || ''} ${
                      invoice?.patient_information?.family_name || ''
                    } `}</Text>
                  </View>

                  <View style={styles.mtb3}>
                    <Text style={styles.titleEng1}>
                      {language !== "arabic" && "MRN"}
                      {language !== "english" && <>/ <Text style={styles.titleArabic1}>رقم الملف </Text></>}
                    </Text>
                    <Text style={styles.subTitle}>{`${invoice?.patient_information?.patient_mrn || '-'}`}</Text>
                  </View>

                  <View style={styles.mtb3}>
                    <Text style={styles.titleEng1}>
                    {language !== "arabic" && "Nationality"}
                    {language !== "english" && <>/ <Text style={styles.titleArabic1}>الجنسية</Text></>}
                    </Text>
                    <Text style={styles.subTitle}>{`${invoice?.patient_information?.country_information?.name || '-'}`}</Text>
                  </View>

                  <View style={styles.mtb3}>
                    <Text style={styles.titleEng1}>
                    {language !== "arabic" && "Identification No"}
                    {language !== "english" && <>/ <Text style={styles.titleArabic1}>رقم الهوية / الاقامة</Text></>}
                    </Text>
                    <Text style={styles.subTitle}>{`${invoice?.patient_information?.iqama_id_no || '-'}`}</Text>
                  </View>
                </View>
                <View style={[styles.col3]}>
                  <View style={styles.mtb3}>
                    <View style={styles.mtb3}>
                      <Text style={styles.titleEng1}>
                      {language !== "arabic" && "Doctor Name"}
                      {language !== "english" && <>/ <Text style={styles.titleArabic1}>اسم الطبيب</Text></>}
                      </Text>
                      <Text style={styles.subTitle}>{`${invoice?.practitioner_information?.name || '-'}`}</Text>
                    </View>
                    <View style={styles.mtb3}>
                      <Text style={styles.titleEng1}>
                      {language !== "arabic" && "Speciality"}
                      {language !== "english" && <>/ <Text style={styles.titleArabic1}>التخصص</Text></>}
                      </Text>
                      <Text
                        style={styles.subTitle}
                      >{`${invoice?.specialty_information?.name || '-'}`}</Text>
                    </View>
                    <View style={styles.mtb3}>
                      <Text style={styles.titleEng1}>
                      {language !== "arabic" && "Appointment Date"}
                      {language !== "english" && <>/ <Text style={styles.titleArabic1}>تاريخ الموعد</Text></>}
                      </Text>
                      <Text style={styles.subTitle}>{`${
                        invoice?.appointment_information?.appointment_date ? getDateFormate(new Date(invoice?.appointment_information?.appointment_date)) : ''
                      }`}</Text>
                    </View>

                    <View style={styles.mtb3}>
                      <Text style={styles.titleEng1}>
                      {language !== "arabic" && "Visit No"}
                      {language !== "english" && <>/ <Text style={styles.titleArabic1}>رقم الزيارة</Text></>}
                      </Text>
                      <Text style={styles.subTitle}>{`${invoice?.appointment_information?.appointment_id || '-'}`}</Text>
                    </View>

                    <View style={styles.mtb3}>
                      <Text style={styles.titleEng1}>
                      {language !== "arabic" && "Created by"}
                      {language !== "english" && <>/ <Text style={styles.titleArabic1}>تم إنشاؤها بواسطة</Text></>}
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
            

            <View style={[styles.boxingView, { paddingBottom: 20 }]}>
              {invoice?.content?.sections?.map((section) => (
                <View key={section.id}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between',  backgroundColor: '#24a7a9', marginBottom: '6px', paddingTop: '4px' }}>
                      {/* English Section Title */}
                      {language !== "arabic" &&
                      <Text style={{ fontWeight: 'bold', fontSize: 12, marginBottom: 10 }}>
                        {section.sectionTitle}
                      </Text>
                      }  

                      {/* Arabic Section Title */}
                      {language !== "english" &&
                      <Text
                        style={{
                          fontWeight: 'bold',
                          fontSize: 12,
                          marginBottom: 10,
                          textAlign: 'right',
                          writingDirection: 'rtl',
                        }}
                      >
                        {section.sectionTitleArabic}
                      </Text>
                      }
                    </View>
                    {section.questionsContent.map((question) => renderQuestions(question))}
                  </View>
              ))}
            </View>

            <View style={[styles.boxingView, { paddingBottom: 20 }]}>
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
