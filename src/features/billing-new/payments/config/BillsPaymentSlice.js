import { createSlice, current } from '@reduxjs/toolkit';
import Decimal from 'decimal.js';
import { toast } from 'react-toastify';

// Helpers
const calculateChargesAmount = (mode, value) => {
  const amount = Number(value || 0);
  if (mode?.charges_type === '%') {
    var amt = (Number(mode?.apply_charges || 0) / 100) * amount;
    return Number(amt.toFixed(6));
  }
  if (mode?.charges_type === 'AMT') {
    return Number(mode?.apply_charges || 0);
  }
  return 0;
};

const BillsPaymentSlice = createSlice({
  name: 'billspayment',
  initialState: {
    soPaymentStatus: false,
    singleSOPaymentObj: null,
    branchPaymentModesList: [],
    paymentChartAccountsList: [],
    paymentChildChartAccountsList: [],
    splitPaymentJson: [
      {
        mode_of_payment: null,
        amount: 0,
        trans_id: '',
      },
    ],
    SOPaymentModeJson: [],
    paymentCustomerList: [],
    paymentPatientList: [],
    paymentPendingInvoiceList: [],
    singlePaymentObj: null,
    advancePaymentList: [],
    advanceGrandTotal: 0,
    paymentFooterCalc: {
      allowcated_amt: 0,
      unAllowcated_amt: 0,
      diff_amt: 0,
    },
    refundPaymentsList: [],
    draftRefundSinglePayment: null,
    patientAdvncPaymentList: [],
    checkedIdsArr: [],
    paymentLoading: false,
    paymentGEList: [],
    paymentAccLsit: [],
  },
  reducers: {
    handlePaymentGE: (state, { payload }) => {
      if (payload?.check === 'Acc') {
        var arr = [...state.paymentGEList];
        arr[payload?.index].account_id = payload?.newValue;
      } else if (payload?.name === 'mode_of_payment') {
        // Step 1: Add accounts acc. to mode of payment
        var modeArr = [...state.SOPaymentModeJson];
        const glList = [];
        let cumulativeDebit = 0;
        var totalDebit = 0;
        var totalCredit = 0;
        modeArr?.forEach((item, index) => {
          if (item?.mode_of_payment) {
            let modeAmt = Number(item?.amount || 0);
            const acc1 = state.paymentAccLsit?.find((acc) => acc?.id === item?.mode_of_payment?.account_id);
            cumulativeDebit += modeAmt;
            let newObj = {
              id: '',
              ref_index: index,
              account_id: acc1,
              debit: modeAmt,
              credit: 0,
              balance: cumulativeDebit,
              reference_id: item?.mode_of_payment?.id,
            };
            totalDebit += modeAmt;
            glList.push(newObj);

            const chargeAccount = state.paymentAccLsit?.find(
              (acc) => acc?.id === item?.mode_of_payment?.charge_account_id
            );
            if (chargeAccount) {
              const creditChargeAcc = state.paymentAccLsit?.find(
                (acc) => acc?.id === item?.mode_of_payment?.account_id
              );
              const deductAmt = calculateChargesAmount(item?.mode_of_payment, modeAmt);
              var newBalance = Number(cumulativeDebit || 0) + deductAmt;
              if (deductAmt <= 0) return;

              const mainAccObj = {
                id: '',
                ref_index: index,
                account_id: chargeAccount,
                debit: deductAmt,
                credit: 0,
                balance: newBalance,
                reference_id: item?.mode_of_payment?.id,
              };
              const creditEntryAccObj = {
                id: '',
                ref_index: index,
                account_id: creditChargeAcc,
                debit: 0,
                credit: deductAmt,
                balance: newBalance - deductAmt,
                reference_id: item?.mode_of_payment?.id,
              };
              totalDebit += deductAmt;
              totalCredit += deductAmt;
              glList.push(mainAccObj, creditEntryAccObj);
              const vatAccount = state.paymentAccLsit?.find((acc) => acc?.id === item?.mode_of_payment?.tax_account_id);
              if (vatAccount) {
                const creditVatAcc = state.paymentAccLsit?.find((acc) => acc?.id === item?.mode_of_payment?.account_id);
                var vatpercent = Number(item?.mode_of_payment?.tax_information?.precentage || 0);
                var deductedVat = (deductAmt / 100) * vatpercent;
                var newBalance = Number(cumulativeDebit || 0) + deductedVat;
                if (deductedVat <= 0) return;
                const vatAccObj = {
                  id: '',
                  ref_index: index,
                  account_id: vatAccount,
                  debit: deductedVat,
                  credit: 0,
                  balance: newBalance,
                  reference_id: item?.mode_of_payment?.id,
                };
                const creditVatAccObj = {
                  id: '',
                  ref_index: index,
                  account_id: creditVatAcc,
                  debit: 0,
                  credit: deductedVat,
                  balance: newBalance - deductedVat,
                  reference_id: item?.mode_of_payment?.id,
                };
                totalDebit += deductedVat;
                totalCredit += deductedVat;
                glList.push(vatAccObj, creditVatAccObj);
              }
            }
          }
        });

        // Step 2: Add final credit row for customer account
        var cstmrAccInfo =
          state.singleSOPaymentObj?.customer_information?.account_information ||
          state.singleSOPaymentObj?.cusotmers?.cash_customer_information?.account_information;
        const getCustomerAcc = cstmrAccInfo?.find((acc) => acc?.keyword === 'Default Receivable Account');
        const customerAccount = state.paymentAccLsit?.find(
          (acc) => acc?.id === getCustomerAcc?.account_information?.id
        );

        const customerCreditRow = {
          ref_index: 9999,
          account_id: customerAccount,
          debit: 0,
          credit: glList[glList?.length - 1]?.balance || 0,
          balance: 0,
        };
        totalCredit += glList[glList?.length - 1]?.balance || 0;

        const totalRow = {
          ref_index: '',
          account_id: { value: 'Total' },
          debit: totalDebit || 0,
          credit: totalCredit,
          balance: totalDebit - totalCredit || 0,
        };
        glList.push(customerCreditRow, totalRow);

        // Update the state
        state.paymentGEList = glList;
      } else if (payload?.name === 'receive_ledger') {
        var cstmrAccInfo = payload?.defaultAccList;
        // var unallocateAmt = state.paymentFooterCalc?.unAllowcated_amt || 0;
        // var allocateAmt = state.paymentFooterCalc?.allowcated_amt || 0;
        // Step 1: Add accounts acc. to mode of payment
        var modeArr = [...state.splitPaymentJson];
        const glList = [];
        let cumulativeDebit = 0;
        var totalDebit = 0;
        var totalCredit = 0;
        modeArr?.forEach((item, index) => {
          if (item?.mode_of_payment) {
            let modeAmt = Number(item?.amount || 0);
            const acc1 = state.paymentAccLsit?.find((acc) => acc?.id === item?.mode_of_payment?.account_id);
            cumulativeDebit += modeAmt;
            let newObj = {
              id: '',
              ref_index: index,
              account_id: acc1,
              debit: modeAmt,
              credit: 0,
              balance: cumulativeDebit,
              reference_id: item?.mode_of_payment?.id,
            };
            totalDebit += modeAmt;
            glList.push(newObj);

            const chargeAccount = state.paymentAccLsit?.find(
              (acc) => acc?.id === item?.mode_of_payment?.charge_account_id
            );
            if (chargeAccount) {
              const creditChargeAcc = state.paymentAccLsit?.find(
                (acc) => acc?.id === item?.mode_of_payment?.account_id
              );
              const deductAmt = calculateChargesAmount(item?.mode_of_payment, modeAmt);
              var newBalance = Number(cumulativeDebit || 0) + deductAmt;
              if (deductAmt <= 0) return;

              const mainAccObj = {
                id: '',
                ref_index: index,
                account_id: chargeAccount,
                debit: deductAmt,
                credit: 0,
                balance: newBalance,
                reference_id: item?.mode_of_payment?.id,
              };
              const creditEntryAccObj = {
                id: '',
                ref_index: index,
                account_id: creditChargeAcc,
                debit: 0,
                credit: deductAmt,
                balance: newBalance - deductAmt,
                reference_id: item?.mode_of_payment?.id,
              };
              totalDebit += deductAmt;
              totalCredit += deductAmt;
              glList.push(mainAccObj, creditEntryAccObj);
              const vatAccount = state.paymentAccLsit?.find((acc) => acc?.id === item?.mode_of_payment?.tax_account_id);
              if (vatAccount) {
                const creditVatAcc = state.paymentAccLsit?.find((acc) => acc?.id === item?.mode_of_payment?.account_id);
                var vatpercent = Number(item?.mode_of_payment?.tax_information?.precentage || 0);
                var deductedVat = (deductAmt / 100) * vatpercent;
                deductedVat = Number(deductedVat.toFixed(6));
                var newBalance = Number(cumulativeDebit || 0) + deductedVat;
                if (deductedVat <= 0) return;
                const vatAccObj = {
                  id: '',
                  ref_index: index,
                  account_id: vatAccount,
                  debit: deductedVat,
                  credit: 0,
                  balance: newBalance,
                  reference_id: item?.mode_of_payment?.id,
                };
                const creditVatAccObj = {
                  id: '',
                  ref_index: index,
                  account_id: creditVatAcc,
                  debit: 0,
                  credit: deductedVat,
                  balance: newBalance - deductedVat,
                  reference_id: item?.mode_of_payment?.id,
                };
                totalDebit += deductedVat;
                totalCredit += deductedVat;
                glList.push(vatAccObj, creditVatAccObj);
              }
            }
          }
        });

        // if (unallocateAmt > 0) {
        //   // Step 2: Add debit row for customer advance account
        //   const customerAdvanceAcc = cstmrAccInfo?.find((acc) => acc?.keyword === 'Default Advance Account');
        //   const selectedAdvanceAccount = state.paymentAccLsit?.find(
        //     (acc) => acc?.id === customerAdvanceAcc?.account_information?.id
        //   );

        //   const customerAdvanceDebitRow = {
        //     ref_index: 9999,
        //     account_id: selectedAdvanceAccount,
        //     debit: 0,
        //     credit: unallocateAmt || 0,
        //     balance: allocateAmt,
        //   };
        //   glList.push(customerAdvanceDebitRow);
        // }

        // Step 3: Add final credit row for customer account
        const getCustomerAcc = cstmrAccInfo?.find((acc) => acc?.keyword === 'Default Receivable Account');
        const customerAccount = state.paymentAccLsit?.find(
          (acc) => acc?.id === getCustomerAcc?.account_information?.id
        );

        const customerCreditRow = {
          ref_index: 9999,
          account_id: customerAccount,
          debit: 0,
          credit: glList[glList?.length - 1]?.balance || 0,
          balance: 0,
        };
        totalCredit += glList[glList?.length - 1]?.balance || 0;

        const totalRow = {
          ref_index: '',
          account_id: { value: 'Total' },
          debit: totalDebit || 0,
          credit: totalCredit,
          balance: totalDebit - totalCredit || 0,
        };
        glList.push(customerCreditRow, totalRow);

        // Update the state
        state.paymentGEList = glList;
      } else if (payload?.name === 'pay_ledger') {
        var cstmrAccInfo = payload?.defaultAccList;
        // Step 1: Add accounts acc. to mode of payment
        var modeArr = [...state.splitPaymentJson];
        const glList = [];
        let cumulativeDebit = 0;
        var totalDebit = 0;
        var totalCredit = 0;
        modeArr?.forEach((item, index) => {
          if (item?.mode_of_payment) {
            let modeAmt = Number(item?.amount || 0);
            const acc1 = state.paymentAccLsit?.find((acc) => acc?.id === item?.mode_of_payment?.account_id);
            cumulativeDebit += modeAmt;
            let newObj = {
              id: '',
              ref_index: index,
              account_id: acc1,
              debit: 0,
              credit: modeAmt,
              balance: cumulativeDebit,
              reference_id: item?.mode_of_payment?.id,
            };
            totalCredit += modeAmt;
            glList.push(newObj);

            // const chargeAccount = state.paymentAccLsit?.find(
            //   (acc) => acc?.id === item?.mode_of_payment?.charge_account_id
            // );
            // if (chargeAccount) {
            //   const creditChargeAcc = state.paymentAccLsit?.find(
            //     (acc) => acc?.id === item?.mode_of_payment?.account_id
            //   );
            //   const deductAmt = calculateChargesAmount(item?.mode_of_payment, modeAmt);
            //   var newBalance = Number(cumulativeDebit || 0) + deductAmt;

            //   const mainAccObj = {
            //     id: '',
            //     ref_index: index,
            //     account_id: chargeAccount,
            //     debit: deductAmt,
            //     credit: 0,
            //     balance: newBalance,
            //     reference_id: item?.mode_of_payment?.id,
            //   };
            //   const creditEntryAccObj = {
            //     id: '',
            //     ref_index: index,
            //     account_id: creditChargeAcc,
            //     debit: 0,
            //     credit: deductAmt,
            //     balance: newBalance - deductAmt,
            //     reference_id: item?.mode_of_payment?.id,
            //   };
            //   totalDebit += deductAmt;
            //   totalCredit += deductAmt;
            //   glList.push(mainAccObj, creditEntryAccObj);
            //   const vatAccount = state.paymentAccLsit?.find((acc) => acc?.id === item?.mode_of_payment?.tax_account_id);
            //   if (vatAccount) {
            //     const creditVatAcc = state.paymentAccLsit?.find((acc) => acc?.id === item?.mode_of_payment?.account_id);
            //     var vatpercent = Number(item?.mode_of_payment?.tax_information?.precentage || 0);
            //     var deductedVat = (deductAmt / 100) * vatpercent;
            //     deductedVat = Number(deductedVat.toFixed(6));
            //     var newBalance = Number(cumulativeDebit || 0) + deductedVat;
            //     const vatAccObj = {
            //       id: '',
            //       ref_index: index,
            //       account_id: vatAccount,
            //       debit: deductedVat,
            //       credit: 0,
            //       balance: newBalance,
            //       reference_id: item?.mode_of_payment?.id,
            //     };
            //     const creditVatAccObj = {
            //       id: '',
            //       ref_index: index,
            //       account_id: creditVatAcc,
            //       debit: 0,
            //       credit: deductedVat,
            //       balance: newBalance - deductedVat,
            //       reference_id: item?.mode_of_payment?.id,
            //     };
            //     totalDebit += deductedVat;
            //     totalCredit += deductedVat;
            //     glList.push(vatAccObj, creditVatAccObj);
            //   }
            // }
          }
        });

        // Step 3: Add final credit row for customer account
        const getCustomerAcc = cstmrAccInfo?.find((acc) => acc?.keyword === 'Default Receivable Account');
        const customerAccount = state.paymentAccLsit?.find(
          (acc) => acc?.id === getCustomerAcc?.account_information?.id
        );

        const customerCreditRow = {
          ref_index: 9999,
          account_id: customerAccount,
          debit: glList[glList?.length - 1]?.balance || 0,
          credit: 0,
          balance: 0,
        };
        totalDebit += glList[glList?.length - 1]?.balance || 0;

        const totalRow = {
          ref_index: '',
          account_id: { value: 'Total' },
          debit: totalDebit || 0,
          credit: totalCredit,
          balance: totalDebit - totalCredit || 0,
        };
        glList.push(customerCreditRow, totalRow);

        // Update the state
        state.paymentGEList = glList;
      } else if (payload?.name === 'payment_on_inv_ledger') {
        var cstmrAccInfo = payload?.defaultAccList;
        // var unallocateAmt = state.paymentFooterCalc?.unAllowcated_amt || 0;
        // var allocateAmt = state.paymentFooterCalc?.allowcated_amt || 0;
        // Step 1: Add accounts acc. to mode of payment
        var modeArr = [...state.splitPaymentJson];
        console.log({ modeArr: current(state.splitPaymentJson) });
        const glList = [];
        let cumulativeDebit = 0;
        var totalDebit = 0;
        var totalCredit = 0;
        modeArr?.forEach((item, index) => {
          if (item?.mode_of_payment) {
            let modeAmt = Number(item?.amount || 0);
            const acc1 = state.paymentAccLsit?.find((acc) => acc?.id === item?.mode_of_payment?.account_id);
            cumulativeDebit += modeAmt;
            let newObj = {
              id: '',
              ref_index: index,
              account_id: acc1,
              debit: modeAmt,
              credit: 0,
              balance: cumulativeDebit,
              reference_id: item?.mode_of_payment?.id,
            };
            totalDebit += modeAmt;
            glList.push(newObj);

            const chargeAccount = state.paymentAccLsit?.find(
              (acc) => acc?.id === item?.mode_of_payment?.charge_account_id
            );
            if (chargeAccount) {
              const creditChargeAcc = state.paymentAccLsit?.find(
                (acc) => acc?.id === item?.mode_of_payment?.account_id
              );
              const deductAmt = calculateChargesAmount(item?.mode_of_payment, modeAmt);
              var newBalance = Number(cumulativeDebit || 0) + deductAmt;
              if (deductAmt <= 0) return;

              const mainAccObj = {
                id: '',
                ref_index: index,
                account_id: chargeAccount,
                debit: deductAmt,
                credit: 0,
                balance: newBalance,
                reference_id: item?.mode_of_payment?.id,
              };
              const creditEntryAccObj = {
                id: '',
                ref_index: index,
                account_id: creditChargeAcc,
                debit: 0,
                credit: deductAmt,
                balance: newBalance - deductAmt,
                reference_id: item?.mode_of_payment?.id,
              };
              totalDebit += deductAmt;
              totalCredit += deductAmt;
              glList.push(mainAccObj, creditEntryAccObj);
              const vatAccount = state.paymentAccLsit?.find((acc) => acc?.id === item?.mode_of_payment?.tax_account_id);
              if (vatAccount) {
                const creditVatAcc = state.paymentAccLsit?.find((acc) => acc?.id === item?.mode_of_payment?.account_id);
                var vatpercent = Number(item?.mode_of_payment?.tax_information?.precentage || 0);
                var deductedVat = (deductAmt / 100) * vatpercent;
                deductedVat = Number(deductedVat.toFixed(6));
                var newBalance = Number(cumulativeDebit || 0) + deductedVat;
                if (deductedVat <= 0) return;
                const vatAccObj = {
                  id: '',
                  ref_index: index,
                  account_id: vatAccount,
                  debit: deductedVat,
                  credit: 0,
                  balance: newBalance,
                  reference_id: item?.mode_of_payment?.id,
                };
                const creditVatAccObj = {
                  id: '',
                  ref_index: index,
                  account_id: creditVatAcc,
                  debit: 0,
                  credit: deductedVat,
                  balance: newBalance - deductedVat,
                  reference_id: item?.mode_of_payment?.id,
                };
                totalDebit += deductedVat;
                totalCredit += deductedVat;
                glList.push(vatAccObj, creditVatAccObj);
              }
            }
          }
        });

        // Step 2: Add final credit row for customer account
        const getCustomerAcc = cstmrAccInfo?.find((acc) => acc?.keyword === 'Default Receivable Account');
        const customerAccount = state.paymentAccLsit?.find(
          (acc) => acc?.id === getCustomerAcc?.account_information?.id
        );

        const customerCreditRow = {
          ref_index: 9999,
          account_id: customerAccount,
          debit: 0,
          credit: glList[glList?.length - 1]?.balance || 0,
          balance: 0,
        };
        totalCredit += glList[glList?.length - 1]?.balance || 0;

        const totalRow = {
          ref_index: '',
          account_id: { value: 'Total' },
          debit: totalDebit || 0,
          credit: totalCredit,
          balance: totalDebit - totalCredit || 0,
        };
        glList.push(customerCreditRow, totalRow);

        // Update the state
        state.paymentGEList = glList;
      } else if (payload?.check === 'list') {
        state.paymentGEList = payload?.listArr;
      }
    },
    emptyPaymentLogs: (state, { payload }) => {
      state.singleSOPaymentObj.receipt_log = [];
    },
    setPaymentLoading: (state, { payload }) => {
      state.paymentLoading = payload;
    },
    handleSOPaymentStatus: (state, { payload }) => {
      state.soPaymentStatus = payload;
    },
    handleCheckedIdsArr: (state, { payload }) => {
      state.checkedIdsArr = payload;
    },
    handleSplitPaymentMode: (state, { payload }) => {
      const arr = [...state.splitPaymentJson];
      if (payload.check === 'add') {
        arr.push({
          mode_of_payment: '',
          amount: 0,
          trans_id: '',
        });
        state.splitPaymentJson = arr;
      } else if (payload.check === 'update') {
        if (arr?.length > 0) arr[payload.index][payload.name] = payload.newValue;
        state.splitPaymentJson = arr;
      } else if (payload.check === 'list') {
        state.splitPaymentJson = payload?.newArr;
      } else if (payload.check === 'del') {
        const newArr = arr.filter((_, i) => i !== payload.index);
        state.splitPaymentJson = newArr;
      } else if (payload.check === 'empty') {
        state.splitPaymentJson = [
          {
            mode_of_payment: null,
            amount: 0,
            trans_id: '',
          },
        ];
      }
    },
    handleSOPaymentMode: (state, { payload }) => {
      const arr = [...state.SOPaymentModeJson];
      if (payload.check === 'add') {
        arr.push({
          mode_of_payment: '',
          amount: 0,
          trans_id: '',
        });
        state.SOPaymentModeJson = arr;
      } else if (payload.check === 'update') {
        if (arr?.length > 0) arr[payload.index][payload.name] = payload.newValue;
        state.SOPaymentModeJson = arr;
      } else if (payload.check === 'list') {
        state.SOPaymentModeJson = payload?.newArr;
      } else if (payload.check === 'del') {
        const newArr = arr.filter((_, i) => i !== payload.index);
        state.SOPaymentModeJson = newArr;
      } else if (payload.check === 'empty') {
        state.SOPaymentModeJson = [
          {
            mode_of_payment: null,
            amount: 0,
            trans_id: '',
          },
        ];
        state.paymentGEList = [];
      }
    },
    handleAdvancePayment: (state, { payload }) => {
      var arr = [...state.advancePaymentList];
      if (payload?.check === 'allowAmt') {
        arr[payload.index].allocate_amount = payload.newValue;
        state.advancePaymentList = arr;
      } else if (payload?.check === 'advanceTotal') {
        var x = 0;
        arr.forEach((i) => {
          x += parseFloat(i?.allocate_amount);
        });
        state.advanceGrandTotal = x;
      } else if (payload?.check === 'list') {
        state.advancePaymentList = payload.newList;
      } else {
        state.advancePaymentList = [];
      }
    },
    handlePaymentInv: (state, { payload }) => {
      if (payload?.check === 'paymentInvCalc') {
        var arr = [...state.paymentPendingInvoiceList];
        var rAmt = parseFloat(payload.receiptAmt);
        var aAmt = parseFloat(state.advanceGrandTotal);
        var totalRecvAmt = rAmt + aAmt;
        var allowAmt = 0;
        var unallowAmt = 0;
        var diff = 0;

        if (arr?.length > 0) {
          arr?.map((item) => {
            // var isChecked = payload?.selectedIds?.includes(item?.brach_invoice_id);
            // console.log({ isChecked });
            // if (payload?.selectedIds?.length === 0) {
            //   item.paid_amount = 0;
            //   allowAmt = 0;
            //   unallowAmt = rAmt;
            // }
            // if (isChecked) {
            var y = parseFloat(item?.pending_amount);
            if (totalRecvAmt >= y) {
              item.paid_amount = y;
              allowAmt += y;
              unallowAmt = totalRecvAmt - y;
              totalRecvAmt = totalRecvAmt - y;
            } else {
              item.paid_amount = totalRecvAmt;
              allowAmt += totalRecvAmt;
              unallowAmt = 0;
              totalRecvAmt = 0;
            }
            // } else {
            //   item.paid_amount = 0;
            // }
          });
          state.paymentFooterCalc = {
            allowcated_amt: allowAmt,
            unAllowcated_amt: unallowAmt,
            diff_amt: diff,
          };
        } else {
          state.paymentFooterCalc = {
            allowcated_amt: 0,
            unAllowcated_amt: rAmt,
            diff_amt: 0,
          };
        }

        state.paymentPendingInvoiceList = arr;
      } else if (payload?.check === 'paymentInvDraftCalc') {
        var arr = [...state.paymentPendingInvoiceList];
        var rAmt = parseFloat(payload.receiptAmt);
        var aAmt = parseFloat(state.advanceGrandTotal);
        var totalRecvAmt = rAmt + aAmt;
        var allowAmt = 0;
        var unallowAmt = 0;
        var diff = 0;
        if (arr?.length > 0) {
          arr?.map((item) => {
            var y = parseFloat(item?.pending_amount);
            if (y < item?.paid_amount) {
              diff += item?.paid_amount - y;
            }
          });
          state.paymentFooterCalc = {
            allowcated_amt: state.paymentFooterCalc?.allowcated_amt,
            unAllowcated_amt: state.paymentFooterCalc?.unAllowcated_amt,
            diff_amt: diff,
          };
        } else {
          state.paymentFooterCalc = {
            allowcated_amt: 0,
            unAllowcated_amt: rAmt,
            diff_amt: 0,
          };
        }

        state.paymentPendingInvoiceList = arr;
      } else if (payload?.check === 'allocatedInput') {
        var arr = [...state.paymentPendingInvoiceList];
        arr[payload.index].paid_amount = payload.newValue;
        state.paymentPendingInvoiceList = arr;
      } else if (payload?.check === 'paymentCalcFromAdvance') {
        var arr = [...state.paymentPendingInvoiceList];
        var rAmt = parseFloat(payload.receiptAmt);
        var aAmt = parseFloat(state.advanceGrandTotal);
        var totalRecvAmt = rAmt + aAmt;
        var diffAmt = 0;
        var allowAmt = 0;
        var unallowAmt = 0;

        arr?.map((item) => {
          var y = parseFloat(item?.paid_amount);
          if (totalRecvAmt >= y) {
            allowAmt += y;
            unallowAmt = totalRecvAmt - y;
            totalRecvAmt = totalRecvAmt - y;
            diffAmt += 0;
          } else {
            diffAmt += y - totalRecvAmt;
            totalRecvAmt = 0;
          }
        });

        state.paymentFooterCalc = {
          allowcated_amt: allowAmt,
          unAllowcated_amt: unallowAmt,
          diff_amt: diffAmt,
        };

        state.paymentPendingInvoiceList = arr;
      } else if (payload?.check === 'list') {
        state.paymentPendingInvoiceList = payload.newList;
      } else if (payload?.check === 'footerCalc') {
        state.paymentFooterCalc = payload.newObj;
      } else if (payload?.check === 'empty') {
        state.paymentPendingInvoiceList = [];
      }
    },

    handlePaymentReceiveTable: (state, { payload }) => {
      if (payload?.check === 'paymentRecvCalc') {
        var arr = [...state.refundPaymentsList];
        var rAmt = new Decimal(payload.receiptAmt); // Use Decimal for precision
        var allowAmt = new Decimal(0);
        var unallowAmt = new Decimal(0);

        arr?.forEach((item) => {
          var y = new Decimal(item?.unallocated_amount || 0); // Use Decimal for precision

          if (rAmt.greaterThanOrEqualTo(y)) {
            item.allocated_amount = y.toNumber(); // Store as a number if needed
            allowAmt = allowAmt.plus(y);
            rAmt = rAmt.minus(y);
          } else {
            item.allocated_amount = rAmt.toNumber(); // Store as a number if needed
            allowAmt = allowAmt.plus(rAmt);
            rAmt = new Decimal(0);
          }

          // Calculate unallocated amount
          unallowAmt = rAmt;
        });

        // Update the state with precise calculations
        state.paymentFooterCalc = {
          allowcated_amt: allowAmt?.toNumber(), // Convert to number if needed
          unAllowcated_amt: 0, // Based on your logic, this is always 0
          diff_amt: unallowAmt?.toNumber(), // Convert to number if needed
        };

        state.refundPaymentsList = arr?.map((item) => ({
          ...item,
          allocated_amount: new Decimal(item.allocated_amount || 0).toNumber(), // Convert to number if needed
        }));
      } else if (payload?.check === 'allocatedRecvInput') {
        var arr = [...state.refundPaymentsList];
        arr[payload.index].allocated_amount = payload.newValue;
        state.refundPaymentsList = arr;
      } else if (payload?.check === 'paymentRecvCalcFromAdvance') {
        var arr = [...state.refundPaymentsList];
        var rAmt = parseFloat(payload.receiptAmt);
        var allowAmt = 0;

        arr?.map((item) => {
          var y = parseFloat(item?.allocated_amount);
          if (rAmt >= y) {
            allowAmt += y;
            rAmt = rAmt - y;
          } else {
            allowAmt += y;
            rAmt = 0;
          }
        });

        state.paymentFooterCalc = {
          allowcated_amt: allowAmt,
          unAllowcated_amt: 0,
          diff_amt: Number(rAmt.toFixed(6)) || 0,
        };

        state.refundPaymentsList = arr;
      } else if (payload?.check === 'recvlist') {
        // var cArr = [];
        // payload?.newList?.map((i) => {
        //   if (i?.allocated_amount > 0) {
        //     cArr.push(i?.id);
        //   }
        // });
        // state.checkedIdsArr = cArr;
        state.refundPaymentsList = payload?.newList;
      } else if (payload?.check === 'footerRecvCalc') {
        state.paymentFooterCalc = payload.newObj;
      } else if (payload?.check === 'empty') {
        state.refundPaymentsList = [];
      }
    },
    handleSOPaymentAdvance: (state, { payload }) => {
      var arr = [...state.patientAdvncPaymentList];
      if (payload?.check === 'allowAmt') {
        if (arr[payload.index]) {
          arr[payload.index].allocate_amount = payload?.newValue;
          state.patientAdvncPaymentList = arr;
        }
      } else if (payload?.check === 'list') {
        state.patientAdvncPaymentList = payload?.newList;
      } else {
        state.patientAdvncPaymentList = [];
      }
    },

    handlePaymentReset: (state, { payload }) => {
      state.soPaymentStatus = false;
      state.singleSOPaymentObj = null;
      state.branchPaymentModesList = [];
      state.paymentChartAccountsList = [];
      state.paymentChildChartAccountsList = [];
      state.splitPaymentJson = [
        {
          mode_of_payment: null,
          amount: 0,
          trans_id: '',
        },
      ];
      state.SOPaymentModeJson = [];
      state.paymentCustomerList = [];
      state.paymentPatientList = [];
      state.paymentPendingInvoiceList = [];
      state.singlePaymentObj = null;
      state.advancePaymentList = [];
      state.advanceGrandTotal = 0;
      state.paymentFooterCalc = null;
      state.refundPaymentsList = [];
      state.patientAdvncPaymentList = [];
      state.paymentGEList = [];
    },
  },
  extraReducers: {
    ['billspayment/GetSingeSOPayment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleSOPaymentObj = data?.data;
      }
    },
    ['billspayment/GetDraftSOPayment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleSOPaymentObj = data?.data;
      }
    },
    ['billspayment/ServiceOrderPaymentDraft/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['billspayment/ServiceOrderPaymentUpdateDraft/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['billspayment/ServiceOrderPaymentApprove/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['billspayment/ServiceOrderPaymentCancel/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['billspayment/ServiceOrderPaymentDelete/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['billspayment/BranchPaymentModes/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.branchPaymentModesList = data?.data;
      }
    },
    ['billspayment/GetPaymentChartAccounts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.paymentChartAccountsList = data?.data;
      }
    },
    ['billspayment/GetPaymentChildChartAccounts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.paymentChildChartAccountsList = data?.data;
      }
    },
    ['billspayment/GetServiceOrderPaymentHistory/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // state.GetServiceOrderPaymentHistoryList = data?.data;
      }
    },
    ['billspayment/PaymentCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.paymentCustomerList = data?.data;
      }
    },
    ['billspayment/PaymentPatients/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.paymentPatientList = data?.data;
      }
    },
    ['billspayment/PaymentPendingInvoices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.paymentPendingInvoiceList = data?.data?.map((item) => ({
          ...item,
          invoice_number: `INV - ${item?.invoice_number}`,
        }));
      }
    },
    ['billspayment/DraftSimplePayment/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['billspayment/GetSingleSimplePayment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlePaymentObj = data?.data;
      }
    },
    ['billspayment/UpdateSimpleDraftPayment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['billspayment/GetAdvancePayments/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // i will check if there is any issue. need to put this where need
        // var arr = [];
        // data?.data?.map((i) => {
        //   if (i?.allocate_amount > i?.unallocated_amount) {
        //     arr.push({
        //       ...i,
        //       allocate_amount: i?.unallocated_amount,
        //     });
        //   } else arr.push(i);
        // });
        // state.advancePaymentList = arr;
        // state.advancePaymentList = data?.data;
      }
    },
    ['billspayment/GetRefundPayments/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // const { mainArr } = handleRefundArrs(
        //   data?.data?.unallocate_receipt,
        //   data?.data?.service_order_receipt,
        //   data?.data?.credit_note_receipt
        // );
        state.refundPaymentsList = data?.data;
      }
    },
    ['billspayment/RefundDraftPayment/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['billspayment/GetDraftRefundPayment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.draftRefundSinglePayment = data?.data;
      }
    },
    ['billspayment/RefundDraftUpdatePayment/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['billspayment/RefundDraftApprovePayment/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['billspayment/ServiceOrderPaymentView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleSOPaymentObj = data?.data;
      }
    },
    ['billspayment/ServiceOrderDirectPayment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['billspayment/GetPatientAdvancePayments/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientAdvncPaymentList = data?.data;
      }
    },
    ['billspayment/PaymentDateTime/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['billspayment/ViewPayment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlePaymentObj = data?.data;
      }
    },
    ['billspayment/ViewApprovePayReceipt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.draftRefundSinglePayment = data?.data;
      }
    },
    ['billspayment/PaymentDataFromInvSection/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlePaymentObj = data?.data;
      }
    },
    ['billspayment/CreateDraftInvPayment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['billspayment/ViewDraftInvPayment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlePaymentObj = data?.data;
      }
    },
    ['billspayment/UpdateDraftInvPayment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['billspayment/ApproveDraftInvPayment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['billspayment/CancelReceipt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['billspayment/CreateInvAdvanceReceipt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['billspayment/AmendReceipt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['billspayment/GetpaymentAccs/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.paymentAccLsit = data?.data;
      }
    },
    ['billspayment/DeletePayReceipt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
  },
});

