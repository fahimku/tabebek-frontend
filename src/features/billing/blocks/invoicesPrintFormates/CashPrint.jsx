import { Page, View, Text, Image, Document, StyleSheet } from '@react-pdf/renderer';
import moment from 'moment';
import { printstyles } from 'src/assets/printStyles';
import { currencyFormate, getDateFormate, getToday } from 'src/constants/helper';
import { fNumber } from 'src/utils/formatNumber';
// utils
// import { paidStatus, dammamStamp, khobarStamp, jubailStamp, qatefStamp, ahsaaStamp, symbolSAR } from 'src/constants/images';

import paidStatus from 'src/assets/stamps/paid_status.png';
import { symbolSAR } from 'src/constants/images';

// ----------------------------------------------------------------------

const statusColor = (invoice) => {
  const invoiceStatus = invoice?.invoice_status;
  const paidStatus = invoice?.paid_status;

  if (invoiceStatus === 'Approved') {
    switch (paidStatus) {
      case 'Unpaid':
        return {
          color: 'rgb(193 176 60)',
          bgColor: 'rgb(255 242 0 / 31%)',
        };
      case 'Partially Paid':
        return {
          color: 'rgb(183, 110, 0)',
          bgColor: 'rgba(255, 171, 0, 0.16)',
        };
      case 'Paid':
        return {
          color: 'rgb(17, 141, 87)',
          bgColor: 'rgba(34, 197, 94, 0.16)',
        };
      default:
        return {
          color: 'rgb(183, 29, 24)',
          bgColor: 'rgba(255, 86, 48, 0.16)',
        };
    }
  }

  if (invoiceStatus === 'Cancelled') {
    return {
      color: 'rgb(183, 29, 24)',
      bgColor: 'rgba(255, 86, 48, 0.16)',
    };
  }

  // Default colors for other statuses
  return {
    color: 'rgb(99, 115, 129)',
    bgColor: 'rgba(145, 158, 171, 0.16)',
  };
};

