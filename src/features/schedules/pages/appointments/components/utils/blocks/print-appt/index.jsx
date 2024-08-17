import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { getDiscountAmount, getGrossAmount } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { fNumber } from 'src/utils/formatNumber';
import { fTimeString } from 'src/utils/formatTime';
import moment from 'moment';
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
    paddingHorizontal: 10,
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
  titleNA: {
    color: '#69788f',
    fontSize: 10,
    fontWeight: 500,
  },
});

// ----------------------------------------------------------------------

export default function PrintApt({ invoice, printedName }) {
  // console.log('invoice ->', invoice, );

  return (
    <>
      <Document>
        <Page style={styles.page}>
          <View style={[styles.gridContainer, { marginBottom: 10 }]}>
            <View style={{ alignItems: 'right', flexDirection: 'column' }}>
              <Text style={[styles.headEng, { lineHeight: 1.2 }]}>{'Appointment' || '-'}</Text>
              <Text style={styles.headArabic}> الموعد</Text>
            </View>
            <Image source={invoice?.business_unit_information?.image} style={{ height: 70 }} alt="sdfsdg" />
          </View>
          <View style={[styles.gridContainer, { marginTop: 0 }]}>
            <View style={styles.col3}>
              {/* <Text style={[styles.titleEng, { marginTop: -5 }]}>Patient Details:</Text> */}
              <View style={styles.mtb3}>
                <Text style={styles.titleEng1}>
                  Name / <Text style={styles.titleArabic1}>الاسم </Text>
                </Text>
                <Text style={styles.titleArabic1}>
                  {`${invoice?.patient_information.first_name || ''} ${invoice?.patient_information.middle_name || ''} ${
                    invoice?.patient_information.family_name || ''
                  }`}
                </Text>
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
                <Text style={styles.titleArabic1}>{`${
                  invoice?.patient_information?.country_information?.name || '-'
                }`}</Text>
              </View>

              <View style={styles.mtb3}>
                <Text style={styles.titleEng1}>
                  Identification No / <Text style={styles.titleArabic1}>رقم الهوية / الاقامة</Text>
                </Text>
                <Text style={styles.titleArabic1}>{`${invoice?.patient_information?.iqama_id_no || '-'}`}</Text>
              </View>
              <View style={styles.mtb3}>
                <Text style={styles.titleEng1}>
                  Bill Type / <Text style={styles.titleArabic1}>نوع الفاتورة</Text>
                </Text>
                <Text style={styles.titleArabic1}>{`${invoice?.patient_type || '-'}`}</Text>
              </View>
              <View style={styles.mtb3}>
                <Text style={styles.titleEng1}>
                  Date / <Text style={styles.titleArabic1}>تاريخ</Text>
                </Text>
                <Text style={styles.titleArabic1}>
                  {invoice?.appointment_date ? moment(invoice?.appointment_date).format('DD-MM-YYYY') : '-'}
                </Text>
              </View>
            </View>
            <View style={styles.col3}>
              <View style={styles.mtb3}>
                <Text style={styles.titleEng1}>Specialist / Doctor Name</Text>
                <Text style={styles.titleArabic1}> اسم الأخصائي / الدكتور </Text>
                <Text style={styles.titleArabic1}>{`${invoice?.staff_id?.name || '-'}`}</Text>
              </View>
              <View style={styles.mtb3}>
                <Text style={styles.titleEng1}>
                  Speciality / <Text style={styles.titleArabic1}>تخصص </Text>
                </Text>
                <Text style={styles.titleArabic1}>{invoice?.speciality_information?.speciality_name || '-'}</Text>
              </View>
              <View style={styles.mtb3}>
                <Text style={styles.titleEng1}>
                  Sub Specialty / <Text style={styles.titleArabic1}>التخصص الفرعي</Text>
                </Text>
                <Text style={styles.titleArabic1}>{`${invoice?.sub_specialty_id?.name || '-'}`}</Text>
              </View>
              <View style={styles.mtb3}>
                <Text style={styles.titleEng1}>
                  Visit Type / <Text style={styles.titleArabic1}>نوع الزيارة</Text>
                </Text>
                <Text style={styles.titleArabic1}>{`${invoice?.visit_type || '-'}`}</Text>
              </View>
              <View style={styles.mtb3}>
                <Text style={styles.titleEng1}>
                  Created By / <Text style={styles.titleArabic1}></Text>
                </Text>
                <Text style={styles.titleArabic1}>{invoice?.created_information?.name || '-'}</Text>
              </View>
            </View>
            <View style={styles.col3}>
              <Text style={styles.titleEng}>{invoice?.business_unit_information?.name}</Text>
              <Text style={styles.titleArabic1}>{`${invoice?.business_unit_information?.address}` || '-'}</Text>
            </View>
          </View>
          <View style={[styles.gridContainer, { marginTop: 10 }]}>
            <View style={styles.col3}>
              <Text style={[styles.titleEng, { marginTop: 0 }]}>Appointment Details:</Text>
              <View style={styles.mtb3}>
                <Text style={styles.titleEng1}>
                  Appointment Status / <Text style={styles.titleArabic1}>حالة الموعد </Text>
                </Text>
                <Text style={styles.titleArabic1}>{`${invoice?.appt_status_information?.name || ''}`}</Text>
              </View>
              <View style={styles.mtb3}>
                <Text style={styles.titleEng1}>
                  Appointment Type / <Text style={styles.titleArabic1}>نوع الموعد</Text>
                </Text>
                <Text style={styles.titleArabic1}>{`${invoice?.service_type_information?.name || '-'}`}</Text>
              </View>
              <View style={styles.mtb3}>
                <Text style={styles.titleEng1}>
                  Comment / <Text style={styles.titleArabic1}>تعليق</Text>
                </Text>
                <Text style={styles.titleArabic1}>{`${invoice?.comment || '-'}`}</Text>
              </View>
            </View>
            <View style={[styles.col3, { marginTop: 20 }]}>
              <View style={styles.mtb3}>
                <Text style={styles.titleEng1}>
                  Shift / <Text style={styles.titleArabic1}></Text>
                </Text>
                <Text
                  style={styles.titleArabic1}
                >{`${fTimeString(invoice?.start_time) || '-'} - ${fTimeString(invoice?.end_time) || '-'}`}</Text>
              </View>
              <View style={styles.mtb3}>
                <Text style={styles.titleEng1}>
                  Duration / <Text style={styles.titleArabic1}>مدة</Text>
                </Text>
                <Text style={styles.titleArabic1}>{`${invoice?.duration || '-'}`}</Text>
              </View>
            </View>
            <View style={styles.col3}></View>
          </View>

          <View style={{ marginTop: 10 }}>
            <Text style={styles.titleEng}>
              Services And Packages / <Text style={styles.titleArabic1}>الخدمات والباقات </Text>
            </Text>
          </View>
          {invoice?.services && invoice?.services?.length === 0 ? (
            <View style={{ marginLeft: 10 }}>
              <Text style={[styles.titleNA]}>N/A</Text>
            </View>
          ) : (
            <View style={{ paddingTop: 10 }}>
              {invoice?.services && invoice?.services?.length > 0 && (
                <View style={styles.table}>
                  <View style={styles.tableHeader}>
                    <View style={styles.tableRow}>
                      <View style={[styles.tableCell_3, styles.tableBorder]}>
                        <Text style={styles.subtitle2}>Code</Text>
                        <Text style={styles.titleArabic1}>الكود</Text>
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
                        <Text style={styles.titleArabic1}> القيمة الاجمالية</Text>
                      </View>

                      <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                        <Text style={styles.subtitle2}>Dis.(Amt)</Text>
                        <Text style={styles.titleArabic1}> الخصم</Text>
                      </View>
                      <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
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
                    {invoice?.services?.map((item) => {
                      var discAmt = getDiscountAmount(item?.discount, item?.quantity, item?.price);
                      var grossAmt = getGrossAmount(item?.quantity, item?.price);
                      var vatAmt = item?.vat - item?.vat_exemption;
                      var netAmt = grossAmt - discAmt + vatAmt;
                      return (
                        <View style={styles.tableRow} key={item?.id}>
                          <View style={[styles.tableCell_3, styles.tableBorder]}>
                            <Text style={styles.titleArabic1}>
                              {/* {item?.type === 'Service' || item?.service_type === 'Service' */}
                              {item?.flag === 'PKG' ? `PKG - ${item?.code}` : `SER - ${item?.code}` || '-'}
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
                            <Text style={styles.titleArabic1}>{fNumber(grossAmt) || '0'}</Text>
                          </View>
                          <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                            <Text style={styles.titleArabic1}>{fNumber(discAmt) || '0'}</Text>
                          </View>
                          <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
                            <Text style={styles.titleArabic1}>{fNumber(item?.tax)}</Text>
                          </View>
                          <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                            <Text style={styles.titleArabic1}>{fNumber(vatAmt) || '0'}</Text>
                          </View>
                          <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                            <Text style={styles.titleArabic1}>{fNumber(netAmt) || '0'}</Text>
                          </View>
                        </View>
                      );
                    })}
                  </View>
                </View>
              )}
            </View>
          )}

          <Text style={styles.createdBy} fixed>
            {`Printed by: | ${printedName || ''} ${moment().format('lll')}`}
          </Text>
          <Text
            style={styles.pageNumber}
            render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
            fixed
          />
        </Page>
      </Document>
    </>
  );
}

PrintApt.propTypes = {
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
