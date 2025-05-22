// import { Grid } from '@mui/material';
// import React, { useEffect, useMemo } from 'react';
// import { useSelector } from 'react-redux';
// import { useFormContext } from 'react-hook-form'; // Use context to access form methods
// import MuiTextField from 'src/components/form/MuiTextField';
// import { getFixedAmount } from 'src/constants/helper';

// const CalculationItems = ({watch , setValue, isViewOnly}) => {
//     const { productMaterialRequestQoutationVendor } = useSelector(state => state.VendorQoutationSlice);


//     // Calculate total values using useMemo for optimization
//     const totalQuantity = useMemo(() => {
//         return productMaterialRequestQoutationVendor.reduce((sum, item) => sum + (+item.stock_quantity || 0), 0);
//     }, [productMaterialRequestQoutationVendor]);

//     const totalGrossAmount = useMemo(() => {
//         return productMaterialRequestQoutationVendor.reduce((sum, item) => sum + (+item.gross_amount || 0), 0);
//     }, [productMaterialRequestQoutationVendor]);

//     const totalDiscountAmount = useMemo(() => {
//         return productMaterialRequestQoutationVendor.reduce((sum, item) => sum + (+item.discount_amount || 0), 0);
//     }, [productMaterialRequestQoutationVendor]);

//     const totalNetBeforeVAT = useMemo(() => {
//         return productMaterialRequestQoutationVendor.reduce((sum, item) => sum + (+item.net_before_vat || 0), 0);
//     }, [productMaterialRequestQoutationVendor]);

//     const totalVATAmount = useMemo(() => {
//         return productMaterialRequestQoutationVendor.reduce((sum, item) => sum + (+item.vat_amount || 0), 0);
//     }, [productMaterialRequestQoutationVendor]);

//     const totalNetAmount = useMemo(() => {
//         return productMaterialRequestQoutationVendor.reduce((sum, item) => sum + (+item.net_amount || 0), 0);
//     }, [productMaterialRequestQoutationVendor]);

//     // Sync calculated values with form fields using useEffect
//     useEffect(() => {
//         setValue('quantity', totalQuantity);
//         setValue('gross_amount', totalGrossAmount);
//         setValue('discount_amount', totalDiscountAmount);
//         setValue('net_before_vat', totalNetBeforeVAT);
//         setValue('vat_amount', totalVATAmount);
//         setValue('net_amount', totalNetAmount);
//     }, [productMaterialRequestQoutationVendor]);

//     return (
//         productMaterialRequestQoutationVendor?.length > 0 && <Grid container spacing={2} mt={isViewOnly && 2}>
//             <Grid item md={8} xs={false} />
//             <Grid item md={2} sm={6} xs={12}>
//                 <MuiTextField
//                     disabled
//                     label={"Quantity"}
//                     name="quantity"
//                     inputValue={getFixedAmount(watch('quantity'))}
//                 />
//             </Grid>
//             <Grid item md={2} sm={6} xs={12}>
//                 <MuiTextField
//                     disabled
//                     label={"Gross Amount"}
//                     name="gross_amount"
//                     inputValue={getFixedAmount(watch('gross_amount')|| 0)}
//                 />
//             </Grid>
//             <Grid item md={8} xs={false} />
//             <Grid item md={2} sm={6} xs={12}>
//                 <MuiTextField
//                     disabled
//                     label={'Discount Amount'}
//                     name="discount_amount"
//                     inputValue={getFixedAmount(watch('discount_amount')|| 0)}
//                 />
//             </Grid>
//             <Grid item md={2} sm={6} xs={12}>
//                 <MuiTextField
//                     disabled
//                     label={"Net Before Vat"}
//                     name="net_before_vat"
//                     inputValue={getFixedAmount(watch('net_before_vat')|| 0)}
//                 />
//             </Grid>
//             <Grid item md={8} xs={false} />
//             <Grid item md={2} sm={6} xs={12}>
//                 <MuiTextField
//                     disabled
//                     label={"Vat Amount"}
//                     name="vat_amount"
//                     inputValue={getFixedAmount(watch('vat_amount')|| 0)}
//                 />
//             </Grid>
//             <Grid item md={2} sm={6} xs={12}>
//                 <MuiTextField
//                     disabled
//                     label={"Net Amount"}
//                     name="net_amount"
//                     inputValue={getFixedAmount(watch('net_amount')|| 0)}
//                 />
//             </Grid>
//         </Grid>
//     );
// };

