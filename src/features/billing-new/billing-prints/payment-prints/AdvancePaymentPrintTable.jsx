import { View, Text } from '@react-pdf/renderer';
import { currencyFormate } from 'src/constants/helper';
import { fNumber } from 'src/utils/formatNumber';
import { printstyles } from 'src/assets/printStyles';

const AdvancePaymentPrintTable = ({ invoice }) => {
  console.log('advance');
  return (
    <>
      <View style={printstyles?.table}>
        <View style={printstyles?.tableHeader}>
          <View style={printstyles?.tableRow}>
            <View style={[printstyles?.tableCell_3, printstyles?.tableBorder]}>
              <Text style={printstyles?.subtitle2}>Service/Package Code</Text>
              <Text style={printstyles?.titleArabic1}>الخدمات </Text>
            </View>
            <View style={[printstyles?.tableCell_5, printstyles?.tableBorder]}>
              <Text style={printstyles?.subtitle2}>Desc.</Text>
              <Text style={printstyles?.titleArabic1}>الوصف</Text>
            </View>
            <View style={[printstyles?.tableCell_3, printstyles?.alignCenter, printstyles?.tableBorder]}>
              <Text style={printstyles?.subtitle2}>Net(Amt)</Text>
              <Text style={printstyles?.titleArabic1}> صافي المبلغ </Text>
            </View>
          </View>
        </View>

        <View style={printstyles?.tableBody}>
          {invoice?.advance_service?.map((item) => {
            var ServicePackageCode = '';
            var ServicePackageDesc = '';
            var ServicePackageNet = '';
            if (item?.service_information) {
              ServicePackageCode = item?.service_information?.service_code;
              ServicePackageDesc = item?.service_information?.service_description_english;
              ServicePackageNet = item?.service_information?.net_amount;
            } else {
              ServicePackageCode = item?.package_information?.package_code;
              ServicePackageDesc = item?.package_information?.package_description_english;
              ServicePackageNet = item?.package_information?.price;
            }
            return (
              <View style={printstyles?.tableRow} key={item.id}>
                <View style={[printstyles?.tableCell_3, printstyles?.tableBorder]}>
                  <Text style={printstyles?.titleArabic1}>{ServicePackageCode}</Text>
                </View>
                <View style={[printstyles?.tableCell_5, printstyles?.tableBorder]}>
                  <Text style={printstyles?.titleArabic1}>{ServicePackageDesc}</Text>
                </View>
                <View style={[printstyles?.tableCell_3, printstyles?.alignCenter, printstyles?.tableBorder]}>
                  <Text style={printstyles?.titleArabic1}>{fNumber(ServicePackageNet)}</Text>
                </View>
              </View>
            );
          })}
        </View>
      </View>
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

export default AdvancePaymentPrintTable;
