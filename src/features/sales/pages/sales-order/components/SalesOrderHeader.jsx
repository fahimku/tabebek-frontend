import React from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn'
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons'
import GoBack from 'src/components/ui/GoBack'
import PermissionsGate from 'src/routes/permissions/PermissionsGate'
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle'
import AddIcon from '@mui/icons-material/Add';
import { handleSSOReset } from '../config/SalesOrderSlice'
import { handleCashSOReset } from 'src/features/billing-new/service-orders/cash-service-order/config/CashServiceOrderSlice'
import { handleInsSOReset } from 'src/features/billing-new/service-orders/insurance-service-order/config/ServiceOrderInsuranceSlice'
import { handleCreditSOReset } from 'src/features/billing-new/service-orders/credit-service-order/config/CreditServiceOrderSlice'
import { t } from 'i18next';
import SSOImportDropdown from './SSOImportDropdown'
const SalesOrderHeader = ({ isShow, setIsShow, handleRefresh }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { roleHasPermissionList } = useSelector(state => state.AuthSlice);
    const { billing_service_orders } = roleHasPermissionList;
    const handleCreateOrder = () => {
        dispatch(handleSSOReset());
        dispatch(handleCashSOReset());
        dispatch(handleInsSOReset());
        dispatch(handleCreditSOReset());
        navigate(`sales/quotations/add`);
    };
    const handleFilter = () => {
        setIsShow(!isShow);
    };
    return (
        <TitleWrapper>
            <HeadTitle>
                <GoBack to="/sales" />
                {t('sales_order')}
            </HeadTitle>
            <Wrapper>
                <FilterGroupIcons isShow={isShow} handleFilter={handleFilter} handleRefresh={handleRefresh} />
                <PermissionsGate access={billing_service_orders?.add}>
                    <MuiSubmitBtn
                        text={t('new')}
                        type="button"
                        width="5rem"
                        height="2rem"
                        textSize="16px"
                        startIcon={<AddIcon />}
                        onClick={() => handleCreateOrder()}
                    />
                </PermissionsGate>
                {/* <SSOImportDropdown /> */}
            </Wrapper>
        </TitleWrapper>
    )
}

export default SalesOrderHeader