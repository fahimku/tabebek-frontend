import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { fNumber } from 'src/utils/formatNumber';
import { fTimeString } from 'src/utils/formatTime';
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
    // paddingBottom: 30,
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
  tableCell_1: { width: '17%' },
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

export default function BulkPrint({ bulkData, primaryDoctor }) {
  var dAmt = 0;
  if (bulkData?.service_information?.bill_type === 'Cash') {
    dAmt = bulkData?.service_information?.net_amount;
  } else if (bulkData?.service_information?.bill_type === 'Insurance') {
    var pShare = Number(bulkData?.coinsurance_patient_share || 0);
    var pShareMax = Number(bulkData?.coinsurance_max || 0);
    var netAmt = Number(bulkData?.service_information?.net_amount || 0);
    var dPercentAmt = netAmt * (pShare / 100);
    if (dPercentAmt > pShareMax) {
      dAmt = pShareMax;
    } else dAmt = dPercentAmt;
  }

  console.log({ primaryDoctor });

  return (
    <Document>
      <Page style={styles.page}>
        <View style={[styles.gridContainer, styles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[styles.headEng, { lineHeight: 1.2 }]}>Bulk Appointment - {bulkData?.bulk_number}</Text>
            <Text style={styles.headArabic}>مواعيد مجمعة</Text>
          </View>
          <Image source={bulkData?.business_unit_information?.image} style={{ height: 70 }} alt="business_unit_image" />
        </View>
        <View style={[styles.gridContainer, { marginTop: -30 }]}>
          <View style={styles.col3}>
            <Text style={[styles.titleEng, { marginTop: -5 }]}>Patient Details:</Text>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Name / <Text style={styles.titleArabic1}>اسم </Text>
              </Text>
              <Text
                style={styles.subTitle}
              >{`${bulkData?.patient_information?.first_name || ''} ${bulkData?.patient_information?.middle_name || ''} ${
                bulkData?.patient_information?.family_name || ''
              } `}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                MRN / <Text style={styles.titleArabic1}>رقم الملف </Text>
              </Text>
              <Text style={styles.subTitle}>{`${bulkData?.patient_information?.patient_mrn || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Nationality / <Text style={styles.titleArabic1}>الجنسية</Text>
              </Text>
              <Text style={styles.subTitle}>{`${bulkData?.patient_information?.name || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Identification No / <Text style={styles.titleArabic1}>رقم الهوية / الاقامة</Text>
              </Text>
              <Text style={styles.subTitle}>{`${bulkData?.patient_information?.iqama_id_no || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Visit Type / <Text style={styles.titleArabic1}>رقم الزيارة</Text>
              </Text>
              <Text style={styles.subTitle}>{`${bulkData?.visit_type || '-'}`}</Text>
            </View>

            {/* <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                SO Expiry Date / <Text style={styles.titleArabic1}>رقم الزيارة</Text>
              </Text>
              <Text
                style={styles.subTitle}
              >{`${bulkData?.so_expiry_date ? moment(bulkData?.so_expiry_date).format('DD-MM-YYYY') : '-'}`}</Text>
            </View> */}
          </View>

          <View style={styles.col3}>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Appointment Date / <Text style={styles.titleArabic1}>تاريخ الموعد</Text>
              </Text>
              <Text style={styles.subTitle}>{`${bulkData?.appointment_date || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Primary Specialist / Doctor Name /{' '}
                <Text style={styles.titleArabic1}>اسم الأخصائي / الدكتور الأساسي</Text>
              </Text>
              <Text
                style={styles.subTitle}
              >{`${primaryDoctor ? bulkData?.primary_staff_information?.name || '' : bulkData?.staff_information?.name || '-'}`}</Text>
            </View>

            {/* <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Specialist / Doctor Name / <Text style={styles.titleArabic1}>اسم الأخصائي / الدكتور</Text>
              </Text>
              <Text style={styles.subTitle}>{`${bulkData?.staff_information?.name || '-'}`}</Text>
            </View> */}

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Specialty / <Text style={styles.titleArabic1}>التخصص</Text>
              </Text>
              <Text style={styles.subTitle}>{`${bulkData?.bu_speciality_information?.name || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Sub Specialty / <Text style={styles.titleArabic1}>التخصص الفرعي</Text>
              </Text>
              <Text style={styles.subTitle}>{`${bulkData?.sub_speciality_information?.name || '-'}`}</Text>
            </View>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Bulk No. / <Text style={styles.titleArabic1}>التخصص الفرعي</Text>
              </Text>
              <Text style={styles.subTitle}>{`${bulkData?.bulk_number || ''}` || ''}</Text>
            </View>
          </View>

          <View style={styles.col3}>
            <View style={styles.mtb3}>
              {bulkData?.invoice?.map((item) => {
                return item?.performa_number ? (
                  <Text style={styles.titleEng1}>
                    Proforma No. :<Text style={styles.subTitle}>{`  ${item?.performa_number}`}</Text>
                  </Text>
                ) : item?.invoice_number ? (
                  <Text style={styles.titleEng1}>
                    Invoice No. :<Text style={styles.subTitle}>{`  ${item?.invoice_number}`}</Text>
                  </Text>
                ) : (
                  <Text style={styles.titleEng1}>
                    Draft No. :<Text style={styles.subTitle}>{`   ${item?.draft_number}`}</Text>
                  </Text>
                );
              })}
            </View>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Approal No. :<Text style={styles.subTitle}>{`  ${bulkData?.approval?.approval_number || '-'}`}</Text>
              </Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Business Unit:
                <Text style={styles.subTitle}>{` ${bulkData?.business_unit_information?.name || '-'}`}</Text>
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Code</Text>
                <Text style={styles.titleArabic1}>الرمز</Text>
              </View>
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

              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Dis.(Amt)</Text>
                <Text style={styles.titleArabic1}> الخصم</Text>
              </View>
              <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Deductible</Text>
                <Text style={styles.titleArabic1}>نسبة ض ق م</Text>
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
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{bulkData?.service_information?.code}</Text>
              </View>
              <View style={[styles.tableCell_5, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{bulkData?.service_information?.english_description || ''}</Text> -
                <Text style={styles.titleArabic1}> {bulkData?.service_information?.arabic_description || ''}</Text>
              </View>
              <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{bulkData?.service_information?.quantity}</Text>
              </View>
              <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{fNumber(bulkData?.service_information?.price)}</Text>
              </View>
              <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{fNumber(bulkData?.service_information?.gross_amount)}</Text>
              </View>
              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{fNumber(bulkData?.service_information?.discount_amount)}</Text>
              </View>
              <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{fNumber(dAmt)}</Text>
              </View>
              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{fNumber(bulkData?.service_information?.vat)}</Text>
              </View>
              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>{fNumber(bulkData?.service_information?.net_amount)}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_1, styles.tableBorder]}>
                <Text style={styles.subtitle2}>#</Text>
                <Text style={styles.titleArabic1}> رقم</Text>
              </View>
              <View style={[styles.tableCell_6, styles.tableBorder]}>
                <Text style={styles.subtitle2}>practitioner</Text>
                {/* Now showing primary doctor in future will manage in setting which doctor need to show . */}
                <Text style={styles.titleArabic1}> طبيب</Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Appointment Date</Text>
                <Text style={styles.titleArabic1}> التاريخ المقرر</Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Start Time</Text>
                <Text style={styles.titleArabic1}> جدول زمني</Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder]}>
                <Text style={styles.subtitle2}>End Time</Text>
                <Text style={styles.titleArabic1}> جدول زمني</Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Status</Text>
                <Text style={styles.titleArabic1}> حالة</Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Sign.</Text>
                <Text style={styles.titleArabic1}> </Text>
              </View>
            </View>
          </View>

          <View style={styles.tableBody}>
            {bulkData?.bulkApppoinent?.map((item, index) => {
              console.log({ item });
              var sign = null;
              item?.attendance_template?.content?.sections?.map((i) => {
                i?.questionsContent?.map((j) => {
                  console.log(j?.qType, j?.signatureType);
                  if (j?.qType === 'Signature' && j?.signatureType === 'Draw') {
                    sign = j?.questionAns;
                  }
                });
              });
              // console.log(sign);
              return (
                <View style={styles.tableRow} key={item.id}>
                  <View style={[styles.tableCell_1, styles.tableBorder]}>
                    <Text style={styles.subtitle2}>{index + 1}.</Text>
                  </View>
                  <View style={[styles.tableCell_6, styles.tableBorder]}>
                    <Text>
                      {primaryDoctor ? bulkData?.primary_staff_information?.name : item?.staff_information?.name || ''}
                    </Text>
                  </View>
                  <View style={[styles.tableCell_4, styles.tableBorder]}>
                    <Text>{item?.date ? moment(item?.date).format('DD-MM-YYYY') : ''}</Text>
                  </View>
                  <View style={[styles.tableCell_4, styles.tableBorder]}>
                    <Text>{`${item?.start_time ? fTimeString(item?.start_time) : ''}`}</Text>
                  </View>
                  <View style={[styles.tableCell_4, styles.tableBorder]}>
                    <Text>{`${item?.end_time ? fTimeString(item?.end_time) : ''}`}</Text>
                  </View>
                  <View style={[styles.tableCell_4, styles.tableBorder]}>
                    <Text>{item?.bulk_status_information?.name}</Text>
                  </View>
                  <View style={[styles.tableCell_4, styles.tableBorder]}>
                    {sign && item?.bulk_status_information?.show_signature ? (
                      <Image source={sign} style={{ height: 40 }} alt="attendance certificate" />
                    ) : (
                      ''
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* page numbering */}
        <Text style={styles.createdBy} fixed>
          {`Created by: ${bulkData?.created_information?.name || '-'}`}
        </Text>
        <Text
          style={styles.pageNumber}
          render={({ pageNumber, totalPages }) => `Page ${pageNumber || ''} of ${totalPages || ''}`}
          fixed
        />
      </Page>
    </Document>
  );
}

BulkPrint.propTypes = {
  invoice: PropTypes.object.isRequired,
};

// Font.register({
//   family: 'Abel',
//   src: pdfAbelFont,
// });

// // Register Font
// Font.register({
//   family: 'Tajawal',
//   src: pdfTajawalFont,
// });
