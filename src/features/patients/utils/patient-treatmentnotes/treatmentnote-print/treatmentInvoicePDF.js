import PropTypes from 'prop-types';
import React from 'react';
import { Page, Svg, View, Polygon, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { pdfAbelFont, pdfTajawalFont } from 'src/fonts/fonts';
import { getDateFormate, getDiscountAmount, getGrossAmount } from 'src/constants/helper';
import { fNumber } from 'src/utils/formatNumber';
import { extractContent } from 'src/utils/formatString';
import parse from 'html-react-parser';
import Html from 'react-pdf-html';

import html2canvas from 'html2canvas';

// utils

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
    marginBottom: 3,
    color: '#354058',
    fontSize: 9,
  },
  titleArabic1: {
    color: '#8898B3',
    fontSize: 8,
  },
  subTitleArabic: {
    color: '#354058',
    fontSize: 9,
    fontFamily: 'Tajawal',
  },
  subTitle: {
    color: '#354058',
    fontSize: 10,
    fontFamily: 'Abel',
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
  subtitle2: { fontSize: 9, fontWeight: 700 },
  descStyle: { fontSize: 7, fontWeight: 500 },
  alignRight: { textAlign: 'right' },
  alignCenter: { textAlign: 'center' },
  page: {
    fontSize: 9,
    lineHeight: 1.6,
    fontFamily: 'Tajawal',
    backgroundColor: '#fff',
    textTransform: 'capitalize',
    // paddingTop: 10,
    // paddingRight: 0,
    // paddingLeft: 0,
    padding: 10,
  },
  boxingView: {
    paddingHorizontal: 25,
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
});

// ----------------------------------------------------------------------

TreatmentNoteInvoicePDF.propTypes = {
  invoice: PropTypes.object.isRequired,
};

