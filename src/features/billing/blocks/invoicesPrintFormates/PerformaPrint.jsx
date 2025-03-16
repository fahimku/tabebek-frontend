import PropTypes from 'prop-types';
import { Page, View, Text, Font, Image, Document, StyleSheet } from '@react-pdf/renderer';
import { currencyFormate, getDateFormate, getFixedAmount, getToday } from 'src/constants/helper';
import { isInvoiceType } from '../../utils/UpdateCashInvoice';
import { printstyles } from 'src/assets/printStyles';
import moment from 'moment';
import { symbolSAR } from 'src/constants/images';
import { fNumber } from 'src/utils/formatNumber';
// utils

// ----------------------------------------------------------------------
const statusColor = (invoice) => {
  const invoiceStatus = invoice?.invoice_status;
  const paidStatus = invoice?.paid_status;

  if (invoiceStatus === 'Approved') {
    switch (paidStatus) {
      case 'Unpaid':
        return {
          color: 'rgb(193 176 60)',
          bgColor: 'rgb(255 242 0 / 31%)'
        };
      case 'Partially Paid':
        return {
          color: 'rgb(183, 110, 0)',
          bgColor: 'rgba(255, 171, 0, 0.16)'
        };
      case 'Paid':
        return {
          color: 'rgb(17, 141, 87)',
          bgColor: 'rgba(34, 197, 94, 0.16)'
        };
      default:
        return {
          color: 'rgb(183, 29, 24)',
          bgColor: 'rgba(255, 86, 48, 0.16)'
        };
    }
  }

  if (invoiceStatus === 'Cancelled') {
    return {
      color: 'rgb(183, 29, 24)',
      bgColor: 'rgba(255, 86, 48, 0.16)'
    };
  }

  // Default colors for other statuses
  return {
    color: 'rgb(99, 115, 129)',
    bgColor: 'rgba(145, 158, 171, 0.16)'
  };
};

