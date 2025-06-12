import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { getFixedAmount } from 'src/constants/helper';
import moment from 'moment';
import { symbolSAR } from 'src/constants/images';
import { fNumber } from 'src/utils/formatNumber';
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
    color: '#354058',
    fontSize: 20,
    fontWeight: 700,
  },
  thickborder: {
    borderBottom: '10px',
    marginBottom: 10,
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
  subtitle2: { fontSize: 9, fontWeight: 700 },
  alignRight: { textAlign: 'right' },
  alignCenter: { textAlign: 'center' },
  alignLeft: { textAlign: 'left' },
  page: {
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 10,
    fontSize: 9,
    lineHeight: 1.6,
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
  table: { display: 'flex', width: 'auto', marginBottom: 10 },
  outerBorder: {
    border: '.5px',
    padding: 8,
  },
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
  borderNone: {
    borderTopWidth: '0px',
    borderBottomWidth: '0px',
    borderLeftWidth: '0px',
    borderRightWidth: '0px',
    padding: '5px',
    borderColor: '#fff',
  },
  tableCell_1: { width: '85%' },
  tableCell_2: { width: '15%' },
  tableCell_3: { width: '70%' },
  tableCell_4: { width: '30%' },
  tableCell_5: { width: '90%' },
  tableCell_6: { width: '20%' },
  tableCell_7: { width: '40%' },
  tableBorder: {
    borderTopWidth: '.3px',
    borderBottomWidth: '.3px',
    borderLeftWidth: '.3px',
    borderRightWidth: '.3px',
    padding: '5px',
    // borderColor: '#DFE3E8',
    // borderColor: '#cccccc',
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

export const MedGulfInvoicePrint = ({ invoice, sales }) => {
  const insInfo = JSON.parse(invoice?.invoice_information?.insurance_info || null);
  const buInfo = JSON.parse(invoice?.invoice_information?.business_unit_info || null);
  const buInfoSales = invoice?.business_unit_information;
  const isChildSpark =
    window.location.origin === 'https://childspark.tabebek.com' || window.location.origin === 'http://localhost:3000';

  return (
    <>
      <Document>
        <Page style={styles.page}>
          <View style={[styles.gridContainer, styles.mb40]}>
            {invoice?.barcode && <Image src={invoice?.barcode} style={{ height: 60 }} alt="business unit image" />}
            {/* Rizwan ullah: changed invoice?.insurance_barcode to invoice?.barcode because in api its coming in this parameter */}
            <View />
            <View style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
              <Text style={[styles.headEng, { lineHeight: 1.2 }]}>VAT Invoice</Text>
              <Text style={styles.headArabic}> فاتورة ضريبة القيمة المضافة</Text>
            </View>
            {(invoice?.business_unit_information?.Image || invoice?.business_unit_image) && (
              <Image
                source={sales ? invoice?.business_unit_information?.Image : invoice?.business_unit_image}
                style={{ height: 60 }}
                alt="business unit image"
              />
            )}
          </View>
          <View style={[styles.table]}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4]}>
                <Text style={styles.titleArabic1}>Invoice No.:</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>{invoice?.invoice_number}</Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight]}>
                <Text style={styles.titleArabic1}>رقم الفاتورة:</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4]}>
                <Text style={styles.titleArabic1}>Invoice Date.:</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignCenter]}>
                {isChildSpark ? (
                  <Text style={styles.titleArabic1}>{moment(invoice?.create_date).format('DD/MM/YYYY')}</Text>
                ) : (
                  <Text style={styles.titleArabic1}>
                    {invoice?.month_supply_date
                      ? moment(invoice?.month_supply_date).format('DD/MM/YYYY')
                      : moment(invoice?.create_date).format('DD/MM/YYYY')}
                  </Text>
                )}
              </View>
              <View style={[styles.tableCell_4, styles.alignRight]}>
                <Text style={styles.titleArabic1}>تاريخ إصدار الفاتورة:</Text>
              </View>
            </View>
          </View>
          <View style={[styles.table, styles.outerBorder]}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.noBorder]}>
                <Text style={styles.titleArabic1}>Provider's VAT #</Text>
              </View>
              <View style={[styles.tableCell_3, styles.noBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>{sales ? buInfoSales?.tax_number : buInfo?.tax_number}</Text>
              </View>
              <View style={[styles.tableCell_4, styles.noBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>الرقم الضريبي للمرفق الطبي:</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.noBorder]}>
                <Text style={styles.titleArabic1}>Provider's Name</Text>
              </View>
              <View style={[styles.tableCell_3, styles.noBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>مركز شعلة الطفل للعلاج الطبيعي</Text>
              </View>
              <View style={[styles.tableCell_4, styles.noBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>اسم المرفق الطبي:</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.noBorder]}>
                <Text style={styles.titleArabic1}>Provider's Pin</Text>
              </View>
              <View style={[styles.tableCell_3, styles.noBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>100401192</Text>
              </View>
              <View style={[styles.tableCell_4, styles.noBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>رمز المرفق الطبي: </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.noBorder]}>
                <Text style={styles.titleArabic1}>Provider's Address </Text>
              </View>
              <View style={[styles.tableCell_3, styles.noBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>
                  الشرقية، الجبيل – شارع الملك فيصل الغربي
                  {/* {buInfo?.address || ''} */}
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.noBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>عنوان المرفق الطبي:</Text>
              </View>
            </View>
          </View>
          {/* <View style={styles.thickborder} /> */}
          <View style={[styles.table, styles.outerBorder]}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.noBorder]}>
                <Text style={styles.titleArabic1}>Client's Name</Text>
              </View>
              <View style={[styles.tableCell_3, styles.noBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>
                  شركة المتوسط و الخليج للتأمين و إعادة التأمين التعاوني
                  {/* {insInfo?.name || ''} */}
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.noBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>اسم العميل:</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.noBorder]}>
                <Text style={styles.titleArabic1}>VAT No.</Text>
              </View>
              <View style={[styles.tableCell_3, styles.noBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>{isChildSpark ? '30006164700003' : insInfo?.tax_number || ''}</Text>
              </View>
              <View style={[styles.tableCell_4, styles.noBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>الرقم الضريبي: </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.noBorder]}>
                <Text style={styles.titleArabic1}>Address</Text>
              </View>
              <View style={[styles.tableCell_3, styles.noBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>
                  {'فوتورو تاور - طريق الملك سعود ص ب 2302 – الرياض 11451 المملكة العربية السعودية'}
                  {/* {`${insInfo?.address || ''} ${insInfo?.shipping_city || ''} ${insInfo?.shipping_postal_code || ''}` ||
                    ''} */}
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.noBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>العنوان: </Text>
              </View>
            </View>
          </View>
          <View style={[styles.table, styles.outerBorder]}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.noBorder]}>
                <Text style={styles.titleArabic1}>Date of Supply:</Text>
              </View>
              <View style={[styles.tableCell_3, styles.noBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>
                  {invoice?.month_supply_date ? moment(invoice?.month_supply_date).format('MMM-YYYY') : '-'}
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.noBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>فترة التوريد:</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.noBorder]}>
                <Text style={styles.titleArabic1}>Bordereaux Date:</Text>
              </View>
              <View style={[styles.tableCell_3, styles.noBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>
                  {invoice?.month_supply_date ? moment(invoice?.month_supply_date).format('MMM-YYYY') : '-'}
                  {/* {invoice?.create_date ? moment(invoice?.create_date).format('MMM-YYYY') : ''} */}
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.noBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>تاريخ الملحق: </Text>
              </View>
            </View>
          </View>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>Payment Details</Text>
                <Text style={styles.titleArabic1}>بيانات الدفع</Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>In SAR</Text>
                <Text style={styles.titleArabic1}>بالريال السعودي</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>
                  Total Gross Excluding Vat
                  <Text style={styles.titleArabic1}>({'اجمالي المبلغ غير شامل ضريبة القيمة المضافة'})</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.gross_amount || 0) || 0}</Text>
                </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>
                  Total Discount Applied
                  <Text style={styles.titleArabic1}>({'اجمالي مبلغ الخصومات'})</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.discount_amount || 0) || 0}</Text>
                </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>
                  Total Deductible Amount
                  <Text style={styles.titleArabic1}>({'اجمالي مبلغ نسبة التحمل'})</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.performa_invoice_information?.co_insurance || 0) || 0}</Text>
                </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>
                  Total Net Amount
                  <Text style={styles.titleArabic1}>({'اجمالي صافي المبلغ'})</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.performa_invoice_information?.insurance_receivable || 0) || 0}</Text>
                </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>
                  Vat % Applied
                  <Text style={styles.titleArabic1}>({'نسبة الضريبة المضافة'})</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>15% </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>
                  VAT Amount
                  <Text style={styles.titleArabic1}>({'قيمة الضريبة المضافة'})</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.performa_invoice_information?.vat_on_insurance_receivable || 0) || 0}</Text>
                </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>
                  Total Amount Including Vat
                  <Text style={styles.titleArabic1}>({'إجمالي المبلغ شاملاً ضريبة القيمة المضافة'})</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.performa_invoice_information?.net_insurance_receivable || 0) || 0}</Text>
                </Text>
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

MedGulfInvoicePrint.propTypes = {
  invoice: PropTypes.object.isRequired,
};
