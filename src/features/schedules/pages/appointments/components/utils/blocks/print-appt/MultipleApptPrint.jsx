import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { currencyFormate, getDateFormate, getDiscountAmount, getGrossAmount, getToday } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { fNumber } from 'src/utils/formatNumber';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
// import InvoiceCommonHeader from './InvoiceCommonHeader';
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
  titleNA: {
    color: '#69788f',
    fontSize: 10,
    fontWeight: 500,
  },
});

// ----------------------------------------------------------------------

export default function MultipleApptPrint({ invoice, tableData, SingleAptClinicObj }) {
  const [displayData, setDisplayData] = useState([]);
  console.log('invoice', invoice);
  const handleServiceNetAmt = (row, nQty, c_id) => {
    var taxCountryId = row?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
    var sGrossAmt = getGrossAmount(nQty, row?.price);
    var sDiscAmt = getDiscountAmount(row?.discount, nQty, row?.price);
    var sNetBeforeVat = sGrossAmt - sDiscAmt;
    var sVatAmt = (sNetBeforeVat / 100) * row?.tax_information?.precentage;
    var sVatExmpt = taxCountryId ? sVatAmt : 0;
    var sNetAmt = sNetBeforeVat + sVatAmt - sVatExmpt;
    return sNetAmt;
  };

  useEffect(() => {
    const servicesArr = [
      ...(invoice?.draft_services || []),
      ...(invoice?.lock_services || []),
      ...(invoice?.bulk_service || []),
    ];
    console.log('val ::::', servicesArr);
    const newArrSer = [];
    servicesArr?.map((val) => {
      if (val?.services && val?.services.length > 0) {
        if (val?.status !== 'Approved') {
          val?.services?.map((itm) => {
            const nQty = itm?.quantity * val?.quantity;
            newArrSer.push({
              isService: false,
              deleteRowID: val.id,
              ...itm,
              net_amount: handleServiceNetAmt(itm, nQty, SingleAptClinicObj?.country_id),
              quantity: nQty,
              flag: 'PKG',
            });
          });
        } else {
          newArrSer.push({
            ...val,
            isService: false,
            deleteRowID: val.id,
            flag: 'PKG',
          });
        }
      } else {
        newArrSer.push({ deleteRowID: val.id, isService: true, ...val, flag: 'SER' });
      }
    });
    setDisplayData(newArrSer);
  }, [invoice?.draft_services, invoice?.lock_services, invoice?.bulk_service]);

  const handlePkgNetAmount = (row) => {
    var newNetAmt = 0;
    row?.services?.forEach((i) => {
      var nQty = row?.quantity * i?.quantity;
      newNetAmt += handleServiceNetAmt(i, nQty, invoice?.country_id);
    });
    return fNumber(newNetAmt);
  };

  const tablePrintCell = (item) => {
    return (
      <>
        <View
          style={[
            styles.tableRow,
            {
              backgroundColor: item?.flag === 'PKG' && '#f5f7fa',
            },
          ]}
          key={item?.id}
        >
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
            <Text style={styles.titleArabic1}>
              {item?.flag === 'PKG' ? handlePkgNetAmount(item) : fNumber(item?.net_amount)}
              {/* {handleNetAmount(item)} */}
            </Text>
          </View>
        </View>
        {item?.services?.map((sItem) => tablePrintCell(sItem))}
      </>
    );
  };
  console.log('invoice.appointments', invoice, invoice.appointments);
  return (
    <>
      <Document>
        <Page style={styles.page}>
          <View style={styles.tableBorder}>
            <View style={[styles.gridContainer, { marginBottom: 10 }]}>
              <View style={{ alignItems: 'right', flexDirection: 'column' }}>
                <Text style={[styles.headEng, { lineHeight: 1.2 }]}>{'Appointment' || '-'}</Text>
                {/* <Text style={styles.headArabic}>{titleArab || ''} فاتورة ضريبيةالمبسطة</Text> */}
              </View>

              <View>
                <View>
                  <Image source={invoice?.business_unit_info?.image} style={{ height: 70 }} alt="sdfsdg" />
                </View>
                <View style={{ paddingTop: 2 }}>
                  <Text style={[styles.titleEng1, { paddingTop: 5 }]}>
                    {`${invoice?.business_unit_info?.name}` || '-'}
                  </Text>
                </View>
              </View>
            </View>
          </View>
          {invoice.appointments.length > 0 &&
            invoice.appointments.map((invoiceItem) => (
              <>
                <View style={styles.tableBorder}>
                  <View style={[styles.gridContainer, { marginTop: 0 }]}>
                    <View style={styles.col6}>
                      <Text style={[styles.titleEng, { marginTop: -5 }]}>Patient Details:</Text>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Name / <Text style={styles.titleArabic1}>اسم </Text>
                        </Text>
                        <Text style={styles.titleArabic1}>
                          {`${invoiceItem?.patient_information.first_name || ''} ${
                            invoiceItem?.patient_information.family_name || ''
                          }`}
                        </Text>
                      </View>

                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          MRN / <Text style={styles.titleArabic1}>رقم الملف </Text>
                        </Text>
                        <Text style={styles.titleArabic1}>{`${
                          invoiceItem?.patient_information?.patient_mrn || '-'
                        }`}</Text>
                      </View>

                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Nationality / <Text style={styles.titleArabic1}>جنسية</Text>
                        </Text>
                        <Text style={styles.titleArabic1}>{`${
                          invoiceItem?.patient_information?.cpountry_name || '-'
                        }`}</Text>
                      </View>

                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Identification No / <Text style={styles.titleArabic1}>رقم الهوية / الاقامة</Text>
                        </Text>
                        <Text style={styles.titleArabic1}>{`${
                          invoiceItem?.patient_information?.iqama_id_no || '-'
                        }`}</Text>
                      </View>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Patient Type / <Text style={styles.titleArabic1}>رقم الزيارة</Text>
                        </Text>
                        <Text style={styles.titleArabic1}>{`${invoiceItem?.patient_type || '-'}`}</Text>
                      </View>
                    </View>
                    <View style={[styles.col6, { marginTop: 20 }]}>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Doctor Name / <Text style={styles.titleArabic1}>اسم الطبيب</Text>
                        </Text>
                        <Text style={styles.titleArabic1}>{`${invoiceItem?.staff_information?.name || '-'}`}</Text>
                      </View>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Date / <Text style={styles.titleArabic1}>تاريخ</Text>
                        </Text>
                        <Text style={styles.titleArabic1}>{invoiceItem?.appointment_date || '-'}</Text>
                      </View>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Speciality / <Text style={styles.titleArabic1}>تخصص </Text>
                        </Text>
                        <Text style={styles.titleArabic1}>
                          {invoiceItem?.speciality_information?.speciality || '-'}
                        </Text>
                      </View>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Sub Specialty / <Text style={styles.titleArabic1}>رقم الزيارة</Text>
                        </Text>
                        <Text style={styles.titleArabic1}>{`${invoiceItem?.speciality_information?.name || '-'}`}</Text>
                      </View>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Service Type / <Text style={styles.titleArabic1}>رقم الزيارة</Text>
                        </Text>
                        <Text style={styles.titleArabic1}>{`${invoiceItem?.service_type || '-'}`}</Text>
                      </View>
                    </View>
                  </View>

                  {/* loogp set from here */}

                  <View style={[styles.gridContainer, { marginTop: 10 }]}>
                    <View style={styles.col6}>
                      <Text style={[styles.titleEng, { marginTop: 0 }]}>Appointment Details:</Text>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Appointment Status / <Text style={styles.titleArabic1}>اسم </Text>
                        </Text>
                        <Text style={styles.titleArabic1}>{`${invoiceItem?.appointment_status || ''}`}</Text>
                      </View>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Appointment Type / <Text style={styles.titleArabic1}>اسم الطبيب</Text>
                        </Text>
                        <Text style={styles.titleArabic1}>{`${invoiceItem?.appointment_date || '-'}`}</Text>
                      </View>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Comment / <Text style={styles.titleArabic1}>رقم الزيارة</Text>
                        </Text>
                        <Text style={styles.titleArabic1}>{`${invoiceItem?.comment || '-'}`}</Text>
                      </View>
                    </View>
                    <View style={[styles.col6, { marginTop: 20 }]}>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          End Time / <Text style={styles.titleArabic1}>اسم الطبيب</Text>
                        </Text>
                        <Text style={styles.titleArabic1}>{`${invoiceItem?.end_time || '-'}`}</Text>
                      </View>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Start Time / <Text style={styles.titleArabic1}>اسم الطبيب</Text>
                        </Text>
                        <Text style={styles.titleArabic1}>{`${invoiceItem?.start_time || '-'}`}</Text>
                      </View>
                      <View style={styles.mtb3}>
                        <Text style={styles.titleEng1}>
                          Duration / <Text style={styles.titleArabic1}>اسم الطبيب</Text>
                        </Text>
                        <Text style={styles.titleArabic1}>{`${invoiceItem?.duration || '-'}`}</Text>
                      </View>
                    </View>
                  </View>

                  {/*<View style={{ marginTop: 10 }}>
                    <Text style={styles.titleEng}>
                      Services And Packages / <Text style={styles.titleArabic1}>خدمات وحزم </Text>
                    </Text>
                  </View>
                   {displayData && displayData.length === 0 ? (
                    <View style={{ marginLeft: 10 }}>
                      <Text style={[styles.titleNA]}>N/A</Text>
                    </View>
                  ) : (
                    <View style={{ paddingTop: 10 }}>
                      {displayData && displayData.length > 0 && (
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
                                <Text style={styles.titleArabic1}> السعر الواحده</Text>
                              </View>
                              <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                                <Text style={styles.subtitle2}>Gross</Text>
                                <Text style={styles.titleArabic1}> الإجمالي القيمة</Text>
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
                          <View style={styles.tableBody}>{displayData?.map((item) => tablePrintCell(item))}</View>
                        </View>
                      )}
                    </View>
                  )} */}
                </View>
                <Text style={styles.createdBy} fixed>
                  {`Created by: ${''}`}
                </Text>
                <Text
                  style={styles.pageNumber}
                  render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
                  fixed
                />
              </>
            ))}
        </Page>
      </Document>
    </>
  );
}

MultipleApptPrint.propTypes = {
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
