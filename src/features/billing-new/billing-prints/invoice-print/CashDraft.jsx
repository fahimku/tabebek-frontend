import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { iBMPlexRegularFont, pdfAbelFont, pdfTajawalFont } from 'src/fonts/fonts';
import { currencyFormate, getDateFormate, getToday } from 'src/constants/helper';
import { isInvoiceType } from 'src/features/billing/utils/UpdateCashInvoice';
import { fNumber } from 'src/utils/formatNumber';
import { printstyles } from 'src/assets/printStyles';
// utils

// const printstyles = StyleSheet.create({
//   col3: { width: '33.33%' },
//   col4: { width: '25%' },
//   col8: { width: '100%' },
//   col6: { width: '50%' },
//   mb8: { marginBottom: 8 },
//   mb40: { marginBottom: 30 },
//   mtb3: { marginBottom: 2, marginTop: 2 },
//   headEng: {
//     color: '#354058',
//     fontSize: 20,
//     fontWeight: 700,
//   },
//   headArabic: {
//     color: '#354058',
//     fontSize: 12,
//     fontWeight: 600,
//   },
//   titleEng: {
//     color: '#354058',
//     fontSize: 12,
//     fontWeight: 600,
//   },
//   titleEng1: {
//     color: '#354058',
//     fontSize: 10,
//     fontWeight: 500,
//     lineHeight: 1,
//     marginBottom: 3,
//   },
//   titleArabic1: {
//     color: '#69788f',
//     fontSize: 8,
//   },
//   subTitle: {
//     color: '#354058',
//     fontSize: 10,
//     fontFamily: 'Abel',
//   },
//   lowerTitle: {
//     color: '#354058',
//     fontSize: 10,
//     fontWeight: 500,
//     lineHeight: 1,
//   },
//   sectionTitle: {
//     width: '100%',
//     fontSize: 8,
//     marginBottom: 8,
//     padding: 5,
//     fontWeight: 700,
//     letterSpacing: 1.2,
//     textTransform: 'uppercase',
//     backgroundColor: 'gray',
//     color: '#fff',
//   },
//   overline: {
//     fontSize: 8,
//     marginBottom: 8,
//     fontWeight: 700,
//     letterSpacing: 1.2,
//     textTransform: 'uppercase',
//   },
//   h3: { fontSize: 16, fontWeight: 700 },
//   h4: { fontSize: 13, fontWeight: 700 },
//   body1: { fontSize: 10 },
//   subtitle2: { fontSize: 9, fontWeight: 700 },
//   alignRight: { textAlign: 'right' },
//   alignCenter: { textAlign: 'center' },
//   page: {
//     paddingTop: 20,
//     paddingBottom: 30,
//     paddingHorizontal: 30,
//     fontSize: 9,
//     lineHeight: 1.6,
//     fontFamily: 'Tajawal',
//     backgroundColor: '#fff',
//     textTransform: 'capitalize',
//   },
//   footer: {
//     left: 0,
//     right: 0,
//     bottom: 0,
//     padding: 24,
//     margin: 'auto',
//     borderTopWidth: 1,
//     borderStyle: 'solid',
//     position: 'absolute',
//     borderColor: '#DFE3E8',
//   },
//   gridContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   table: { display: 'flex', width: 'auto', marginBottom: 10 },
//   tableHeader: {
//     backgroundColor: '#EBEAEA',
//     padding: 1,
//   },
//   tableBody: {},
//   tableRow: {
//     flexDirection: 'row',
//   },
//   tableRow1: {
//     padding: '1px 0',
//     flexDirection: 'row',
//     borderBottomWidth: 1,
//     borderStyle: 'solid',
//     borderColor: '#DFE3E8',
//   },
//   tableInnerRow: {
//     flexDirection: 'row',
//     marginRight: '5px',
//   },
//   noBorder: { paddingTop: 8, paddingBottom: 0, borderBottomWidth: 0 },
//   tableCell_1: { width: '40%' },
//   tableCell_2: { width: '30%' },
//   tableCell_3: { width: '50%' },
//   tableCell_4: { width: '20%' },
//   tableCell_5: { width: '90%' },
//   tableCell_6: { width: '25%' },
//   tableCell_7: { width: '35%' },
//   tableBorder: {
//     borderTopWidth: '.3px',
//     borderBottomWidth: '.3px',
//     borderLeftWidth: '.3px',
//     borderRightWidth: '.3px',
//     padding: '5px',
//     borderColor: '#DFE3E8',
//   },
//   padding_r: {
//     paddingRight: 20,
//   },
//   checkboxStyle: {
//     marginRight: '5px',
//     marginTop: '2.5px',
//     width: '10px',
//     height: '10px',
//   },
//   pageNumber: {
//     position: 'absolute',
//     fontSize: 8,
//     bottom: 5,
//     right: 10,
//     textAlign: 'right',
//     color: '#354058',
//   },
//   createdBy: {
//     position: 'absolute',
//     fontSize: 8,
//     bottom: 5,
//     left: 10,
//     textAlign: 'left',
//     color: '#354058',
//   },
// });

