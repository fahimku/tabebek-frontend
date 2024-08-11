import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { pdfTajawalFont, pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { currencyFormate, getDateFormate } from 'src/constants/helper';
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
    fontWeight: 500,
    lineHeight: 1,
    marginBottom: 3,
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
  alignRight: { textAlign: 'right' },
  alignCenter: { textAlign: 'center' },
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

CreditNotePrint.propTypes = {
  invoice: PropTypes.object.isRequired,
};

export default function CreditNotePrint({ invoice, status }) {
  // console.log(invoice);
  const patientInfo = JSON.parse(invoice?.branch_invoice_log?.patient_info || null);
  const buInfo = JSON.parse(invoice?.branch_invoice_log?.business_unit_info || null);
  return (
    <Document>
      <Page style={styles.page}>
        <View style={[styles.gridContainer, styles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[styles.headEng, { lineHeight: 1.2 }]}>Credit Note</Text>
            <Text style={styles.headArabic}>اشعار دائن</Text>
          </View>
          <Image source={invoice?.business_unit_image} style={{ height: 70 }} alt="BU Name" />
          {/* <Image source={logoname} style={{ height: 70 }} /> */}
        </View>
        <View style={[styles.gridContainer, { marginTop: -40 }]}>
          <View style={styles.col3}>
            <Text style={[styles.titleEng, { marginTop: -5 }]}>Patient Details:</Text>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Name / <Text style={styles.titleArabic1}>اسم</Text>
              </Text>
              <Text
                style={styles.subTitleArabic}
              >{`${patientInfo?.first_name || ''} ${patientInfo?.middle_name || ''} ${
                patientInfo?.family_name || ''
              } `}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                MRN / <Text style={styles.titleArabic1}>رقم الملف</Text>
              </Text>
              <Text style={styles.subTitle}>{`${patientInfo?.patient_mrn}` || '-'}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Nationality / <Text style={styles.titleArabic1}>الجنسية</Text>
              </Text>
              <Text style={styles.subTitle}>{`${patientInfo?.name}` || '-'}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Identification No / <Text style={styles.titleArabic1}>رقم الهوية / الاقامة</Text>
              </Text>
              <Text style={styles.subTitle}>{`${patientInfo?.iqama_id_no}` || '-'}</Text>
            </View>
          </View>
          <View style={[styles.col3, { marginTop: 15 }]}>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Credit Note No. / <Text style={styles.titleArabic1}>رقم اشعار دائن</Text>
              </Text>
              <Text style={styles.subTitle}>{`${invoice?.cash_invoice_information?.credit_note_id}` || '-'}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Invoice No. / <Text style={styles.titleArabic1}>رقم الفاتورة</Text>
              </Text>
              <Text style={styles.subTitle}>
                {`${
                  invoice?.invoice_information?.invoice_number
                    ? invoice?.invoice_information?.invoice_number
                    : invoice?.invoice_information?.performa_number
                }` || '-'}
              </Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Credit Note Date / <Text style={styles.titleArabic1}>تاريخ اشعار دائن</Text>
              </Text>
              <Text style={styles.subTitle}>
                {invoice?.create_date ? getDateFormate(new Date(invoice?.create_date)) : '-'}
              </Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Specialist / Doctor Name / <Text style={styles.titleArabic1}>اسم الأخصائي / الدكتور</Text>
              </Text>
              <Text style={styles.subTitle}>{`${invoice?.branch_invoice_log?.practitioner_info}` || '-'}</Text>
            </View>
          </View>
          <View style={[styles.col3, { textAlign: 'right', marginTop: 30 }]}>
            <Text style={styles.titleEng}>{buInfo?.name}</Text>
            <Text style={styles.subTitle}>{`${buInfo?.address}` || '-'}</Text>
            <Text style={styles.titleEng1}>Vat Registration No.</Text>
            <Text style={styles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={styles.subTitle}>{`${buInfo?.tax_number}` || '-'}</Text>
          </View>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_6, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Code</Text>
                <Text style={styles.titleArabic1}>الكود</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Description</Text>
                <Text style={styles.titleArabic1}> وصف الخدمات</Text>
              </View>
              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Qty</Text>
                <Text style={styles.titleArabic1}> العدد</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Unit price</Text>
                <Text style={styles.titleArabic1}> السعر الواحده</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Gross</Text>
                <Text style={styles.titleArabic1}> الإجمالي القيمة</Text>
              </View>

              <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Discount(Amt)</Text>
                <Text style={styles.titleArabic1}> الخصم</Text>
              </View>
              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>VAT(%)</Text>
                <Text style={styles.titleArabic1}> ض ق م النسبة</Text>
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

          <View style={styles.tableBody}>
            {invoice?.services?.map((item) => (
              <View style={styles.tableRow} key={item.id}>
                <View style={[styles.tableCell_6, styles.tableBorder]}>
                  <Text style={styles.subtitle2}>{item?.service_information?.service_code}</Text>
                </View>
                <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                  <Text>{item?.service_information?.service_description_english}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text>{item?.quantity}</Text>
                </View>
                <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                  <Text>{item?.unit_price}</Text>
                </View>
                <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                  <Text>{item?.gross_amt}</Text>
                </View>
                <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                  <Text>{item?.discount_amount}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text>{item?.vat}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text>{item?.vat_amount}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text>{item?.net_amount}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.tableRow1, styles.noBorder]}>
          <View style={styles.tableCell_4}>
            {status !== 'Draft' && <Image source={invoice?.cash_barcode} style={{ height: 100 }} />}
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>Created by:</Text>
              <Text style={styles.subTitle}>{`${invoice?.created_information?.name || '-'}`}</Text>
            </View>
          </View>

          <View style={styles.tableCell_5}>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>
                  Gross Amount / <Text style={styles.titleArabic1}>المبلغ الإجمالي</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle]}>
                <Text>{currencyFormate(invoice?.gross_amount) || 0}</Text>
              </View>
            </View>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>
                  Discount Amount / <Text style={styles.titleArabic1}>الخصم</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle]}>
                <Text>{currencyFormate(invoice?.discount_amount || 0)}</Text>
              </View>
            </View>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>
                  Before Vat / <Text style={styles.titleArabic1}> قبل ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle]}>
                <Text>{currencyFormate(invoice?.net_before_vat || 0)}</Text>
              </View>
            </View>

            {invoice?.invoice_type !== 'Cash' && (
              <View style={[styles.tableRow1, styles.noBorder]}>
                <View style={styles.tableCell_3} />
                <View style={styles.tableCell_3}>
                  <Text style={[styles.lowerTitle]}>
                    CoInsurance / <Text style={styles.titleArabic1}>صافي المبلغ </Text>
                  </Text>
                </View>
                <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle]}>
                  <Text>{currencyFormate(invoice?.cash_invoice_information?.co_insurance || 0)}</Text>
                </View>
              </View>
            )}

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>
                  VAT / <Text style={styles.titleArabic1}>ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle]}>
                <Text>{currencyFormate(invoice?.tax || 0)}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>
                  VAT Exemption / <Text style={styles.titleArabic1}>إعفاء ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle]}>
                <Text>{currencyFormate(invoice?.cash_invoice_information?.citizen_vat_exemption || 0)}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>
                  Net Amount / <Text style={styles.titleArabic1}>صافي المبلغ </Text>
                </Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle]}>
                <Text>{currencyFormate(invoice?.cash_invoice_information?.net_amount || 0)}</Text>
              </View>
            </View>

            {/* <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>
                  Receipt Amount / <Text style={styles.titleArabic1}>قيمة الوصل</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle]}>
                <Text>{currencyFormate(invoice?.cash_invoice_information?.receipt_amount || 0)}</Text>
              </View>
            </View> */}
          </View>
        </View>

        {/* page numbering */}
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

Font.register({
  family: 'Tajawal-medium',
  src: pdfTajawalMediumFont,
});
{
  /* <Image source={invoice?.barcode} style={{ height: 100 }} /> */
}
