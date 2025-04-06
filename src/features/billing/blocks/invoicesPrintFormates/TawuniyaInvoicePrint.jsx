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
    paddingTop: 5,
    paddingBottom: 30,
    paddingHorizontal: 5,
    fontSize: 9,
    lineHeight: 2,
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
  table: { display: 'flex', width: 'auto', marginBottom: 5 },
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

export const TawuniyaInvoicePrint = ({ invoice, sales }) => {
  const insInfo = JSON.parse(invoice?.invoice_information?.insurance_info || null);
  const buInfo = JSON.parse(invoice?.invoice_information?.business_unit_info || null);
  const performaInfo = invoice?.performa_invoice_information;
  var vatAmount = (Number(performaInfo?.insurance_receivable || 0) / 100) * 15;
  var netInsRecv = Number(performaInfo?.insurance_receivable || 0) + vatAmount;
  const buInfoSales = invoice?.business_unit_information;

  console.log({ invoice });

  return (
    <>
      <Document version="1.7">
        <Page style={styles.page}>
          <View style={[styles.gridContainer, styles.mb8]}>
            {invoice?.barcode && <Image source={invoice?.barcode} style={{ height: 60 }} alt="business unit image" />}
            {/* Rizwan ullah: changed invoice?.insurance_barcode to invoice?.barcode because in api its coming in this parameter */}
            <View style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
              <Text style={[styles.headEng, { lineHeight: 1.2 }]}>Value Added Tax Invoice</Text>
              <Text style={styles.headArabic}>فاتورة ضريبة القيمة المضافة</Text>
            </View>
            {invoice?.business_unit_information || invoice?.business_unit_image && <Image
              source={sales ? invoice?.business_unit_information?.image : invoice?.business_unit_image}
              style={{ height: 60 }}
              alt="business unit image"
            />}
          </View>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Invoice Serial Number</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>
                  {invoice?.invoice_number ? invoice?.invoice_number : invoice?.draft_number || ''}
                </Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}> :رقم الفاتورة التسلسلي </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Provider Name</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                {/* <Text style={styles.titleArabic1}> مركز شعلة الطفل للعلاج الطبيعي</Text> */}
                <Text style={styles.titleArabic1}>{buInfo?.name || ''}</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>:اسم المورد بالكامل</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Provider ID in Tawuniya :</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>{invoice?.insurance_information?.provider_id || ''} </Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>:رقم مقدم الخدمة لدى التعاونية </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>VAT Registry No. For Service Provider :</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>{sales ? buInfoSales?.tax_number : buInfo?.tax_number} </Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>الرقم الضريبي لمقدم الخدمة: </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Claims Date: Month: Year:</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>
                  {
                    invoice?.month_supply_date
                      ? moment(invoice?.month_supply_date).format('DD-MM-YYYY')
                      : moment(invoice?.create_date).format('DD-MM-YYYY')
                    // 'January 2025'
                  }
                </Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>تاريخ المطالبة: شهر: سنة:</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Gross Amount : ( before discount & deductible )</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>{getFixedAmount(invoice?.gross_amount) || 0}</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>إجمالي المطالبة : ( قبل تطبيق الخصم ونسبة التحمل )</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Net Payable Amount : ( after discount & deductible without vat )</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>{performaInfo?.insurance_receivable || 0}</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>
                  صافي المبلغ المستحق الدفع : ( المبلغ المطلوب بعد الخصم ونسبة التحمل بدون الضريبة)
                </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Taxable Amount : ( The amount is calculated from the net claims )</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>{performaInfo?.insurance_receivable || 0}</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>المبلغ الخاضع للضريبة : ( يتم إحتساب المبلغ من صافي المطالبة )</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>
                  Non Taxable Amount : ( The amount is calculated from the net claims )
                </Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>0</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>
                  المبلغ الغير خاضع للضريبة : ( يتم إحتساب المبلغ من صافي المطالبة )
                </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>VAT Amount for this month :</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>{performaInfo?.vat_on_insurance_receivable || 0}</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>قيمة ضريبة القيمة المضافة لهذا الشهر :</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}>Total Amount Including VAT :</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>{performaInfo?.net_insurance_receivable || 0}</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>اجمالى المطالبة شامل قيمة الضريبة المضافة :</Text>
              </View>
            </View>
          </View>
          <View>
            <Text style={[styles.titleArabic1, styles.alignRight]}>
              ملاحظة: الرجاء تعبئة هذا النموذج وطباعته على المستند الرسمي للمنشأة الطبية، ثم توقيعه من مسؤل الحسابات
              المالية والختم الرسمي للمنشأة، و إرفاق شهادة تسجيل ضريبة القيمة المضافة لإرسالهم مع مطالبات كل شهر. كما
              يلزم إرسال نسخة إلكترونية بعد تعبئة هذا GSSinvoices@tawuniya.com.sa النموذج للبريد الالكتروني:{' '}
            </Text>
          </View>
          <View>
            <Text style={[styles.titleEng1]}>
              Note: Please fill and print in your head letter logo signed by finance accounts officer and stamped, and
              attach VAT registration certificate then send them along with the claims of every month. Besides sending a
              soft copy of VAT invoice to the email: GSSinvoices@tawuniya.com.sa .
            </Text>
          </View>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.noBorder, styles.alignLeft]}>
                <Text style={styles.titleEng1}>Prepared By : </Text>
              </View>
              <View style={[styles.tableCell_2, styles.noBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}></Text>
              </View>
              <View style={[styles.tableCell_3, styles.noBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>: تم إعداده بواسطة </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.noBorder, styles.alignLeft]}>
                <Text style={styles.titleEng1}>Reviewed By : </Text>
              </View>
              <View style={[styles.tableCell_2, styles.noBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}></Text>
              </View>
              <View style={[styles.tableCell_3, styles.noBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>: تمت مراجعته من </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.noBorder, styles.alignLeft]}>
                <Text style={styles.titleEng1}>Date : </Text>
              </View>
              <View style={[styles.tableCell_2, styles.noBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}></Text>
              </View>
              <View style={[styles.tableCell_3, styles.noBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>: التاريخ </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.noBorder, styles.alignLeft]}>
                <Text style={styles.titleEng1}>Official Stamp : </Text>
              </View>
              <View style={[styles.tableCell_2, styles.noBorder, styles.alignCenter]}>
                <Text style={styles.titleEng1}></Text>
              </View>
              <View style={[styles.tableCell_3, styles.noBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>: الختم الرسمي </Text>
              </View>
            </View>
          </View>
          <Text style={styles.createdBy} fixed>
            Created On: {moment(invoice?.create_date).format('lll')}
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

TawuniyaInvoicePrint.propTypes = {
  invoice: PropTypes.object.isRequired,
};
