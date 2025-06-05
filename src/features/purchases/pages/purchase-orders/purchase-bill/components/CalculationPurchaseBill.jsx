// import { Grid } from '@mui/material';
// import React, { useEffect, useMemo } from 'react';
// import { useSelector } from 'react-redux';
// import MuiTextField from 'src/components/form/MuiTextField';
// import { getFixedAmount } from 'src/constants/helper';

// const CalculationPurchaseBillItems = ({  setValue, isViewOnly = false }) => {
//     const { purchaseOrderBillItems } = useSelector(state => state.PurchaseBillSlice);



//     const totalGrossAmount = useMemo(() => {
//         return purchaseOrderBillItems?.reduce((sum, item) => sum + (+item.gross_amount || 0), 0);
//     }, [purchaseOrderBillItems]);

//     const totalDiscountAmount = useMemo(() => {
//         return purchaseOrderBillItems?.reduce((sum, item) => sum + (+item.discount_amount || 0), 0);
//     }, [purchaseOrderBillItems]);

//     const totalNetBeforeVAT = useMemo(() => {
//         return purchaseOrderBillItems?.reduce((sum, item) => sum + (+item.net_before_vat || 0), 0);
//     }, [purchaseOrderBillItems]);

//     const totalVATAmount = useMemo(() => {
//         return purchaseOrderBillItems?.reduce((sum, item) => sum + (+item.vat_amount || 0), 0);
//     }, [purchaseOrderBillItems]);

//     const totalNetAmount = useMemo(() => {
//         return purchaseOrderBillItems?.reduce((sum, item) => sum + (+item.net_amount || 0), 0);
//     }, [purchaseOrderBillItems]);
//     const totalAdvanceAmount = useMemo(() => {
//         return purchaseOrderBillItems?.reduce((sum, item) => sum + (+item.advance_amount || 0), 0);
//     }, [purchaseOrderBillItems]);

//     useEffect(() => {
//         setValue('gross_amount', totalGrossAmount);
//         setValue('discount_amount', totalDiscountAmount);
//         setValue('net_before_vat', totalNetBeforeVAT);
//         setValue('vat_amount', totalVATAmount);
//         setValue('net_amount', totalNetAmount);
//         setValue('advance_amount', totalAdvanceAmount);
//     }, [purchaseOrderBillItems]);
//     return (
//         purchaseOrderBillItems?.length > 0 && <Grid container spacing={2} mt={isViewOnly && 2}>
//             <Grid item md={8} xs={false} />
            
//             <Grid item md={2} sm={6} xs={12}>
//                 <MuiTextField
//                     disabled
//                     label={"Gross Amount"}
//                     name="gross_amount"
//                     inputValue={getFixedAmount(totalGrossAmount || 0)}
//                 />
//             </Grid>
//                 <Grid item md={2} sm={6} xs={12}>
//                     <MuiTextField
//                         disabled
//                         label={'Discount Amount'}
//                         name="discount_amount"
//                     inputValue={getFixedAmount(totalDiscountAmount || 0)}
//                     />
//                 </Grid>
//             <Grid item md={8} xs={false} />
//             <Grid item md={2} sm={6} xs={12}>
//                 <MuiTextField
//                     disabled
//                     label={"Net Before Vat"}
//                     name="net_before_vat"
//                     inputValue={getFixedAmount(totalNetBeforeVAT || 0)}
//                 />
//             </Grid>
//             <Grid item md={2} sm={6} xs={12}>
//                 <MuiTextField
//                     disabled
//                     label={"Vat Amount"}
//                     name="vat_amount"
//                     inputValue={getFixedAmount(totalVATAmount || 0)}
//                 />
//             </Grid>
//             <Grid item md={8} xs={false} />
//             <Grid item md={2} sm={6} xs={12}>
//                 <MuiTextField
//                     disabled
//                     label={"Net Amount"}
//                     name="net_amount"
//                     inputValue={getFixedAmount(totalNetAmount || 0)}
//                 />
//             </Grid>
//             <Grid item md={2} sm={6} xs={12}>
//                 <MuiTextField
//                     disabled
//                     label={"Advance Amount"}
//                     name="advance_amount"
//                     inputValue={getFixedAmount(totalAdvanceAmount || 0)}
//                 />
//             </Grid>
//             <Grid item md={8} xs={false} />
//         </Grid>
//     );
// };

