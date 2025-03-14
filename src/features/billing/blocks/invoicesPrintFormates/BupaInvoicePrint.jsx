import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { getFixedAmount } from 'src/constants/helper';
import moment from 'moment';
// utils

const styles = StyleSheet.create({
  col3: { width: '33.33%' },
  col4: { width: '25%' },
  col8: { width: '100%' },
  col6: { width: '50%' },
  mb8: { marginBottom: 8 },
  mb40: { marginBottom: 30 },
  mtb3: { marginBottom: 2, marginTop: 2 },
  headEng: {
    color: '#000000',
    fontSize: 20,
    fontWeight: 700,
  },
  thickborder: {
    borderBottom: '10px',
    marginBottom: 10,
  },
  headArabic: {
    color: '#000000',
    fontSize: 10,
    fontWeight: 600,
    fontFamily: 'IBM Plex Sans Arabic',
  },
  titleEng: {
    color: '#000000',
    fontSize: 10,
    fontWeight: 600,
  },
  titleEng1: {
    color: '#000000',
    fontSize: 8,
    fontWeight: 800,
    fontFamily: 'IBM Plex Sans Arabic',
  },
  titleArabic1: {
    color: '#000000',
    fontSize: 8,
    fontWeight: 500,
    fontFamily: 'IBM Plex Sans Arabic',
  },
  subTitle: {
    color: '#000000',
    fontSize: 10,
    fontFamily: 'IBM Plex Sans Arabic',
  },
  lowerTitle: {
    color: '#000000',
    fontSize: 10,
    fontWeight: 500,
    lineHeight: 0.9,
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
  alignLeft: { textAlign: 'left' },
  page: {
    paddingTop: 1,
    paddingBottom: 30,
    paddingHorizontal: 5,
    fontSize: 9,
    lineHeight: 0.9,
    fontFamily: 'IBM Plex Sans Arabic',
    backgroundColor: '#fff',
    textTransform: 'capitalize',
    height: '200rem',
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
  table: { display: 'flex', width: 'auto', marginBottom: 2 },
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
  tableCell_1: { width: '100%' },
  tableCell_2: { width: '50%' },
  tableCell_3: { width: '25%' },
  tableCell_4: { width: '20%' },
  tableCell_5: { width: '10%' },
  tableCell_6: { width: '5%' },
  tableCell_7: { width: '40%' },
  tableBorder: {
    borderTopWidth: '.3px',
    borderBottomWidth: '.3px',
    borderLeftWidth: '.3px',
    borderRightWidth: '.3px',
    padding: '5px',
    borderColor: '#000000',
    // borderColor: '#DFE3E8',
  },
  padding_r: {
    paddingRight: 20,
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
    color: '#000000',
  },
  createdBy: {
    position: 'absolute',
    fontSize: 8,
    bottom: 5,
    left: 10,
    textAlign: 'left',
    color: '#000000',
  },
});

export const BupaInvoicePrint = ({ invoice, sales }) => {
  const insInfo = JSON.parse(invoice?.invoice_information?.insurance_info || null);
  const buInfo = JSON.parse(invoice?.invoice_information?.business_unit_info || null);
  const performaInfo = invoice?.performa_invoice_information;
  const buInfoSales = invoice?.business_unit_information;

  const BuyerTable = () => {
    return (
      <>
        <View style={styles.table}>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Street</Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>3500 Ar Rawdah</Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}> 3500 شارع الروضة</Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>الشارع الرئيسي </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Building number </Text>
            </View>
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>3772</Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>رقم المبنى </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Additional number </Text>
            </View>
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}> 7455 </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>رقم إضافي </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>City </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}> Jeddah </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}> جدة</Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>المدينة </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Postal code </Text>
            </View>
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>23423 </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>الرمز البريدي</Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Province/State </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}> Makkah Region </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}> منطقة مكة المكرمة</Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>المنطقة </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>District/Neighborhood </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}> Al Khalediya </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}> الخالدية</Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>الحي</Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Country code </Text>
            </View>
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>SA </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>رمز البلد </Text>
            </View>
          </View>
        </View>
      </>
    );
  };

  const ProviderFullAddressTable = () => {
    return (
      <>
        <View style={styles.table}>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Street</Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}> King Faisal West </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}> شارع الملك فيصل </Text>
            </View>
            {/* شارع الملك فيصل الغربي */}
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>الشارع الرئيسي </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Building number </Text>
            </View>
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>6234</Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>رقم المبنى </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Additional number </Text>
            </View>
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>3209 </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>رقم إضافي </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>City </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}> Jubail </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}> الجبيل </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>المدينة </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Postal code </Text>
            </View>
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}> {'35514'} </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>الرمز البريدي </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Province/State </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}> Eastern province </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}> الشرقية</Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>المنطقة </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>District</Text>
            </View>
            {/* District/Neighborhood */}
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}> AlBustan </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}> البستان</Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>الحي</Text>
            </View>
          </View>
        </View>
      </>
    );
  };

  const InvDetailsTable = () => {
    var vatAmount = (Number(performaInfo?.insurance_receivable || 0) / 100) * 15;
    var netInsRecv = Number(performaInfo?.insurance_receivable || 0) + vatAmount;
    return (
      <>
        <View style={styles.table}>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Special Transc. Type</Text>
            </View>
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Summary Tax Invoice </Text>
              <Text style={styles.titleArabic1}> ملخص الفاتورة ملخص الفاتورة الضريبة</Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>نوع المعاملة الخاصة</Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Month of Supply </Text>
            </View>
            {/* Period/Mon. of Supply */}
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>
                {/* {'January 2025'} */}
                {/* {invoice?.create_date && moment(invoice?.create_date).format('MM-YYYY')} */}
                {
                  invoice?.month_supply_date &&
                    moment(invoice?.month_supply_date, 'YYYY-MM-DD HH:mm:ss').format('MMMM YYYY')

                  // moment(invoice?.month_supply_date).format('lll')
                }
              </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}> شهر التوريد</Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Nature of service </Text>
            </View>
            {/* Desc./Nature of service */}
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Physiotherapy </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>طبيعة الخدمة </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Total Gross </Text>
            </View>
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>
                {getFixedAmount(invoice?.gross_amount - invoice?.discount_amount) || 0}
              </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>إجمالي المبلغ </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Disc. Applied </Text>
            </View>
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}> 0 </Text>
              {/* <Text style={styles.titleArabic1}> {getFixedAmount(invoice?.discount_amount) || 0} </Text> */}
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}> مبلغ الخصومات</Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Deductable Amt. </Text>
            </View>
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>{getFixedAmount(performaInfo?.co_insurance || '0')}</Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}> مبلغ نسبة التحمل</Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Taxable Amt. (std. Rat.-15%) </Text>
            </View>
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>{performaInfo?.insurance_receivable || 0} </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>المبلغ الضريبي </Text>
              <Text style={styles.titleArabic1}>
                نسبة {'('}15%{')'}
              </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Taxable Amt. (0 Rat.) </Text>
            </View>
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>0</Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>المبلغ الضريبي </Text>
              <Text style={styles.titleArabic1}>
                نسبة {'('}0%{')'}{' '}
              </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Net Amount </Text>
            </View>
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              {/* {Number(performaInfo?.insurance_receivable)?.toFixed(2) || 0} */}
              <Text style={styles.titleEng1}>{performaInfo?.insurance_receivable || 0} </Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}> صافي المبلغ</Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>VAT (%) </Text>
            </View>
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>15%</Text>
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>نسبة الضريبة (%)</Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>VAT Amt. </Text>
            </View>
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>
                {Number(performaInfo?.vat_on_insurance_receivable)?.toFixed(2) || 0}{' '}
              </Text>
              {/* <Text style={styles.titleEng1}>{Number(vatAmount)?.toFixed(2) || 0} </Text> */}
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>مبلغ الضريبة</Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>Total Amt. incl. VAT</Text>
            </View>
            <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleEng1}>{Number(performaInfo?.net_insurance_receivable)?.toFixed(2) || 0} </Text>
              {/* <Text style={styles.titleEng1}>{Number(netInsRecv)?.toFixed(2) || 0} </Text> */}
            </View>
            <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>المبلغ الإجمالي </Text>
              <Text style={styles.titleArabic1}> شامل الضريبة </Text>
            </View>
          </View>
        </View>
      </>
    );
  };

  return (
    <>
      <Document version="1.7">
        <Page style={styles.page}>
          <View style={[styles.gridContainer, styles.mb8]}>
            {invoice?.barcode && <Image source={invoice?.barcode} style={{ height: 60 }} alt="barcode" />}
            {/* Rizwan ullah: changed invoice?.insurance_barcode to invoice?.barcode because in api its coming in this parameter */}
            <View style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
              <Text style={[styles.headEng, { lineHeight: 1 }]}>Tax Invoice</Text>
              <Text style={styles.headArabic}>الفاتورة الضريبية</Text>
            </View>
            <Image
              source={sales ? invoice?.business_unit_information?.image : invoice?.business_unit_image || ''}
              style={{ height: 50 }}
              alt="business unit image"
            />
          </View>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Provider VAT Number (Rigistered)</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>{sales ? buInfoSales?.tax_number : buInfo?.tax_number}</Text>
                {/* //{buInfo?.tax_number} */}
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}> رقم التسجيل الضريبي للمورد</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Provider Group VAT number (if applicable)</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>{' - '}</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}> رقم تسجيل المجموعةالضريبية للمورد</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Provider Name</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}> مركز شعلة الطفل للعلاج الطبيعي</Text>
                {/* <Text style={styles.titleArabic1}>{buInfo?.name}</Text> */}
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>اسم المورد بالكامل</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Provider CR Number</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>2055133687</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>رقم السجل التجاري للمورد</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Summary Tax Invoice number</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>{invoice?.invoice_number}</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>رقم ملخص الفاتورة الضريبة</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Invoice issue date (Gregorian calendar)</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>
                  {invoice?.create_date && moment(invoice?.create_date).format('DD-MM-YYYY')}
                </Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>
                  {'('}تاريخ الميلادي{')'} تاريخ إصدار الفاتورة
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Full name of the Buyer</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>{insInfo?.name || ''}</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>شركة بوبا العربية للتأمين التعاوني</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>اسم العميل بالكامل</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Buyers VAT number (registered)</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>300149066610003</Text>
                {/* {insInfo?.tax_number || ''} */}
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة للعميل</Text>
              </View>
            </View>
          </View>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Buyer's full address</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, { padding: '0' }]}>
                <BuyerTable />
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>عنوان العميل كامل </Text>
              </View>
            </View>
          </View>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Providers full address</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, { padding: '0' }]}>
                <ProviderFullAddressTable />
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>عنوان مزود الخدمة </Text>
              </View>
            </View>
          </View>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Invoice Details</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, { padding: '0' }]}>
                <InvDetailsTable />
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>تفاصيل الفاتورة </Text>
              </View>
            </View>
          </View>
          <Text style={styles.createdBy} fixed>
            Created On : {moment(invoice?.create_date).format('lll')}
          </Text>
          <Text
            style={styles.pageNumber}
            render={({ pageNumber, totalPages }) => `Page ${pageNumber || ''} of ${totalPages || ''}`}
            fixed
          />
        </Page>
      </Document>
    </>
  );
};

BupaInvoicePrint.propTypes = {
  invoice: PropTypes.object.isRequired,
};
