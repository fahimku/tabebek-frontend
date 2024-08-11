import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { pdfTajawalFont, pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { extractContent } from 'src/utils/formatString';
import { getDateFormate } from 'src/constants/helper';
import { logoname } from 'src/constants/images';
// utils

const styles = StyleSheet.create({
  col3: { width: '33.33%' },
  col4: { width: '25%' },
  col6: { width: '50%' },
  col8: { width: '100%' },
  mb8: { marginBottom: 8 },
  mb40: { marginBottom: 40 },
  mtb3: { marginBottom: 3, marginTop: 3 },
  mtb10: { marginBottom: 10, marginTop: 10 },
  headEng: {
    color: '#354058',
    fontSize: 20,
    fontWeight: 700,
  },
  headArabic: {
    color: '#8898B3',
    fontSize: 14,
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
    lineHeight: 1.2,
  },
  engContent: {
    color: '#354058',
    fontSize: 11,
    fontWeight: 500,
    textAlign: 'left',
    paddingRight: 5,
  },
  arabicContent: {
    color: '#8898B3',
    fontSize: 9,
    family: 'Tajawal-medium',
    textAlign: 'right',
    paddingLeft: 5,
  },
  titleArabic1: {
    color: '#8898B3',
    fontSize: 8,
  },
  subTitle: {
    color: '#8898B3',
    fontSize: 10,
    fontFamily: 'Tajawal-medium',
  },
  sectionTitle: {
    width: '100%',
    fontSize: 8,
    marginBottom: 8,
    padding: 5,
    fontWeight: 700,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    // backgroundColor: '#006B8A',
    backgroundColor: 'gray',
    color: '#fff',
  },
  signature: {
    color: '#354058',
    fontSize: 11,
    fontWeight: 500,
    family: 'Tajawal-medium',
    paddingBottom: 5,
    marginBottom: 5,
    borderBottom: '1px dotted #000',
  },
  signImage: {
    width: 100,
    height: 100,
  },
  h3: { fontSize: 16, fontWeight: 700 },
  h4: { fontSize: 13, fontWeight: 700 },
  body1: { fontSize: 10 },
  subtitle2: { fontSize: 9, fontWeight: 700 },
  alignRight: { textAlign: 'right' },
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

ConsentFormPdf.propTypes = {
  invoice: PropTypes.object.isRequired,
};

export default function ConsentFormPdf({ invoice }) {
  const contentData = JSON.parse(invoice?.content || null);
  const contentName = contentData?.name?.split('/') || [];
  const englishContent = extractContent(contentData?.english_content);
  const arabiContent = extractContent(contentData?.arabic_content);
  // console.log({ invoice, contentData });
  return (
    <Document>
      <Page style={styles.page}>
        <View style={[styles.gridContainer, styles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[styles.headEng, { lineHeight: 1.2 }]}>{contentName[0]}</Text>
            <Text style={styles.headArabic}>{contentName[1]}</Text>
          </View>
          <Image source={invoice?.business_unit_information?.image || logoname} style={{ height: 70 }} />
        </View>
        <View style={[styles.gridContainer, { marginTop: -40 }]}>
          <View style={styles.col3}>
            <Text style={[styles.titleEng, { marginTop: -5 }]}>Patient Details:</Text>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Name / <Text style={styles.titleArabic1}>اسم</Text>
              </Text>
              <Text style={styles.subTitle}>
                {`${invoice?.patient_information?.first_name || ''} ${invoice?.patient_information?.middle_name || ''} ${
                  invoice?.patient_information?.family_name || ''
                }` || '-'}
              </Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                MRN / <Text style={styles.titleArabic1}>رقم الملف</Text>
              </Text>
              <Text style={styles.subTitle}>{`${invoice?.patient_information?.patient_mrn}` || '-'}</Text>
            </View>

            {/* <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Nationality / <Text style={styles.titleArabic1}>الجنسية</Text>
              </Text>
              <Text style={styles.subTitle}>{`${invoice?.patient_information?.phone}` || '-'}</Text>
            </View> */}
          </View>

          <View style={[styles.col3, { marginTop: 20 }]}>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Phone / <Text style={styles.titleArabic1}>الجنسية</Text>
              </Text>
              <Text style={styles.subTitle}>{`${invoice?.patient_information?.phone}` || '-'}</Text>
            </View>
          </View>

          <View style={[styles.col3, { marginTop: 30 }]}>
            <Text style={styles.titleEng}>{invoice?.business_unit_information?.name}</Text>
            <Text style={styles.subTitle}>{invoice?.business_unit_information?.address || '-'}</Text>
          </View>
        </View>
        <View style={[styles.gridContainer]}>
          <View style={[styles.col8, styles.mtb10]}>
            <Text style={[styles.engContent]}>{englishContent || ''}</Text>
          </View>
          <View style={[styles.col8, styles.mtb10]}>
            <Text style={[styles.arabicContent]}>{arabiContent || ''}</Text>
          </View>
        </View>

        <View style={[styles.gridContainer, { marginTop: 10 }]}>
          <View style={[styles.col8]}>
            <Image source={invoice?.signature || logoname} style={[styles.signImage]} />
            {/* <Text style={[styles.signImage]}></Text> */}
            <Text
              style={[
                styles.titleArabic1,
                {
                  paddingTop: 5,
                  marginTop: 1,
                  borderTop: '1px dotted #000',
                },
              ]}
            >
              signature
            </Text>
          </View>
        </View>

        <View style={[styles.gridContainer, { marginTop: 10 }]}>
          <View style={[styles.col4]}>
            <Text style={[styles.signature]}>{invoice?.sign_relation}</Text>
            <Text style={[styles.titleArabic1]}>relation</Text>
          </View>
          <View style={[styles.col6]}>
            <Text style={[styles.signature]}>{invoice?.sign_name || '-----'}</Text>
            <Text style={[styles.titleArabic1]}>signature Name</Text>
          </View>
        </View>
        <View style={[styles.gridContainer, { marginTop: 10 }]}>
          <View style={[styles.col4]}>
            <Text style={[styles.signature]}>{invoice?.sign_mrn || '-----'}</Text>
            <Text style={[styles.titleArabic1]}>MRN</Text>
          </View>
          <View style={[styles.col6]}>
            <Text style={[styles.signature]}>
              {invoice?.created_at ? getDateFormate(new Date(invoice?.created_at)) : '-----'}
            </Text>
            <Text style={[styles.titleArabic1]}>Date</Text>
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

// Register Fontf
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
