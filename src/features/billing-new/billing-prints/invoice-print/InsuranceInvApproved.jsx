import PropTypes from 'prop-types';
import { Page, View, Text, Image, Document } from '@react-pdf/renderer';
import { currencyFormate, getDateFormate, getToday } from 'src/constants/helper';
import { fNumber } from 'src/utils/formatNumber';
import { printstyles } from 'src/assets/printStyles';
import moment from 'moment';
// utils
import { paidStatus, dammamStamp, khobarStamp, jubailStamp, qatefStamp, ahsaaStamp, symbolSAR } from 'src/constants/images';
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

export default function InsuranceInvApproved({ invoice, printedName }) {

  const buInfo = JSON.parse(invoice?.invoice_information?.business_unit_info || null);
  const patientInfo = invoice?.patient_information;
  const cashInvInfo = invoice?.cash_invoice_information || null;
  var invDate = invoice?.create_date ? moment(invoice?.create_date).format('DD-MM-YYYY') : '-';

  return (
    <Document>
      <Page style={printstyles.page}>
        <View style={[printstyles.gridContainer, printstyles.mb40]}>
          <View style={{ alignItems: 'flex-start', flexDirection: 'column' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }} >

              <Text style={[printstyles.headEng, { lineHeight: 1.2 }]}>Simplified Tax Invoice</Text>
              {/* {invoice?.invoice_status && (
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
              )} */}
            </View>
            <Text style={printstyles.headArabic}>فاتورة ضريبية مبسطة</Text>
          </View>
          {invoice?.business_unit_image && (
            <Image source={invoice?.business_unit_image} style={{ height: 60 }} alt="business unit image" />
          )}
        </View>
        <View style={[printstyles.gridContainer, { marginTop: -30 }]}>
          <View style={printstyles.col3}>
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
                Invoice No. / <Text style={printstyles.titleArabic1}>رقم الفاتورة</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${invoice?.invoice_number || '-'}`}</Text>
            </View>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Draft Date / <Text style={printstyles.titleArabic1}>تاريخ المسودة</Text>
              </Text>

              <Text style={printstyles.titleArabic1}>
                {getDateFormate(new Date(invoice?.create_date || getToday())) || '-'}
              </Text>
            </View>
          </View>

          <View style={printstyles.col3}>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Date / <Text style={printstyles.titleArabic1}>تاريخ</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{invDate || '-'}</Text>
            </View>
            <View style={printstyles.mtb3}>
              <Text style={printstyles.titleEng1}>
                Created by: / <Text style={printstyles.titleArabic1}>أنشأه</Text>
              </Text>
              <Text style={printstyles.titleArabic1}>{`${invoice?.invoice_information?.created_by || '-'}`}</Text>
            </View>
          </View>

          <View style={printstyles.col3}>
            <Text style={printstyles.titleEng}>{buInfo?.name || ''}</Text>
            <Text style={printstyles.titleArabic1}>{`${buInfo?.address || '-'}`}</Text>
            <Text style={printstyles.titleEng1}>Vat Registration No.</Text>
            <Text style={printstyles.titleArabic1}>رقم تسجيل ضريبة القيمة المضافة</Text>
            <Text style={printstyles.titleArabic1}>{`${buInfo?.tax_number || '-'}`}</Text>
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
                  <Text style={printstyles.titleArabic1}>{`SER - ${item?.code || ''}`}</Text>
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
          <View style={printstyles.tableCell_4}>
            <Image source={invoice?.insurance_barcode} style={{ height: 100 }} />
          </View>
          <View style={printstyles.tableCell_3}>
            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Patient share with VAT / <Text style={printstyles.titleArabic1}>المبلغ الإجمالي</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: "flex-end" }}>
                  <Image
                    src={symbolSAR}
                    style={{ marginRight: 3, width: "8px", height: "8px" }} // Adjust pixel value as needed
                  />
                  <Text style={printstyles.titleArabic1}>{fNumber(cashInvInfo?.co_insurance_with_vat || 0) || 0}
                  </Text>
                </View>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Citizen VAT Exemption / <Text style={printstyles.titleArabic1}>الخصم</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: "flex-end" }}>
                  <Image
                    src={symbolSAR}
                    style={{ marginRight: 3, width: "8px", height: "8px" }} // Adjust pixel value as needed
                  />
                  <Text style={printstyles.titleArabic1}>{fNumber(cashInvInfo?.citizen_vat_exemption || 0) || 0}
                  </Text>
                </View>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Net Amount / <Text style={printstyles.titleArabic1}> قبل ض ق م</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: "flex-end" }}>
                  <Image
                    src={symbolSAR}
                    style={{ marginRight: 3, width: "8px", height: "8px" }} // Adjust pixel value as needed
                  />
                  <Text style={printstyles.titleArabic1}>{fNumber(cashInvInfo?.net_amount || 0) || 0}
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <View style={printstyles.tableCell_3}>
            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Gross Amount / <Text style={printstyles.titleArabic1}>المبلغ الإجمالي</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: "flex-end" }}>
                  <Image
                    src={symbolSAR}
                    style={{ marginRight: 3, width: "8px", height: "8px" }} // Adjust pixel value as needed
                  />
                  <Text style={printstyles.titleArabic1}>{fNumber(invoice?.gross_amount || 0) || 0}
                  </Text>
                </View>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Discount Amount / <Text style={printstyles.titleArabic1}>الخصم</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: "flex-end" }}>
                  <Image
                    src={symbolSAR}
                    style={{ marginRight: 3, width: "8px", height: "8px" }} // Adjust pixel value as needed
                  />
                  <Text style={printstyles.titleArabic1}>{fNumber(invoice?.discount_amount || 0) || 0}
                  </Text>
                </View>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Total Before Vat / <Text style={printstyles.titleArabic1}> قبل ض ق م</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: "flex-end" }}>
                  <Image
                    src={symbolSAR}
                    style={{ marginRight: 3, width: "8px", height: "8px" }} // Adjust pixel value as needed
                  />
                  <Text style={printstyles.titleArabic1}>{fNumber(invoice?.net_before_vat || 0) || 0}
                  </Text>
                </View>
              </View>
            </View>

            <View style={[printstyles.tableRow1, printstyles.noBorder]}>
              <View style={printstyles.tableCell_7} />
              <View style={printstyles.tableCell_5}>
                <Text style={[printstyles.lowerTitle]}>
                  Total VAT / <Text style={printstyles.titleArabic1}>ض ق م</Text>
                </Text>
              </View>
              <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: "flex-end" }}>
                  <Image
                    src={symbolSAR}
                    style={{ marginRight: 3, width: "8px", height: "8px" }} // Adjust pixel value as needed
                  />
                  <Text style={printstyles.titleArabic1}>{fNumber(invoice?.tax || 0) || 0}
                  </Text>
                </View>
              </View>
            </View>
            {invoice?.payment_method?.length > 0 &&
              invoice?.payment_method?.map((modeItem) => {
                return (
                  <>
                    <View style={[printstyles.tableRow1, printstyles.noBorder]}>
                      <View style={printstyles.tableCell_7} />
                      <View style={printstyles.tableCell_5}>
                        <Text style={[printstyles.lowerTitle]}>
                          Payment Mode / <Text style={printstyles.titleArabic1}>طريقه الدفع أ ولا</Text>
                        </Text>
                      </View>
                      <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                        <Text style={printstyles.titleArabic1}>{modeItem?.payment_method || '-'}</Text>
                      </View>
                    </View>
                    <View style={[printstyles.tableRow1, printstyles.noBorder]}>
                      <View style={printstyles.tableCell_7} />
                      <View style={printstyles.tableCell_5}>
                        <Text style={[printstyles.lowerTitle]}>
                          Amount / <Text style={printstyles.titleArabic1}>طريقه الدفع المبلغ</Text>
                        </Text>
                      </View>
                      <View style={[printstyles.tableCell_4, printstyles.alignRight, printstyles.lowerTitle]}>
                        <Text style={printstyles.titleArabic1}>{modeItem?.amount || '-'}</Text>
                      </View>
                    </View>
                    <View style={[printstyles.tableRow1, printstyles.noBorder]}>
                      <View style={printstyles.tableCell_7} />
                      <View style={printstyles.tableCell_5}>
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
              })}
          </View>
        </View>

        {invoice?.paid_status === 'Paid' && (
          <View style={printstyles.paidStyle}>
            <View style={printstyles.StatusWrapper}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', width: '100%' }}>
                <Text>
                  <Image source={paidStatus} style={{ height: 150, width: 150 }} />
                </Text>
              </View>
            </View>
          </View>
        )}

        {invoice?.business_unit_information?.stamp && (
          <View style={printstyles.stampStyle}>
            <Image source={invoice?.business_unit_information?.stamp} style={{ height: 100, width: 100 }} />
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
          render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
          fixed
        />
      </Page>
    </Document>
  );
}

// insurance and credit remove

InsuranceInvApproved.propTypes = {
  invoice: PropTypes.object.isRequired,
};
