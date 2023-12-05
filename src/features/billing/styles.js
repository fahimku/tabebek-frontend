import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

export const InvoiceBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  // background: theme.palette.gray.light,
  padding: '2px 5px',
  borderRadius: '2px',
  // height: '1.7rem',
  marginTop: '1px',
  '& .MuiTypography-root': {
    fontSize: '14px',
  },
  '& .invoiceInput': {
    width: '7rem',
    height: '1.2rem',
    border: 'none',
    outline: 'none',
    paddingRight: '5px',
    textAlign: 'right',
    '& :webkit-outer-spin-button': {
      display: 'none',
    },
    '& :webkit-inner-spin-button': {
      display: 'none',
    },
  },
}));

export const CreateInvoiceBox = styled(Box)(() => ({
  position: 'relative',
  padding: '1rem 3rem',
  width: '30cm',
  height: '29.7cm',
  margin: 'auto',
  color: '#000',

  '& .header': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    '& .MuiAvatar-root': {
      width: '150px',
      height: '150px',
      borderRadius: '0',
      img: {
        objectFit: 'contain',
      },
    },
  },
  '& .gridStyle': {
    alignItems: 'center',
    width: '100%',
    margin: 'auto',
  },
  '& .invoiceTitle': {
    fontSize: '12px',
    fontWeight: 'bold',
  },
  '& .description': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  '& .invoiceValue': {
    fontSize: '14px',
    fontWeight: '500',
  },
  '& .boxMain': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  '& .boxStyle': {
    border: '1px solid gray',
    padding: '1rem',
    marginBottom: '16px',
  },
  '& .invoiceTable': {
    '& .MuiTable-root': {
      border: 'none',
      borderBottom: 'none',
      '& .MuiTableCell-root': {
        border: '1px solid rgb(224 224 224)',
        color: 'inherit',
      },
      th: {
        fontSize: '14px',
        fontWeight: '600',
        // backgroundColor: "#e8e8e8 !important",
        textAlign: 'center',
        border: '1px solid rgb(224 224 224)',
        verticalAlign: 'baseline',
      },
      td: {
        height: '10px !important',
      },
      '& .withoutBorder': {
        border: 'none !important',
        fontSize: '16px',
        fontWeight: '600',
      },
    },
  },
  '& .qrCodeImg': {
    width: '40%',
  },
  '& .totalBox': {
    borderBottom: '1px solid #bbbbbb',
    height: '2rem',
    display: 'flex',
    alignItems: 'center',
    fontSize: '14px !important',
    margin: '10px 0',
    paddingTop: '5px',
    paddingBottom: '5px',
    paddingleft: '5px',
    paddingRight: '5px',
  },
}));
