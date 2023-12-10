import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { logoname } from 'src/constants/images';
import { pdfTajawalFont, pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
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
    textAlign: 'justify',
    paddingRight: 5,
  },
  arabicContent: {
    color: '#8898B3',
    fontSize: 9,
    family: 'Tajawal-medium',
    textAlign: 'justify',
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
  h3: { fontSize: 16, fontWeight: 700 },
  h4: { fontSize: 13, fontWeight: 700 },
  body1: { fontSize: 10 },
  subtitle2: { fontSize: 9, fontWeight: 700 },
  alignRight: { textAlign: 'right' },
  page: {
    paddingTop: 40,
    paddingBottom: 70,
    paddingHorizontal: 35,
    fontSize: 9,
    lineHeight: 1.6,
    border: '1px solid',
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
  console.log(invoice);
  return (
    <Document>
      <Page style={styles.page}>
        <View style={[styles.gridContainer, styles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[styles.headEng, { lineHeight: 1.2 }]}>Consent Form</Text>
            <Text style={styles.headArabic}>فاتورة ضريبية</Text>
          </View>
          {/* <Image source={invoice?.business_img} style={{ height: 70 }} alt="BU Name" /> */}
          <Image source={logoname} style={{ height: 70 }} />
        </View>
        <View style={[styles.gridContainer, { marginTop: -40 }]}>
          <View style={styles.col3}>
            <Text style={[styles.titleEng, { marginTop: -5 }]}>Patient Details:</Text>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Name / <Text style={styles.titleArabic1}>اسم</Text>
              </Text>
              <Text style={styles.subTitle}>{`invoice?.invoice_information?.patient_name}` || '-'}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                MRN / <Text style={styles.titleArabic1}>رقم الملف</Text>
              </Text>
              <Text style={styles.subTitle}>{`invoice?.invoice_information?.patient_mrn}` || '-'}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Nationality / <Text style={styles.titleArabic1}>جنسية</Text>
              </Text>
              <Text style={styles.subTitle}>{`invoice?.invoice_information?.patient_nationality}` || '-'}</Text>
            </View>
          </View>
          <View style={[styles.col3, { marginTop: 15 }]}>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Credit Note No. / <Text style={styles.titleArabic1}>رقم الفاتورة</Text>
              </Text>
              <Text style={styles.subTitle}>{`invoice?.credit_note_id}` || '-'}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Invoice No. / <Text style={styles.titleArabic1}>رقم الفاتورة</Text>
              </Text>
              <Text style={styles.subTitle}>{`invoice?.invoice_date?.invoice_number}` || '-'}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Credit Note Date / <Text style={styles.titleArabic1}>تاريخ الفاتورة</Text>
              </Text>
              <Text style={styles.subTitle}>{`invoice?.credit_note_create_date}` || '-'}</Text>
            </View>
          </View>
          <View style={[styles.col3, { textAlign: 'right', marginTop: 30 }]}>
            <Text style={styles.titleEng}>{invoice?.invoice_information?.business_unit_name}</Text>
            <Text style={styles.subTitle}>{`invoice?.invoice_information?.business_unit_address}` || '-'}</Text>
            {/* <Text style={styles.subTitle}>{`Dhahran Jubail Highway` || '-'}</Text>
            <Text style={styles.subTitle}>{`Dammam` || '-'}</Text>
            <Text style={styles.subTitle}>{`Saudia Arabia` || '-'}</Text> */}
            <Text style={styles.titleEng1}>Vat Registration No.</Text>
            <Text style={styles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={styles.subTitle}>{`invoice?.invoice_information?.business_unit_vat_number}` || '-'}</Text>
          </View>
        </View>
        <View style={[styles.gridContainer]}>
          <View style={[styles.col8, styles.mtb10]}>
            <Text style={[styles.engContent]}>
              Arabic Lorem Ipsum is the Arabic form of the latin text that is typically used by designers and developers
              as dummy text. This Arabic dummy text is used for various designs, webpages, brochures, and many other
              projects where temporary content is needed to fill a space before the desired content for that space is
              available. If you’re reading this, you’ve probably been tasked with creating an Arabic website or landing
              page. Of course no one provided you with any Arabic content so you’re looking for some Arabic dummy text
              or Arabic Lorem Ipsum text to fill in the website until someone provides you with the necessary Arabic
              content. Well you’ve come to the right place. Here you will find a variety of lorem ipsum text in Arabic
              including long paragraphs, short paragraphs, bulleted lists, numbered lists, unordered lists an empty
              table, an example Arabic form, definition list, a standard navigation, and even the kitchen sink in
              Arabic. Arabic Lorem Ipsum is the Arabic form of the latin text that is typically used by designers and
              developers as dummy text. This Arabic dummy text is used for various designs, webpages, brochures, and
              many other projects where temporary content is needed to fill a space before the desired content for that
              space is available. If you’re reading this, you’ve probably been tasked with creating an Arabic website or
              landing page. Of course no one provided you with any Arabic content so you’re looking for some Arabic
              dummy text or Arabic Lorem Ipsum text to fill in the website until someone provides you with the necessary
              Arabic content. Well you’ve come to the right place. Here you will find a variety of lorem ipsum text in
              Arabic including long paragraphs, short paragraphs, bulleted lists, numbered lists, unordered lists an
              empty table, an example Arabic form, definition list, a standard navigation, and even the kitchen sink in
              Arabic. Arabic Lorem Ipsum is the Arabic form of the latin text that is typically used by designers and
              developers as dummy text. This Arabic dummy text is used for various designs, webpages, brochures, and
              many other projects where temporary content is needed to fill a space before the desired content for that
              space is available. If you’re reading this, you’ve probably been tasked with creating an Arabic website or
              landing page. Of course no one provided you with any Arabic content so you’re looking for some Arabic
              dummy text or Arabic Lorem Ipsum text to fill in the website until someone provides you with the necessary
            </Text>
          </View>
          <View style={[styles.col8, styles.mtb10]}>
            <Text style={[styles.arabicContent]}>
              لكن لا بد أن أوضح لك أن كل هذه الأفكار المغلوطة حول استنكار النشوة وتمجيد الألم نشأت بالفعل، وسأعرض لك
              التفاصيل لتكتشف حقيقة وأساس تلك السعادة البشرية، فلا أحد يرفض أو يكره أو يتجنب الشعور بالسعادة، ولكن بفضل
              هؤلاء الأشخاص الذين لا يدركون بأن السعادة لا بد أن نستشعرها بصورة أكثر عقلانية ومنطقية فيعرضهم هذا لمواجهة
              الظروف الأليمة، وأكرر بأنه لا يوجد من يرغب في الحب ونيل المنال ويتلذذ بالآلام، الألم هو الألم ولكن نتيجة
              لظروف ما قد تكمن السعاده فيما نتحمله من كد وأسي. و سأعرض مثال حي لهذا، من منا لم يتحمل جهد بدني شاق إلا من
              أجل الحصول على ميزة أو فائدة؟ ولكن من لديه الحق أن ينتقد شخص ما أراد أن يشعر بالسعادة التي لا تشوبها عواقب
              أليمة أو آخر أراد أن يتجنب الألم الذي ربما تنجم عنه بعض المتعة ؟ علي الجانب الآخر نشجب ونستنكر هؤلاء
              الرجال المفتونون بنشوة اللحظة الهائمون في رغباتهم فلا يدركون ما يعقبها من الألم والأسي المحتم، واللوم كذلك
            </Text>
          </View>
        </View>
        <View style={[styles.gridContainer]}></View>
        <View style={[styles.gridContainer, { marginTop: 50 }]}>
          <View style={[styles.col6]}>
            <Text style={[styles.signature]}>Rizwan ullah</Text>
            <Text style={[styles.titleArabic1]}>signature</Text>
          </View>
          <View style={[styles.col4]}>
            <Text style={[styles.signature]}>01-02-2023</Text>
            <Text style={[styles.titleArabic1]}>Date</Text>
          </View>
        </View>
        <View style={[styles.gridContainer, { marginTop: 50 }]}>
          <View style={[styles.col6]}>
            <Text style={[styles.signature]}>Rizwan ullah</Text>
            <Text style={[styles.titleArabic1]}>Vitness</Text>
          </View>
          <View style={[styles.col4]}>
            <Text style={[styles.signature]}>01-02-2023</Text>
            <Text style={[styles.titleArabic1]}>Date</Text>
          </View>
        </View>
        {/* page numbering */}
        <Text style={styles.createdBy} fixed>
          {invoice?.added_by_information?.name ? `Created by: ${invoice?.added_by_information?.name}` : ''}
        </Text>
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
