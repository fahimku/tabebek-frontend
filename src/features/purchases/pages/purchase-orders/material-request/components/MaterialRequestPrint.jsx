import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { currencyFormate, getDateFormate, getToday } from 'src/constants/helper';
import { pdfAbelFont, pdfTajawalMediumFont } from 'src/fonts/fonts';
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
    paddingTop: 10,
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
  tableCell_7: { width: '35%' },
  tableBorder: {
    borderTopWidth: '.3px',
    borderBottomWidth: '.3px',
    borderLeftWidth: '.3px',
    borderRightWidth: '.3px',
    padding: '5px',
    borderColor: '#DFE3E8',
  },
  padding_r: {
    paddingRight: 20,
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

export default function MaterialRequestPrint({ invoice, printerName }) {
  // const printerName = invoice?.printerName;
  // console.log(invoice);

  const aptInfo = JSON.parse(invoice?.invoice_information?.appointment_info || null);
  const creditInfo = JSON.parse(invoice?.invoice_information?.credit_info || null);
  const creditCoInfo = JSON.parse(invoice?.invoice_information?.coinsurance_by_info || null);
  console.log({ invoice })
  return (
    <Document>
      <Page style={styles.page}>
        <View style={[styles.gridContainer, styles.mb40]}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[styles.headEng, { lineHeight: 1.2 }]}>Material Request</Text>
            <Text style={styles.headArabic}>طلب المواد</Text>
            <Text style={styles.headArabic}>
              MR - {invoice?.status === 'Approved' ? invoice?.code : invoice?.draft_number}
            </Text>
          </View>
          <Image source={invoice?.business_unit_information?.image} style={{ height: 70 }} alt="Business unit image" />
        </View>

        <View style={[styles.gridContainer, { marginTop: -30 }]}>
          <View style={styles.col3}>
            <Text style={[styles.titleEng, { marginTop: -5 }]}>Purpose:</Text>
            <View style={styles.mtb3}>
              <Text style={styles.titleArabic1}>{`${invoice?.purpose || ''}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Transaction Date / <Text style={styles.titleArabic1}>تاريخ المعاملة </Text>
              </Text>
              <Text
                style={styles.titleArabic1}
              >{`${invoice?.transaction_date ? moment(invoice?.transaction_date).format('DD-MM-YYYY') : '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Required Date / <Text style={styles.titleArabic1}>
                  التاريخ المطلوب
                </Text>
              </Text>
              <Text style={styles.titleArabic1}>
                {invoice?.required_by ? moment(invoice?.required_by).format('DD-MM-YYYY') : '-'}
              </Text>
            </View>
          </View>
          <View style={[styles.col3, { marginTop: 20 }]}></View>
          <View style={[styles.col3, { marginTop: 20 }]}>
            <Text style={styles.titleEng}>{invoice?.business_unit_information?.name}</Text>
            <Text style={styles.titleArabic1}>{`${invoice?.business_unit_information?.address}` || '-'}</Text>
            <Text style={styles.titleEng1}>Vat Registration No.</Text>
            <Text style={styles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={styles.titleArabic1}>{`${invoice?.business_unit_information?.tax_number}` || '-'}</Text>
          </View>
        </View>

        <>
          <View style={{ marginTop: 10 }}>
            <Text style={styles.titleEng}>
              Items / <Text style={styles.titleArabic1}>الخدمات والباقات </Text>
            </Text>
          </View>
          {/* items (services package) */}
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCell_2, styles.tableBorder]}>
                  <Text style={styles.subtitle2}>#</Text>
                  <Text style={styles.titleArabic1}>الرمز</Text>
                </View>
                <View style={[styles.tableCell_2, styles.tableBorder]}>
                  <Text style={styles.subtitle2}>Code</Text>
                  <Text style={styles.titleArabic1}>الرمز</Text>
                </View>
                <View style={[styles.tableCell_2, styles.tableBorder]}>
                  <Text style={styles.subtitle2}>Required Date</Text>
                  <Text style={styles.titleArabic1}>التاريخ المطلوب</Text>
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
                  <Text style={styles.subtitle2}>Target Warehouse</Text>
                  <Text style={styles.titleArabic1}>المستودع المطلوب</Text>
                </View>
                <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.subtitle2}>UOM</Text>
                  <Text style={styles.titleArabic1}>وحدة القياس</Text>
                </View>
                <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.subtitle2}>Rate</Text>
                  <Text style={styles.titleArabic1}>وحدة القياس</Text>
                </View>
              </View>
            </View>
            {invoice?.items &&
              invoice?.items.length > 0 &&
              invoice?.items?.map((item, index) => (
                <View style={styles.tableRow}>
                  <View style={[styles.tableCell_2, styles.tableBorder]}>
                    <Text style={styles.titleArabic1}>{`Item - ${index + 1}`}</Text>
                  </View>
                  <View style={[styles.tableCell_2, styles.tableBorder]}>
                    <Text style={styles.titleArabic1}>{`PRDT - ${item?.product_code || item?.reference_information?.product_code}` || "-"}</Text>
                  </View>
                  <View style={[styles.tableCell_2, styles.tableBorder]}>
                    <Text style={styles.titleArabic1}>
                      {item?.required_by ? moment(item?.required_by).format('DD-MM-YYYY') : '-'}
                    </Text>
                  </View>
                  <View style={[styles.tableCell_5, styles.tableBorder]}>
                    <Text style={styles.titleArabic1}>{`${item?.product_sku || item?.reference_information?.product_sku} - ${item?.product_name || item?.reference_information?.product_name}` || '-'} </Text>
                  </View>
                  <View style={[styles.tableCell_6, styles.alignCenter, styles.tableBorder]}>
                    <Text style={styles.titleArabic1}>{item?.stock_quantity || '-'} </Text>
                  </View>
                  <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                    <Text style={styles.titleArabic1}>{item?.target_warehouse_information?.name || '-'} </Text>
                  </View>
                  <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                    <Text style={styles.titleArabic1}>{item?.unit_type || '-'} </Text>
                  </View>
                  <View style={[styles.tableCell_1, styles.alignCenter, styles.tableBorder]}>
                    <Text style={styles.titleArabic1}>{item?.price || '-'} </Text>
                  </View>
                </View>
              ))}

            {/* <View style={styles.tableBody}>
              {multiItems?.srAndPkgList?.map((item, i) => SOTablePrintCell(item, i))}
            </View> */}
          </View>
        </>

        {/* page numbering */}
        {printerName && (
          <Text style={styles.createdBy} fixed>
            {`Printed by: | ${printerName || ''} ${moment().format('lll')}`}
          </Text>
        )}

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

MaterialRequestPrint.propTypes = {
  invoice: PropTypes.object.isRequired,
};