// export default CalculationPurchaseBillItems;

import { Grid } from '@mui/material';
import React, { useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { getFixedAmount } from 'src/constants/helper';

const CalculationPurchaseBillItems = ({ watch, setValue, tableData, isViewOnly=false }) => {

    const totalQuantity = useMemo(() => {
        return tableData.reduce((sum, item) => sum + (+item.quantity || 0), 0);
    }, [tableData]);

    const totalGrossAmount = useMemo(() => {
        return tableData.reduce((sum, item) => sum + (+item.gross_amount || 0), 0);
    }, [tableData]);

    const totalDiscountAmount = useMemo(() => {
        return tableData.reduce((sum, item) => sum + (+item.discount_amount || 0), 0);
    }, [tableData]);

    const totalNetBeforeVAT = useMemo(() => {
        return tableData.reduce((sum, item) => sum + (+item.net_before_vat || 0), 0);
    }, [tableData]);

    const totalVATAmount = useMemo(() => {
        return tableData.reduce((sum, item) => sum + (+item.vat_amount || 0), 0);
    }, [tableData]);

    const totalNetAmount = useMemo(() => {
        return tableData.reduce((sum, item) => sum + (+item.net_amount || 0), 0);
    }, [tableData]);

    // Sync calculated values with form fields using useEffect
    useEffect(() => {
        setValue('quantity', totalQuantity);
        setValue('gross_amount', totalGrossAmount);
        setValue('discount_amount', totalDiscountAmount);
        setValue('net_before_vat', totalNetBeforeVAT);
        setValue('vat_amount', totalVATAmount);
        setValue('net_amount', totalNetAmount);
    }, [tableData]);

    return (
        tableData?.length > 0 && <Grid container spacing={2} mt={isViewOnly && 2}>
            <Grid item md={8} xs={false} />
            <Grid item md={2} sm={6} xs={12}>
                <MuiTextField
                    disabled
                    label={"Quantity"}
                    name="quantity"
                    inputValue={getFixedAmount(watch('quantity'))}
                />
            </Grid>
            <Grid item md={2} sm={6} xs={12}>
                <MuiTextField
                    disabled
                    label={"Gross Amount"}
                    name="gross_amount"
                    inputValue={getFixedAmount(watch('gross_amount') || 0)}
                />
            </Grid>
            <Grid item md={8} xs={false} />
            <Grid item md={2} sm={6} xs={12}>
                <MuiTextField
                    disabled
                    label={'Discount Amount'}
                    name="discount_amount"
                    inputValue={getFixedAmount(watch('discount_amount') || 0)}
                />
            </Grid>
            <Grid item md={2} sm={6} xs={12}>
                <MuiTextField
                    disabled
                    label={"Net Before Vat"}
                    name="net_before_vat"
                    inputValue={getFixedAmount(watch('net_before_vat') || 0)}
                />
            </Grid>
            <Grid item md={8} xs={false} />
            <Grid item md={2} sm={6} xs={12}>
                <MuiTextField
                    disabled
                    label={"Vat Amount"}
                    name="vat_amount"
                    inputValue={getFixedAmount(watch('vat_amount') || 0)}
                />
            </Grid>
            <Grid item md={2} sm={6} xs={12}>
                <MuiTextField
                    disabled
                    label={"Net Amount"}
                    name="net_amount"
                    inputValue={getFixedAmount(watch('net_amount') || 0)}
                />
            </Grid>
        </Grid>
    );
};

export default CalculationPurchaseBillItems;
