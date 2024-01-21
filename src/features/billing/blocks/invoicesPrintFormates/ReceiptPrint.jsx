import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { currencyFormate, getDateFormate, getFixedAmount, getToday } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalFont } from 'src/fonts/fonts';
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

// ----------------------------------------------------------------------

export default function ReceiptPrint({ invoice }) {
  // console.log(invoice);

  const simpleReceiptTable = invoice?.receipt_invoice?.length > 0 && (
    <View style={styles.table}>
      <View style={styles.tableHeader}>
        <View style={styles.tableRow}>
          <View style={[styles.tableCell_3, styles.tableBorder]}>
            <Text style={styles.subtitle2}>No.</Text>
            <Text style={styles.titleArabic1}>رقم الفاتورة</Text>
          </View>
          <View style={[styles.tableCell_5, styles.tableBorder]}>
            <Text style={styles.subtitle2}>Business Unit</Text>
            <Text style={styles.titleArabic1}> فرع</Text>
          </View>
          <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
            <Text style={styles.subtitle2}>Grand Total (Amt)</Text>
            <Text style={styles.titleArabic1}> صافي المبلغ </Text>
          </View>
          <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
            <Text style={styles.subtitle2}>Outstanding (Amt)</Text>
            <Text style={styles.titleArabic1}> متبقي </Text>
          </View>
          <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
            <Text style={styles.subtitle2}>Allocated (Amt)</Text>
            <Text style={styles.titleArabic1}> المجموع</Text>
          </View>
        </View>
      </View>

      <View style={styles.tableBody}>
        {invoice?.receipt_invoice?.map((item) => {
          return (
            <View style={styles.tableRow} key={item.id}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{`INV - ${item?.invoice_information?.invoice_number}`}</Text>
              </View>
              <View style={[styles.tableCell_5, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{item?.invoice_information?.name}</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{fNumber(item?.cash_invoice_information?.net_amount)}</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{fNumber(item?.cash_invoice_information?.pending_amount)}</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>
                  {fNumber(item?.cash_invoice_information?.credit_applied + item?.paid_amount)}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );

  const advanceReceiptTable = invoice?.advance_service?.length > 0 && (
    <View style={styles.table}>
      <View style={styles.tableHeader}>
        <View style={styles.tableRow}>
          <View style={[styles.tableCell_3, styles.tableBorder]}>
            <Text style={styles.subtitle2}>Service/Package Code</Text>
            <Text style={styles.titleArabic1}>الخدمات </Text>
          </View>
          <View style={[styles.tableCell_5, styles.tableBorder]}>
            <Text style={styles.subtitle2}>Desc.</Text>
            <Text style={styles.titleArabic1}> وصف الخدمات</Text>
          </View>
          <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
            <Text style={styles.subtitle2}>Net(Amt)</Text>
            <Text style={styles.titleArabic1}> صافي المبلغ </Text>
          </View>
        </View>
      </View>

      <View style={styles.tableBody}>
        {invoice?.advance_service?.map((item) => {
          var ServicePackageCode = '';
          var ServicePackageDesc = '';
          var ServicePackageNet = '';
          if (item?.service_information) {
            ServicePackageCode = item?.service_information?.service_code;
            ServicePackageDesc = item?.service_information?.service_description_english;
            ServicePackageNet = item?.service_information?.net_amount;
          } else {
            ServicePackageCode = item?.package_information?.package_code;
            ServicePackageDesc = item?.package_information?.package_description_english;
            ServicePackageNet = item?.package_information?.price;
          }
          return (
            <View style={styles.tableRow} key={item.id}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{ServicePackageCode}</Text>
              </View>
              <View style={[styles.tableCell_5, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{ServicePackageDesc}</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{fNumber(ServicePackageNet)}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );

  const serviceOrderReceiptTable = invoice?.service_order?.length > 0 && (
    <View style={styles.table}>
      <View style={styles.tableHeader}>
        <View style={styles.tableRow}>
          <View style={[styles.tableCell_3, styles.tableBorder]}>
            <Text style={styles.subtitle2}>No.</Text>
            <Text style={styles.titleArabic1}>رقم الفاتورة</Text>
          </View>
          <View style={[styles.tableCell_5, styles.tableBorder]}>
            <Text style={styles.subtitle2}>Business Unit</Text>
            <Text style={styles.titleArabic1}> فرع</Text>
          </View>
          <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
            <Text style={styles.subtitle2}>Grand Total (Amt)</Text>
            <Text style={styles.titleArabic1}> صافي المبلغ </Text>
          </View>
          <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
            <Text style={styles.subtitle2}>Outstanding (Amt)</Text>
            <Text style={styles.titleArabic1}> متبقي </Text>
          </View>
          <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
            <Text style={styles.subtitle2}>Allocated (Amt)</Text>
            <Text style={styles.titleArabic1}> المجموع</Text>
          </View>
        </View>
      </View>

      <View style={styles.tableBody}>
        {invoice?.service_order?.map((item) => {
          return (
            <View style={styles.tableRow} key={item.id}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{`Order - ${item?.service_order_information?.order_number}`}</Text>
              </View>
              <View style={[styles.tableCell_5, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{item?.service_order_information?.name}</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{fNumber(item?.service_order_information?.grand_total)}</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{fNumber(item?.service_order_information?.pending_total)}</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{fNumber(item?.paid_amount)}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );

  const paymentType = invoice?.receipt_status === 'Approved' ? 'Payment' : 'Draft';

  return (
    <Document>
      <Page style={styles.page}>
        <View style={[styles.gridContainer, styles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[styles.headEng, { lineHeight: 1.2 }]}>
              {invoice?.receipt_status === 'Approved' ? 'Payment' : 'Draft Payment'}
            </Text>
            <Text style={styles.headArabic}>سند قبض</Text>
          </View>
          <Image source={invoice?.business_unit_information?.image} style={{ height: 70 }} alt="business Unit Image" />
        </View>
        <View style={[styles.gridContainer, { marginTop: -40 }]}>
          <View style={styles.col3}>
            <Text style={[styles.titleEng, { marginTop: -5 }]}>Patient Detail:</Text>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Name / <Text style={styles.titleArabic1}>اسم </Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${invoice?.patient_information?.first_name || ''} ${
                invoice?.patient_information?.family_name || ''
              } `}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                MRN / <Text style={styles.titleArabic1}>رقم الملف </Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${invoice?.patient_information?.patient_mrn || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Identification No / <Text style={styles.titleArabic1}>رقم الهوية / الاقامة</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${invoice?.patient_information?.iqama_id_no || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Nationality / <Text style={styles.titleArabic1}>جنسية</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${invoice?.patient_information?.name || '-'}`}</Text>
            </View>
          </View>

          <View style={[styles.col3, { marginTop: 20 }]}>
            {/* <Text style={[styles.titleEng, { marginTop: -5 }]}>Receipt Detail:</Text> */}
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                {paymentType} Number / <Text style={styles.titleArabic1}>رقم الدفع </Text>
              </Text>
              <Text style={styles.titleArabic1}>
                {paymentType === 'Payment' ? invoice?.receipt_number : invoice?.draft_number}
              </Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                {paymentType} Date / <Text style={styles.titleArabic1}>تاريخ الدفع</Text>
              </Text>
              <Text style={styles.titleArabic1}>
                {getDateFormate(new Date(invoice?.create_date || getToday())) || '-'}
              </Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                {paymentType} Type / <Text style={styles.titleArabic1}>نوع الدفع</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${
                invoice?.create_advance_receipt ? 'Advance Receipt' : 'Receipt'
              }`}</Text>
            </View>
          </View>

          <View style={[styles.col3, { textAlign: 'right', marginTop: 30 }]}>
            {/* <Text style={[styles.titleEng, { marginTop: -5 }]}>Business Unit Detail:</Text> */}
            <Text style={styles.titleEng}>{invoice?.business_unit_information?.name}</Text>
            <Text style={styles.subTitleArabic}>{`${invoice?.business_unit_information?.address}` || '-'}</Text>
            <Text style={styles.titleEng1}>Vat Registration No.</Text>
            <Text style={styles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={styles.titleArabic1}>{`${invoice?.business_unit_information?.tax_number}` || '-'}</Text>
          </View>
        </View>

        {invoice?.create_advance_receipt ? advanceReceiptTable : simpleReceiptTable}
        {serviceOrderReceiptTable}

        <View style={[styles.tableRow1, styles.noBorder]}>
          <View style={styles.tableCell_1}></View>
          <View style={styles.tableCell_5}>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_5}>
                <Text style={[styles.lowerTitle]}>
                  Total Paid Amount / <Text style={styles.titleArabic1}>الصافي المبلغ الدفع</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_1, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(invoice?.receipt_amount) || 0}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_5}>
                <Text style={[styles.lowerTitle]}>
                  Total Use Credit / <Text style={styles.titleArabic1}>الصافي الرصيد الدائن </Text>
                </Text>
              </View>
              <View style={[styles.tableCell_1, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(invoice?.advance_amount) || 0}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_5}>
                <Text style={[styles.lowerTitle]}>
                  Net Receipt / <Text style={styles.titleArabic1}>الصافي المبلغ المستلم</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_1, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>
                  {currencyFormate(invoice?.receipt_amount + invoice?.advance_amount) || 0}
                </Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_5}>
                <Text style={[styles.lowerTitle]}>
                  Payment Mode / <Text style={styles.titleArabic1}>طريقه الدفع </Text>
                </Text>
              </View>
              <View style={[styles.tableCell_1, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{invoice?.payment_method || '-'}</Text>
              </View>
            </View>

            {invoice?.payment_method === 'Split Payment' && (
              <>
                <View style={[styles.tableRow1, styles.noBorder]}>
                  <View style={styles.tableCell_3} />
                  <View style={styles.tableCell_5}>
                    <Text style={[styles.lowerTitle]}>
                      Split Mode / <Text style={styles.titleArabic1}>طريقه الدفع أ ولا</Text>
                    </Text>
                  </View>
                  <View style={[styles.tableCell_1, styles.alignRight, styles.lowerTitle]}>
                    <Text style={styles.titleArabic1}>{invoice?.split_payment_method_one || '-'}</Text>
                  </View>
                </View>
                <View style={[styles.tableRow1, styles.noBorder]}>
                  <View style={styles.tableCell_3} />
                  <View style={styles.tableCell_5}>
                    <Text style={[styles.lowerTitle]}>
                      Split Mode Amount / <Text style={styles.titleArabic1}>طريقه الدفع المبلغ</Text>
                    </Text>
                  </View>
                  <View style={[styles.tableCell_1, styles.alignRight, styles.lowerTitle]}>
                    <Text style={styles.titleArabic1}>{invoice?.split_payment_method_one_amount || '-'}</Text>
                  </View>
                </View>

                <View style={[styles.tableRow1, styles.noBorder]}>
                  <View style={styles.tableCell_3} />
                  <View style={styles.tableCell_5}>
                    <Text style={[styles.lowerTitle]}>
                      Split Mode / <Text style={styles.titleArabic1}>طريقه الدفع الثانية</Text>
                    </Text>
                  </View>
                  <View style={[styles.tableCell_1, styles.alignRight, styles.lowerTitle]}>
                    <Text style={styles.titleArabic1}>{invoice?.split_payment_method_two || '-'}</Text>
                  </View>
                </View>
                <View style={[styles.tableRow1, styles.noBorder]}>
                  <View style={styles.tableCell_3} />
                  <View style={styles.tableCell_5}>
                    <Text style={[styles.lowerTitle]}>
                      Split Mode Amount / <Text style={styles.titleArabic1}>طريقه الدفع المبلغ</Text>
                    </Text>
                  </View>
                  <View style={[styles.tableCell_1, styles.alignRight, styles.lowerTitle]}>
                    <Text style={styles.titleArabic1}>{invoice?.split_payment_method_two_amount || '-'}</Text>
                  </View>
                </View>
              </>
            )}

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_5}>
                <Text style={[styles.lowerTitle]}>
                  Reference ID / <Text style={styles.titleArabic1}> الرقم المرجعي</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_1, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{invoice?.payment_transaction_id || '-'}</Text>
              </View>
            </View>
          </View>
        </View>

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

ReceiptPrint.propTypes = {
  invoice: PropTypes.object.isRequired,
};

Font.register({
  family: 'Abel',
  src: pdfAbelFont,
});

// Register Font
Font.register({
  family: 'Tajawal',
  src: pdfTajawalFont,
});
