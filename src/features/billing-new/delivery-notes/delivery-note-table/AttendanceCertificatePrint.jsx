import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { currencyFormate, getDateFormate, getToday } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { fNumber } from 'src/utils/formatNumber';
import { cancelStamp, logoname } from 'src/constants/images';
import moment from 'moment';
// utils

const styles = StyleSheet.create({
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

const tablePrintCell = (item) => {
  return (
    <>
      <View
        style={[
          styles.tableRow,
          {
            backgroundColor: item?.type === 'Package' && '#f5f7fa',
          },
        ]}
        key={item?.id}
      >
        <View style={[styles.tableCell_3, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>
            {item?.type === 'Service' || item?.service_type === 'Service'
              ? `SER - ${item?.code}`
              : `PKG - ${item?.code}` || '-'}
          </Text>
        </View>
        <View style={[styles.tableCell_5, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{item?.english_description || '-'}</Text>
        </View>
        <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{fNumber(item?.quantity)}</Text>
        </View>
        <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{fNumber(item?.price)}</Text>
        </View>
        <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{fNumber(item?.gross_amount)}</Text>
        </View>
        <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{fNumber(item?.discount_amount)}</Text>
        </View>
        <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{fNumber(item?.vat)}</Text>
        </View>
        <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{fNumber(item?.vat_amount)}</Text>
        </View>
        <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{fNumber(item?.net_amount)}</Text>
        </View>
      </View>
      {item?.services?.map((sItem) => tablePrintCell(sItem))}
    </>
  );
};

export default function AttendanceCertificatePrint({ printObj, footerTotalObj }) {
  console.log('printObj:::::', printObj);
  return (
    <Document>
      <Page style={styles.page}>
        <View style={[styles.gridContainer, styles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[styles.headEng, { lineHeight: 1.2 }]}>Attendance Certificate</Text>
            <Text style={styles.headArabic}>طلب الخدمة</Text>
          </View>

          <Image source={printObj?.business_unit_information?.image} style={{ height: 70 }} alt="business unit image" />
        </View>

        <View style={[styles.gridContainer, { marginTop: -45 }]}>
          <View style={[styles.col3, { marginTop: 20 }]}>
            <View style={[styles.gridContainer, { marginBottom: 7 }]}>
              <View style={{ flexDirection: 'column' }}>
                <Text style={[styles.headArabic, { lineHeight: 1 }]}>اشعار مراجعة</Text>
              </View>
            </View>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Patient Name / <Text style={styles.titleArabic1}>اسم المريض</Text>
              </Text>
              <Text
                style={styles.titleArabic1}
              >{`${printObj?.patient_information?.first_name || ''} ${printObj?.patient_information?.middle_name || ''} ${
                printObj?.patient_information?.family_name || ''
              }`}</Text>
            </View>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                File Number / <Text style={styles.titleArabic1}>رقم الملف</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${printObj?.patient_information?.patient_mrn || ''}`}</Text>
            </View>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                ID Number / <Text style={styles.titleArabic1}>رقم الهوية</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${printObj?.patient_information?.iqama_id_no || ''}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Nationality / <Text style={styles.titleArabic1}>الجنسية</Text>
              </Text>
              <Text
                style={styles.titleArabic1}
              >{`${printObj?.patient_information?.country_information?.name || ''}`}</Text>
            </View>
          </View>
          <View style={[styles.col3, { marginTop: 20 }]}></View>
          <View style={[{ marginTop: 20 }]}>
            <Text style={styles.titleEng}>{printObj?.business_unit_information?.name}</Text>
            <Text style={styles.titleArabic1}>{`${printObj?.business_unit_information?.address}` || '-'}</Text>
            <Text style={styles.titleEng1}>Vat Registration No.</Text>
            <Text style={styles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={styles.titleArabic1}>{`${printObj?.business_unit_information?.tax_number}` || '-'}</Text>

            <Text style={styles.titleEng1}>
              Date / <Text style={styles.titleArabic1}>تاريخ</Text>
            </Text>
            <Text style={styles.titleArabic1}>{`${moment().format('DD-MM-YYYY') || ''}`}</Text>
          </View>
        </View>

        <View style={[styles.mtb3, { textAlign: 'right' }]}>
          <Text style={styles.titleEng1}>
            <Text style={styles.headArabic}>السلام عليكم ورحمة الله وبركاته.. وبعد</Text>
          </Text>
          <Text style={styles.titleEng1}>
            <Text style={styles.headArabic}>
              نفيدكم بأن الموضح اسمه بعاليه قد راجع المركز في تاريخ{' '}
              {printObj?.appointment_information &&
                moment(printObj?.appointment_information?.appointment_date).format('DD-MM-YYYY')}{' '}
              في تمام الساعة
              {printObj?.appointment_information && printObj?.appointment_information?.start_time}
              وأعطي العلاج اللازم.
            </Text>
          </Text>
          <Text style={styles.titleEng1}>
            <Text style={styles.headArabic}>وقد أعطي هذا الأشعار بناء على طلبه.</Text>
          </Text>
        </View>

        <View style={[styles.gridContainer]}>
          <View style={[styles.col3, { marginTop: 20 }]}>
            <Text style={styles.titleEng}>رقم الهوية</Text>
          </View>

          <View style={[styles.col3, { marginTop: 20 }]}>
            <Text style={styles.titleEng}>علاقته بالمريض</Text>
          </View>

          <View style={[styles.col3, { marginTop: 20 }]}>
            <Text style={styles.titleEng}>اسم المرافق (إن وجد) </Text>
          </View>
        </View>
        <View style={{ textAlign: 'center', marginTop: 20 }}>
          <Text style={styles.headArabic}>
            ملاحظة: هذا الأشعار إثبات مراجعة للمركز فقط ولا يعتبر تقرير بأجازة مرضية
          </Text>
        </View>

        <View style={[styles.gridContainer]}>
          <View style={[styles.col3, { marginTop: 20 }]}></View>

          <View style={[styles.col3, { marginTop: 20, textAlign: 'center' }]}>
            {printObj?.business_unit_information?.stamp && (
              <Image
                source={printObj?.business_unit_information?.stamp}
                style={{ height: 70, width: 70 }}
                alt="stamp"
              />
            )}
          </View>

          <View style={[styles.col3, { marginTop: 20 }]}></View>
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

AttendanceCertificatePrint.propTypes = {
  printObj: PropTypes.object.isRequired,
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
