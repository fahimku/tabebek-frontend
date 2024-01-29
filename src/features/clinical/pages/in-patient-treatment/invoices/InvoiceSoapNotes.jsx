import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { currencyFormate, getDateFormate, getToday } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { fNumber } from 'src/utils/formatNumber';
import InvoiceCommonHeader from './InvoiceCommonHeader';
// utils

const styles = StyleSheet.create({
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

export default function InvoiceSoapNotes({ invoice, data }) {
  console.log('invoice ->', invoice, data);
  // const invoice = JSON.parse(invoice?.invoice_information?.business_unit_info || null);
  // const aptInfo = JSON.parse(invoice?.invoice_information?.appointment_info || null);

  return (
    <Document>
      <Page style={styles.page}>
        <InvoiceCommonHeader invoice={invoice} titleArab={''} titleEng={'Soap Note'} />
        <View style={{ marginTop: 10 }}>
          <Text
            style={{
              color: '#354058',
              fontSize: 15,
              fontWeight: 700,
            }}
          >
            SOAP NOTE
          </Text>
        </View>
        <View style={[styles.gridContainer]}>
          <View>
            <View style={[styles.mtb3]}>
              <Text style={styles.titleEng1}>
                Subjective / <Text style={styles.titleArabic1}>تاريخ </Text>
              </Text>
              <View style={{ border: '1px dashed !important', padding: 10, marginBottom: 10 }}>
                <Text style={[styles.titleArabic1]}>{data?.subjective_soap}</Text>
              </View>
            </View>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Objective / <Text style={styles.titleArabic1}>تاريخ </Text>
              </Text>
              <View style={{ border: '1px dashed !important', padding: 10, marginBottom: 10 }}>
                <Text style={styles.titleArabic1}>{data?.objective_soap}</Text>
              </View>
            </View>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Assessment / <Text style={styles.titleArabic1}>تاريخ </Text>
              </Text>
              <View style={{ border: '1px dashed !important', padding: 10, marginBottom: 10 }}>
                <Text style={styles.titleArabic1}>{data?.assessment_soap}</Text>
              </View>
            </View>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Plan / <Text style={styles.titleArabic1}>تاريخ </Text>
              </Text>
              <View style={{ border: '1px dashed !important', padding: 10, marginBottom: 10 }}>
                <Text style={styles.titleArabic1}>{data?.plan_soap}</Text>
              </View>
            </View>
          </View>
        </View>
        <View style={[styles.tableRow1, styles.noBorder, styles.mtb3]}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', width: '100%' }}>
            <Text>
              <Image source={invoice?.myo_stamp} style={{ height: 70, width: 80 }} alt="stamp" />
            </Text>
            <Text>
              <Image
                source={invoice?.staff_basic_information?.signature}
                style={{ height: 70, width: 80 }}
                alt="stamp"
              />
            </Text>
            <Text>
              <Image source={invoice?.staff_basic_information?.stamp} style={{ height: 70, width: 80 }} alt="stamp" />
            </Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}

InvoiceSoapNotes.propTypes = {
  invoice: PropTypes.object.isRequired,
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
{
  /* <Image source={invoice?.barcode} style={{ height: 100 }} /> */
}

{
  /* <View
          style={[
            styles.tableCell_5,
            {
              borderBottom: '1px solid #DFE3E8',
              paddingBottom: 5,
            },
          ]}
        >
          <Text style={styles.titleEng1}>
            <Text style={styles.subTitle}>Invoice Created By: </Text>
            {invoice?.created_by}
          </Text>
        </View> */
}