export const {
  handlePaymentGE,
  emptyPaymentLogs,
  setPaymentLoading,
  handleSOPaymentStatus,
  handleCheckedIdsArr,
  handleSplitPaymentMode,
  handleSOPaymentMode,
  handleAdvancePayment,
  handlePaymentInv,
  handlePaymentReceiveTable,
  handlePaymentReset,
  handleSOPaymentAdvance,
} = BillsPaymentSlice.actions;

export default BillsPaymentSlice.reducer;

export const handleRefundArrs = (arr1, arr2, arr3) => {
  const mainArr = [];
  arr1?.forEach((item) => {
    mainArr.push({
      id: item?.id,
      section_number: `REC - ${item?.receipt_information?.receipt_number}`,
      section: item?.section,
      unallocated_amount: item?.unallocated_amount,
      allocated_amount: item?.paid_amout_information?.paid_amount || item?.allocated_amount || 0,
      entry_id: item?.paid_amout_information?.id || '',
    });
  });

  arr2?.forEach((item) => {
    mainArr.push({
      id: item?.id,
      section_number: `Order - ${item?.service_order_information?.order_number}`,
      section: item?.section,
      unallocated_amount: item?.unallocated_amount,
      allocated_amount: item?.paid_amout_information?.paid_amount || item?.allocated_amount || 0,
      entry_id: item?.paid_amout_information?.id || '',
      servicesArr: item?.serviceorderitem_information,
      delivery_note_qty: item?.deliverynoteitem_qty,
    });
  });

  arr3?.forEach((item) => {
    console.log({ item });
    mainArr.push({
      id: item?.id,
      section_number: `INV - ${item?.invoice_information?.invoice_number}`,
      section: item?.section,
      unallocated_amount: item?.unallocated_amount,
      allocated_amount: item?.paid_amout_information?.paid_amount || item?.allocated_amount || 0,
      entry_id: item?.paid_amout_information?.id || '',
    });
  });
  return { mainArr };
};

