import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { currencyFormate } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { fNumber } from 'src/utils/formatNumber';
import moment from 'moment';
import { useEffect, useState } from 'react';
// utils
const styles = StyleSheet.create({
  page: {
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 25,
    fontSize: 9,
    lineHeight: 1.6,
    fontFamily: 'Tajawal',
    backgroundColor: '#fff',
    textTransform: 'capitalize',
  },
  gridContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  col3: { width: '33%' },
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
    color: '#354058',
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
    fontWeight: 500,
    lineHeight: 1,
    marginBottom: 3,
  },
  titleArabic1: {
    color: '#69788f',
    fontSize: 8,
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
  alignRight: { textAlign: 'right' },
  alignCenter: { textAlign: 'center' },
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
  table: { display: 'flex', width: 'auto', marginBottom: 10 },
  tableHeader: {
    backgroundColor: '#EBEAEA',
    padding: 1,
  },
  tableBody: {},
  tableRow: {
    flexDirection: 'row',
  },
  tableRow1: {
    padding: '1px 0',
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderStyle: 'solid',
    borderColor: '#DFE3E8',
  },
  tableInnerRow: {
    flexDirection: 'row',
    marginRight: '5px',
  },
  noBorder: { paddingTop: 8, paddingBottom: 0, borderBottomWidth: 0 },
  tableCell_1: { width: '40%' },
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

const tablePrintCell = (item) => {
  return (
    <>
      <View
        style={[
          styles.tableRow,
          {
            backgroundColor: item?.type === 'Service' || item?.service_type === 'Service' ? '#fff' : '#f5f7fa',
          },
        ]}
        key={item?.id}
      >
        <View style={[styles.tableCell_3, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>
            {item?.type === 'Service' || item?.service_type === 'Service'
              ? `SER - ${item?.code}`
              : `PKG - ${item?.code}` || '-'}
          </Text>
        </View>
        <View style={[styles.tableCell_5, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{item?.english_description || '-'}</Text>
        </View>
        <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{item?.quantity}</Text>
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
        <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{fNumber(item?.vat_amount)}</Text>
        </View>
        <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{fNumber(item?.net_amount)}</Text>
        </View>
        <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{item?.consume_quantity}</Text>
        </View>
        <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{Number(item?.quantity) - Number(item?.consume_quantity)}</Text>
        </View>
      </View>
      {item?.services?.map((sItem) => tablePrintCell(sItem))}
    </>
  );
};

export default function ServiceOrderApprovedPrint({ printObj, footerTotalObj }) {
  console.log('printObj, footerTotalObj ', printObj, footerTotalObj);
  const [totalConsumed, setTotalConsumed] = useState(0);
  const [totalOutStanding, setTotalOutStanding] = useState(0);

  useEffect(() => {
    var main_qty = parseFloat(printObj?.quantity);
    var totalValue = parseFloat(printObj?.grand_total);
    var t_consumed_qty = 0;
    var t_remaining_qty = 0;
    printObj?.bill_services?.forEach((i) => {
      t_consumed_qty += Number(i?.consume_quantity) || 0;
      t_remaining_qty += Number(i?.quantity) - Number(i?.consume_quantity) || 0;
      i?.services?.length > 0 &&
        i?.services?.forEach((j) => {
          t_consumed_qty += Number(j?.consume_quantity) || 0;
          t_remaining_qty += Number(j?.quantity) - Number(j?.consume_quantity) || 0;
        });
    });

    var singleItemValue = totalValue / main_qty;
    setTotalConsumed(singleItemValue * t_consumed_qty);
    setTotalOutStanding(singleItemValue * t_remaining_qty);
  }, [printObj]);

  const footerCalc = () => {
    var availed_amt = 0;
    var balance_amt = 0;
    var availed_sess = 0;
    printObj?.bill_services?.map((item) => {
      if (item?.type === 'Service') {
        var singlePrice = parseFloat(item?.net_amount) / parseFloat(item?.quantity);
        availed_sess = Number(item?.consume_quantity || 0) - Number(printObj?.credit_note_qty || 0);
        // availed_sess += parseFloat(item?.consume_quantity || 0);
        availed_amt += availed_sess * singlePrice;
      } else {
        item?.services?.length > 0 &&
          item?.services?.map((innerItem) => {
            var singlePrice = parseFloat(innerItem?.net_amount) / parseFloat(innerItem?.quantity);
            availed_sess = Number(innerItem?.consume_quantity || 0) - Number(printObj?.credit_note_qty || 0);
            // availed_sess += parseFloat(innerItem?.consume_quantity || 0);
            availed_amt += availed_sess * singlePrice || 0;
          });
      }
    });
    balance_amt = parseFloat(printObj?.grand_total) - availed_amt;
    return { availed_sess, availed_amt, balance_amt };
  };

  const outstandingCalc = () => {
    var pTotal = 0;
    printObj?.invoice_amount?.map((i) => {
      pTotal += i?.receipt_amount;
    });

    var recPaid = pTotal + parseFloat(printObj?.paid_total);
    var value1 = parseFloat(printObj?.pending_total || 0) - pTotal;
    var pendingTotal = pTotal >= parseFloat(printObj?.pending_total || 0) ? 0 : fNumber(value1);

    return {
      pendingTotal,
      pTotal,
      recPaid,
    };
  };

  const patientBalanceCalc = () => {
    var availed_amt = 0;
    var amtnew = '';
    printObj.bill_services?.map((item) => {
      if (item?.type === 'Service') {
        var singlePrice = parseFloat(item?.net_amount) / parseFloat(item?.quantity);
        availed_amt += (parseFloat(item?.invoice_qty || 0) - parseFloat(item?.credit_note_qty || 0)) * singlePrice;
      } else {
        item?.services?.length > 0 &&
          item?.services?.map((innerItem) => {
            var singlePrice = parseFloat(innerItem?.net_amount) / parseFloat(innerItem?.quantity);
            availed_amt +=
              (parseFloat(innerItem?.invoice_qty) - parseFloat(innerItem?.credit_note_qty || 0)) * singlePrice;
          });
      }
    });
    var pValue = outstandingCalc()?.recPaid;
    if (pValue >= availed_amt) {
      var pAmt = pValue - availed_amt;
      amtnew = pAmt > 0 ? `(${fNumber(pAmt)})` : '-';
    } else {
      var pAmt = parseFloat(availed_amt) - pValue;
      amtnew = pAmt > 0 ? `${fNumber(pAmt)}` : '-';
    }
    return {
      amtnew,
    };
  };

  return (
    <Document>
      <Page style={styles.page}>
        <View style={[styles.gridContainer, styles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[styles.headEng, { lineHeight: 1.2 }]}>Service Order</Text>
            <Text style={styles.headArabic}>طلب الخدمة</Text>
          </View>
          <Image source={printObj?.business_unit_information?.image} style={{ height: 70 }} alt="business unit image" />
        </View>

        <View style={[styles.gridContainer, { marginTop: -45 }]}>
          <View style={styles.col3}>
            <Text style={[styles.titleEng, { marginTop: -5 }]}>Patient Details:</Text>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Name / <Text style={styles.titleArabic1}>اسم </Text>
              </Text>
              <Text
                style={styles.titleArabic1}
              >{`${printObj?.patient_information?.first_name || ''} ${printObj?.patient_information?.middle_name || ''} ${
                printObj?.patient_information?.family_name || ''
              }`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                MRN / <Text style={styles.titleArabic1}>رقم الملف </Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${printObj?.patient_information?.patient_mrn || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Nationality / <Text style={styles.titleArabic1}>جنسية</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${printObj?.patient_information?.name || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Identification No / <Text style={styles.titleArabic1}>رقم الهوية / الاقامة</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${printObj?.patient_information?.iqama_id_no || '-'}`}</Text>
            </View>
          </View>
          <View style={[styles.col3, { marginTop: 20 }]}>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Doctor Name / <Text style={styles.titleArabic1}>اسم الطبيب</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${printObj?.staff_information?.name || '-'}`}</Text>
            </View>
            {/* <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Customer Name / <Text style={styles.titleArabic1}>اسم العميل</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${
                printObj?.cusotmers?.cash_customer_information?.name || '-'
              }`}</Text>
            </View> */}
          </View>
          <View style={[{ marginTop: 20 }]}>
            <Text style={styles.titleEng}>{printObj?.business_unit_information?.name}</Text>
            <Text style={styles.titleArabic1}>{`${printObj?.business_unit_information?.address}` || '-'}</Text>
            <Text style={styles.titleEng1}>Vat Registration No.</Text>
            <Text style={styles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={styles.titleArabic1}>{`${printObj?.business_unit_information?.tax_number}` || '-'}</Text>
          </View>
        </View>

        {/* items (services package) */}
        <View style={styles.table}>
          <Text style={[styles.titleEng, { marginBottom: 5, marginTop: 5 }]}>Items:</Text>
          <View style={styles.tableHeader}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Code</Text>
                <Text style={styles.titleArabic1}>الكود</Text>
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
                <Text style={styles.titleArabic1}> السعر الواحده</Text>
              </View>
              <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Gross</Text>
                <Text style={styles.titleArabic1}> الإجمالي القيمة</Text>
              </View>

              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Dis.(Amt)</Text>
                <Text style={styles.titleArabic1}> الخصم</Text>
              </View>
              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>VAT(Amt)</Text>
                <Text style={styles.titleArabic1}> ض ق م</Text>
              </View>
              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Net(Amt)</Text>
                <Text style={styles.titleArabic1}> الصافي المبلغ</Text>
              </View>

              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Consumed (sess.)</Text>
                <Text style={styles.titleArabic1}> ض ق م</Text>
              </View>
              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Remaining (sess.)</Text>
                <Text style={styles.titleArabic1}> الصافي المبلغ</Text>
              </View>
            </View>
          </View>
          <View style={styles.tableBody}>{printObj?.bill_services?.map((item) => tablePrintCell(item))}</View>
        </View>
        {console.log('printObj?.bill_services', printObj?.bill_services)}

        {/* appointments */}
        {printObj?.appointments?.length > 0 && (
          <View style={styles.table}>
            <Text style={[styles.titleEng, { marginBottom: 5, marginTop: 5 }]}>Appointments:</Text>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCell_2, styles.tableBorder]}>
                  <Text style={styles.subtitle2}>Appt. Id</Text>
                  <Text style={styles.titleArabic1}>الكود</Text>
                </View>
                <View style={[styles.tableCell_2, styles.tableBorder]}>
                  <Text style={styles.subtitle2}>Status</Text>
                  <Text style={styles.titleArabic1}> وصف الخدمات</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.subtitle2}>Date</Text>
                  <Text style={styles.titleArabic1}> الوقت</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.subtitle2}>Time</Text>
                  <Text style={styles.titleArabic1}> الوقت</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.subtitle2}>Service</Text>
                  <Text style={styles.titleArabic1}>الحالة</Text>
                </View>
                <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.subtitle2}>Dr. Name</Text>
                  <Text style={styles.titleArabic1}> التاريخ</Text>
                </View>
              </View>
            </View>
            {printObj?.appointments?.map((item) => {
              return (
                <View style={styles.tableBody} key={item?.appointment_id}>
                  <View style={[styles.tableRow]}>
                    <View style={[styles.tableCell_2, styles.tableBorder]}>
                      <Text style={styles.titleArabic1}>{item?.appointment_id}</Text>
                    </View>
                    <View style={[styles.tableCell_2, styles.tableBorder]}>
                      <Text style={styles.titleArabic1}>{item?.appointment_status || '-'}</Text>
                    </View>
                    <View style={[styles.tableCell_2, styles.tableBorder]}>
                      <Text style={styles.titleArabic1}>{moment(item?.appointment_date).format('DD-MM-YYYY')}</Text>
                    </View>
                    <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                      <Text style={styles.titleArabic1}>{`${item?.start_time}`}</Text>
                    </View>
                    <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                      <Text style={styles.titleArabic1}>
                        {item?.service_type} - {item?.duration}{' '}
                      </Text>
                    </View>
                    <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                      <Text style={styles.titleArabic1}>{item?.staff_information?.name || '-'}</Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {/* calc */}
        <View style={[styles.tableRow1, styles.noBorder]}>
          <View style={styles.tableCell_4}>
            {/* <Image source={invoice?.cash_barcode} style={{ marginBottom: 10 }} /> */}
            <View style={[styles.mtb3, { marginLeft: 9 }]}>
              <Text style={styles.titleEng1}>Created by:</Text>
              <Text style={styles.titleArabic1}>{`${printObj?.created_by_information?.name || '-'}`}</Text>
            </View>
          </View>
          {/* <View style={styles.tableCell_5}>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Paid Amount / <Text style={styles.titleArabic1}>المبلغ المدفوع</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{fNumber(printObj?.paid_total) || 0}</Text>
              </View>
            </View>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>Outstanding Amount /</Text>
                <Text style={styles.titleArabic1}>المبلغ المتبقي</Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{fNumber(outstandingCalc()?.pendingTotal)}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>Availed Amount /</Text>
                <Text style={styles.titleArabic1}>المبلغ المستفاد من الباقة</Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{fNumber(footerCalc()?.availed_amt)}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>Total Outstanding /</Text>
                <Text style={styles.titleArabic1}>المبلغ المتبقي من الباقة</Text>
              </View>
              {/* <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(totalOutStanding || 0)}</Text>
              </View> */}
          {/* </View> */}

          {/* <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  VAT / <Text style={styles.titleArabic1}>ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(printObj?.vat || 0)}</Text>
              </View>
            </View> */}
          {/* </View> */}
          <View style={styles.tableCell_5}>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Gross Amount / <Text style={styles.titleArabic1}>المبلغ الإجمالي</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(footerTotalObj?.gross_amount) || 0}</Text>
              </View>
            </View>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Discount Amount / <Text style={styles.titleArabic1}>الخصم</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(footerTotalObj?.discount_amount || 0)}</Text>
              </View>
            </View>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Total Before Vat / <Text style={styles.titleArabic1}> قبل ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(footerTotalObj?.before_vat || 0)}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Total VAT / <Text style={styles.titleArabic1}>ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(footerTotalObj?.vat || 0)}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Citizen VAT Exemption / <Text style={styles.titleArabic1}>إعفاء ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(footerTotalObj?.citizen_vat_exemption || 0)}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Net Amount / <Text style={styles.titleArabic1}>صافي المبلغ </Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(footerTotalObj?.net_amount || 0)}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={[styles.tableRow1, styles.noBorder]}>
          <View style={styles.tableCell_4}></View>

          <View style={styles.tableCell_5}>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.titleEng1]}>Package Details</Text>
              </View>
            </View>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Paid Amount / <Text style={styles.titleArabic1}>المبلغ الإجمالي</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{fNumber(printObj?.paid_total) || '-'}</Text>
              </View>
            </View>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Receipt Amount / <Text style={styles.titleArabic1}>الخصم</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{fNumber(outstandingCalc()?.pTotal) || '0'}</Text>
              </View>
            </View>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Outstanding Amount / <Text style={styles.titleArabic1}> قبل ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{fNumber(outstandingCalc()?.pendingTotal) || '0'}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Patient Balance / <Text style={styles.titleArabic1}>ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{patientBalanceCalc()?.amtnew || '0'}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Availed Session / <Text style={styles.titleArabic1}>إعفاء ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{footerCalc()?.availed_sess || '0'}</Text>
              </View>
            </View>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Balance Session / <Text style={styles.titleArabic1}>إعفاء ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>
                  {printObj?.quantity - parseFloat(footerCalc()?.availed_sess || 0)}
                </Text>
              </View>
            </View>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Availed Amount / <Text style={styles.titleArabic1}>إعفاء ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{fNumber(footerCalc()?.availed_amt)}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Balance Amount / <Text style={styles.titleArabic1}>إعفاء ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{fNumber(footerCalc()?.balance_amt)}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* <View style={[styles.tableRow1, styles.noBorder, styles.mtb3]}>
          <View style={[styles.tableCell_5, styles.alignCenter]}>
            <Image source={printObj?.myo_stamp} style={{ height: 70, width: 80 }} alt="stamp" />
          </View>
        </View> */}

        {/* page numbering */}
        <Text
          style={styles.pageNumber}
          render={({ pageNumber, totalPages }) => `Page ${pageNumber || ''} of ${totalPages || ''}`}
          fixed
        />
      </Page>
    </Document>
  );
}

ServiceOrderApprovedPrint.propTypes = {
  printObj: PropTypes.object.isRequired,
};

Font.register({
  family: 'Abel',
  src: pdfAbelFont,
});

// Register Font
Font.register({
  family: 'Tajawal',
  src: pdfTajawalMediumFont,
});
