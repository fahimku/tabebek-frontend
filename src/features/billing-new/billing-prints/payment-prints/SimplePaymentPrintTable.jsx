import { View, Text } from '@react-pdf/renderer';
import { currencyFormate } from 'src/constants/helper';
import { fNumber } from 'src/utils/formatNumber';
import { printstyles } from 'src/assets/printStyles';

const SimplePaymentPrintTable = ({ invoice }) => {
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
              <View style={[printstyles?.tableCell_3, printstyles?.tableBorder]}>
                <Text style={printstyles?.subtitle2}>Code</Text>
                <Text style={printstyles?.titleArabic1}>الرمز</Text>
              </View>
              <View style={[printstyles?.tableCell_5, printstyles?.tableBorder]}>
                <Text style={printstyles?.subtitle2}>Desc.</Text>
                <Text style={printstyles?.titleArabic1}> الوصف</Text>
              </View>
              <View style={[printstyles?.tableCell_3, printstyles?.tableBorder]}>
                <Text style={printstyles?.subtitle2}>Qty</Text>
                <Text style={printstyles?.titleArabic1}>العدد</Text>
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
                    <Text
                      style={printstyles?.titleArabic1}
                    >{`INV - ${item?.invoice_information?.invoice_number}`}</Text>
                  </View>
                  <View style={[printstyles?.tableCell_3, printstyles?.tableBorder]}>
                    <Text style={printstyles?.titleArabic1}>{item?.code}</Text>
                  </View>
                  <View style={[printstyles?.tableCell_5, printstyles?.tableBorder]}>
                    <Text style={printstyles?.titleArabic1}>{item?.service_description_english}</Text>
                  </View>
                  <View style={[printstyles?.tableCell_3, printstyles?.tableBorder]}>
                    <Text style={printstyles?.titleArabic1}>{item?.quantity}</Text>
                  </View>
                  <View style={[printstyles?.tableCell_3, printstyles?.alignCenter, printstyles?.tableBorder]}>
                    <Text style={printstyles?.titleArabic1}>{fNumber(item?.cash_invoice_information?.net_amount)}</Text>
                  </View>
                  <View style={[printstyles?.tableCell_3, printstyles?.alignCenter, printstyles?.tableBorder]}>
                    <Text style={printstyles?.titleArabic1}>
                      {fNumber(item?.cash_invoice_information?.pending_amount)}
                    </Text>
                  </View>
                  <View style={[printstyles?.tableCell_3, printstyles?.alignCenter, printstyles?.tableBorder]}>
                    <Text style={printstyles?.titleArabic1}>
                      {fNumber(item?.cash_invoice_information?.credit_applied + item?.paid_amount)}
                    </Text>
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
                Total Paid Amount / <Text style={printstyles?.titleArabic1}>المبلغ الإجمالي المدفوع</Text>
              </Text>
            </View>
            <View style={[printstyles?.tableCell_1, printstyles?.alignRight, printstyles?.lowerTitle]}>
              <Text style={printstyles?.titleArabic1}>{currencyFormate(invoice?.receipt_amount) || 0}</Text>
            </View>
          </View>

          <View style={[printstyles?.tableRow1, printstyles?.noBorder]}>
            <View style={printstyles?.tableCell_3} />
            <View style={printstyles?.tableCell_5}>
              <Text style={[printstyles?.lowerTitle]}>
                Total Use Credit / <Text style={printstyles?.titleArabic1}>إجمالي الرصيد المستخدم </Text>
              </Text>
            </View>
            <View style={[printstyles?.tableCell_1, printstyles?.alignRight, printstyles?.lowerTitle]}>
              <Text style={printstyles?.titleArabic1}>{currencyFormate(invoice?.allocated_amount) || 0}</Text>
            </View>
          </View>

          <View style={[printstyles?.tableRow1, printstyles?.noBorder]}>
            <View style={printstyles?.tableCell_3} />
            <View style={printstyles?.tableCell_5}>
              <Text style={[printstyles?.lowerTitle]}>
                Net Receipt / <Text style={printstyles?.titleArabic1}>المبلغ المستلم</Text>
              </Text>
            </View>
            <View style={[printstyles?.tableCell_1, printstyles?.alignRight, printstyles?.lowerTitle]}>
              <Text style={printstyles?.titleArabic1}>
                {currencyFormate(invoice?.receipt_amount + invoice?.allocated_amount) || 0}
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