export default function TreatmentNoteInvoicePDF({ invoice, printedName }) {
  const convertHtmlStringToImage = async (htmlString) => {
    // Create a temporary div to hold the HTML
    const tempDiv = document.createElement('div');
    tempDiv.style.position = 'absolute';
    tempDiv.style.left = '-9999px'; // Hide it off-screen
    tempDiv.style.width = '100vw'; // Set width to full viewport width
    tempDiv.style.height = '100vh'; // Set height to auto to accommodate content
    tempDiv.style.maxWidth = '100vw'; // Ensure it doesn't exceed viewport width
    tempDiv.innerHTML = htmlString;

    // Append the div to the body
    document.body.appendChild(tempDiv);

    // Wait for the styles to be applied
    await new Promise((resolve) => setTimeout(resolve, 100)); // Allow time for rendering

    // Use html2canvas to capture the rendered HTML as an image
    const canvas = await html2canvas(tempDiv, {
      useCORS: true, // Handle cross-origin images
      scale: window.devicePixelRatio, // Scale for higher resolution
      backgroundColor: null, // Transparent background
    });

    const image = canvas.toDataURL('image/png');

    // Remove the temporary div from the DOM
    document.body.removeChild(tempDiv);

    return image;
  };
  // Convert HTML string to image and store in state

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
  [{ rowName: '' }];

  const MatrixTableCols = ({ questItem, qestIndex, sIndex }) => {
    return (
      <>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.subtitle2}> {`${sIndex + 1} - ${qestIndex + 1}` || ''}</Text>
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
                <View style={[styles.tableRow, { padding: '0px !important' }]} index={i}>
                  <View style={[styles.tableCell_3, styles.matrixTableBorder]}>
                    <Text style={[styles.subtitle2, { margin: '12px 0px 0px 10px' }]}>{item?.name || ''}</Text>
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

  const RenderQuestion = ({ length, questItem, qestIndex, sIndex }) => {
    const showAns =
      questItem?.qType === 'Yes/No (Boolean)' ? (questItem?.questionAns ? 'Yes' : 'No') : questItem?.questionAns;
    var checkedArr = questItem?.qType === 'Checkboxes' && questItem?.questionAns?.split(',');
    const [imageData, setImageData] = React.useState(null);

    React.useEffect(() => {
      if (questItem?.qType !== 'Long Text') {
        return;
      }
      const generateImage = async () => {
        const image = await convertHtmlStringToImage(showAns);
        setImageData(image);
      };

      generateImage();
    }, [questItem?.qType === 'Long Text']);
    return (
      <>
        <View style={styles.table}>
          <>
            {(questItem?.questionAns || questItem.qType === 'Select Matrix' || questItem.qType === 'Signature') &&
              (questItem?.qType === 'Radio Button Group' ? (
                <>
                  <View style={styles.tableRow} key={questItem?.id}>
                    <View style={styles.tableCell_2}>
                      <Text style={styles.subtitle2}>
                        {`${sIndex + 1} - ${qestIndex + 1}. ${questItem?.questionTitle || ''}` || ''}
                      </Text>
                      {questItem?.questionDescription && (
                        <Text style={styles.descStyle}>{questItem?.questionDescription || ''}</Text>
                      )}
                    </View>
                    <View style={styles.tableCell_2}>
                      {questItem?.radioBtnContent?.map((radioItem, index) => {
                        var isRadioAns = questItem?.questionAns === radioItem?.value;
                        return (
                          <View style={styles.radioOption} key={index}>
                            <View style={[styles.radioButton, isRadioAns && styles.radioButtonSelected]} />
                            <Text style={(styles.radioLabel, [{ fontWeight: !isRadioAns && 500 }])}>
                              {radioItem?.value || ''}
                            </Text>
                          </View>
                        );
                      })}
                    </View>
                  </View>
                </>
              ) : questItem?.qType === 'Checkboxes' ? (
                <>
                  <View
                    style={styles[qestIndex === length - 1 ? 'tableRow' : 'tableRowDashedBorder']}
                    key={questItem?.id}
                  >
                    <View style={styles.tableCell_2}>
                      <Text style={styles.subtitle2}>
                        {`${sIndex + 1} - ${qestIndex + 1}. ${questItem?.questionTitle || ''}` || ''}
                      </Text>

                      {questItem?.questionDescription && (
                        <Text style={styles.descStyle}>{questItem?.questionDescription || ''}</Text>
                      )}
                    </View>

                    <View style={styles.tableCell_2}>
                      {questItem?.checkBoxContent?.map((checkBoxItem, index) => {
                        var isCheckBoxAns = checkedArr?.find((i) => i === checkBoxItem?.value);
                        return (
                          checkBoxItem?.isAdd && (
                            <View style={styles.checkBoxOption} key={index}>
                              <View style={[styles.checkBoxButton, isCheckBoxAns && styles.checkBoxButtonSelected]} />
                              <Text style={[styles.checkBoxLabel, { fontWeight: !isCheckBoxAns && 500 }]}>
                                {checkBoxItem?.value || ''}
                              </Text>
                            </View>
                          )
                        );
                      })}
                    </View>
                  </View>
                  <View
                    style={{
                      padding: '8px 0',
                      flexDirection: 'row',
                      width: '100%',
                    }}
                  >
                    <Text style={styles.body1}>{'Details' || ''}</Text>
                  </View>
                  <View
                    style={{
                      padding: '8px 0',
                      flexDirection: 'row',
                      width: '100%',
                    }}
                  >
                    <Text style={styles.subtitle2}>{questItem?.details || ''}</Text>
                  </View>
                </>
              ) : questItem?.qType === 'Terms and Conditions' ? (
                // <View
                //   style={
                //     qestIndex === length - 1
                //       ? { padding: '0px 0', flexDirection: 'row', border: '1px solid' }
                //       : { padding: '0px 0', flexDirection: 'row', border: '1px dashed' }
                //   }
                // >
                <>
                  <View
                    style={{
                      padding: '0px 0',
                      flexDirection: 'row',
                    }}
                  >
                    <Text style={styles.subtitle2}>{`${sIndex + 1} - ${qestIndex + 1}.  `}</Text>
                    <View
                      style={[
                        styles.checkBoxButton,
                        { margin: '0 5px 5px 0 !important' },
                        Boolean(questItem?.questionAns) && styles.checkBoxButtonSelected,
                      ]}
                    />
                    <Text style={styles.subtitle2}>{`${questItem?.questionTitle || ''}` || ''}</Text>

                    {questItem?.questionDescription && (
                      <Text style={styles.descStyle}>{questItem?.questionDescription || ''}</Text>
                    )}
                  </View>
                  <View
                    style={{
                      padding: '0px 0',
                      flexDirection: 'row',
                    }}
                    key={questItem?.id}
                  >
                    <View style={styles['tableRow']}>
                      <Text style={[styles.checkBoxLabel, { fontWeight: !Boolean(questItem?.questionAns) && 500 }]}>
                        {extractContent(questItem?.termsAndConditions) || ''}
                      </Text>
                    </View>
                  </View>
                </>
              ) : // </View>
              questItem?.qType === 'Star Rating' ? (
                <View
                  style={styles[qestIndex === length - 1 ? 'tableRow' : 'tableRowDashedBorder']}
                  key={questItem?.id}
                >
                  <View style={styles.tableCell_2}>
                    <Text style={styles.subtitle2}>
                      {`${sIndex + 1} - ${qestIndex + 1}. ${questItem?.questionTitle || ''}` || ''}
                    </Text>
                    {questItem?.questionDescription && (
                      <Text style={styles.descStyle}>{questItem?.questionDescription || ''}</Text>
                    )}
                  </View>
                  <View style={styles.checkBoxOption}>
                    {/* <Text style={[styles.checkBoxLabel]}> */}

                    {Array(5)
                      .fill('')
                      .map((_, i) => (
                        <Svg width="25" height="25" viewBox="0 0 100 100">
                          <Polygon
                            points="50,10 61,35 88,35 66,50 76,76 50,60 24,76 34,50 12,35 39,35"
                            fill={questItem?.questionAns >= i + 1 ? '#000' : '#ddd'}
                            strokeWidth={'1'}
                          />
                        </Svg>
                      ))}
                    {/* </Text> */}
                  </View>
                </View>
              ) : questItem?.qType === 'Select Matrix' ? (
                <MatrixTableCols questItem={questItem} qestIndex={qestIndex} sIndex={sIndex} />
              ) : questItem?.qType === 'Signature' ? (
                <View
                  style={styles[qestIndex === length - 1 ? 'tableRow' : 'tableRowDashedBorder']}
                  key={questItem?.id}
                >
                  <View style={styles.tableCell_2}>
                    <Text style={styles.subtitle2}>
                      {`${sIndex + 1} - ${qestIndex + 1}. ${questItem?.questionTitle || ''}` || ''}
                    </Text>
                    {questItem?.questionDescription && (
                      <Text style={styles.descStyle}>{questItem?.questionDescription || ''}</Text>
                    )}
                  </View>
                  <View style={styles.tableCell_3}>
                    {questItem?.signatureType === 'Draw' ? (
                      <Image
                        style={[styles.image, { width: '75px !important', height: '75px !important' }]}
                        source={questItem?.signature}
                        alt={questItem?.signature}
                      />
                    ) : (
                      <Text style={{ paddingLeft: 10 }}>{questItem?.signature}</Text>
                    )}
                  </View>
                </View>
              ) : (
                <View
                  style={styles[qestIndex === length - 1 ? 'tableRow' : 'tableRowDashedBorder']}
                  key={questItem?.id}
                >
                  <View style={styles.tableCell_2}>
                    <Text style={styles.subtitle2}>
                      {`${sIndex + 1} - ${qestIndex + 1}. ${questItem?.questionTitle || ''}` || ''}
                    </Text>
                    {questItem?.questionDescription && (
                      <Text style={styles.descStyle}>{questItem?.questionDescription || ''}</Text>
                    )}
                  </View>
                  <View style={styles.tableCell_3}>
                    <Text style={{ paddingLeft: 10 }}>
                      {questItem?.qType === 'Long Text'
                        ? extractContent(showAns)
                        : // convertHtmlStringToImage(showAns)
                          // imageData ? (
                          //   <Image
                          //     src={
                          //       'data:text/html;base64,PHA+PHNwYW4gc3R5bGU9ImZvbnQtc2l6ZTogNTRweDsgY29sb3I6IHJnYigyMzAsIDAsIDApOyI+VEVTVElORzwvc3Bhbj48L3A+PHA+PHN0cm9uZz5XRSBhPC9zdHJvbmc+cmUgbzxlbT52ZSBoZXJlPC9lbT48L3A+PHA+PGJyPjwvcD48dWw+PGxpPmhlbGxvPC9saT48bGk+dGVzdGluZzwvbGk+PGxpPm92ZXIgaGVyZTwvbGk+PC91bD48cD48YnI+PC9wPg=='
                          //     }
                          //   />
                          // ) : (
                          //   <></>
                          // )
                          //                         <Html>{`<html>
                          //   <body>
                          //    ${showAns}
                          //   </body>
                          // </html>
                          // `}</Html>
                          questItem?.qType === 'Drop Down'
                          ? `${showAns.value || ''} ${showAns.subValue ? ' - ' + showAns.subValue : ''}`
                          : showAns || ''}
                    </Text>
                  </View>
                </View>
              ))}
            {questItem?.bodyCharts && questItem?.bodyCharts?.length > 0 && (
              <>
                <Text style={[styles.subtitle2, styles.mtb3]}>Body Charts</Text>
                <View style={[styles.tableRow, styles.noBorder, styles.mtb3]}>
                  <View style={{ flexDirection: 'row', justifyContent: 'flex-start', width: '100%' }}>
                    {questItem?.bodyCharts?.map((bItem) => (
                      <View style={{ margin: 1 }}>
                        <Image source={bItem} style={{ height: 150, width: 200 }} alt="chart" />
                      </View>
                    ))}
                  </View>
                </View>
              </>
            )}
          </>
        </View>
      </>
    );
  };

  const RenderSection = ({ secItem, sIndex }) => {
    const isFound = secItem?.questionsContent?.some((element) => element?.questionAns);

    return (
      <>
        <View key={secItem?.id}>
          {isFound && (
            <>
              <Text style={[styles.secTitle, styles.mb8]}>{`${sIndex + 1}. ${secItem?.sectionTitle}` || '-----'}</Text>
              {secItem?.sectionDescription && <Text style={styles.descStyle}>{secItem?.sectionDescription || ''}</Text>}
            </>
          )}
          <View style={styles.table}>
            {secItem?.questionsContent?.map((questItem, qestIndex) => {
              return <RenderQuestion questItem={questItem} qestIndex={qestIndex} />;
            })}
          </View>
        </View>
      </>
    );
  };

  return (
    <Document>
      <Page style={styles.page}>
        <View style={[{ backgroundColor: '#f7f7f7', paddingTop: 20, marginBottom: '10px' }, styles.boxingView]}>
          <View style={[styles.gridContainer, styles.mb40]}>
            <View style={{ alignItems: 'right', flexDirection: 'column' }}>
              <Text style={styles.h3}>{invoice?.template_informaion?.name || '-'}</Text>
            </View>
            {/* <Image source={logoname} style={{ height: 32 }} /> */}
            <Image source={invoice?.business_unit_information?.image} style={{ height: 32 }} />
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
                <Text style={styles.subTitleArabic}>{`${invoice?.patient_information?.name || '-'}`}</Text>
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
                  <Text style={styles.subTitle}>{`${invoice?.speciality_information?.speciality_name || '-'}`}</Text>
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
                Doc no: <Text style={styles.subTitle}>{` ${invoice?.template_informaion?.template_code}` || '-'}</Text>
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

        <View style={[styles.boxingView, { paddingBottom: 30 }]}>
          {invoice?.content?.sections?.map((secItem, sIndex) => {
            const isFound = secItem?.questionsContent?.some(
              (element) => element?.questionAns || element.qType === 'Select Matrix' || element.qType === 'Signature'
            );

            return (
              <View key={secItem?.id}>
                {isFound && (
                  <>
                    <Text style={[styles.secTitle, styles.mb8]}>
                      {`${sIndex + 1}. ${secItem?.sectionTitle || ''}` || '-----'}
                    </Text>
                    {secItem?.sectionDescription && (
                      <Text style={styles.descStyle}>{secItem?.sectionDescription || ''}</Text>
                    )}
                    {secItem?.questionsContent?.map((questItem, qestIndex) =>
                      questItem?.type === 'section' ? (
                        <RenderSection secItem={secItem} sIndex={sIndex} />
                      ) : (
                        <RenderQuestion
                          length={secItem?.questionsContent && secItem?.questionsContent.length}
                          questItem={questItem}
                          qestIndex={qestIndex}
                          sIndex={sIndex}
                        />
                      )
                    )}
                  </>
                )}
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
                      <Image source={bItem?.chart} style={{ height: 150, width: 200 }} alt="chart" />
                    </View>
                  ))}
                </View>
              </View>
            </>
          )}
        </View>
        {/* page numbering */}
        <Text style={styles.createdBy} fixed>
          {`Printed By: ${printedName || ''}`}
        </Text>
        <Text
          style={styles.pageNumber}
          render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
          fixed
        />
      </Page>
    </Document>
  );
}