export const handleViewPaymentArrs = (arr1) => {
  const mainArr = [];
  arr1?.forEach((item) => {
    console.log(item);
    if (item?.reference_section === 'Service Order Advance Amount') {
      mainArr.push({
        id: item?.id,
        section_number: `REC - ${item?.connection?.receipt_information?.receipt_number || ''}`,
        section: `SO - ${item?.connection?.service_order_information?.order_number}`,
        unallocated_amount: item?.connection?.unallocated_amount,
        allocated_amount: item?.paid_amount || 0,
        entry_id: item?.reference_id || '',
        receipt_information: item?.connection?.receipt_information || null,
      });
    } else if (item?.reference_section === 'Service Order' || item?.reference_section === 'Service Order Amount') {
      mainArr.push({
        id: item?.id,
        section_number: `REC - ${item?.connection?.receipt_information?.receipt_number}`,
        section: `SO - ${item?.connection?.service_order_information?.order_number}`,
        unallocated_amount: item?.connection?.unallocated_amount,
        allocated_amount: item?.paid_amount || 0,
        entry_id: item?.reference_id || '',
        receipt_information: item?.connection?.receipt_information,
      });
    } else if (item?.reference_section === 'Credit Note') {
      mainArr.push({
        id: item?.id,
        section_number: `INV - ${item?.connection?.invoice_information?.invoice_number || ''}`,
        section: `CREDIT - ${item?.connection?.credit_note_information?.invoice_number || ''}`,
        unallocated_amount: item?.connection?.unallocated_amount,
        invoice_information: item?.connection?.invoice_information,
        allocated_amount: item?.paid_amount || 0,
        entry_id: item?.reference_id || '',
      });
    } else if (item?.reference_section === 'Unallocated Amount') {
      mainArr.push({
        id: item?.id,
        section_number: `REC - ${item?.connection?.receipt_information?.receipt_number || ''}`,
        section: `${item?.connection?.section || ''}`,
        unallocated_amount: item?.connection?.unallocated_amount,
        allocated_amount: item?.paid_amount || 0,
        entry_id: item?.reference_id || '',
        receipt_information: item?.connection?.receipt_information,
      });
    } else if (item?.reference_section === 'Transfer Balance') {
      const rValue = item?.connection?.transfer_balance_information[0];
      const pName = `${rValue?.patient_mrn || ''} - ${rValue?.first_name || ''} ${rValue?.middle_name || ''} ${rValue?.family_name || ''}`;
      mainArr.push({
        id: item?.id,
        section_number: `Patient - ${pName}`,
        section: `${item?.reference_section || ''}`,
        unallocated_amount: item?.connection?.unallocated_amount,
        allocated_amount: item?.paid_amount || 0,
        entry_id: item?.reference_id || '',
        transfer_balance_information: item?.connection?.transfer_balance_information,
      });
    } else if (item?.reference_section === 'Opening Balance') {
      mainArr.push({
        id: item?.id,
        section_number: `${item?.connection?.opening_balance_information?.opening_balance_id || ''}`,
        section: `${item?.connection?.opening_balance_information?.opening_balance_description || ''}`,
        unallocated_amount: item?.connection?.unallocated_amount,
        allocated_amount: item?.paid_amount || 0,
        entry_id: item?.reference_id || '',
        opening_balance_information: item?.connection?.opening_balance_information,
      });
    } else if (item?.reference_section === 'Receipt') {
      mainArr.push({
        id: item?.id,
        section_number: `REC - ${item?.connection?.receipt_information?.receipt_number || ''}`,
        section: `REC - ${item?.connection?.reference_information?.receipt_number}`,
        unallocated_amount: item?.connection?.unallocated_amount,
        allocated_amount: item?.paid_amount || 0,
        entry_id: item?.reference_id || '',
        receipt_information: item?.connection?.receipt_information,
      });
    }
  });

  return { mainArr };
};

