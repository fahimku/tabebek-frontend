import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { currencyFormate } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
import { fNumber } from 'src/utils/formatNumber';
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
      <View style={styles.tableRow} key={item?.id}>
        <View style={[styles.tableCell_3, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>
            {item?.type === 'Service'
              ? // || item?.service_type === 'Service'
                `SER - ${item?.code}`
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
          <Text style={styles.titleArabic1}>
            {item?.type === 'Service' ? fNumber(item?.price) : fNumber(item?.gross_amount)}
          </Text>
        </View>
        <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{fNumber(item?.gross_amount)}</Text>
        </View>
        <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{fNumber(item?.discount_amount)}</Text>
        </View>
        <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{item?.type === 'Service' ? fNumber(item?.tax) : ''}</Text>
        </View>
        <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{fNumber(item?.vat)}</Text>
        </View>
        <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
          <Text style={styles.titleArabic1}>{fNumber(item?.net_amount)}</Text>
        </View>
      </View>
      {/* {item?.services?.map((sItem) => tablePrintCell(sItem))} */}
    </>
  );
};

export default function ServiceOrderDraftPrint({ printObj, footerTotalObj }) {
  // console.log({ printObj });
  var fSODate = printObj?.create_date ? moment(printObj?.create_date).format('DD-MM-YYYY') : '-';
  return (
    <Document>
      <Page style={styles.page}>
        <View style={[styles.gridContainer, styles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[styles.headEng, { lineHeight: 1.2 }]}>Service Order - {printObj?.draft_number || ''}</Text>
            <Text style={styles.headArabic}>طلب الخدمة</Text>
          </View>
          <Image source={printObj?.business_unit_information?.image} style={{ height: 70 }} alt="business unit image" />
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
              >{`${printObj?.patient_information?.first_name || ''} ${printObj?.patient_information?.middle_name || ''} ${
                printObj?.patient_information?.family_name || ''
              }`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                MRN / <Text style={styles.titleArabic1}>رقم الملف </Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${printObj?.patient_information?.patient_mrn || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Nationality / <Text style={styles.titleArabic1}>جنسية</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${printObj?.patient_information?.name || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Identification No / <Text style={styles.titleArabic1}>رقم الهوية / الاقامة</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${printObj?.patient_information?.iqama_id_no || '-'}`}</Text>
            </View>
          </View>
          <View style={[styles.col3, { marginTop: 20 }]}>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Doctor Name / <Text style={styles.titleArabic1}>اسم الطبيب</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${printObj?.staff_information?.name || '-'}`}</Text>
            </View>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Service Order Date / <Text style={styles.titleArabic1}></Text>
              </Text>
              <Text style={styles.titleArabic1}>{fSODate || '-'}</Text>
            </View>
            {/* <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Customer Name / <Text style={styles.titleArabic1}>اسم العميل</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${
                printObj?.cusotmers?.cash_customer_information?.name || '-'
              }`}</Text>
            </View> */}
          </View>
          <View style={[{ marginTop: 20 }]}>
            <Text style={styles.titleEng}>{printObj?.business_unit_information?.name}</Text>
            <Text style={styles.titleArabic1}>{`${printObj?.business_unit_information?.address}` || '-'}</Text>
            <Text style={styles.titleEng1}>Vat Registration No.</Text>
            <Text style={styles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={styles.titleArabic1}>{`${printObj?.business_unit_information?.tax_number}` || '-'}</Text>
          </View>
        </View>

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
          <View style={styles.tableBody}>{printObj?.bill_services?.map((item) => tablePrintCell(item))}</View>
        </View>

        <View style={[styles.tableRow1, styles.noBorder]}>
          <View style={styles.tableCell_4}>
            {/* <Image source={invoice?.cash_barcode} style={{ marginBottom: 10 }} /> */}
            <View style={[styles.mtb3, { marginLeft: 9 }]}>
              <Text style={styles.titleEng1}>Created by:</Text>
              <Text style={styles.titleArabic1}>{`${printObj?.created_by_information?.name || '-'}`}</Text>
            </View>
          </View>
          <View style={styles.tableCell_5}>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Gross Amount / <Text style={styles.titleArabic1}>المبلغ الإجمالي</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(footerTotalObj?.gross_amount) || 0}</Text>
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
                <Text style={styles.titleArabic1}>{currencyFormate(footerTotalObj?.discount_amount || 0)}</Text>
              </View>
            </View>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Total Before Vat / <Text style={styles.titleArabic1}> قبل ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(footerTotalObj?.before_vat || 0)}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Total VAT / <Text style={styles.titleArabic1}>ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(footerTotalObj?.vat || 0)}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Citizen VAT Exemption / <Text style={styles.titleArabic1}>إعفاء ض ق م</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(footerTotalObj?.citizen_vat_exemption || 0)}</Text>
              </View>
            </View>

            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Net Amount / <Text style={styles.titleArabic1}>صافي المبلغ </Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(footerTotalObj?.net_amount || 0)}</Text>
              </View>
            </View>

            {printObj?.payment_method?.map((modeItem) => {
              return (
                <>
                  <View style={[styles.tableRow1, styles.noBorder]}>
                    <View style={styles.tableCell_3} />
                    <View style={styles.tableCell_2}>
                      <Text style={[styles.lowerTitle]}>
                        Payment Mode / <Text style={styles.titleArabic1}>طريقه الدفع أ ولا</Text>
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
                        Amount / <Text style={styles.titleArabic1}>طريقه الدفع المبلغ</Text>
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
            })}
          </View>
        </View>

        {/* 
        <View style={[styles.tableRow1, styles.noBorder]}>
          <View style={styles.tableCell_4}></View>
          <View style={styles.tableCell_5}></View>
          <Image source={cancelStamp} style={{ height: 70, width: 70 }} alt="stamp" />
        </View> */}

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

ServiceOrderDraftPrint.propTypes = {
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
