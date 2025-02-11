import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { pdfAbelFont, pdfTajawalFont } from 'src/fonts/fonts';
import { currencyFormate, getDateFormate } from 'src/constants/helper';
// utils
import { paidStatus, dammamStamp, khobarStamp, jubailStamp, qatefStamp, ahsaaStamp } from 'src/constants/images';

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
  subtitle2: { fontSize: 9, fontWeight: 700 },
  alignRight: { textAlign: 'right' },
  alignCenter: { textAlign: 'center' },
  page: {
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 25,
    fontSize: 9,
    lineHeight: 1.6,
    fontFamily: 'IBM Plex Sans Arabic',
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
  StatusWrapper: {
    flexDirection: 'row',
    padding: '1px 0',
    paddingTop: 20,
  },
  checkboxStyle: {
    marginRight: '5px',
    marginTop: '2.5px',
    width: '10px',
    height: '10px',
  },
  StatusWrapper: {
    flexDirection: 'row',
    padding: '1px 0',
    paddingTop: 20,
  },
  paidStyle: {
    position: 'absolute',
    fontSize: 8,
    top: 400,
    right: 100,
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

CreditPrint.propTypes = {
  invoice: PropTypes.object.isRequired,
};

export default function CreditPrint({ invoice, type }) {
  console.log(invoice);
  const buInfo = JSON.parse(invoice?.invoice_information?.business_unit_info || null);
  const creditInfo = JSON.parse(invoice?.invoice_information?.credit_info || null);
const buId = invoice?.business_unit_id;

  const branchStampSource =
    buId === 77
      ? dammamStamp
      : buId === 85
        ? khobarStamp
        : buId === 87
          ? jubailStamp
          : buId === 88
            ? qatefStamp
            : buId === 83
              ? ahsaaStamp
              : null;
  const netAmt =
    invoice?.credit_invoice_information?.co_insurance +
    invoice?.credit_invoice_information?.vat_on_co_insurance -
    invoice?.credit_invoice_information?.citizen_vat_exemption;

  return (
    <Document>
      <Page style={styles.page}>
        <View style={[styles.gridContainer, styles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[styles.headEng, { lineHeight: 1.2 }]}>Tax Invoice</Text>
            <Text style={styles.headArabic}>فاتورة ضريبية</Text>
          </View>
          <Image source={invoice?.business_unit_image} style={{ height: 70 }} alt="sdfsdg" />
        </View>
        <View style={[styles.gridContainer, { marginTop: -40 }]}>
          <View style={styles.col3}>
            <Text style={[styles.titleEng, { marginTop: -5 }]}>Credit Details:</Text>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Name / <Text style={styles.titleArabic1}>اسم العميل </Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${creditInfo?.name || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Bill No / <Text style={styles.titleArabic1}>رقم الفاتورة</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${invoice?.invoice_number || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Bill Date / <Text style={styles.titleArabic1}>تاريخ الفاتورة</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${
                invoice?.create_date ? getDateFormate(new Date(invoice?.create_date)) : '-'
              }`}</Text>
            </View>
          </View>
          <View style={[styles.col3, { marginTop: 20 }]}>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Address / <Text style={styles.titleArabic1}>العنوان</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${creditInfo?.address || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                City / <Text style={styles.titleArabic1}>المدينة</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${creditInfo?.shipping_city || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Vat / <Text style={styles.titleArabic1}> ض ق م</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${creditInfo?.tax_number || '-'}`}</Text>
            </View>
          </View>

          <View style={[{ marginTop: 20 }]}>
            <Text style={styles.titleEng}>{buInfo?.name}</Text>
            <Text style={styles.titleArabic1}>{`${buInfo?.address}` || '-'}</Text>
            <Text style={styles.titleEng1}>Vat Registration No.</Text>
            <Text style={styles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={styles.titleArabic1}>{`${buInfo?.tax_number}` || '-'}</Text>
            <View style={[{ marginTop: 20 }]}>
              <Text style={styles.titleEng}>
                Total due. / <Text style={styles.titleArabic1}>رقم اﻻﺟﻤﺎﻟﻲ اﻟﻤﺴﺘﺤﻖ </Text>
              </Text>

              <Text style={[styles.headEng, { marginTop: 2 }]}>
                SAR. {invoice?.cash_invoice_information?.pending_amount}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <View style={styles.tableRow}>
              {invoice?.services?.length === 1 && (
                <View style={[styles.tableCell_6, styles.tableBorder]}>
                  <Text style={styles.subtitle2}>Code</Text>
                  <Text style={styles.titleArabic1}>الرمز</Text>
                </View>
              )}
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
                <Text style={styles.titleArabic1}> اجمالي القيمة</Text>
              </View>

              <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Net Before</Text>
                <Text style={styles.titleArabic1}> الخصم</Text>
              </View>
              <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Patient Share</Text>
                <Text style={styles.titleArabic1}>النسبةالمريض</Text>
              </View>
              <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Credit Share</Text>
                <Text style={styles.titleArabic1}>النسبة الائتمان</Text>
              </View>
              <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Vat Amt</Text>
                <Text style={styles.titleArabic1}> الصافي المبلغ</Text>
              </View>
            </View>
          </View>

          <View style={styles.tableBody}>
            {invoice?.services?.map((item) => (
              <View style={styles.tableRow} key={item.id}>
                {invoice?.services?.length === 1 && (
                  <View style={[styles.tableCell_6, styles.tableBorder]}>
                    <Text style={styles.titleArabic1}>{item?.service_code}</Text>
                  </View>
                )}
                <View style={[styles.tableCell_5, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.service_description_english}</Text>
                </View>
                <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.quantity}</Text>
                </View>
                <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.unit_price}</Text>
                </View>
                <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.gross_amt}</Text>
                </View>
                <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.before_vat_amt}</Text>
                </View>
                <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.co_insurance}</Text>
                </View>
                <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.insurance_credit_receivable}</Text>
                </View>
                <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.vat_on_insurance_credit_receivable}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.tableRow1, styles.noBorder]}>
          <View style={styles.tableCell_4}>
            <Image source={invoice?.credit_barcode} style={{ height: 100 }} />
            {/* <View style={[styles.mtb3, { marginLeft: 9 }]}>
              <Text style={styles.titleEng1}>Invoice Created by:</Text>
              <Text style={styles.titleArabic1}>{`${invoice?.invoice_information?.created_by || '-'}`}</Text>
            </View> */}
          </View>
          <View style={styles.tableCell_5}>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>Co Insurance /</Text>
                <Text style={styles.titleArabic1}>تأمين مشترك</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle, styles.padding_r]}>
                <Text style={styles.titleArabic1}>
                  {currencyFormate(invoice?.credit_invoice_information?.co_insurance) || '0'}
                </Text>
              </View>
              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>Gross Amount /</Text>
                <Text style={styles.titleArabic1}>المبلغ الإجمالي</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(invoice?.gross_amount) || '0'}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>Vat On Co Insurance /</Text>
                <Text style={styles.titleArabic1}>تأمين ضريبة ق م ع المساهمة</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle, styles.padding_r]}>
                <Text style={styles.titleArabic1}>
                  {currencyFormate(
                    invoice?.credit_invoice_information?.vat_on_co_insurance -
                      invoice?.credit_invoice_information?.citizen_vat_exemption
                  ) || '0'}
                </Text>
              </View>
              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>Discount Amount /</Text>
                <Text style={styles.titleArabic1}>الخصم</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(invoice?.discount_amount) || '0'}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>Credit Receivable /</Text>
                <Text style={styles.titleArabic1}>إيصال التأمين</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle, styles.padding_r]}>
                <Text style={styles.titleArabic1}>
                  {currencyFormate(invoice?.credit_invoice_information?.credit_receivable) || '0'}
                </Text>
              </View>
              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>Before Vat /</Text>
                <Text style={styles.titleArabic1}> قبل ض ق م</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(invoice?.net_before_vat || '0')}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>Credit Receivable Vat /</Text>
                <Text style={styles.titleArabic1}>ضريبة القيمة المضافة للتأمين</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle, styles.padding_r]}>
                <Text style={styles.titleArabic1}>
                  {currencyFormate(invoice?.credit_invoice_information?.vat_on_credit_receivable) || '0'}
                </Text>
              </View>
              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>VAT /</Text>
                <Text style={styles.titleArabic1}>ض ق م</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(invoice?.tax || '0')}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>Vat Exemption /</Text>
                <Text style={styles.titleArabic1}>ضريبة القيمة المضافة للتأمين</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle, styles.padding_r]}>
                <Text style={styles.titleArabic1}>
                  {currencyFormate(invoice?.credit_invoice_information?.vat_exemption_credit_receivable) || '0'}
                </Text>
              </View>

              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>Net Amount /</Text>{' '}
                <Text style={styles.titleArabic1}>صافي المبلغ </Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(netAmt || '0')}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}>Net Receivable /</Text>
                <Text style={styles.titleArabic1}>صافي الائتمان المستحق</Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle, styles.padding_r]}>
                <Text style={styles.titleArabic1}>
                  {currencyFormate(invoice?.credit_invoice_information?.net_credit_receivable) || '0'}
                </Text>
              </View>

              <View style={styles.tableCell_3}>
                <Text style={[styles.lowerTitle]}></Text>
              </View>
              <View style={[styles.tableCell_3, styles.alignRight, styles.lowerTitle, styles.padding_r]}>
                <Text style={styles.titleArabic1}></Text>
              </View>
            </View>
          </View>
        </View>

        {invoice?.paid_status === 'Paid' && (
          <View style={styles.paidStyle}>
            <View style={styles.StatusWrapper}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', width: '100%' }}>
                <Text>
                  <Image source={paidStatus} style={{ height: 150, width: 150 }} />
                </Text>
              </View>
            </View>
          </View>
        )}

        {invoice?.business_unit_information?.stamp && (
          <View style={styles.stampStyle}>
            <Image source={invoice?.business_unit_information?.stamp} style={{ height: 100, width: 100 }} />
          </View>
        )}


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


{
  /* {invoice?.packages?.map((item) => (
              <View style={styles.tableRow} key={item.id}>
                {invoice?.packages?.length === 1 && (
                  <View style={[styles.tableCell_6, styles.tableBorder]}>
                    <Text style={styles.subtitle2}>{item?.package_code}</Text>
                  </View>
                )}
                <View style={[styles.tableCell_5, styles.tableBorder]}>
                  <Text>{item?.service_description_english}</Text>
                </View>
                <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                  <Text>{item?.quantity}</Text>
                </View>
                <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                  <Text>{item?.unit_price}</Text>
                </View>
                <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                  <Text>{item?.gross_amt}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text>{item?.before_vat_amt}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text>{item?.co_insurance}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text>{item?.insurance_credit_receivable}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text>{item?.vat_on_insurance_credit_receivable}</Text>
                </View>
              </View>
            ))} */
}
