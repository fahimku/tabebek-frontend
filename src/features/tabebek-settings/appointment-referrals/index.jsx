import { useMediaQuery } from '@mui/material';
import { Box } from '@mui/system';
import { t } from 'i18next';
import React, { useState } from 'react'
import GoBack from 'src/components/ui/GoBack';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
import SubModuleResMenu from 'src/components/ui/SubModuleLayout/SubModuleResMenu';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import ReferralsTypesMain from './referrals-types/ReferralsTypesMain';
import AddUpdateReferralSettingMain from './referrals/index';

const AppointmentReferrals = () => {
    const MQ900 = useMediaQuery('(max-width:900px)');

    const [tabIndex, setTabIndex] = useState(0);
    const tabs = [
        // {
        //     label: t('Referral Types'),
        //     content: <ReferralsTypesMain />,
        //     handleTabChange: (e, index) => {
        //         setTabIndex(index);
        //     },
        // },
        {
            label: t('Referrals'),
            content: <AddUpdateReferralSettingMain />,
            handleTabChange: (e, index) => {
                setTabIndex(index);
            },
        },
        // {
        //     label: t('invoice'),
        //     content: <ServiceTypeMain />,
        //     handleTabChange: (e, index) => {
        //         setTabIndex(index);
        //     },
        // },
    ];
    return (
        <>
            <TitleWrapper>
                <HeadTitle>
                    <GoBack to="/tabebek-settings" />
                    {t('Patient Referral Setting')}
                    <Box ml={'auto'}>{MQ900 && <SubModuleResMenu {...{ tabs, tabIndex, setTabIndex }} />}</Box>
                </HeadTitle>
            </TitleWrapper>
            <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
        </>
    )
}

export default AppointmentReferrals