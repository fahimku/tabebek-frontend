import PropTypes from 'prop-types';
import React from 'react';
import { Page, Svg, Rect, View, Polygon, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { getDateFormate, getDiscountAmount, getGrossAmount } from 'src/constants/helper';
import { fNumber } from 'src/utils/formatNumber';

import { extractContent, getAlphaLabel, htmlToPdfComponents, parseHTML } from 'src/utils/formatString';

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
  tempTitle: { 
    backgroundColor: '#222', 
    paddingTop: 8, 
    marginBottom: 8, 
    color: '#fff',
    fontSize: 12,
    fontWeight: 600
  },
  text: {
    color: '#69788f',
    fontSize: 8,
  },
  bold: {
      fontSize: 8,
      fontWeight: "bold",
      color: "#000",
  },
  italic: {
      fontSize: 8,
      fontStyle: "italic",
      color: "#000",
  },
  paragraph: {
      fontSize: 8,
      marginBottom: 2,
      color: "#000",
  },
  list: {
      marginVertical: 5,
  },
  listItem: {
      flexDirection: "row",
      alignItems: "center",
      marginLeft: 8,
      marginVertical: 2,
  },
  bullet: {
      fontSize: 8,
      marginRight: 8,
  },
  listText: {
      fontSize: 8,
  },
});