Font.register({
  family: 'Abel',
  src: pdfAbelFont,
});

// Register Font
Font.register({
  family: 'Tajawal',
  src: pdfTajawalFont,
});

{
  /* {questItem?.type === 'paragraph' && questItem?.showStatus && (
                            <View style={styles.tableRow} key={questIndex}>
                              <View style={styles.tableCell_2}>
                                <Text style={styles.subtitle2}>{questItem?.name}</Text>
                              </View>
                              <View style={styles.tableCell_3}>
                                <Text>{questItem?.answer}</Text>
                              </View>
                            </View>
                          )}

                          {questItem?.type === 'radiobuttons' && questItem?.showStatus && (
                            <View style={styles.tableRow} key={questIndex}>
                              <View style={styles.tableCell_2}>
                                <Text style={styles.subtitle2}>{questItem?.name}</Text>
                              </View>
                              <View style={[styles.tableCell_3, styles.tableInnerRow]}>
                                {questItem?.answer?.map((ansItem, ansIndex) => {
                                  ansItem?.answer && ansCheck?.push(ansItem?.answer);
                                  return (
                                    <View style={styles.tableInnerRow} key={ansIndex}>
                                      <Text
                                        style={[
                                          styles.checkboxStyle,
                                          {
                                            borderRadius: '50%',
                                            border: !ansItem?.answer ? '1px solid black' : 'none',
                                            backgroundColor: ansItem?.answer ? '#1976d2' : '#fff',
                                          },
                                        ]}
                                      ></Text>
                                      <Text>{ansItem?.value}</Text>
                                    </View>
                                  );
                                })}
                                {questItem?.other?.enabled && (
                                  <View style={styles.tableInnerRow}>
                                    <Text
                                      style={{
                                        paddingRight: '2.5px',
                                        paddingLeft: '2.5px',
                                        marginRight: '2.5px',
                                        fontSize: '8px',
                                        color: '#fff',
                                        backgroundColor: '#1976d2',
                                      }}
                                    >
                                      other:
                                    </Text>
                                    <Text>{questItem?.other?.answer}</Text>
                                  </View>
                                )}
                              </View>
                            </View>
                          )}

                          {questItem?.type === 'checkboxes' && questItem?.showStatus && (
                            <View style={styles.tableRow} key={questIndex}>
                              <View style={styles.tableCell_2}>
                                <Text style={styles.subtitle2}>{questItem?.name}</Text>
                              </View>
                              <View style={[styles.tableCell_3, styles.tableInnerRow]}>
                                {questItem?.answer?.map((ansItem, ansIndex) => (
                                  <View style={styles.tableInnerRow} key={ansIndex}>
                                    <Text
                                      style={[
                                        styles.checkboxStyle,
                                        {
                                          border: !ansItem?.answer ? '1px solid black' : 'none',
                                          backgroundColor: ansItem?.answer ? '#1976d2' : '#fff',
                                        },
                                      ]}
                                    ></Text>
                                    <Text>{ansItem?.value}</Text>
                                  </View>
                                ))}
                                {questItem?.other?.enabled && (
                                  <View style={styles.tableInnerRow}>
                                    <Text
                                      style={{
                                        paddingRight: '2.5px',
                                        paddingLeft: '2.5px',
                                        marginRight: '2.5px',
                                        fontSize: '8px',
                                        color: '#fff',
                                        backgroundColor: '#1976d2',
                                      }}
                                    >
                                      other:
                                    </Text>
                                    <Text>{questItem?.other?.answer}</Text>
                                  </View>
                                )}
                              </View>
                            </View>
                          )} */
}
