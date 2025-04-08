import { View, Text } from '@react-pdf/renderer';
import { currencyFormate } from 'src/constants/helper';
import { fNumber } from 'src/utils/formatNumber';
import { printstyles } from 'src/assets/printStyles';

const SimplePaymentPrintTable = ({ invoice }) => {
  console.log('simple');
  // var invArr =
  //   invoice?.receipt_invoice && invoice?.receipt_status === 'Draft' && invoice?.section === 'Invoice'
  //     ? [invoice?.receipt_invoice]
  //     : invoice?.receipt_invoice;

  // console.log({ invoice });

  return (
    <>
      {invoice?.receipt_invoice?.length > 0 && (
        <View style={printstyles?.table}>
          <View style={printstyles?.tableHeader}>
            <View style={printstyles?.tableRow}>
              <View style={[printstyles?.tableCell_3, printstyles?.tableBorder]}>
                <Text style={printstyles?.subtitle2}>No.</Text>
                <Text style={printstyles?.titleArabic1}>رقم الفاتورة</Text>
              </View>
              <View style={[printstyles?.tableCell_3, printstyles?.alignCenter, printstyles?.tableBorder]}>
                <Text style={printstyles?.subtitle2}>Grand Total (Amt)</Text>
                <Text style={printstyles?.titleArabic1}> صافي المبلغ </Text>
              </View>
              <View style={[printstyles?.tableCell_3, printstyles?.alignCenter, printstyles?.tableBorder]}>
                <Text style={printstyles?.subtitle2}>Outstanding (Amt)</Text>
                <Text style={printstyles?.titleArabic1}> المتبقي </Text>
              </View>
              <View style={[printstyles?.tableCell_3, printstyles?.alignCenter, printstyles?.tableBorder]}>
                <Text style={printstyles?.subtitle2}>Allocated (Amt)</Text>
                <Text style={printstyles?.titleArabic1}> المجموع</Text>
              </View>
            </View>
          </View>

          <View style={printstyles?.tableBody}>
            {invoice?.receipt_invoice?.map((item) => {
              return (
                <View style={printstyles?.tableRow} key={item.id}>
                  <View style={[printstyles?.tableCell_3, printstyles?.tableBorder]}>
                    <Text style={printstyles?.titleArabic1}>{`${item?.invoice_information?.invoice_number}`}</Text>
                  </View>
                  <View style={[printstyles?.tableCell_3, printstyles?.alignCenter, printstyles?.tableBorder]}>
                    <Text style={printstyles?.titleArabic1}>{fNumber(item?.net_amount)}</Text>
                  </View>
                  <View style={[printstyles?.tableCell_3, printstyles?.alignCenter, printstyles?.tableBorder]}>
                    <Text style={printstyles?.titleArabic1}>{fNumber(item?.pending_amount)}</Text>
                  </View>
                  <View style={[printstyles?.tableCell_3, printstyles?.alignCenter, printstyles?.tableBorder]}>
                    <Text style={printstyles?.titleArabic1}>{fNumber(item?.paid_amount)}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      )}
      <View style={[printstyles?.tableRow1, printstyles?.noBorder]}>
        <View style={printstyles?.tableCell_1}></View>
        <View style={printstyles?.tableCell_5}>
          <View style={[printstyles?.tableRow1, printstyles?.noBorder]}>
            <View style={printstyles?.tableCell_3} />
            <View style={printstyles?.tableCell_5}>
              <Text style={[printstyles?.lowerTitle]}>
                Total Allocated Amount / <Text style={printstyles?.titleArabic1}>المبلغ الإجمالي المدفوع</Text>
              </Text>
            </View>
            <View style={[printstyles?.tableCell_1, printstyles?.alignRight, printstyles?.lowerTitle]}>
              <Text style={printstyles?.titleArabic1}>
                {currencyFormate(invoice?.paymentFooterCalc?.allowcated_amt) || 0}
              </Text>
            </View>
          </View>

          <View style={[printstyles?.tableRow1, printstyles?.noBorder]}>
            <View style={printstyles?.tableCell_3} />
            <View style={printstyles?.tableCell_5}>
              <Text style={[printstyles?.lowerTitle]}>
                Total Unallocated Amount / <Text style={printstyles?.titleArabic1}>إجمالي الرصيد المستخدم </Text>
              </Text>
            </View>
            <View style={[printstyles?.tableCell_1, printstyles?.alignRight, printstyles?.lowerTitle]}>
              <Text style={printstyles?.titleArabic1}>
                {currencyFormate(invoice?.paymentFooterCalc?.unAllowcated_amt) || 0}
              </Text>
            </View>
          </View>

          <View style={[printstyles?.tableRow1, printstyles?.noBorder]}>
            <View style={printstyles?.tableCell_3} />
            <View style={printstyles?.tableCell_5}>
              <Text style={[printstyles?.lowerTitle]}>
                Difference / <Text style={printstyles?.titleArabic1}>إجمالي الرصيد المستخدم </Text>
              </Text>
            </View>
            <View style={[printstyles?.tableCell_1, printstyles?.alignRight, printstyles?.lowerTitle]}>
              <Text style={printstyles?.titleArabic1}>
                {currencyFormate(invoice?.paymentFooterCalc?.diff_amt) || 0}
              </Text>
            </View>
          </View>

          {invoice?.payment_method?.map((modeItem) => {
            return (
              <>
                <View style={[printstyles?.tableRow1, printstyles?.noBorder]}>
                  <View style={printstyles?.tableCell_3} />
                  <View style={printstyles?.tableCell_5}>
                    <Text style={[printstyles?.lowerTitle]}>
                      Payment Mode / <Text style={printstyles?.titleArabic1}>طريقة الدفع</Text>
                    </Text>
                  </View>
                  <View style={[printstyles?.tableCell_1, printstyles?.alignRight, printstyles?.lowerTitle]}>
                    <Text style={printstyles?.titleArabic1}>{modeItem?.payment_method || '-'}</Text>
                  </View>
                </View>
                <View style={[printstyles?.tableRow1, printstyles?.noBorder]}>
                  <View style={printstyles?.tableCell_3} />
                  <View style={printstyles?.tableCell_5}>
                    <Text style={[printstyles?.lowerTitle]}>
                      Amount / <Text style={printstyles?.titleArabic1}>الإجمالي</Text>
                    </Text>
                  </View>
                  <View style={[printstyles?.tableCell_1, printstyles?.alignRight, printstyles?.lowerTitle]}>
                    <Text style={printstyles?.titleArabic1}>{modeItem?.amount || '-'}</Text>
                  </View>
                </View>
                <View style={[printstyles?.tableRow1, printstyles?.noBorder]}>
                  <View style={printstyles?.tableCell_3} />
                  <View style={printstyles?.tableCell_5}>
                    <Text style={[printstyles?.lowerTitle]}>
                      Reference ID / <Text style={printstyles?.titleArabic1}> الرقم المرجعي</Text>
                    </Text>
                  </View>
                  <View style={[printstyles?.tableCell_1, printstyles?.alignRight, printstyles?.lowerTitle]}>
                    <Text style={printstyles?.titleArabic1}>{modeItem?.payment_transaction_id || '-'}</Text>
                  </View>
                </View>
              </>
            );
          })}
        </View>
      </View>
    </>
  );
};

export default SimplePaymentPrintTable;