export default function PerformaPrint({ invoice, printedName }) {
  console.log({ invoice });
  const isInsurance = isInvoiceType(invoice?.invoice_type);
  const buInfo = JSON.parse(invoice?.invoice_information?.business_unit_info || null);
  const patientInfo = invoice?.patient_information;
  const aptInfo = JSON.parse(invoice?.invoice_information?.appointment_info || null);

  const insCreditInfo =
    isInsurance === 'Insurance'
      ? JSON.parse(invoice?.invoice_information?.insurance_info || null)
      : JSON.parse(invoice?.invoice_information?.credit_info || null);
  const policyInfo = JSON.parse(invoice?.invoice_information?.policy_info || null);

  const insCredit = isInsurance === 'Insurance' ? 'التأمين' : 'الائتمان';

  const creditCitizen = (
    <>
      <View style={printstyles.tableCell_6}>
        <Text style={[printstyles.lowerTitle]}>Credit Vat Exemption /</Text>
        <Text style={printstyles.titleArabic1}> {insCredit} ضريبة القيمة المضافة</Text>
      </View>
      <View style={[printstyles.tableCell_6, printstyles.alignRight, printstyles.lowerTitle, printstyles.padding_r]}>
        <Text style={printstyles.titleArabic1}>
          <Image src={symbolSAR} width={5} height={5} />
          <Text>{fNumber(invoice?.credit_invoice_information?.vat_exemption_credit_receivable || 0) || 0}</Text>
        </Text>
      </View>
    </>
  );

  const netInsCreditReceivable = (
    <>
      <View style={printstyles.tableCell_6}>
        <Text style={[printstyles.lowerTitle]}>Net {isInsurance} Receivable /</Text>
        <Text style={printstyles.titleArabic1}> {insCredit} الصافي المستحق </Text>
      </View>
      <View style={[printstyles.tableCell_6, printstyles.alignRight, printstyles.lowerTitle, printstyles.padding_r]}>
        <Text style={printstyles.titleArabic1}>
          <Image src={symbolSAR} width={5} height={5} />
          <Text>
            {isInsurance === 'Insurance'
              ? fNumber(invoice?.performa_invoice_information?.net_insurance_receivable || 0)
              : fNumber(invoice?.credit_invoice_information?.net_credit_receivable || 0) || '0'}
          </Text>
        </Text>

      </View>
    </>
  );

  const emptyBox = (
    <>
      <View style={printstyles.tableCell_6}></View>
      <View
        style={[printstyles.tableCell_6, printstyles.alignRight, printstyles.lowerTitle, printstyles.padding_r]}
      ></View>
    </>
  );

  return (
    <Document>
      <Page style={printstyles.page}>
        <View style={[printstyles.gridContainer, printstyles.mb40]}>
          <View style={{ alignItems: 'flex-start', flexDirection: 'column' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }} >
              <Text style={[printstyles.headEng, { lineHeight: 1.2 }]}>Proforma Invoice</Text>
              {invoice?.invoice_status && (
                <View style={[
                  {
                    backgroundColor: statusColor(invoice).bgColor,
                    borderRadius: 4,
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                    marginTop: 2
                  }
                ]}>
                  <Text style={{
                    color: statusColor(invoice).color,
                    fontSize: 10,
                    fontWeight: 'bold'
                  }}>
                    {invoice?.invoice_status === 'Approved'
                      ? (invoice?.paid_status || 'Overdue')
                      : invoice?.invoice_status}
                  </Text>
                </View>
              )}
            </View>
            <View>
              <Text style={printstyles.headArabic}>فاتورة الأولية</Text>                      </View>
          </View>
          <Image source={invoice?.business_unit_image} style={{ height: 70 }} alt="sdfsdg" />
        </View>


        <View style={[printstyles.gridContainer, { marginTop: -30 }]}>
          <View style={printstyles.col3}>
            <Text style={[printstyles.titleEng, { marginTop: -5 }]}>Patient Details:</Text>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Name / <Text style={printstyles.titleArabic1}>اسم </Text>
              </Text>
              <Text
                style={printstyles.titleArabic1}
              >{`${patientInfo?.first_name || ''} ${patientInfo?.middle_name || ''} ${patientInfo?.family_name || ''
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
                Visit No / <Text style={printstyles.titleArabic1}>رقم الزيارة</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${aptInfo?.visit_id || '-'}`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Porforma No. / <Text style={printstyles.titleArabic1}>رقم الفاتورة</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${invoice?.performa_number || '-'}`}</Text>
            </View>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Porforma Date / <Text style={printstyles.titleArabic1}>تاريخ الفاتورة</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>
                {getDateFormate(new Date(invoice?.create_date || getToday())) || '-'}
              </Text>
            </View>
          </View>
          <View style={printstyles.col3}>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                {`${isInsurance}`} Name / <Text style={printstyles.titleArabic1}>{insCredit} اسم</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${insCreditInfo?.name || '-'}`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Address / :<Text style={printstyles.titleArabic1}>العنوان</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${insCreditInfo?.address || '-'}`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                City / <Text style={printstyles.titleArabic1}>المدينة</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${insCreditInfo?.shipping_city || '-'}`}</Text>
            </View>

            {isInsurance === 'Insurance' && (
              <View style={printstyles.mtb3}>
                <Text style={printstyles.titleEng1}>
                  Policy Name / <Text style={printstyles.titleArabic1}>اسم البوليصية</Text>
                </Text>
                <Text style={printstyles.titleArabic1}>{`${policyInfo?.policy_holder_name || '-'}`}</Text>
              </View>
            )}
            {isInsurance === 'Insurance' && (
              <View style={printstyles.mtb3}>
                <Text style={printstyles.titleEng1}>
                  Policy No. / <Text style={printstyles.titleArabic1}>رقم البوليصة</Text>
                </Text>
                <Text style={printstyles.titleArabic1}>{`${policyInfo?.policy_number || '-'}`}</Text>
              </View>
            )}

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                {isInsurance} Vat / <Text style={printstyles.titleArabic1}> {insCredit} رقم ضريبية</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${insCreditInfo?.tax_number || '-'}`}</Text>
            </View>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Created by: / <Text style={printstyles.titleArabic1}>أنشأه</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${invoice?.invoice_information?.created_by || '-'}`}</Text>
            </View>
          </View>

          <View style={printstyles.col3}>
            <Text style={printstyles.titleEng}>{buInfo?.name}</Text>
            <Text style={printstyles.titleArabic1}>{`${buInfo?.address}` || '-'}</Text>
            <Text style={printstyles.titleEng1}>Vat Registration No.</Text>
            <Text style={printstyles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={printstyles.titleArabic1}>{`${buInfo?.tax_number}` || '-'}</Text>
            {/* <View style={[{ marginTop: 20 }]}> */}
            <Text style={printstyles.titleEng}>Total due. /</Text>
            <Text style={printstyles.titleArabic1}> رقم اﻻﺟﻤﺎﻟﻲ اﻟﻤﺴﺘﺤﻖ </Text>
            <Text style={[printstyles.headEng, { marginTop: 2 }]}>
              <Image source={symbolSAR} style={{ height: 15, width: 15 }} />
              <Text>{isInsurance === 'Insurance'
                ? fNumber(invoice?.performa_invoice_information?.net_insurance_receivable || 0)
                : fNumber(invoice?.credit_invoice_information?.net_credit_receivable || 0) || 0}</Text>


            </Text>

            {/* </View> */}
          </View>
        </View>

        <View style={[printstyles.gridContainer, { marginTop: 10 }]}>
          {invoice?.practitioners?.length > 0 &&
            invoice?.practitioners?.map((i) => {
              return (
                <>
                  <View style={printstyles.col3}>
                    <View style={printstyles.mtb3}>
                      <Text style={printstyles.titleEng1}>
                        Practitioner / <Text style={printstyles.titleArabic1}>اسم الأخصائي / الدكتور </Text>
                      </Text>
                      <Text style={printstyles.titleArabic1}>{i?.staff_information?.name || ''}</Text>
                    </View>
                  </View>
                  <View style={printstyles.col3}>
                    <View style={printstyles.mtb3}>
                      <Text style={printstyles.titleEng1}>
                        Speciality / <Text style={printstyles.titleArabic1}>التخصص </Text>
                      </Text>
                      <Text style={printstyles.titleArabic1}>{i?.speciality_information?.name || ''}</Text>
                    </View>
                  </View>
                  <View style={printstyles.col3}>
                    <View style={printstyles.mtb3}>
                      <Text style={printstyles.titleEng1}>
                        Practitioner Type / <Text style={printstyles.titleArabic1}> </Text>
                      </Text>
                      <Text style={printstyles.titleArabic1}>{i?.type || ''}</Text>
                    </View>
                  </View>
                </>
              );
            })}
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
              <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Qty</Text>
                <Text style={printstyles.titleArabic1}> العدد</Text>
              </View>
              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>price</Text>
                <Text style={printstyles.titleArabic1}> السعر</Text>
              </View>
              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Gross</Text>
                <Text style={printstyles.titleArabic1}> الإجمالي</Text>
              </View>
              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Disc. (Amt)</Text>
                <Text style={printstyles.titleArabic1}> الخصم</Text>
              </View>

              <View style={[printstyles.tableCell_3, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Co Insurance (Amt)</Text>
                <Text style={printstyles.titleArabic1}> الخصم</Text>
              </View>
              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>VAT (%)</Text>
                <Text style={printstyles.titleArabic1}>نسبة ض ق م</Text>
              </View>
              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>VAT (Amt)</Text>
                <Text style={printstyles.titleArabic1}> ض ق م</Text>
              </View>
              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Net (Amt)</Text>
                <Text style={printstyles.titleArabic1}> الصافي المبلغ </Text>
              </View>
            </View>
          </View>

          <View style={printstyles.tableBody}>
            {invoice?.services?.map((item) => (
              <View style={printstyles.tableRow} key={item.id}>
                <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>
                    {item?.code}
                    {/* {invoice?.patient_information?.bill_type === "Insurance" ? 
                    item?.code
                    : `SER - ${item?.code}`} */}
                  </Text>
                </View>
                <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.english_description}</Text>
                </View>
                <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.quantity}</Text>
                </View>
                <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.price || 0}</Text>
                </View>
                <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.gross_amount || 0}</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.discount_amount || 0}</Text>
                </View>
                <View style={[printstyles.tableCell_3, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.deductible_co_insurance_amount || 0}</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.vat || 0}</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.vat_amount || 0}</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.net_amount || 0}</Text>
                </View>
              </View>
            ))}
            {invoice?.packages?.map((item) => (
              <View style={printstyles.tableRow} key={item.id}>
                <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
                  <Text style={printstyles.subtitle2}>{`PKG - ${item?.code || ''}` || ''}</Text>
                </View>
                <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.description_english || ''}</Text>
                </View>
                <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.quantity || 0}</Text>
                </View>
                <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.unit_price || 0}</Text>
                </View>
                <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.gross_amount || 0}</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.discount_amount || 0}</Text>
                </View>
                <View style={[printstyles.tableCell_3, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.deductible_co_insurance_amount || 0}</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.vat || 0}</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.vat_amount || 0}</Text>
                </View>
                <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                  <Text style={printstyles.titleArabic1}>{item?.net_amount || 0}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={[printstyles.tableRow1, printstyles.noBorder]}>
          <View style={printstyles.tableCell_4}>
            {/* <Image
              source={isInsurance === 'Insurance' ? invoice?.insurance_barcode : invoice?.credit_barcode}
              style={{ height: 100 }}
            /> */}
          </View>
          <View style={printstyles.tableCell_5}>
            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_6}>
                <Text style={[printstyles.lowerTitle]}>
                  Co Insurance / <Text style={printstyles.titleArabic1}>تأمين مشترك</Text>
                </Text>
              </View>
              <View
                style={[printstyles.tableCell_6, printstyles.alignRight, printstyles.lowerTitle, printstyles.padding_r]}
              >
                <Text style={printstyles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.cash_invoice_information?.co_insurance || 0) || 0}</Text>
                </Text>
              </View>
              <View style={printstyles.tableCell_6}>
                <Text style={[printstyles.lowerTitle]}>
                  Gross Amount / <Text style={printstyles.titleArabic1}>المبلغ الإجمالي</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_6, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.gross_amount || 0) || 0}</Text>
                </Text>
              </View>
            </View>
            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_6}>
                <Text style={[printstyles.lowerTitle]}>Vat On Co Insurance /</Text>
                <Text style={printstyles.titleArabic1}>تأمين ضريبة ق م ع المساهمة</Text>
              </View>
              <View
                style={[printstyles.tableCell_6, printstyles.alignRight, printstyles.lowerTitle, printstyles.padding_r]}
              >
                <Text style={printstyles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.cash_invoice_information?.vat_on_co_insurance || 0) || 0}</Text>
                </Text>
              </View>
              <View style={printstyles.tableCell_6}>
                <Text style={[printstyles.lowerTitle]}>
                  Discount Amount / <Text style={printstyles.titleArabic1}>الخصم</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_6, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.discount_amount || 0) || 0}</Text>
                </Text>
              </View>
            </View>
            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_6}>
                <Text style={[printstyles.lowerTitle]}>Citizen Vat Exemption /</Text>
                <Text style={printstyles.titleArabic1}>الإعفاء ض ق م للمواطن</Text>
              </View>
              <View
                style={[printstyles.tableCell_6, printstyles.alignRight, printstyles.lowerTitle, printstyles.padding_r]}
              >
                <Text style={printstyles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.cash_invoice_information?.citizen_vat_exemption || 0) || 0}</Text>
                </Text>
              </View>

              <View style={printstyles.tableCell_6}>
                <Text style={[printstyles.lowerTitle]}>
                  Before Vat / <Text style={printstyles.titleArabic1}> قبل ض ق م</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_6, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.net_before_vat || 0) || 0}</Text>
                </Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_6}>
                <Text style={[printstyles.lowerTitle]}>{isInsurance} Receivable /</Text>
                <Text style={printstyles.titleArabic1}> {insCredit} إيصال</Text>
              </View>
              <View
                style={[printstyles.tableCell_6, printstyles.alignRight, printstyles.lowerTitle, printstyles.padding_r]}
              >
                <Text style={printstyles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  {isInsurance === 'Insurance'
                    ? fNumber(invoice?.performa_invoice_information?.insurance_receivable || 0)
                    : fNumber(invoice?.credit_invoice_information?.credit_receivable || 0) || '0'}
                </Text>
                <Text>
                </Text>
              </View>

              <View style={printstyles.tableCell_6}>
                <Text style={[printstyles.lowerTitle]}>
                  VAT / <Text style={printstyles.titleArabic1}>ض ق م</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_6, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.tax || 0) || 0}</Text>
                </Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_6}>
                <Text style={[printstyles.lowerTitle]}>{isInsurance} Receivable Vat /</Text>
                <Text style={printstyles.titleArabic1}> {insCredit} ضريبة القيمة المضافة</Text>
              </View>
              <View
                style={[printstyles.tableCell_6, printstyles.alignRight, printstyles.lowerTitle, printstyles.padding_r]}
              >
                <Text style={printstyles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  {isInsurance === 'Insurance'
                    ? fNumber(invoice?.performa_invoice_information?.vat_on_insurance_receivable || 0)
                    : fNumber(invoice?.credit_invoice_information?.vat_on_credit_receivable || 0) || '0'}
                </Text>
                <Text>
                </Text>
              </View>

              <View style={printstyles.tableCell_6}>
                <Text style={[printstyles.lowerTitle]}>
                  Net Amount / <Text style={printstyles.titleArabic1}>صافي المبلغ </Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_6, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.cash_invoice_information?.net_amount || 0) || 0}</Text>
                </Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              {isInsurance === 'Credit' ? creditCitizen : netInsCreditReceivable}
              {emptyBox}
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              {isInsurance === 'Credit' && netInsCreditReceivable}
              {emptyBox}
            </View>
          </View>
        </View>

        {/* page numbering */}

        {printedName && (
          <Text style={printstyles.createdBy} fixed>
            {`Printed by: | ${printedName || ''} ${moment().format('lll')}`}
          </Text>
        )}
        <Text
          style={printstyles.pageNumber}
          render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
          fixed
        />
      </Page>
    </Document>
  );
}

PerformaPrint.propTypes = {
  invoice: PropTypes.object.isRequired,
};
