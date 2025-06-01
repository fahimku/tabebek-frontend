// utils/preprocessBalanceTree.js

export const extractUniqueDates = (nodes, dates = new Set()) => {
  nodes?.forEach((node) => {
    if (node.balance) {
      Object.keys(node.balance).forEach((date) => dates.add(date));
    }

    if (node.accounts?.length) extractUniqueDates(node.accounts, dates);
  });
  return [...dates].sort(); // for consistent column order
};

export const calcBalance = (debit, credit) => {
  if (debit > credit) {
    return Number(debit || 0) - Number(credit || 0);
  }
  if (credit > debit) {
    return Number(credit || 0) - Number(debit || 0);
  }
};