////////

// const keywordOrder = [
//   'Default Sale Account',
//   'Default Discount Account',
//   'Default Tax Account',
//   'Default Tax Exemption Account',
//   'Default Unbilled/Performa Receivable Account',
//   'Default Receivable Account',
// ];
// var customerAccs = watch('customer_id')?.customer_information?.account_information || [];
// var ledgerEntries = [];
// var netBalance = 0;
// const billType = watch('customer_id')?.bill_type;

// const pushEntry = (entry, debit = 0, credit = 0) => {
//   const accountId = entry?.account_information?.id;
//   const obj = {
//     id: id ? SOInvData?.general_ledger?.ledger[index]?.id : '',
//     reference_id: '',
//     reference_section: '',
//     against_voucher_type: '',
//     against_voucher_id: '',
//     account_id: accountId,
//     debit,
//     credit,
//     balance: 0,
//     party_type: 'Customer',
//     party_id: watch('customer_id')?.customer_id,
//     description: '',
//     cost_center_id: '',
//     dimension_type: '',
//     dimension_id: '',
//   };

//   netBalance += Number(debit) - Number(credit);
//   obj.balance = netBalance;
//   ledgerEntries.push(obj);
// };

// keywordOrder.forEach((keyword) => {
//   customerAccs
//     .filter((entry) => entry?.keyword === keyword)
//     .forEach((entry) => {
//       // --- condition checks ---
//       if (entry?.keyword === 'Default Sale Account') {
//         pushEntry(entry, 0, invFooterObj?.gross_amount || 0);
//       }

//       if (entry?.keyword === 'Default Discount Account') {
//         pushEntry(entry, invFooterObj?.discount_amount || 0, 0);
//       }

//       if (entry?.keyword === 'Default Tax Account') {
//         pushEntry(entry, 0, invFooterObj?.vat || 0);
//       }

//       if (entry?.keyword === 'Default Tax Exemption Account' && invFooterObj?.citizen_vat_exemption > 0) {
//         pushEntry(entry, invFooterObj?.citizen_vat_exemption || 0, 0);
//       }

//       if (entry?.keyword === 'Default Receivable Account') {
//         pushEntry(entry, getFixedAmount(netAmt) || 0, 0);
//       }

//       if (entry?.keyword === 'Default Tax Account' && billType !== 'Cash') {
//         pushEntry(entry, 0, invFooterObj?.vat_on_insurance_credit_receivable || 0);
//       }

//       if (entry?.keyword === 'Default Unbilled/Performa Receivable Account' && billType !== 'Cash') {
//         pushEntry(entry, invFooterObj?.net_insurance_credit_receivable || 0, 0);
//       }
//     });
// });
