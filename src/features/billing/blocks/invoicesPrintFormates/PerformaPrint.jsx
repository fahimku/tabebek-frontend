import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { pdfAbelFont, pdfTajawalFont } from 'src/fonts/fonts';
import { currencyFormate, getDateFormate, getFixedAmount, getToday } from 'src/constants/helper';
import { isInvoiceType } from '../../utils/UpdateCashInvoice';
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
  page: {
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 30,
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
  tableCell_7: { width: '35%' },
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

export default function PerformaPrint({ invoice }) {
  // console.log(invoice);
  const isInsurance = isInvoiceType(invoice?.invoice_type);
  const buInfo = JSON.parse(invoice?.invoice_information?.business_unit_info || null);
  const patientInfo = invoice?.patient_information;
  const aptInfo = JSON.parse(invoice?.invoice_information?.appointment_info || null);

  const insCreditInfo =
    isInsurance === 'Insurance'
      ? JSON.parse(invoice?.invoice_information?.insurance_info || null)
      : JSON.parse(invoice?.invoice_information?.credit_info || null);
  const policyInfo = JSON.parse(invoice?.invoice_information?.policy_info || null);

  const insCredit = isInsurance === 'Insurance' ? 'التأمين' : 'الائتمان';

  const creditCitizen = (
    <>
      <View style={styles.tableCell_7}>
        <Text style={[styles.lowerTitle]}>Credit Vat Exemption /</Text>
        <Text style={styles.titleArabic1}> {insCredit} ضريبة القيمة المضافة</Text>
      </View>
      <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle, styles.padding_r]}>
        <Text>{currencyFormate(invoice?.credit_invoice_information?.vat_exemption_credit_receivable)}</Text>
      </View>
    </>
  );

  const netInsCreditReceivable = (
    <>
      <View style={styles.tableCell_7}>
        <Text style={[styles.lowerTitle]}>Net {isInsurance} Receivable /</Text>
        <Text style={styles.titleArabic1}> {insCredit} الصافي المستحق </Text>
      </View>
      <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle, styles.padding_r]}>
        <Text>
          {isInsurance === 'Insurance'
            ? currencyFormate(invoice?.performa_invoice_information?.net_insurance_receivable)
            : currencyFormate(invoice?.credit_invoice_information?.net_credit_receivable) || '0'}
        </Text>
      </View>
    </>
  );

  const emptyBox = (
    <>
      <View style={styles.tableCell_7}></View>
      <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle, styles.padding_r]}></View>
    </>
  );

  return (
    <Document>
      <Page style={styles.page}>
        <View style={[styles.gridContainer, styles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[styles.headEng, { lineHeight: 1.2 }]}>Proforma Invoice</Text>
            <Text style={styles.headArabic}>فاتورة الأولية</Text>
          </View>
          <Image source={invoice?.business_unit_image} style={{ height: 70 }} alt="sdfsdg" />
        </View>
        <View style={[styles.gridContainer, { marginTop: -40 }]}>
          <View style={styles.col3}>
            <Text style={[styles.titleEng, { marginTop: -5 }]}>Patient Details:</Text>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Name / <Text style={styles.titleArabic1}>اسم </Text>
              </Text>
              <Text
                style={styles.titleArabic1}
              >{`${patientInfo?.first_name || '-'} ${patientInfo?.middle_name || '-'} ${
                patientInfo?.family_name || '-'
              }`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                MRN / <Text style={styles.titleArabic1}>رقم الملف </Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${patientInfo?.patient_mrn || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Nationality / <Text style={styles.titleArabic1}>الجنسية</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${patientInfo?.name || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Identification No / <Text style={styles.titleArabic1}>رقم الهوية / الاقامة</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${patientInfo?.iqama_id_no || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Visit No / <Text style={styles.titleArabic1}>رقم الزيارة</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${aptInfo?.visit_id || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Porforma No. / <Text style={styles.titleArabic1}>رقم الفاتورة</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${invoice?.performa_number || '-'}`}</Text>
            </View>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Porforma Date / <Text style={styles.titleArabic1}>تاريخ الفاتورة</Text>
              </Text>
              <Text style={styles.titleArabic1}>
                {getDateFormate(new Date(invoice?.create_date || getToday())) || '-'}
              </Text>
            </View>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Specialist / Doctor Name / <Text style={styles.titleArabic1}>اسم الأخصائي / الدكتور</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${invoice?.invoice_information?.practitioner_info || '-'}`}</Text>
            </View>
          </View>
          <View style={[styles.col3, { marginTop: 20 }]}>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                {`${isInsurance}`} Name / <Text style={styles.titleArabic1}>{insCredit} اسم</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${insCreditInfo?.name || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Address / :<Text style={styles.titleArabic1}>العنوان</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${insCreditInfo?.address || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                City / <Text style={styles.titleArabic1}>المدينة</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${insCreditInfo?.shipping_city || '-'}`}</Text>
            </View>

            {isInsurance === 'Insurance' && (
              <View style={styles.mtb3}>
                <Text style={styles.titleEng1}>
                  Policy Name / <Text style={styles.titleArabic1}>اسم البوليصية</Text>
                </Text>
                <Text style={styles.titleArabic1}>{`${policyInfo?.policy_holder_name || '-'}`}</Text>
              </View>
            )}
            {isInsurance === 'Insurance' && (
              <View style={styles.mtb3}>
                <Text style={styles.titleEng1}>
                  Policy No. / <Text style={styles.titleArabic1}>رقم البوليصة</Text>
                </Text>
                <Text style={styles.titleArabic1}>{`${policyInfo?.policy_number || '-'}`}</Text>
              </View>
            )}

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                {isInsurance} Vat / <Text style={styles.titleArabic1}> {insCredit} رقم ضريبية</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${insCreditInfo?.tax_number || '-'}`}</Text>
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
                SAR.
                {isInsurance === 'Insurance'
                  ? invoice?.performa_invoice_information?.net_insurance_receivable
                  : invoice?.credit_invoice_information?.net_credit_receivable}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Code</Text>
                <Text style={styles.titleArabic1}>الكود</Text>
              </View>
              <View style={[styles.tableCell_5, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Description</Text>
                <Text style={styles.titleArabic1}> وصف الخدمات</Text>
              </View>
              <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Qty</Text>
                <Text style={styles.titleArabic1}> العدد</Text>
              </View>
              <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>price</Text>
                <Text style={styles.titleArabic1}> السعر</Text>
              </View>
              <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Gross</Text>
                <Text style={styles.titleArabic1}> الإجمالي</Text>
              </View>
              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Disc. (Amt)</Text>
                <Text style={styles.titleArabic1}> الخصم</Text>
              </View>

              <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Co Insurance (Amt)</Text>
                <Text style={styles.titleArabic1}> الخصم</Text>
              </View>
              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>VAT (%)</Text>
                <Text style={styles.titleArabic1}> ض ق م النسبة</Text>
              </View>
              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>VAT (Amt)</Text>
                <Text style={styles.titleArabic1}> ض ق م</Text>
              </View>
              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Net (Amt)</Text>
                <Text style={styles.titleArabic1}> الصافي المبلغ </Text>
              </View>
            </View>
          </View>

          <View style={styles.tableBody}>
            {invoice?.services?.map((item) => (
              <View style={styles.tableRow} key={item.id}>
                <View style={[styles.tableCell_3, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.service_code}</Text>
                </View>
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
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.discount_amount}</Text>
                </View>
                <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.deductible_co_insurance_amount}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.vat}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.vat_amount}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.net_amount}</Text>
                </View>
              </View>
            ))}
            {invoice?.packages?.map((item) => (
              <View style={styles.tableRow} key={item.id}>
                <View style={[styles.tableCell_3, styles.tableBorder]}>
                  <Text style={styles.subtitle2}>{item?.package_code}</Text>
                </View>
                <View style={[styles.tableCell_5, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.package_description_english}</Text>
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
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.discount_amount}</Text>
                </View>
                <View style={[styles.tableCell_3, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.deductible_co_insurance_amount}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.vat}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.vat_amount}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.net_amount}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.tableRow1, styles.noBorder]}>
          <View style={styles.tableCell_4}>
            <Image
              source={isInsurance === 'Insurance' ? invoice?.insurance_barcode : invoice?.credit_barcode}
              style={{ height: 100 }}
            />
            <View style={[styles.mtb3, { marginLeft: 9 }]}>
              <Text style={styles.titleEng1}>Invoice Created by:</Text>
              <Text style={styles.subTitle}>{`${invoice?.invoice_information?.created_by || '-'}`}</Text>
            </View>
          </View>
          <View style={styles.tableCell_5}>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_7}>
                <Text style={[styles.lowerTitle]}>
                  Co Insurance / <Text style={styles.titleArabic1}>تأمين مشترك</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle, styles.padding_r]}>
                <Text>{currencyFormate(invoice?.cash_invoice_information?.co_insurance) || '0'}</Text>
              </View>
              <View style={styles.tableCell_7}>
                <Text style={[styles.lowerTitle]}>
                  Gross Amount / <Text style={styles.titleArabic1}>المبلغ الإجمالي</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text>{currencyFormate(invoice?.gross_amount) || '0'}</Text>
              </View>
            </View>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_7}>
                <Text style={[styles.lowerTitle]}>Vat On Co Insurance /</Text>
                <Text style={styles.titleArabic1}>تأمين ضريبة ق م ع المساهمة</Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle, styles.padding_r]}>
                <Text>{currencyFormate(invoice?.cash_invoice_information?.vat_on_co_insurance) || '0'}</Text>
              </View>
              <View style={styles.tableCell_7}>
                <Text style={[styles.lowerTitle]}>
                  Discount Amount / <Text style={styles.titleArabic1}>الخصم</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text>{currencyFormate(invoice?.discount_amount || '0')}</Text>
              </View>
            </View>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_7}>
                <Text style={[styles.lowerTitle]}>Citizen Vat Exemption /</Text>
                <Text style={styles.titleArabic1}>الإعفاء ض ق م للمواطن</Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle, styles.padding_r]}>
                <Text>{currencyFormate(invoice?.cash_invoice_information?.citizen_vat_exemption) || '0'}</Text>
              </View>

              <View style={styles.tableCell_7}>
                <Text style={[styles.lowerTitle]}>
                  Before Vat / <Text style={styles.titleArabic1}> قبل ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text>{currencyFormate(invoice?.net_before_vat || '0')}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_7}>
                <Text style={[styles.lowerTitle]}>{isInsurance} Receivable /</Text>
                <Text style={styles.titleArabic1}> {insCredit} إيصال</Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle, styles.padding_r]}>
                <Text>
                  {isInsurance === 'Insurance'
                    ? currencyFormate(invoice?.performa_invoice_information?.insurance_receivable)
                    : currencyFormate(invoice?.credit_invoice_information?.credit_receivable) || '0'}
                </Text>
              </View>

              <View style={styles.tableCell_7}>
                <Text style={[styles.lowerTitle]}>
                  VAT / <Text style={styles.titleArabic1}>ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text>{currencyFormate(invoice?.tax || '0')}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_7}>
                <Text style={[styles.lowerTitle]}>{isInsurance} Receivable Vat /</Text>
                <Text style={styles.titleArabic1}> {insCredit} ضريبة القيمة المضافة</Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle, styles.padding_r]}>
                <Text>
                  {isInsurance === 'Insurance'
                    ? currencyFormate(invoice?.performa_invoice_information?.vat_on_insurance_receivable)
                    : currencyFormate(invoice?.credit_invoice_information?.vat_on_credit_receivable) || '0'}
                </Text>
              </View>

              <View style={styles.tableCell_7}>
                <Text style={[styles.lowerTitle]}>
                  Net Amount / <Text style={styles.titleArabic1}>صافي المبلغ </Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text>{currencyFormate(invoice?.cash_invoice_information?.net_amount)}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              {isInsurance === 'Credit' ? creditCitizen : netInsCreditReceivable}
              {emptyBox}
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              {isInsurance === 'Credit' && netInsCreditReceivable}
              {emptyBox}
            </View>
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

PerformaPrint.propTypes = {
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
