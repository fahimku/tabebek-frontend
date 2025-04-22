import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { getFixedAmount, getToday } from 'src/constants/helper';
import moment from 'moment';
// import { base64ToSvg } from 'src/utils/formatString';
import { useEffect, useState } from 'react';
import { symbolSAR } from 'src/constants/images';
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
  thickborder: {
    borderBottom: '10px',
    marginBottom: 10,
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
  alignLeft: { textAlign: 'left' },
  page: {
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 10,
    fontSize: 9,
    lineHeight: 1.6,
    fontFamily: 'IBM Plex Sans Arabic',
    backgroundColor: '#fff',
    textTransform: 'capitalize',
    height: '200rem',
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
  tableCell_1: { width: '85%' },
  tableCell_2: { width: '15%' },
  tableCell_3: { width: '70%' },
  tableCell_4: { width: '30%' },
  tableCell_5: { width: '90%' },
  tableCell_6: { width: '20%' },
  tableCell_7: { width: '40%' },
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

export const AlEtihadInvoicePrint = ({ invoice, sales }) => {
  const insInfo = JSON.parse(invoice?.invoice_information?.insurance_info || null);
  const buInfo = JSON.parse(invoice?.invoice_information?.business_unit_info || null);
  const buInfoSales = invoice?.business_unit_information;

  console.log({ sales });

  const [barCodeImg, setBarCodeImg] = useState('');

  const InnerTable = () => {
    var vatAmount = (Number(invoice?.performa_invoice_information?.insurance_receivable || 0) / 100) * 15;
    var netInsRecv = Number(invoice?.performa_invoice_information?.insurance_receivable || 0) + vatAmount;
    return (
      <>
        <View style={styles.table}>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_7, styles.tableBorder]}>
              <Text style={styles.titleArabic1}>Special Transaction Type</Text>
            </View>
            <View style={[styles.tableCell_6, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>Summary TAX </Text>
              <Text style={styles.titleArabic1}>Invoice - </Text>
              <Text style={styles.titleArabic1}>ملخص </Text>
              <Text style={styles.titleArabic1}> الفاتورة الضريبية</Text>
            </View>
            <View style={[styles.tableCell_7, styles.tableBorder, styles.alignRight]}>
              <Text style={styles.titleArabic1}>نوع المعاملة الخاصة </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_7, styles.tableBorder]}>
              <Text style={styles.titleArabic1}>Period/ Month </Text>
            </View>
            <View style={[styles.tableCell_6, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>
                {/* This commented when waheed sir said we need month with year */}
                {/* {invoice?.month_supply_date
                  ? moment(invoice?.month_supply_date).format('MMMM')
                  : moment(invoice?.create_date).format('MMMM')} */}
                {invoice?.month_supply_date &&
                  moment(invoice?.month_supply_date, 'YYYY-MM-DD HH:mm:ss').format('MMMM YYYY')}
              </Text>
            </View>
            <View style={[styles.tableCell_7, styles.tableBorder, styles.alignRight]}>
              <Text style={styles.titleArabic1}>الفترة / الشهر </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_7, styles.tableBorder]}>
              <Text style={styles.titleArabic1}>Description / Nature of service </Text>
            </View>
            <View style={[styles.tableCell_6, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>Medical Services - خدمات طبية </Text>
            </View>
            <View style={[styles.tableCell_7, styles.tableBorder, styles.alignRight]}>
              <Text style={styles.titleArabic1}>الوصف / طبيعة الخدمة </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_7, styles.tableBorder]}>
              <Text style={styles.titleArabic1}>Total Gross Excluding VAT </Text>
            </View>
            <View style={[styles.tableCell_6, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>
                <Image src={symbolSAR} width={5} height={5} />
                <Text>{fNumber(invoice?.gross_amount || 0) || 0}</Text>
              </Text>
            </View>
            <View style={[styles.tableCell_7, styles.tableBorder, styles.alignRight]}>
              <Text style={styles.titleArabic1}>إجمالي المبلغ غير شامل ضريبة القيمة المضافة </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_7, styles.tableBorder]}>
              <Text style={styles.titleArabic1}>Total Discount Applied </Text>
            </View>
            <View style={[styles.tableCell_6, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>
                <Image src={symbolSAR} width={5} height={5} />
                <Text>{fNumber(invoice?.discount_amount || 0) || 0}</Text>
              </Text>
            </View>
            <View style={[styles.tableCell_7, styles.tableBorder, styles.alignRight]}>
              <Text style={styles.titleArabic1}>إجمالي مبلغ الخصومات </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_7, styles.tableBorder]}>
              <Text style={styles.titleArabic1}>Total Deductible Amount </Text>
            </View>
            <View style={[styles.tableCell_6, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>
                <Image src={symbolSAR} width={5} height={5} />
                <Text>{fNumber(invoice?.performa_invoice_information?.co_insurance || 0) || 0}</Text>
              </Text>
            </View>
            <View style={[styles.tableCell_7, styles.tableBorder, styles.alignRight]}>
              <Text style={styles.titleArabic1}>إجمالي مبلغ نسبة التحمل </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_7, styles.tableBorder]}>
              <Text style={styles.titleArabic1}>Taxable Amount (15%) </Text>
            </View>
            <View style={[styles.tableCell_6, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>
                {invoice?.performa_invoice_information?.insurance_receivable || 0}{' '}
              </Text>
            </View>
            <View style={[styles.tableCell_7, styles.tableBorder, styles.alignRight]}>
              <Text style={styles.titleArabic1}>{'(15%)'} إجمالي المبلغ الخاضع للضريبة </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_7, styles.tableBorder]}>
              <Text style={styles.titleArabic1}>Non-Taxable Amount </Text>
            </View>
            <View style={[styles.tableCell_6, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>0</Text>
            </View>
            <View style={[styles.tableCell_7, styles.tableBorder, styles.alignRight]}>
              <Text style={styles.titleArabic1}>إجمالي المبلغ الغير خاضع للضريبة </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_7, styles.tableBorder]}>
              <Text style={styles.titleArabic1}>Total Net Amount </Text>
            </View>
            <View style={[styles.tableCell_6, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>
                <Image src={symbolSAR} width={5} height={5} />
                <Text>{fNumber(invoice?.performa_invoice_information?.insurance_receivable || 0) || 0}</Text>
              </Text>
            </View>
            <View style={[styles.tableCell_7, styles.tableBorder, styles.alignRight]}>
              <Text style={styles.titleArabic1}>إجمالي صافي المبلغ </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_7, styles.tableBorder]}>
              <Text style={styles.titleArabic1}>VAT% Applied </Text>
            </View>
            <View style={[styles.tableCell_6, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>15</Text>
            </View>
            <View style={[styles.tableCell_7, styles.tableBorder, styles.alignRight]}>
              <Text style={styles.titleArabic1}>نسبة الضريبة المضافة </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_7, styles.tableBorder]}>
              <Text style={styles.titleArabic1}>VAT Amount </Text>
            </View>
            <View style={[styles.tableCell_6, styles.tableBorder, styles.alignCenter]}>
              {/* <Text style={styles.titleArabic1}>
                {getFixedAmount(invoice?.performa_invoice_information?.vat_on_insurance_receivable || '0')}
              </Text> */}
              <Text style={styles.titleArabic1}>
                <Image src={symbolSAR} width={5} height={5} />
                <Text>{fNumber(vatAmount || 0) || 0}</Text>
              </Text>
            </View>
            <View style={[styles.tableCell_7, styles.tableBorder, styles.alignRight]}>
              <Text style={styles.titleArabic1}>قيمة الضريبة المضافة </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={[styles.tableCell_7, styles.tableBorder]}>
              <Text style={styles.titleArabic1}>Total Amount Including VAT </Text>
            </View>
            <View style={[styles.tableCell_6, styles.tableBorder, styles.alignCenter]}>
              <Text style={styles.titleArabic1}>
                <Image src={symbolSAR} width={5} height={5} />
                <Text>{fNumber(netInsRecv || 0) || 0}</Text>
              </Text>
            </View>
            <View style={[styles.tableCell_7, styles.tableBorder, styles.alignRight]}>
              <Text style={styles.titleArabic1}>إجمالي المبلغ شاملاً ضريبة القيمة المضافة </Text>
            </View>
          </View>
        </View>
      </>
    );
  };

  // useEffect(() => {
  //   setBarCodeImg(base64ToSvg(invoice?.insurance_barcode));
  // }, [invoice]);

  // console.log({ barCodeImg });

  return (
    <>
      <Document>
        <Page style={styles.page}>
          <View style={[styles.gridContainer, styles.mb40]}>
            {invoice?.barcode && <Image src={invoice?.barcode} style={{ height: 60 }} alt="business unit image" />}
            {/* Rizwan ullah: changed invoice?.insurance_barcode to invoice?.barcode because in api its coming in this parameter */}
            <View style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
              <Text style={[styles.headEng, { lineHeight: 1.2 }]}>Tax Invoice</Text>
              {/* <Text style={styles.headArabic}>فاتورة الأولية</Text> */}
            </View>
            <Image
              source={sales ? invoice?.business_unit_information?.image : invoice?.business_unit_image || ''}
              style={{ height: 60 }}
              alt="business unit image"
            />
          </View>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>Provider VAT Number (Rigistered )</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>{sales ? buInfoSales?.tax_number : buInfo?.tax_number}</Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>رقم السجل الضريبي لمزود الخدمة</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>Provider Name</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>{buInfo?.name}</Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>اسم مزود الخدمة</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>Provider CR Number</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>2055133687</Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>رقم السجل التجاري </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>Tax Invoice Number </Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>{invoice?.invoice_number}</Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>رقم الفاتورة الضريبية</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>Invoice Date</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>
                  {/* this commented on 22-04-25 when childspark want date diff. and supply month diff. */}
                  {/* {invoice?.month_supply_date
                    ? moment(invoice?.month_supply_date).format('DD-MM-YYYY')
                    : moment(invoice?.create_date).format('DD-MM-YYYY')} */}
                  {moment(invoice?.create_date).format('DD-MM-YYYY')}
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>تاريخ الفاتورة </Text>
              </View>
            </View>
          </View>
          {/* <View style={styles.thickborder} /> */}
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>Full name of the Buyer</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>{insInfo?.name || ''}</Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>اسم شركة التأمين بالكامل</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>VAT Registration no.</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>{insInfo?.tax_number || ''}</Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>Buyer's full address</Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>
                  {`${insInfo?.address || ''} ${insInfo?.shipping_city || ''} ${insInfo?.shipping_postal_code || ''}` ||
                    ''}
                </Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>عنوان شركة التأمين </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_4, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>Provider's full address </Text>
              </View>
              <View style={[styles.tableCell_3, styles.tableBorder, styles.alignCenter]}>
                <Text style={styles.titleArabic1}>{buInfo?.address || ''}</Text>
              </View>
              <View style={[styles.tableCell_4, styles.tableBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>عنوان مزود الخدمة</Text>
              </View>
            </View>
          </View>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <View style={[styles.tableCell_2, styles.tableBorder]}>
                <Text style={styles.titleArabic1}>Invoice Details</Text>
              </View>
              <View style={[styles.tableCell_1, styles.tableBorder, { padding: '0' }]}>
                <InnerTable />
              </View>
              <View style={[styles.tableCell_2, styles.tableBorder, styles.alignRight]}>
                <Text style={styles.titleArabic1}>تفاصيل الفاتورة </Text>
              </View>
            </View>
          </View>
          <Text style={styles.createdBy} fixed>
            Created on : {moment(invoice?.create_date).format('lll')}
          </Text>
          <Text
            style={styles.pageNumber}
            render={({ pageNumber, totalPages }) => `Page ${pageNumber || ''} of ${totalPages || ''}`}
            fixed
          />
        </Page>
      </Document>
    </>
  );
};

AlEtihadInvoicePrint.propTypes = {
  invoice: PropTypes.object.isRequired,
};
