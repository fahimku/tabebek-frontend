import { Grid } from '@mui/material';
import React, { useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { getFixedAmount } from 'src/constants/helper';

const CalculationPurchaseBillItems = ({ watch, setValue, isViewOnly = false }) => {
    const { purchaseOrderBillItems } = useSelector(state => state.PurchaseBillSlice);

    const totalQuantity = useMemo(() => {
        return purchaseOrderBillItems?.reduce((sum, item) => sum + (+item.quantity || 0), 0);
    }, [purchaseOrderBillItems]);

    const totalGrossAmount = useMemo(() => {
        return purchaseOrderBillItems?.reduce((sum, item) => sum + (+item.gross_amount || 0), 0);
    }, [purchaseOrderBillItems]);

    const totalDiscountAmount = useMemo(() => {
        return purchaseOrderBillItems?.reduce((sum, item) => sum + (+item.discount_amount || 0), 0);
    }, [purchaseOrderBillItems]);

    const totalNetBeforeVAT = useMemo(() => {
        return purchaseOrderBillItems?.reduce((sum, item) => sum + (+item.net_before_vat || 0), 0);
    }, [purchaseOrderBillItems]);

    const totalVATAmount = useMemo(() => {
        return purchaseOrderBillItems?.reduce((sum, item) => sum + (+item.vat_amount || 0), 0);
    }, [purchaseOrderBillItems]);

    const totalNetAmount = useMemo(() => {
        return purchaseOrderBillItems?.reduce((sum, item) => sum + (+item.net_amount || 0), 0);
    }, [purchaseOrderBillItems]);
    const totalAdvanceAmount = useMemo(() => {
        return purchaseOrderBillItems?.reduce((sum, item) => sum + (+item.advance_amount || 0), 0);
    }, [purchaseOrderBillItems]);

    // Sync calculated values with form fields using useEffect
    useEffect(() => {
        setValue('quantity', totalQuantity);
        setValue('gross_amount', totalGrossAmount);
        setValue('discount_amount', totalDiscountAmount);
        setValue('net_before_vat', totalNetBeforeVAT);
        setValue('vat_amount', totalVATAmount);
        setValue('net_amount', totalNetAmount);
        setValue('net_amount', totalNetAmount);
        setValue('advance_amount', totalAdvanceAmount);
    }, [purchaseOrderBillItems]);

    return (
        purchaseOrderBillItems?.length > 0 && <Grid container spacing={2} mt={isViewOnly && 2}>
            <Grid item md={8} xs={false} />
            
            <Grid item md={2} sm={6} xs={12}>
                <MuiTextField
                    disabled
                    label={"Gross Amount"}
                    name="gross_amount"
                    inputValue={getFixedAmount(watch('gross_amount') || 0)}
                />
            </Grid>
                <Grid item md={2} sm={6} xs={12}>
                    <MuiTextField
                        disabled
                        label={'Discount Amount'}
                        name="discount_amount"
                        inputValue={getFixedAmount(watch('discount_amount') || 0)}
                    />
                </Grid>
            <Grid item md={8} xs={false} />
            <Grid item md={2} sm={6} xs={12}>
                <MuiTextField
                    disabled
                    label={"Net Before Vat"}
                    name="net_before_vat"
                    inputValue={getFixedAmount(watch('net_before_vat') || 0)}
                />
            </Grid>
            <Grid item md={2} sm={6} xs={12}>
                <MuiTextField
                    disabled
                    label={"Vat Amount"}
                    name="vat_amount"
                    inputValue={getFixedAmount(watch('vat_amount') || 0)}
                />
            </Grid>
            <Grid item md={8} xs={false} />
            <Grid item md={2} sm={6} xs={12}>
                <MuiTextField
                    disabled
                    label={"Net Amount"}
                    name="net_amount"
                    inputValue={getFixedAmount(watch('net_amount') || 0)}
                />
            </Grid>
            <Grid item md={2} sm={6} xs={12}>
                <MuiTextField
                    disabled
                    label={"Advance Amount"}
                    name="advance_amount"
                    inputValue={getFixedAmount(watch('advance_amount') || 0)}
                />
            </Grid>
            <Grid item md={8} xs={false} />
        </Grid>
    );
};

export default CalculationPurchaseBillItems;
