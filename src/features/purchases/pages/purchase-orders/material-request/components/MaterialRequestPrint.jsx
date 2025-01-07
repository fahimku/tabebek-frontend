import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { currencyFormate, getDateFormate, getToday } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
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
    paddingHorizontal: 30,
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

export default function MaterialRequestPrint({ invoice }) {
  // console.log(invoice);

  const aptInfo = JSON.parse(invoice?.invoice_information?.appointment_info || null);
  const creditInfo = JSON.parse(invoice?.invoice_information?.credit_info || null);
  const creditCoInfo = JSON.parse(invoice?.invoice_information?.coinsurance_by_info || null);

  return (
    <Document>
      <Page style={styles.page}>
        <View style={[styles.gridContainer, styles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[styles.headEng, { lineHeight: 1.2 }]}>Material Request</Text>
            <Text style={styles.headArabic}>فاتورة ضريبيةالمبسطة</Text>
          </View>
          <Image source={invoice?.business_unit_information?.image || ''} style={{ height: 70 }} alt="sdfsdg" />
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
              >{`${invoice?.patient_information?.first_name || ''} ${invoice?.patient_information?.middle_name || ''} ${
                invoice?.patient_information?.family_name || ''
              }`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                MRN / <Text style={styles.titleArabic1}>رقم الملف </Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${invoice?.patient_information?.patient_mrn || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Nationality / <Text style={styles.titleArabic1}>الجنسية</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${invoice?.patient_information?.name || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Identification No / <Text style={styles.titleArabic1}>رقم الهوية / الاقامة</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${invoice?.patient_information?.iqama_id_no || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Visit No / <Text style={styles.titleArabic1}>رقم الزيارة</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${aptInfo?.visit_id || '-'}`}</Text>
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
                Invoice No. / <Text style={styles.titleArabic1}>رقم الفاتورة</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${invoice?.invoice_number || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Invoice Date / <Text style={styles.titleArabic1}>تاريخ الفاتورة</Text>
              </Text>
              <Text style={styles.titleArabic1}>
                {getDateFormate(new Date(invoice?.create_date || getToday())) || '-'}
              </Text>
            </View>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Creditor Name / <Text style={styles.titleArabic1}>اسم التأمين</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${creditInfo?.name || '-'}`}</Text>
            </View>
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

MaterialRequestPrint.propTypes = {
  invoice: PropTypes.object.isRequired,
};
