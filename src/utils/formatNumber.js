import Decimal from 'decimal.js';
import { replace } from 'lodash';
import numeral from 'numeral';

// ----------------------------------------------------------------------

export function fCurrency(number) {
  return numeral(number).format(Number.isInteger(number) ? '$0,0' : '$0,0.00');
}

export function fPercent(number) {
  return numeral(number / 100).format('0.0%');
}

export function fNumber(number) {
  return numeral(number).format('0,0.00');
}

export function fShortenNumber(number) {
  return replace(numeral(number).format('0.00a'), '.00', '');
}

export function fData(number) {
  return numeral(number).format('0.0 b');
}

export function roundToTwo(number) {
  return Math.round((number + Number.EPSILON) * 100) / 100;
}

export function toFixedNumber(value, decimalPlaces = 6) {
  return new Decimal(value).toFixed(decimalPlaces) * 1;
}