// export default CalculationItems;

import { Grid } from '@mui/material';
import React, { useEffect, useMemo } from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { getFixedAmount } from 'src/constants/helper';

const CalculationItems = ({ watch, setValue, isViewOnly }) => {
  const items = watch('items') || [];

  const totalQuantity = useMemo(() => {
    return items.reduce((sum, item) => sum + (+item.quantity || 0), 0);
  }, [items]);

  const totalGrossAmount = useMemo(() => {
    return items.reduce((sum, item) => sum + (+item.gross_amount || 0), 0);
  }, [items]);

  const totalDiscountAmount = useMemo(() => {
    return items.reduce((sum, item) => sum + (+item.discount_amount || 0), 0);
  }, [items]);

  const totalNetBeforeVAT = useMemo(() => {
    return items.reduce((sum, item) => sum + (+item.net_before_vat || 0), 0);
  }, [items]);

  const totalVATAmount = useMemo(() => {
    return items.reduce((sum, item) => sum + (+item.vat_amount || 0), 0);
  }, [items]);

  const totalNetAmount = useMemo(() => {
    return items.reduce((sum, item) => sum + (+item.net_amount || 0), 0);
  }, [items]);

  // Sync calculated values with form
  useEffect(() => {
    setValue('quantity', totalQuantity);
    setValue('gross_amount', totalGrossAmount);
    setValue('discount_amount', totalDiscountAmount);
    setValue('net_before_vat', totalNetBeforeVAT);
    setValue('vat_amount', totalVATAmount);
    setValue('net_amount', totalNetAmount);
  }, [items]);

  return (
    items?.length > 0 && (
      <Grid container spacing={2} mt={isViewOnly && 2}>
        <Grid item md={8} xs={false} />
        <Grid item md={2} sm={6} xs={12}>
          <MuiTextField
            disabled
            label="Quantity"
            name="quantity"
            inputValue={getFixedAmount(watch('quantity'))}
          />
        </Grid>
        <Grid item md={2} sm={6} xs={12}>
          <MuiTextField
            disabled
            label="Gross Amount"
            name="gross_amount"
            inputValue={getFixedAmount(watch('gross_amount') || 0)}
          />
        </Grid>
        <Grid item md={8} xs={false} />
        <Grid item md={2} sm={6} xs={12}>
          <MuiTextField
            disabled
            label="Discount Amount"
            name="discount_amount"
            inputValue={getFixedAmount(watch('discount_amount') || 0)}
          />
        </Grid>
        <Grid item md={2} sm={6} xs={12}>
          <MuiTextField
            disabled
            label="Net Before VAT"
            name="net_before_vat"
            inputValue={getFixedAmount(watch('net_before_vat') || 0)}
          />
        </Grid>
        <Grid item md={8} xs={false} />
        <Grid item md={2} sm={6} xs={12}>
          <MuiTextField
            disabled
            label="VAT Amount"
            name="vat_amount"
            inputValue={getFixedAmount(watch('vat_amount') || 0)}
          />
        </Grid>
        <Grid item md={2} sm={6} xs={12}>
          <MuiTextField
            disabled
            label="Net Amount"
            name="net_amount"
            inputValue={getFixedAmount(watch('net_amount') || 0)}
          />
        </Grid>
      </Grid>
    )
  );
};

export default CalculationItems;