export default function CashPrint({ invoice, printedName }) {
  // console.log(invoice);
  const buInfo = JSON.parse(invoice?.invoice_information?.business_unit_info || null);
  const aptInfo = JSON.parse(invoice?.invoice_information?.appointment_info || null);

  console.log({ invoice });

  return (
    <Document>
      <Page style={printstyles.page}>
        <View style={[printstyles.gridContainer, printstyles.mb40]}>
          <View style={{ alignItems: 'flex-start', flexDirection: 'column' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text style={[printstyles.headEng, { lineHeight: 1.2 }]}>Simplified Tax Invoice</Text>
              {/* {invoice?.invoice_status && (
                <View
                  style={[
                    {
                      backgroundColor: statusColor(invoice).bgColor,
                      borderRadius: 4,
                      paddingHorizontal: 8,
                      paddingVertical: 2,
                      marginTop: 2,
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: statusColor(invoice).color,
                      fontSize: 10,
                      fontWeight: 'bold',
                    }}
                  >
                    {invoice?.invoice_status === 'Approved'
                      ? invoice?.paid_status || 'Overdue'
                      : invoice?.invoice_status}
                  </Text>
                </View>
              )} */}
            </View>
            <View>
              <Text style={printstyles.headArabic}> فاتورة ضريبية مبسطة</Text>
            </View>
          </View>
          {invoice?.business_unit_information?.image && (
            <Image source={invoice?.business_unit_information?.image} style={{ height: 70, width: 100 }} alt="sdfsdg" />
          )}
        </View>
        <View style={[printstyles.gridContainer, { marginTop: -30 }]}>
          <View style={printstyles.col3}>
            <Text style={printstyles.titleEng1}>
              Name / <Text style={printstyles.titleArabic1}>اسم </Text>
            </Text>
            <View style={printstyles.mtb3}>
              <Text
                style={printstyles.titleArabic1}
              >{`${invoice?.patient_information?.first_name || ''} ${invoice?.patient_information?.middle_name || ''} ${
                invoice?.patient_information?.family_name || ''
              }`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                MRN / <Text style={printstyles.titleArabic1}>رقم الملف </Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${invoice?.patient_information?.patient_mrn || '-'}`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Nationality / <Text style={printstyles.titleArabic1}>الجنسية</Text>
              </Text>
              <Text
                style={printstyles.titleArabic1}
              >{`${invoice?.patient_information?.country_information?.name || '-'}`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Identification No / <Text style={printstyles.titleArabic1}>رقم الهوية / الاقامة</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${invoice?.patient_information?.iqama_id_no || '-'}`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Visit No / <Text style={printstyles.titleArabic1}>رقم الزيارة</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${aptInfo?.visit_id || '-'}`}</Text>
            </View>
          </View>
          <View style={printstyles.col3}>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Invoice No. / <Text style={printstyles.titleArabic1}>رقم الفاتورة</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${invoice?.invoice_number || '-'}`}</Text>
            </View>

            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Invoice Date / <Text style={printstyles.titleArabic1}>تاريخ الفاتورة</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>
                {getDateFormate(new Date(invoice?.create_date || getToday())) || '-'}
              </Text>
            </View>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Created By / <Text style={printstyles.titleArabic1}>أنشأه</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{invoice?.invoice_information?.created_by || '-'}</Text>
            </View>
          </View>
          <View style={printstyles.col3}>
            <Text style={printstyles.titleEng}>{buInfo?.name || ''}</Text>
            <Text style={printstyles.titleArabic1}>{`${buInfo?.address || '-'}`}</Text>
            <Text style={printstyles.titleEng1}>Vat Registration No.</Text>
            <Text style={printstyles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={printstyles.titleArabic1}>{`${buInfo?.tax_number || '-'}`}</Text>
            <View style={[{ marginTop: 5 }]}>
              <Text style={printstyles.titleEng}>
                Total due. / <Text style={printstyles.titleArabic1}>المبلغ اﻟﻤﺴﺘﺤﻖ </Text>
              </Text>
              <Text style={[printstyles.headEng, { marginTop: 2 }]}>
                <Image source={symbolSAR} style={{ height: 15, width: 15 }} />{' '}
                <Text>{fNumber(invoice?.cash_invoice_information?.pending_amount || 0) || 0}</Text>
              </Text>
            </View>
          </View>
        </View>

        <View style={[printstyles.gridContainer, { marginTop: 10 }]}>
          {invoice?.practitioners &&
            invoice?.practitioners?.length > 0 &&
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

        <View style={{ marginTop: 2 }}>
          <Text style={printstyles.titleEng}>
            Services And Packages / <Text style={printstyles.titleArabic1}>الخدمات والباقات </Text>
          </Text>
        </View>

        <View style={printstyles.table}>
          <View style={printstyles.tableHeader}>
            <View style={printstyles.tableRow}>
              <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Code</Text>
                <Text style={printstyles.titleArabic1}>الرمز</Text>
              </View>
              <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Desc.</Text>
                <Text style={printstyles.titleArabic1}> وصف الخدمات</Text>
              </View>
              <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Qty</Text>
                <Text style={printstyles.titleArabic1}> العدد</Text>
              </View>
              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>price</Text>
                <Text style={printstyles.titleArabic1}> سعر الجلسة</Text>
              </View>
              <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Gross</Text>
                <Text style={printstyles.titleArabic1}> القيمة الاجمالية</Text>
              </View>

              <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                <Text style={printstyles.subtitle2}>Dis.(Amt)</Text>
                <Text style={printstyles.titleArabic1}> الخصم</Text>
              </View>
              {invoice?.cash_invoice_information?.citizen_vat_exemption <= 0 && (
                <>
                  <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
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
                <Text style={printstyles.titleArabic1}> المبلغ الصافي</Text>
              </View>
            </View>
          </View>

          <View style={printstyles.tableBody}>
            {invoice?.services &&
              invoice?.services?.length > 0 &&
              invoice?.services?.map((item, index) => (
                <View style={printstyles.tableRow} key={item?.id || index + 1}>
                  <View style={[printstyles.tableCell_3, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{`SER - ${item?.code}`}</Text>
                  </View>
                  <View style={[printstyles.tableCell_5, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{item?.english_description}</Text>
                  </View>
                  <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{item?.quantity}</Text>
                  </View>
                  <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{fNumber(item?.price)}</Text>
                  </View>
                  <View style={[printstyles.tableCell_1, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{fNumber(item?.gross_amount)}</Text>
                  </View>
                  <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{fNumber(item?.discount_amount)}</Text>
                  </View>
                  {invoice?.cash_invoice_information?.citizen_vat_exemption <= 0 && (
                    <>
                      <View style={[printstyles.tableCell_6, printstyles.alignCenter, printstyles.tableBorder]}>
                        <Text style={printstyles.titleArabic1}>{fNumber(item?.vat)}</Text>
                      </View>
                      <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                        <Text style={printstyles.titleArabic1}>{fNumber(item?.vat_amount)}</Text>
                      </View>
                    </>
                  )}
                  <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                    <Text style={printstyles.titleArabic1}>{fNumber(item?.net_amount)}</Text>
                  </View>
                </View>
              ))}
            {invoice?.packages?.map((item, index) => (
              <View style={printstyles.tableRow} key={item?.id || index + 1}>
                <View style={[printstyles.tableCell_6, printstyles.tableBorder]}>
                  <Text style={printstyles.subtitle2}>{item?.code}</Text>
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
                      <Text style={printstyles.titleArabic1}>{fNumber(item?.vat)}</Text>
                    </View>
                    <View style={[printstyles.tableCell_2, printstyles.alignCenter, printstyles.tableBorder]}>
                      <Text style={printstyles.titleArabic1}>{fNumber(item?.vat_amount)}</Text>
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
          <View style={printstyles.tableCell_4}>
            {invoice?.cash_barcode ? (
              <Image source={{ uri: invoice.cash_barcode }} style={{ marginBottom: 10, height: 100 }} />
            ) : (
              <Image
                source={`${window.location.origin}/assets/barcode.gif`}
                style={{ marginBottom: 10, height: 100 }}
              />
            )}
          </View>
          {/* inv Calc*/}
          <View style={printstyles.tableCell_5}>
            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_3} />
              <View style={printstyles.tableCell_2}>
                <Text style={[printstyles.lowerTitle]}>
                  Gross Amount / <Text style={printstyles.titleArabic1}>المبلغ الإجمالي</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  <Text style={printstyles.titleArabic1}>
                    <Image src={symbolSAR} width={5} height={5} />
                    <Text>{fNumber(invoice?.gross_amount || 0) || 0}</Text>
                  </Text>
                </Text>
              </View>
            </View>
            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_3} />
              <View style={printstyles.tableCell_2}>
                <Text style={[printstyles.lowerTitle]}>
                  Discount Amount / <Text style={printstyles.titleArabic1}>الخصم</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.discount_amount || 0) || 0}</Text>
                </Text>
              </View>
            </View>
            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_3} />
              <View style={printstyles.tableCell_2}>
                <Text style={[printstyles.lowerTitle]}>
                  Before Vat / <Text style={printstyles.titleArabic1}> قبل ض ق م</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.net_before_vat || 0) || 0}</Text>
                </Text>
              </View>
            </View>

            {invoice?.cash_invoice_information?.citizen_vat_exemption <= 0 && (
              <View style={[printstyles.tableRow1, printstyles.noBorder]}>
                <View style={printstyles.tableCell_3} />
                <View style={printstyles.tableCell_2}>
                  <Text style={[printstyles.lowerTitle]}>
                    VAT / <Text style={printstyles.titleArabic1}>ض ق م</Text>
                  </Text>
                </View>
                <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                  <Text style={printstyles.titleArabic1}>
                    <Image src={symbolSAR} width={5} height={5} />
                    <Text>{fNumber(invoice?.cash_invoice_information?.vat_on_co_insurance || 0) || 0}</Text>
                  </Text>
                </View>
              </View>
            )}

            {invoice?.cash_invoice_information?.citizen_vat_exemption <= 0 && (
              <View style={[printstyles.tableRow1, printstyles.noBorder]}>
                <View style={printstyles.tableCell_3} />
                <View style={printstyles.tableCell_2}>
                  <Text style={[printstyles.lowerTitle]}>
                    VAT Exemption / <Text style={printstyles.titleArabic1}>إعفاء ض ق م</Text>
                  </Text>
                </View>
                <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                  <Text style={printstyles.titleArabic1}>
                    <Image src={symbolSAR} width={5} height={5} />
                    <Text>{fNumber(invoice?.cash_invoice_information?.citizen_vat_exemption || 0) || 0}</Text>
                  </Text>
                </View>
              </View>
            )}

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_3} />
              <View style={printstyles.tableCell_2}>
                <Text style={[printstyles.lowerTitle]}>
                  Net Amount / <Text style={printstyles.titleArabic1}>صافي المبلغ </Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.cash_invoice_information?.net_amount || 0) || 0}</Text>
                </Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_3} />
              <View style={printstyles.tableCell_2}>
                <Text style={[printstyles.lowerTitle]}>
                  Credit Applied / <Text style={printstyles.titleArabic1}>تم تطبيق الائتمان</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.cash_invoice_information?.credit_applied || 0) || 0}</Text>
                </Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_3} />
              <View style={printstyles.tableCell_2}>
                <Text style={[printstyles.lowerTitle]}>
                  Receipt Amount / <Text style={printstyles.titleArabic1}>قيمة الوصل</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.cash_invoice_information?.receipt_amount || 0) || 0}</Text>
                </Text>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_3} />
              <View style={printstyles.tableCell_2}>
                <Text style={[printstyles.lowerTitle]}>
                  Due Amount / <Text style={printstyles.titleArabic1}>مبلغ مستحق</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={printstyles.titleArabic1}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.cash_invoice_information?.pending_amount || 0) || 0}</Text>
                </Text>
              </View>
            </View>

            {invoice?.credit_company_id ? (
              <View style={[printstyles.tableRow1, printstyles.noBorder]}>
                <View style={printstyles.tableCell_3} />
                <View style={printstyles.tableCell_2}>
                  <Text style={[printstyles.lowerTitle]}>
                    Paid By / <Text style={printstyles.titleArabic1}>طريقة الدفع </Text>
                  </Text>
                </View>
                <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                  <Text style={printstyles.titleArabic1}>{invoice?.credit_invoice_information?.name || ''}</Text>
                </View>
              </View>
            ) : (
              // <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              //   <View style={printstyles.tableCell_3} />
              //   <View style={printstyles.tableCell_2}>
              //     <Text style={[printstyles.lowerTitle]}>
              //       Payment Mode / <Text style={printstyles.titleArabic1}>طريقة الدفع </Text>
              //     </Text>
              //   </View>
              //   <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
              //     <Text style={printstyles.titleArabic1}>{invoice?.cash_invoice_information?.payment_method || '-'}</Text>
              //   </View>
              // </View>

              invoice?.receipt_info?.map((recptItem) => {
                return recptItem?.payment_method?.map((modeItem) => {
                  return (
                    <>
                      <View style={[printstyles.tableRow1, printstyles.noBorder]}>
                        <View style={printstyles.tableCell_3} />
                        <View style={printstyles.tableCell_2}>
                          <Text style={[printstyles.lowerTitle]}>
                            Payment Mode / <Text style={printstyles.titleArabic1}>طريقة الدفع</Text>
                          </Text>
                        </View>
                        <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                          <Text style={printstyles.titleArabic1}>{modeItem?.payment_method || '-'}</Text>
                        </View>
                      </View>
                      <View style={[printstyles.tableRow1, printstyles.noBorder]}>
                        <View style={printstyles.tableCell_3} />
                        <View style={printstyles.tableCell_2}>
                          <Text style={[printstyles.lowerTitle]}>
                            Amount / <Text style={printstyles.titleArabic1}>الإجمالي</Text>
                          </Text>
                        </View>
                        <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                          <Text style={printstyles.titleArabic1}>{modeItem?.amount || '-'}</Text>
                        </View>
                      </View>
                      <View style={[printstyles.tableRow1, printstyles.noBorder]}>
                        <View style={printstyles.tableCell_3} />
                        <View style={printstyles.tableCell_2}>
                          <Text style={[printstyles.lowerTitle]}>
                            Reference ID / <Text style={printstyles.titleArabic1}> الرقم المرجعي</Text>
                          </Text>
                        </View>
                        <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                          <Text style={printstyles.titleArabic1}>{modeItem?.payment_transaction_id || '-'}</Text>
                        </View>
                      </View>
                    </>
                  );
                });
              })
            )}

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_3} />
              <View style={printstyles.tableCell_2}>
                <Text style={printstyles.h4}>Total</Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <Text style={[printstyles.h4, printstyles.titleArabic1]}>
                  <Image src={symbolSAR} width={5} height={5} />
                  <Text>{fNumber(invoice?.cash_invoice_information?.net_amount || 0) || 0}</Text>
                </Text>
              </View>
            </View>
          </View>
        </View>

        {invoice?.paid_status && invoice?.paid_status === 'Paid' && (
          <View style={printstyles.paidStyle}>
            <View style={printstyles.StatusWrapper}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', width: '100%' }}>
                <Text>
                  <Image src={paidStatus} style={{ height: 150, width: 150 }} />
                </Text>
              </View>
            </View>
          </View>
        )}

        {invoice?.business_unit_information && invoice?.business_unit_information?.stamp && (
          <View style={printstyles.stampStyle}>
            <Image src={invoice?.business_unit_information?.stamp} style={{ height: 100, width: 100 }} />
          </View>
        )}

        {/* page numbering */}
        {printedName && (
          <Text style={printstyles.createdBy} fixed>
            {`Printed by: | ${printedName || ''} ${moment().format('lll')}`}
          </Text>
        )}
        <Text
          style={printstyles.pageNumber}
          render={({ pageNumber, totalPages }) => `Page ${pageNumber || ''} of ${totalPages || ''}`}
          fixed
        />
      </Page>
    </Document>
  );
}

