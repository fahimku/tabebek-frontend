import { Page, View, Text, Image, Document, StyleSheet } from '@react-pdf/renderer';
import moment from 'moment';
import { currencyFormate, getDateFormate, getToday } from 'src/constants/helper';
import { fNumber } from 'src/utils/formatNumber';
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
    fontSize: 16,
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
    paddingHorizontal: 10,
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

export default function CashPrint({ invoice, printedName }) {
  // console.log(invoice);
  const buInfo = JSON.parse(invoice?.invoice_information?.business_unit_info || null);
  const aptInfo = JSON.parse(invoice?.invoice_information?.appointment_info || null);

  return (
    <Document>
      <Page style={styles.page}>
        <View style={[styles.gridContainer, styles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[styles.headEng, { lineHeight: 1.2 }]}>Simplified Tax Invoice</Text>
            <Text style={styles.headArabic}>فاتورة ضريبية مبسطة</Text>
          </View>
          <Image source={invoice?.business_unit_image} style={{ height: 70 }} alt="sdfsdg" />
        </View>
        <View style={[styles.gridContainer, { marginTop: -30 }]}>
          <View style={styles.col3}>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Patient Name / <Text style={styles.titleArabic1}>اسم المريض </Text>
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
              <Text
                style={styles.titleArabic1}
              >{`${invoice?.patient_information?.country_information?.name || '-'}`}</Text>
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
          </View>
          <View style={styles.col3}>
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
                Created By / <Text style={styles.titleArabic1}>أنشأه</Text>
              </Text>
              <Text style={styles.titleArabic1}>{invoice?.invoice_information?.created_by || '-'}</Text>
            </View>
          </View>
          <View style={styles.col3}>
            <Text style={styles.titleEng}>{buInfo?.name}</Text>
            <Text style={styles.titleArabic1}>{`${buInfo?.address}` || '-'}</Text>
            <Text style={styles.titleEng1}>Vat Registration No.</Text>
            <Text style={styles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={styles.titleArabic1}>{`${buInfo?.tax_number}` || '-'}</Text>
            <View style={[{ marginTop: 5 }]}>
              <Text style={styles.titleEng}>
                Total due. / <Text style={styles.titleArabic1}>المبلغ اﻟﻤﺴﺘﺤﻖ </Text>
              </Text>
              <Text style={styles.headEng}>SAR. {invoice?.cash_invoice_information?.pending_amount}</Text>
            </View>
          </View>
        </View>
        {invoice?.practitioners?.map((docItem) => {
          return (
            <View style={[styles.gridContainer, { marginTop: 5, marginBottom: 5 }]}>
              <View style={styles.col3}>
                <View style={styles.mtb3}>
                  <Text style={styles.titleEng1}>
                    Practitioner / <Text style={styles.titleArabic1}>اسم الأخصائي / الدكتور </Text>
                  </Text>
                  <Text style={styles.titleArabic1}>{docItem?.staff_information?.name || ''}</Text>
                </View>
              </View>
              <View style={styles.col3}>
                <View style={styles.mtb3}>
                  <Text style={styles.titleEng1}>
                    Speciality / <Text style={styles.titleArabic1}>التخصص </Text>
                  </Text>
                  <Text style={styles.titleArabic1}>{docItem?.speciality_information?.name || ''}</Text>
                </View>
              </View>
              <View style={styles.col3} />
            </View>
          );
        })}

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
                <Text style={styles.titleArabic1}> القيمة الاجمالية</Text>
              </View>

              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Dis.(Amt)</Text>
                <Text style={styles.titleArabic1}> الخصم</Text>
              </View>
              {invoice?.cash_invoice_information?.citizen_vat_exemption <= 0 && (
                <>
                  <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
                    <Text style={styles.subtitle2}>VAT(%)</Text>
                    <Text style={styles.titleArabic1}>نسبة ض ق م</Text>
                  </View>
                  <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                    <Text style={styles.subtitle2}>VAT(Amt)</Text>
                    <Text style={styles.titleArabic1}> ض ق م</Text>
                  </View>
                </>
              )}
              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Net(Amt)</Text>
                <Text style={styles.titleArabic1}> المبلغ الصافي</Text>
              </View>
            </View>
          </View>

          <View style={styles.tableBody}>
            {invoice?.services?.map((item) => (
              <View style={styles.tableRow} key={item.id}>
                <View style={[styles.tableCell_3, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.code}</Text>
                </View>
                <View style={[styles.tableCell_5, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.english_description}</Text>
                </View>
                <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.quantity}</Text>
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
                {invoice?.cash_invoice_information?.citizen_vat_exemption <= 0 && (
                  <>
                    <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
                      <Text style={styles.titleArabic1}>{fNumber(item?.vat)}</Text>
                    </View>
                    <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                      <Text style={styles.titleArabic1}>{fNumber(item?.vat_amount)}</Text>
                    </View>
                  </>
                )}
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{fNumber(item?.net_amount)}</Text>
                </View>
              </View>
            ))}
            {invoice?.packages?.map((item) => (
              <View style={styles.tableRow} key={item.id}>
                <View style={[styles.tableCell_6, styles.tableBorder]}>
                  <Text style={styles.subtitle2}>{item?.code}</Text>
                </View>
                <View style={[styles.tableCell_5, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.english_description}</Text>
                </View>
                <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.quantity}</Text>
                </View>
                <View style={[styles.tableCell_4, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{fNumber(item?.price)}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{fNumber(item?.gross_amount)}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{fNumber(item?.discount_amount)}</Text>
                </View>
                {invoice?.cash_invoice_information?.citizen_vat_exemption <= 0 && (
                  <>
                    <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                      <Text style={styles.titleArabic1}>{fNumber(item?.vat)}</Text>
                    </View>
                    <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                      <Text style={styles.titleArabic1}>{fNumber(item?.vat_amount)}</Text>
                    </View>
                  </>
                )}
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{fNumber(item?.net_amount)}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.tableRow1, styles.noBorder]}>
          <View style={styles.tableCell_4}>
            <Image source={invoice?.cash_barcode} style={{ marginBottom: 10 }} />
          </View>
          {/* inv Calc */}
          <View style={styles.tableCell_5}>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Gross Amount / <Text style={styles.titleArabic1}>المبلغ الإجمالي</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(invoice?.gross_amount) || '-'}</Text>
              </View>
            </View>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Discount Amount / <Text style={styles.titleArabic1}>الخصم</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(invoice?.discount_amount || 0)}</Text>
              </View>
            </View>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Before Vat / <Text style={styles.titleArabic1}> قبل ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(invoice?.net_before_vat || 0)}</Text>
              </View>
            </View>

            {invoice?.cash_invoice_information?.citizen_vat_exemption <= 0 && (
              <View style={[styles.tableRow1, styles.noBorder]}>
                <View style={styles.tableCell_3} />
                <View style={styles.tableCell_2}>
                  <Text style={[styles.lowerTitle]}>
                    VAT / <Text style={styles.titleArabic1}>ض ق م</Text>
                  </Text>
                </View>
                <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                  <Text style={styles.titleArabic1}>
                    {currencyFormate(invoice?.cash_invoice_information?.vat_on_co_insurance || 0)}
                  </Text>
                </View>
              </View>
            )}

            {invoice?.cash_invoice_information?.citizen_vat_exemption <= 0 && (
              <View style={[styles.tableRow1, styles.noBorder]}>
                <View style={styles.tableCell_3} />
                <View style={styles.tableCell_2}>
                  <Text style={[styles.lowerTitle]}>
                    VAT Exemption / <Text style={styles.titleArabic1}>إعفاء ض ق م</Text>
                  </Text>
                </View>
                <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                  <Text style={styles.titleArabic1}>
                    {currencyFormate(invoice?.cash_invoice_information?.citizen_vat_exemption || 0)}
                  </Text>
                </View>
              </View>
            )}

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Net Amount / <Text style={styles.titleArabic1}>صافي المبلغ </Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>
                  {currencyFormate(invoice?.cash_invoice_information?.net_amount || 0)}
                </Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Credit Applied / <Text style={styles.titleArabic1}>تم تطبيق الائتمان</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>
                  {currencyFormate(invoice?.cash_invoice_information?.credit_applied) || 0}
                </Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Receipt Amount / <Text style={styles.titleArabic1}>قيمة الوصل</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>
                  {currencyFormate(invoice?.cash_invoice_information?.receipt_amount || 0)}
                </Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Due Amount / <Text style={styles.titleArabic1}>مبلغ مستحق</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>
                  {currencyFormate(invoice?.cash_invoice_information?.pending_amount || 0)}
                </Text>
              </View>
            </View>

            {invoice?.credit_company_id ? (
              <View style={[styles.tableRow1, styles.noBorder]}>
                <View style={styles.tableCell_3} />
                <View style={styles.tableCell_2}>
                  <Text style={[styles.lowerTitle]}>
                    Paid By / <Text style={styles.titleArabic1}>طريقة الدفع </Text>
                  </Text>
                </View>
                <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                  <Text style={styles.titleArabic1}>{invoice?.credit_invoice_information?.name || ''}</Text>
                </View>
              </View>
            ) : (
              // <View style={[styles.tableRow1, styles.noBorder]}>
              //   <View style={styles.tableCell_3} />
              //   <View style={styles.tableCell_2}>
              //     <Text style={[styles.lowerTitle]}>
              //       Payment Mode / <Text style={styles.titleArabic1}>طريقة الدفع </Text>
              //     </Text>
              //   </View>
              //   <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
              //     <Text style={styles.titleArabic1}>{invoice?.cash_invoice_information?.payment_method || '-'}</Text>
              //   </View>
              // </View>

              invoice?.receipt_info?.map((recptItem) => {
                return recptItem?.payment_method?.map((modeItem) => {
                  return (
                    <>
                      <View style={[styles.tableRow1, styles.noBorder]}>
                        <View style={styles.tableCell_3} />
                        <View style={styles.tableCell_2}>
                          <Text style={[styles.lowerTitle]}>
                            Payment Mode / <Text style={styles.titleArabic1}>طريقة الدفع</Text>
                          </Text>
                        </View>
                        <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                          <Text style={styles.titleArabic1}>{modeItem?.payment_method || '-'}</Text>
                        </View>
                      </View>
                      <View style={[styles.tableRow1, styles.noBorder]}>
                        <View style={styles.tableCell_3} />
                        <View style={styles.tableCell_2}>
                          <Text style={[styles.lowerTitle]}>
                            Amount / <Text style={styles.titleArabic1}>الإجمالي</Text>
                          </Text>
                        </View>
                        <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                          <Text style={styles.titleArabic1}>{modeItem?.amount || '-'}</Text>
                        </View>
                      </View>
                      <View style={[styles.tableRow1, styles.noBorder]}>
                        <View style={styles.tableCell_3} />
                        <View style={styles.tableCell_2}>
                          <Text style={[styles.lowerTitle]}>
                            Reference ID / <Text style={styles.titleArabic1}> الرقم المرجعي</Text>
                          </Text>
                        </View>
                        <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                          <Text style={styles.titleArabic1}>{modeItem?.payment_transaction_id || '-'}</Text>
                        </View>
                      </View>
                    </>
                  );
                });
              })
            )}

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={styles.h4}>Total</Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={[styles.h4, styles.titleArabic1]}>
                  {currencyFormate(invoice?.cash_invoice_information?.net_amount || '-')}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* page numbering */}
        <Text style={styles.createdBy} fixed>
          {`Printed by: | ${printedName || ''} ${moment().format('lll')}`}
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

{
  /* <View style={[styles.gridContainer, { marginTop: 5 }]}>
          <View>
            {invoice?.receipt_info?.length !== 0 && <Text style={[styles.titleEng]}>Payment Details:</Text>}
            {invoice?.receipt_info?.slice(0, 2)?.map((receiptInfo) => {
              var totatRec = parseFloat(receiptInfo?.advance_amount || 0) + parseFloat(receiptInfo?.paid_amount || 0);

              return (
                <>
                  <View style={{ marginTop: 5 }}>
                    <Text style={styles.titleEng1}>{`Receipt Number: ${receiptInfo?.receipt_number || '-'}`}</Text>

                    <Text style={[styles.subTitle]}>
                      {`${receiptInfo?.payment_method || ''}  ${`SAR: ${totatRec || '-'}  | `}  Ref. No. : ${
                        receiptInfo?.payment_transaction_id || '-'
                      }`}
                    </Text>
                    <Text style={[styles.subTitle]}>{`Created : ${receiptInfo?.created_by || '-'} | ${
                      receiptInfo?.create_date ? getDateFormate(new Date(receiptInfo?.create_date)) : '-'
                    }`}</Text>
                    {receiptInfo?.payment_method === 'Split Payment' && (
                      <Text style={[styles.subTitle]}>{`Mode 1:  ${receiptInfo?.split_payment_method_one || ''}`}</Text>
                    )}
                    {receiptInfo?.payment_method === 'Split Payment' && (
                      <Text style={[styles.subTitle]}>{`Mode 2:  ${receiptInfo?.split_payment_method_two || ''}`}</Text>
                    )}
                  </View>
                </>
              );
            })}
            {invoice?.receipt_info?.slice(2, invoice?.receipt_info?.length)?.map((receiptInfo) => {
              var totatRec = parseFloat(receiptInfo?.advance_amount || 0) + parseFloat(receiptInfo?.paid_amount || 0);
              return (
                <View style={{ marginTop: 5 }}>
                  <>
                    <Text style={styles.titleEng1}>{`Receipt Number: ${receiptInfo?.receipt_number || '-'}`}</Text>

                    <Text style={[styles.subTitle]}>
                      {`${receiptInfo?.payment_method || ''}  ${`SAR: ${totatRec || '-'}  | `}  Ref. No. : ${
                        receiptInfo?.payment_transaction_id || '-'
                      }`}
                    </Text>
                    <Text style={[styles.subTitle]}>{`Created : ${receiptInfo?.created_by || '-'} | ${
                      receiptInfo?.create_date ? getDateFormate(new Date(receiptInfo?.create_date)) : '-'
                    }`}</Text>
                    {receiptInfo?.payment_method === 'Split Payment' && (
                      <Text style={[styles.subTitle]}>{`Mode 1:  ${receiptInfo?.split_payment_method_one || ''}`}</Text>
                    )}
                    {receiptInfo?.payment_method === 'Split Payment' && (
                      <Text style={[styles.subTitle]}>{`Mode 2:  ${receiptInfo?.split_payment_method_two || ''}`}</Text>
                    )}
                  </>
                </View>
              );
            })}
          </View>
        </View> */
}
