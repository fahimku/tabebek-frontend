import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { currencyFormate, getDateFormate, getToday } from 'src/constants/helper';
import { fNumber } from 'src/utils/formatNumber';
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
  tableCell_8: { width: '100%' },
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

export default function ApprovedPrint({ invoice, userName }) {
  const isDraftLabel = invoice?.status === 'Approved' ? 'Entry' : 'Draft';
  // const isDraftLabelArabic = invoice?.status === 'Approved' ? 'Entry' : 'Draft';
  const isDraftNumber =
    invoice?.status === 'Approved' ? `SE - ${invoice?.entry_number || ''}` : `DRFT - ${invoice?.draft_number || ''}`;
  var glArr = invoice?.general_ledger?.ledger;
  var stockArr = invoice?.stock_ledger?.ledger;

  return (
    <Document>
      <Page style={styles.page}>
        <View style={styles.gridContainer}>
          <View style={{ alignItems: 'right', flexDirection: 'column' }}>
            <Text style={[styles.headEng, { lineHeight: 1.2 }]}>Stock Entry</Text>
            <Text style={styles.headArabic}>دخول المخزون</Text>
          </View>
          <Image source={invoice?.business_unit_information?.image} style={{ height: 70 }} alt="business_unit_image" />
          {/* <Image source={logoname} style={{ height: 70 }} alt="sdfsdg" /> */}
        </View>

        <View style={[styles.gridContainer, { marginTop: 20 }]}>
          <View style={styles.col3}>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Date / <Text style={styles.titleArabic1}>تاريخ </Text>
              </Text>
              <Text style={styles.titleArabic1}>
                {invoice?.posting_date ? getDateFormate(new Date(invoice?.posting_date)) : '-'}
              </Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Time <Text style={styles.titleArabic1}> الوقت </Text>
              </Text>
              <Text style={styles.titleArabic1}>{invoice?.posting_time || '-'}</Text>
            </View>
          </View>
          <View style={styles.col3}>
            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                {isDraftLabel} No. / <Text style={styles.titleArabic1}>{isDraftLabel}</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${isDraftNumber || '-'}`}</Text>
            </View>

            <View style={styles.mtb3}>
              <Text style={styles.titleEng1}>
                Reference No. / <Text style={styles.titleArabic1}>رقم المسودة</Text>
              </Text>
              <Text style={styles.titleArabic1}>{`${invoice?.reference_number || '-'}`}</Text>
            </View>
          </View>

          <View style={styles.col3}>
            <Text style={styles.titleEng}>{invoice?.business_unit_information?.name || ''}</Text>
            <Text style={styles.titleArabic1}>{invoice?.business_unit_information?.address || '-'}</Text>
            <Text style={styles.titleEng1}>Vat Registration No.</Text>
            <Text style={styles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={styles.titleArabic1}>{invoice?.business_unit_information?.tax_number || '-'}</Text>
          </View>
        </View>

        <View style={styles.table}>
          <Text style={styles.titleEng}>Stock Ledger</Text>
          <View style={styles.tableHeader}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Target warehouse</Text>
                <Text style={styles.titleArabic1}>المستودع المستهدف</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Item Code</Text>
                <Text style={styles.titleArabic1}>رمز العنصر</Text>
              </View>
              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Description</Text>
                <Text style={styles.titleArabic1}> وصف الخدمات</Text>
              </View>
              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>UOM</Text>
                <Text style={styles.titleArabic1}> العدد</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Qty</Text>
                <Text style={styles.titleArabic1}> الإجمالي</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Basic Rate (as per Stock UO)</Text>
                <Text style={styles.titleArabic1}> الخصم</Text>
              </View>
            </View>
          </View>

          <View style={styles.tableBody}>
            {stockArr?.map((item, i) => (
              <View style={styles.tableRow} key={i}>
                <View style={[styles.tableCell_3, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>
                    {item?.target_warehouse_information?.code + ' - ' + item?.target_warehouse_information?.name || '-'}
                  </Text>
                </View>
                <View style={[styles.tableCell_3, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>
                    {item?.reference_section_information?.product_code + ' - ' + item?.reference_section_information?.product_name || '-'}
                    </Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.description || '-'}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>
                    {item?.unit_of_measure_infromation?.id + ' - ' + item?.unit_of_measure_infromation?.representation || '-'}
                  </Text>
                </View>
                <View style={[styles.tableCell_2, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.stock_quantity || '-'}</Text>
                </View>
                <View style={[styles.tableCell_3, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>
                  <Text style={styles.titleArabic1}>{item?.incoming_rate || '-'}</Text>
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.table}>
          <Text style={styles.titleEng}>General Ledger</Text>
          <View style={styles.tableHeader}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Account</Text>
                <Text style={styles.titleArabic1}>الرمز</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Description</Text>
                <Text style={styles.titleArabic1}> وصف الخدمات</Text>
              </View>
              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Debit</Text>
                <Text style={styles.titleArabic1}> وصف الخدمات</Text>
              </View>
              <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                <Text style={styles.subtitle2}>credit</Text>
                <Text style={styles.titleArabic1}> العدد</Text>
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Party Type</Text>
                <Text style={styles.titleArabic1}> الإجمالي</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder]}>
                <Text style={styles.subtitle2}>Party</Text>
                <Text style={styles.titleArabic1}> الخصم</Text>
              </View>
            </View>
          </View>

          <View style={styles.tableBody}>
            {glArr?.map((item, i) => (
              <View style={styles.tableRow} key={i}>
                <View style={[styles.tableCell_3, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>
                    {item?.account_information?.account_code + ' - ' + item?.account_information?.english_name || '-'}
                  </Text>
                </View>
                <View style={[styles.tableCell_3, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.description || '-'}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{fNumber(item?.debit || 0)}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.alignCenter, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{fNumber(item?.credit || 0)}</Text>
                </View>
                <View style={[styles.tableCell_2, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>{item?.party_type || '-'}</Text>
                </View>
                <View style={[styles.tableCell_3, styles.tableBorder]}>
                  <Text style={styles.titleArabic1}>
                    {`${item?.party_type_information?.customer_code || '-'} ${item?.party_type_information?.name || ''}`}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>
        {/* <View style={[styles.tableRow1, styles.noBorder]}>
          <View style={styles.tableCell_4} />

          <View style={styles.tableCell_5}>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Debit / <Text style={styles.titleArabic1}>المبلغ الإجمالي</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(invoice?.debit) || '-'}</Text>
              </View>
            </View>
            <View style={[styles.tableRow1, styles.noBorder]}>
              <View style={styles.tableCell_3} />
              <View style={styles.tableCell_2}>
                <Text style={[styles.lowerTitle]}>
                  Credit / <Text style={styles.titleArabic1}>المبلغ الإجمالي</Text>
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.alignRight, styles.lowerTitle]}>
                <Text style={styles.titleArabic1}>{currencyFormate(invoice?.credit) || '-'}</Text>
              </View>
            </View>
          </View>
        </View> */}

        <View style={[styles.tableCell_8, { marginTop: 60 }]}>
          <Text style={styles.titleEng1}>
            Remarks / <Text style={styles.titleArabic1}>رقم الهوية / الاقامة</Text>
          </Text>
          <Text style={styles.titleArabic1}>{invoice?.remark || '-'}</Text>
        </View>

        <View style={[styles.tableCell_8, { marginTop: 10 }]}>
          <Text style={styles.titleEng1}>Status/ سيب يبي</Text>
          {invoice?.log?.map((invLog) => {
            var logDate = `${getDateFormate(new Date(invLog?.process_date))}`;
            var logTime = `${new Date(invLog?.process_date).toLocaleTimeString()}`;
            var logComment = invLog?.comment || "";

            var logStr = `${invLog?.user_information?.name}:  ${invLog?.message || ''}, ${logDate}, ${logTime}, ${logComment}.`;

            return <Text style={styles.titleArabic1}>{logStr}</Text>;
          })}
        </View>

        <Text style={styles.createdBy} fixed>
          {`Printed by: ${userName || '-'} ${new Date().toLocaleString()} `}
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