// ----------------------------------------------------------------------

export default function CashDraft({ invoice }) {
  // console.log(invoice);
  const invType = isInvoiceType(invoice?.invoice_type);
  const buInfo = invoice?.business_unit_information || null;
  const patientInfo = invoice?.patient_information;

  const insCredit = invType === 'Insurance' ? 'التأمين' : 'الائتمان';

  //   console.log(invType);

  const dummyBox = (
    <>
      <View style={printstyles.tableCell_5}>
        <Text style={[printstyles.lowerTitle]}></Text>
        <Text style={printstyles.titleArabic1}></Text>
      </View>
      <View style={[printstyles.tableCell_2, printstyles.alignRight, printstyles.lowerTitle, printstyles.padding_r]}>
        <Text></Text>
      </View>
    </>
  );

  return (
    <Document>
      <Page style={printstyles.page}>
        <View style={[printstyles.gridContainer, printstyles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[printstyles.headEng, { lineHeight: 1.2 }]}>Draft Invoice</Text>
            <Text style={printstyles.headArabic}>فاتورة مسودة</Text>
          </View>
          <Image source={buInfo?.image} style={{ height: 70 }} alt="sdfsdg" />
        </View>
        <View style={[printstyles.gridContainer, { marginTop: -40 }]}>
          <View style={printstyles.col3}>
            <Text style={[printstyles.titleEng, { marginTop: -5 }]}>Patient Details:</Text>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Name / <Text style={printstyles.titleArabic1}>اسم </Text>
              </Text>
              <Text
                style={printstyles.titleArabic1}
              >{`${patientInfo?.first_name || ''} ${patientInfo?.middle_name || ''} ${
                patientInfo?.family_name || ''
              }`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                MRN / <Text style={printstyles.titleArabic1}>رقم الملف </Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${patientInfo?.patient_mrn || '-'}`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Nationality / <Text style={printstyles.titleArabic1}>الجنسية</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${patientInfo?.country_information?.name || '-'}`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Identification No / <Text style={printstyles.titleArabic1}>رقم الهوية / الاقامة</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${patientInfo?.iqama_id_no || '-'}`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Draft No. / <Text style={printstyles.titleArabic1}>رقم المسودة</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${invoice?.draft_number || '-'}`}</Text>
            </View>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Draft Date / <Text style={printstyles.titleArabic1}>تاريخ المسودة</Text>
              </Text>

              <Text style={printstyles.titleArabic1}>
                {getDateFormate(new Date(invoice?.create_date || getToday())) || '-'}
              </Text>
            </View>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Specialist / Doctor Name / <Text style={printstyles.titleArabic1}>اسم الأخصائي / الدكتور</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>
                {(invoice?.practitioners &&
                  invoice.practitioners.length > 0 &&
                  invoice.practitioners?.map((val) => val?.staff_information?.name).toString()) ||
                  '-'}
              </Text>
            </View>
          </View>

          <View style={[{ marginTop: 20 }]}>
            <Text style={printstyles.titleEng}>{buInfo?.name}</Text>
            <Text style={printstyles.titleArabic1}>{`${buInfo?.address}` || '-'}</Text>
            <Text style={printstyles.titleEng1}>Vat Registration No.</Text>
            <Text style={printstyles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={printstyles.titleArabic1}>{`${buInfo?.tax_number}` || '-'}</Text>
            <View style={[{ marginTop: 20 }]}>
              <Text style={printstyles.titleEng}>
                Total due. / <Text style={printstyles.titleArabic1}>رقم اﻻﺟﻤﺎﻟﻲ اﻟﻤﺴﺘﺤﻖ </Text>
              </Text>
              <Text style={[printstyles.headEng, { marginTop: 2 }]}>
                SAR. {invoice?.cash_invoice_information?.pending_amount}
              </Text>
            </View>
          </View>

          {/* <View style={[printstyles.col3, { textAlign: 'right', marginTop: 30 }]}>
            <Text style={printstyles.titleEng}>{buInfo?.name}</Text>
            <Text style={printstyles.titleArabic1}>{`${buInfo?.address || '-'}`}</Text>
            <Text style={printstyles.titleEng1}>Vat Registration No.</Text>
            <Text style={printstyles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={printstyles.titleArabic1}>{`${buInfo?.tax_number || '-'}`}</Text>
            <View style={[printstyles.gridContainer, { marginTop: 20 }]}>
              <View style={[printstyles.col4]}></View>
              <View style={[printstyles.col8, { textAlign: 'right' }]}>
                <Text style={printstyles.titleEng}>Total due.</Text>
                <Text style={printstyles.headArabic}> رقم اﻻﺟﻤﺎﻟﻲ اﻟﻤﺴﺘﺤﻖ</Text>
                <Text style={[printstyles.headEng, { marginTop: 2 }]}>
                  SAR.
                  {invType === 'Cash'
                    ? invoice?.cash_invoice_information?.pending_amount
                    : invType === 'Insurance'
                    ? invoice?.performa_invoice_information?.net_insurance_receivable
                    : invoice?.credit_invoice_information?.net_credit_receivable}
                </Text>
              </View>
            </View>
          </View> */}
        </View>

        <View style={printstyles.table}>
          <View style={printstyles.tableHeader}>
            <View style={printstyles.tableRow}>
              <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Code</Text>
                <Text style={printstyles.titleArabic1}>الرمز</Text>
              </View>
              <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Description</Text>
                <Text style={printstyles.titleArabic1}> وصف الخدمات</Text>
              </View>
              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Qty</Text>
                <Text style={printstyles.titleArabic1}> العدد</Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>price</Text>
                <Text style={printstyles.titleArabic1}> السعر</Text>
              </View>
              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Gross</Text>
                <Text style={printstyles.titleArabic1}> الإجمالي</Text>
              </View>
              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Disc.(Amt)</Text>
                <Text style={printstyles.titleArabic1}> الخصم</Text>
              </View>

              {invoice?.cash_invoice_information?.citizen_vat_exemption <= 0 && (
                <>
                  <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.subtitle2}>VAT(%)</Text>
                    <Text style={printstyles.titleArabic1}>نسبة ض ق م</Text>
                  </View>
                  <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.subtitle2}>VAT(Amt)</Text>
                    <Text style={printstyles.titleArabic1}> ض ق م</Text>
                  </View>
                </>
              )}
              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Net(Amt)</Text>
                <Text style={printstyles.titleArabic1}> الصافي المبلغ</Text>
              </View>
            </View>
          </View>

          <View style={printstyles.tableBody}>
            {invoice?.services?.map((item) => (
              <View style={printstyles.tableRow} key={item.id}>
                <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.code}</Text>
                </View>
                <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.english_description}</Text>
                </View>
                <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.quantity}</Text>
                </View>
                <View style={[printstyles.tableCell_4, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{fNumber(item?.price)}</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{fNumber(item?.gross_amount)}</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{fNumber(item?.discount_amount)}</Text>
                </View>

                {invoice?.cash_invoice_information?.citizen_vat_exemption <= 0 && (
                  <>
                    <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{fNumber(item?.tax)}</Text>
                    </View>
                    <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{fNumber(item?.vat)}</Text>
                    </View>
                  </>
                )}
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{fNumber(item?.net_amount)}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={[printstyles.tableRow1, printstyles.noBorder]}>
          <View style={printstyles.tableCell_4}></View>
          <View style={printstyles.tableCell_5}>
            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              {dummyBox}

              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Gross Amount / <Text style={printstyles.titleArabic1}>المبلغ الإجمالي</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_2, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>{currencyFormate(invoice?.gross_amount) || '0'}</Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              {dummyBox}

              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Discount Amount / <Text style={printstyles.titleArabic1}> الخصم</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_2, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>{currencyFormate(invoice?.discount_amount)}</Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              {dummyBox}
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Before Vat / <Text style={printstyles.titleArabic1}> قبل ض ق م</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_2, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>{currencyFormate(invoice?.net_before_vat || '0')}</Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              {dummyBox}

              {invoice?.cash_invoice_information?.citizen_vat_exemption <= 0 && (
                <>
                  <View style={printstyles.tableCell_5}>
                    <Text style={[printstyles.lowerTitle]}>
                      VAT / <Text style={printstyles.titleArabic1}>ض ق م</Text>
                    </Text>
                  </View>
                  <View style={[printstyles.tableCell_2, printstyles.alignRight, printstyles.lowerTitle]}>
                    <Text style={printstyles.titleArabic1}>{currencyFormate(invoice?.tax || '0')}</Text>
                  </View>
                </>
              )}
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              {dummyBox}

              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Net Amount / <Text style={printstyles.titleArabic1}>صافي المبلغ </Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_2, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  {currencyFormate(invoice?.cash_invoice_information?.net_amount || '0')}
                </Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              {dummyBox}

              <View style={printstyles.tableCell_5}></View>
              <View style={[printstyles.tableCell_2, printstyles.alignRight, printstyles.lowerTitle]}></View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <>
                <View style={printstyles.tableCell_5}>
                  <Text style={[printstyles.lowerTitle]}></Text>
                  <Text style={printstyles.titleArabic1}></Text>
                </View>
                <View
                  style={[
                    printstyles.tableCell_2,
                    printstyles.alignRight,
                    printstyles.lowerTitle,
                    printstyles.padding_r,
                  ]}
                >
                  <Text style={printstyles.titleArabic1}></Text>
                </View>
              </>
            </View>
            {invoice?.payment_method?.map((modeItem) => {
              return (
                <>
                  <View style={[printstyles.tableRow1, printstyles.noBorder]}>
                    {dummyBox}
                    <View style={printstyles.tableCell_5}>
                      <Text style={[printstyles.lowerTitle]}>
                        Payment Mode / <Text style={printstyles.titleArabic1}>طريقه الدفع أ ولا</Text>
                      </Text>
                    </View>
                    <View style={[printstyles.tableCell_2, printstyles.alignRight, printstyles.lowerTitle]}>
                      <Text style={printstyles.titleArabic1}>{modeItem?.payment_method || '-'}</Text>
                    </View>
                  </View>
                  <View style={[printstyles.tableRow1, printstyles.noBorder]}>
                    {dummyBox}
                    <View style={printstyles.tableCell_5}>
                      <Text style={[printstyles.lowerTitle]}>
                        Amount / <Text style={printstyles.titleArabic1}>طريقه الدفع المبلغ</Text>
                      </Text>
                    </View>
                    <View style={[printstyles.tableCell_2, printstyles.alignRight, printstyles.lowerTitle]}>
                      <Text style={printstyles.titleArabic1}>{modeItem?.amount || '-'}</Text>
                    </View>
                  </View>
                  <View style={[printstyles.tableRow1, printstyles.noBorder]}>
                    {dummyBox}
                    <View style={printstyles.tableCell_5}>
                      <Text style={[printstyles.lowerTitle]}>
                        Reference ID / <Text style={printstyles.titleArabic1}> الرقم المرجعي</Text>
                      </Text>
                    </View>
                    <View style={[printstyles.tableCell_2, printstyles.alignRight, printstyles.lowerTitle]}>
                      <Text style={printstyles.titleArabic1}>{modeItem?.payment_transaction_id || '-'}</Text>
                    </View>
                  </View>
                </>
              );
            })}
          </View>
        </View>

        {/* page numbering */}
        <Text style={printstyles.createdBy} fixed>
          {`Created by: ${invoice?.created_information?.name}`}
        </Text>
        <Text
          style={printstyles.pageNumber}
          render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
          fixed
        />
      </Page>
    </Document>
  );
}

// insurance and credit remove

CashDraft.propTypes = {
  invoice: PropTypes.object.isRequired,
};

Font.register({
  family: 'Abel',
  src: pdfAbelFont,
});

// Register Font
Font.register({
  family: 'IBM Plex Sans Arabic',
  src: iBMPlexRegularFont,
});