{
  /* <View style={[printstyles.gridContainer, { marginTop: 5 }]}>
          <View>
            {invoice?.receipt_info?.length !== 0 && <Text style={[printstyles.titleEng]}>Payment Details:</Text>}
            {invoice?.receipt_info?.slice(0, 2)?.map((receiptInfo) => {
              var totatRec = parseFloat(receiptInfo?.advance_amount || 0) + parseFloat(receiptInfo?.paid_amount || 0);

              return (
                <>
                  <View style={{ marginTop: 5 }}>
                    <Text style={printstyles.titleEng1}>{`Receipt Number: ${receiptInfo?.receipt_number || '-'}`}</Text>

                    <Text style={[printstyles.subTitle]}>
                      {`${receiptInfo?.payment_method || ''}  ${`SAR: ${totatRec || '-'}  | `}  Ref. No. : ${
                        receiptInfo?.payment_transaction_id || '-'
                      }`}
                    </Text>
                    <Text style={[printstyles.subTitle]}>{`Created : ${receiptInfo?.created_by || '-'} | ${
                      receiptInfo?.create_date ? getDateFormate(new Date(receiptInfo?.create_date)) : '-'
                    }`}</Text>
                    {receiptInfo?.payment_method === 'Split Payment' && (
                      <Text style={[printstyles.subTitle]}>{`Mode 1:  ${receiptInfo?.split_payment_method_one || ''}`}</Text>
                    )}
                    {receiptInfo?.payment_method === 'Split Payment' && (
                      <Text style={[printstyles.subTitle]}>{`Mode 2:  ${receiptInfo?.split_payment_method_two || ''}`}</Text>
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
                    <Text style={printstyles.titleEng1}>{`Receipt Number: ${receiptInfo?.receipt_number || '-'}`}</Text>

                    <Text style={[printstyles.subTitle]}>
                      {`${receiptInfo?.payment_method || ''}  ${`SAR: ${totatRec || '-'}  | `}  Ref. No. : ${
                        receiptInfo?.payment_transaction_id || '-'
                      }`}
                    </Text>
                    <Text style={[printstyles.subTitle]}>{`Created : ${receiptInfo?.created_by || '-'} | ${
                      receiptInfo?.create_date ? getDateFormate(new Date(receiptInfo?.create_date)) : '-'
                    }`}</Text>
                    {receiptInfo?.payment_method === 'Split Payment' && (
                      <Text style={[printstyles.subTitle]}>{`Mode 1:  ${receiptInfo?.split_payment_method_one || ''}`}</Text>
                    )}
                    {receiptInfo?.payment_method === 'Split Payment' && (
                      <Text style={[printstyles.subTitle]}>{`Mode 2:  ${receiptInfo?.split_payment_method_two || ''}`}</Text>
                    )}
                  </>
                </View>
              );
            })}
          </View>
        </View> */
}