TreatmentNoteInvoicePDF.propTypes = {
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

export default function TreatmentNoteInvoicePDF({
  show_only_added_clinical_notes,
  invoice,
  printedName,
  isVisitSummary,
}) {
  const isShowNotes = isVisitSummary
    ? !show_only_added_clinical_notes
    : invoice?.template_information?.print_added_notes;

  const newServices = invoice?.referral_appointment?.services.map((value) => {
    return { flag: 'SER', ...value };
  });
  const newPackages = invoice?.referral_appointment?.packages.map((value) => {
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

  const MatrixTableCols = ({ questItem, qestIndex }) => {
    return (
      <>
        <View style={{ width: '100%' }}>
          <Text style={styles.subtitle2}>{`${qestIndex + 1} ${questItem?.questionTitle || ''}` || ''}</Text>
          {questItem?.questionDescription && (
            <Text style={styles.descStyle}>{questItem?.questionDescription || ''}</Text>
          )}
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                {/* <Text style={styles.subtitle2}> {`${sIndex + 1} - ${qestIndex + 1}` || ''}</Text> */}
              </View>
              {questItem &&
                questItem?.matrixColumnsArr &&
                questItem?.matrixColumnsArr.length > 0 &&
                questItem?.matrixColumnsArr.map((value, i) => {
                  return (
                    <View style={[styles.tableCell_3, styles.tableBorder]}>
                      <Text style={styles.subtitle2}>{value || ''}</Text>
                    </View>
                  );
                })}
            </View>
          </View>

          {questItem &&
            questItem?.matrixRowsArr &&
            questItem?.matrixRowsArr?.length > 0 &&
            questItem?.matrixRowsArr.map((item, i) => {
              return (
                <View style={[styles.tableRow]} index={i}>
                  <View style={[styles.tableCell_3, styles.matrixTableBorder]}>
                    <Text style={[styles.subtitle2]}>{item?.name || ''}</Text>
                  </View>
                  {item &&
                    item?.columns &&
                    item?.columns.length > 0 &&
                    item?.columns.map((value, i) => {
                      return (
                        <View style={[styles.tableCell_3, styles.matrixTableBorder]}>
                          <View style={styles.checkBoxOption}>
                            <View style={[styles.checkBoxButton, value && styles.checkBoxButtonSelected]} />
                          </View>
                        </View>
                      );
                    })}
                </View>
              );
            })}
        </View>
      </>
    );
  };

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

  const RenderQuestion = ({ length, questItem, qestIndex }) => {
    const getAnswer = (que) => {
      // const answer = questItem.qType === 'Signature' ? que?.signature : que?.questionAns;
      // const answer = questItem.qType === 'Signature' ? que?.questionAns : que?.questionAns;
      if (questItem.qType === 'Drop Down') {
        // if (answer?.subDropDownContent && answer?.subDropDownContent.length > 0) {
        //   return `${answer?.value ? answer?.value : 'N/A'} - ${answer?.subValue ? answer?.subValue : 'N/A'}`;
        // } else {
        //   return answer?.value || 'N/A';
        // }
        return que?.questionAns || 'N/A';
      } if (questItem.qType === 'Long Text') {
        if (que?.longText === "<p><br></p>") {
          return 'N/A';
        }
        else {
          return que?.longText;
        }
        
      } 
      // else if (questItem.qType === 'signature') {
      //   if (answer) {
      //     return `${answer?.value ? answer?.value : 'N/A'} - ${answer?.subValue ? answer?.subValue : 'N/A'}`;
      //   } else {
      //     return answer?.value || 'N/A';
      //   }
      // } 
      else {
        return que?.questionAns ? que?.questionAns : 'N/A';
      }
    };

    const showAns = getAnswer(questItem);
    const isSkipSection = getAnswer(questItem) === 'N/A' && !isShowNotes;

    // const checkedArr = questItem?.qType === 'Checkboxes' && getAnswer(questItem?.questionAns)?.split(',');

    return (
      <>
        {isSkipSection ? (
          <></>
        ) : (
          <View style={styles.table}>
            <>
              {/* {(showAns || questItem.qType === 'Select Matrix' || questItem.qType === 'Signature') && */}
              {(
                  questItem?.qType === 'Long Text' ? (
                  <View
                  style={styles[qestIndex === length - 1 ? 'tableRowAns' : 'tableRowDashedBorderAns']}
                  key={questItem?.id}
                >
                  <View>
                    <Text style={styles.subtitle2}>{`${qestIndex} ${questItem?.questionTitle}`}</Text>
                    {questItem?.questionDescription && (
                      <Text style={styles.descStyle}>
                        {questItem?.questionDescription ? `(${questItem?.questionDescription})` : ''}
                      </Text>
                    )}
                  </View>
                  <View
                      // style={{
                      //   // padding: '0px 0',
                      //   // flexDirection: 'row',
                      // }}
                      style={{
                        border: '1px dashed #cccccc !important',
                        padding: 10,
                        marginBottom: 10,
                      }}
                  >
                    <Text style={{ paddingLeft: 10, fontWeight: 'medium' }}>{questItem?.longText}</Text>
                    {/* {parseHTML(questItem?.longText, styles)} */}
                  </View>
                </View>
                ) : questItem?.qType === 'Short Text' ? (
                  <View
                  style={styles[qestIndex === length - 1 ? 'tableRowAns' : 'tableRowDashedBorderAns']}
                  key={questItem?.id}
                >
                  <View>
                    <Text style={styles.subtitle2}>{`${qestIndex} ${questItem?.questionTitle}`}</Text>
                    {questItem?.questionDescription && (
                      <Text style={styles.descStyle}>
                        {questItem?.questionDescription ? `(${questItem?.questionDescription})` : ''}
                      </Text>
                    )}
                  </View>
                  <View
                      style={{
                        padding: '0px 0',
                        flexDirection: 'row',
                      }}
                  >
                    <Text style={{ paddingLeft: 10, fontWeight: 'medium' }}>{questItem?.questionAns}</Text>
                  </View>
                </View>
                ) : questItem?.qType === 'Date' ? (
                  <View
                  style={styles[qestIndex === length - 1 ? 'tableRowAns' : 'tableRowDashedBorderAns']}
                  key={questItem?.id}
                >
                  <View>
                    <Text style={styles.subtitle2}>{`${qestIndex} ${questItem?.questionTitle}`}</Text>
                    {questItem?.questionDescription && (
                      <Text style={styles.descStyle}>
                        {questItem?.questionDescription ? `(${questItem?.questionDescription})` : ''}
                      </Text>
                    )}
                  </View>
                  <View
                      style={{
                        padding: '0px 0',
                        flexDirection: 'row',
                      }}
                  >
                    <Text style={{ paddingLeft: 10, fontWeight: 'medium' }}>{getDateFormate(new Date(questItem?.questionAns))}</Text>
                  </View>
                </View>
                ) : questItem?.qType === 'Drop Down' ? (
                  <View
                  style={styles[qestIndex === length - 1 ? 'tableRowAns' : 'tableRowDashedBorderAns']}
                  key={questItem?.id}
                >
                  <View>
                    <Text style={styles.subtitle2}>{`${qestIndex} ${questItem?.questionTitle}`}</Text>
                    {questItem?.questionDescription && (
                      <Text style={styles.descStyle}>
                        {questItem?.questionDescription ? `(${questItem?.questionDescription})` : ''}
                      </Text>
                    )}
                  </View>
                  <View
                      style={{
                        padding: '0px 0',
                        flexDirection: 'row',
                      }}
                  >
                    <Text style={{ paddingLeft: 10, fontWeight: 'medium' }}>{questItem?.questionAns}</Text>
                  </View>
                </View>
                ) : questItem?.qType === 'Radio Button' ? (
                  <>
                    <View
                      style={{
                        padding: '8px 0',
                        flexDirection: 'row',
                        width: '100%',
                      }}
                      key={questItem?.id}
                    >
                      <View style={styles.tableCell_2}>
                        <Text style={styles.subtitle2}>{`${qestIndex} ${questItem?.questionTitle || ''}`}</Text>
                        {questItem?.questionDescription && (
                          <Text style={styles.descStyle}>
                            {questItem?.questionDescription ? `(${questItem?.questionDescription})` : ''}
                          </Text>
                        )}
                      </View>
                      <View
                        style={[
                          styles.tableCell_2,
                          {
                            display: 'flex',
                            flexDirection: questItem?.alignmentRdoOrChbx === 'horizontal' ? 'row' : 'column',
                          },
                        ]}
                      >
                        {questItem?.radioBtnContent?.map((radioItem, index) => {
                          const isRadioAns = questItem?.questionAns === radioItem?.value;
                          return (
                            radioItem?.value &&
                            radioItem?.isAdd && (
                              <View style={styles.radioOption} key={index}>
                                <View style={[styles.radioButton, isRadioAns && styles.radioButtonSelected]} />
                                <Text style={(styles.radioLabel, [{ fontWeight: !isRadioAns && 500 }])}>
                                  {radioItem?.value}
                                </Text>
                              </View>
                            )
                          );
                        })}
                      </View>
                    </View>
                    {questItem?.details && <ShowDetail detailTxt={questItem?.details} />}
                  </>
                ) : questItem?.qType === 'Checkboxes' ? (
                  <>
                    <View
                      style={styles[qestIndex === length - 1 ? 'tableRowAns' : 'tableRowDashedBorderAns']}
                      key={questItem?.id}
                    >
                      <View
                        style={styles[{ padding: '0px 0', flexDirection: 'row', width: '100%' }]}
                        key={questItem?.id}
                      >
                        <View style={styles.tableCell_2}>
                          <Text style={styles.subtitle2}>{`${qestIndex} ${questItem?.questionTitle || ''}`}</Text>
                          {questItem?.questionDescription && (
                            <Text style={styles.descStyle}>
                              {questItem?.questionDescription ? `(${questItem?.questionDescription})` : ''}
                            </Text>
                          )}
                        </View>
                        <View
                          style={[
                            styles.tableCell_2,
                            {
                              display: 'flex',
                              flexDirection: questItem?.alignmentRdoOrChbx === 'horizontal' ? 'row' : 'column',
                              justifyContent:
                                questItem?.alignmentRdoOrChbx === 'horizontal' ? 'space-around' : 'flex-end',
                              flexWrap: 'nowrap',
                              width: '400px', // Adjust based on your layout width
                            },
                          ]}
                        >
                          {questItem?.checkBoxContent?.map(
                            (checkBoxItem, index) =>
                              checkBoxItem?.isAdd && (
                                <View
                                  key={index}
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    width: '300px',
                                    marginRight: index < 4 ? '10px' : '0',
                                  }}
                                >
                                  <View
                                    style={{
                                      width: '20px',
                                      height: '20px',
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
                      {questItem?.details && <ShowDetail detailTxt={questItem?.details} />}
                    </View>
                  </>
                ) : questItem?.qType === 'Terms and Conditions' ? (
                  <>
                    <View
                      style={{
                        // padding: '0px 0',
                        flexDirection: 'row',
                      }}
                    >
                      <Text style={styles.subtitle2}>{`${qestIndex} `}</Text>

                      <View
                        style={[
                          styles.checkBoxButton,
                          
                          Boolean(questItem?.questionAns) && styles.checkBoxButtonSelected,
                        ]}
                      />
                      <Text style={styles.subtitle2}>{`${questItem?.questionTitle}`}</Text>
                      {questItem?.questionDescription && (
                        <Text style={styles.descStyle}>
                          {questItem?.questionDescription ? `(${questItem?.questionDescription})` : ''}
                        </Text>
                      )}
                    </View>
                    <View
                      style={{
                        // padding: '0px 0',
                        flexDirection: 'row',
                      }}
                      key={questItem?.id}
                    >
                      <View style={styles['tableRow']}>
                        <Text style={[styles.checkBoxLabel, { fontWeight: !Boolean(questItem?.questionAns) && 500 }]}>
                          {extractContent(questItem?.termsAndConditions) || 'N/A'}
                        </Text>
                      </View>
                    </View>
                  </>
                ) : questItem?.qType === 'Select Matrix' ? (
                  <MatrixTableCols qestIndex={qestIndex} questItem={questItem} />
                ) : questItem?.qType === 'Signature'? (
                  <View
                    style={styles[qestIndex === length - 1 ? 'tableRowAns' : 'tableRowDashedBorderAns']}
                    key={questItem?.id}
                  >
                    {' '}
                    <View
                      style={{
                        // padding: '0px 0',
                        flexDirection: 'row',
                      }}
                    >
                      <Text style={styles.subtitle2}>{`${qestIndex} ${questItem?.questionTitle}`}</Text>
                      {questItem?.questionDescription && (
                        <Text style={styles.descStyle}>
                          {questItem?.questionDescription ? `(${questItem?.questionDescription})` : ''}
                        </Text>
                      )}
                    </View>
                    <View>
                      {questItem?.questionAns && (
                        <Image source={questItem.questionAns || '-'} style={{ height: 100, width: 150 }} />
                      )}
                    </View>
                  </View>
                ) : (
                  <View
                    style={styles[qestIndex === length - 1 ? 'tableRowAns' : 'tableRowDashedBorderAns']}
                    key={questItem?.id}
                  >
                    <View>
                      <Text style={styles.subtitle2}>{`${qestIndex} ${questItem?.questionTitle}`}</Text>
                      {questItem?.questionDescription && (
                        <Text style={styles.descStyle}>
                          {questItem?.questionDescription ? `(${questItem?.questionDescription})` : ''}
                        </Text>
                      )}
                    </View>
                    {/* {questItem?.qType === 'Long Text' ? (
                      <View
                        style={{
                          padding: '0px 0',
                          flexDirection: 'row',
                        }}
                      >
                        <Text style={{ paddingLeft: 10, fontWeight: 'medium' }}>{htmlToPdfComponents(showAns)}</Text>
                      </View>
                    ) : ( */}
                      <View
                        style={{
                          // padding: '0px 0',
                          flexDirection: 'row',
                        }}
                      >
                        <Text style={{ paddingLeft: 10, fontWeight: 'medium' }}>{questItem.questionAns}</Text>
                      </View>
                    {/* )} */}
                    {questItem?.details && <ShowDetail detailTxt={questItem?.details} />}
                  </View>
                ))}
            </>
          </View>
        )} 
      </>
    );
  };

  const RenderSection = ({ questItem, qestIndex }) => {
    function isAnswerValid(questionsContent) {
      return questionsContent.map((question) => {
        const { qType, questionAns, matrixRowsArr, radioBtnContent, checkBoxContent, dropDownContent, signature } =
          question;

        switch (qType) {
          case 'Short Text':
          case 'Long Text':
            return !!questionAns; // Check if the answer exists

          case 'Signature':
            return !!signature; // Check if the answer exists

          case 'Drop Down':
            return dropDownContent.some(
              (item) =>
                item?.value && (!item.subDropDownContent?.length || item.subDropDownContent.every((sub) => sub.value))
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

    const isFound = questItem?.questionsContent?.some((element) => {
      return isSectionValid(element).includes(true);
    });

    console.log('isFound:::', isFound);

    const isAnswerValidForSkipping = () => {
      const answer = questItem.qType === 'Signature' ? que?.signature : que?.questionAns;

      if (questItem.qType === 'Drop Down') {
        if (answer?.subDropDownContent && answer.subDropDownContent.length > 0) {
          return !!(answer?.value && answer?.subValue);
        } else {
          return !!answer?.value;
        }
      } else if (questItem.qType === 'Signature') {
        return !!answer;
      } else {
        return !!answer;
      }
    };
    const isSkipSection = !isAnswerValidForSkipping && !isShowNotes;

    return (
      <>
        {isSkipSection ? (
          <></>
        ) : (
          <View key={questItem?.id}>
            {isFound ||
              (isShowNotes && (
                <>
                  <Text style={[styles.secTitle, styles.mb2]}>
                    {`${qestIndex + 1}. ${questItem?.sectionTitle}` || '-----'}
                  </Text>
                  {questItem?.sectionDescription && (
                    <Text style={styles.descStyle}>{questItem?.sectionDescription || ''}</Text>
                  )}
                </>
              ))}

            {questItem?.questionsContent?.map((questItem, qstIndex) => {
              const innerNo = getAlphaLabel(qstIndex);
              return (
                <RenderQuestion
                  length={questItem?.questionsContent && questItem?.questionsContent?.length}
                  questItem={questItem}
                  qestIndex={`${innerNo})`}
                />
              );
            })}
          </View>
        )}
      </>
    );
  };

  const invoiceData = invoice?.content?.sections ? invoice?.content?.sections : invoice?.content

  return (
    <>
      {isVisitSummary ? (
        <View style={[styles.boxingView, { paddingBottom: 20 }]}>  
          <Text style={[styles.tempTitle]}>
            {invoice?.template_information?.name || '-'}
          </Text>
          {invoiceData?.map((secItem, sIndex) => {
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
                  longText,
                } = question;

                switch (qType) {
                  case 'Short Text':
                  case 'Drop Down': return !!questionAns;
                  case 'Date': return !!questionAns;
                  case 'Long Text':
                    return !!longText; // Check if the answer exists

                  case 'Signature':
                    return !!questionAns; // Check if the answer exists

                  // case 'Drop Down':
                  //   return dropDownContent.some(
                  //     (item) =>
                  //       item?.value &&
                  //       (!item.subDropDownContent?.length || item.subDropDownContent.every((sub) => sub.value))
                  //   );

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
                      <Text style={[styles.secTitle, styles.mb8]}>{`${secItem?.sectionTitle || ''}` || '-----'}</Text>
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
          })}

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
      ) : (
        <Document>
          <Page style={styles.page}>
            {isVisitSummary ? (
              <></>
            ) : (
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
                      <Text style={styles.subTitle}>{`${invoice?.patient_information?.name || '-'}`}</Text>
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
                        <Text style={styles.subTitle}>{`${invoice?.staff_information?.name || '-'}`}</Text>
                      </View>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Speciality / <Text style={styles.titleArabic1}>التخصص</Text>
                        </Text>
                        <Text
                          style={styles.subTitle}
                        >{`${invoice?.speciality_information?.speciality_name || '-'}`}</Text>
                      </View>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Appointment Date / <Text style={styles.titleArabic1}>تاريخ الموعد</Text>
                        </Text>
                        <Text style={styles.subTitle}>{`${
                          invoice?.appointment_date ? getDateFormate(new Date(invoice?.appointment_date)) : ''
                        }`}</Text>
                      </View>

                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Visit No / <Text style={styles.titleArabic1}>رقم الزيارة</Text>
                        </Text>
                        <Text style={styles.subTitle}>{`${invoice?.appointment_number || '-'}`}</Text>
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
                      <Text style={styles.subTitle}>{` ${invoice?.template_informaion?.template_code}` || '-'}</Text>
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
            )}

            <View style={[styles.boxingView, { paddingBottom: 20 }]}>
              {invoiceData?.map((secItem, sIndex) => {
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
              })}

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
            {isVisitSummary ? (
              <></>
            ) : (
              <View style={[styles.stampImgBox, styles.mb40]}>
                {invoice?.staff_basic_information?.signature && (
                  <Image
                    source={invoice?.staff_basic_information?.signature || '-'}
                    style={{ height: 50, marginRight: 2 }}
                  />
                )}
                {invoice?.staff_basic_information?.stamp && (
                  <Image
                    source={invoice?.staff_basic_information?.stamp || '-'}
                    style={{ height: 50, marginLeft: 2 }}
                  />
                )}
              </View>
            )}
            {isVisitSummary ? (
              <></>
            ) : (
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
            )}
          </Page>
        </Document>
      )}
    </>
  );
}
