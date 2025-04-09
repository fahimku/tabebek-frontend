import React from 'react'
import { HeadTitle, TitleWrapper } from '../../services/shared/sharedStyle'
import { t } from 'i18next'
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
const ClinicalHeader = ({ setShowFilters, handleRefresh, showFilters }) => {
    return (
        <>
            <TitleWrapper>
                <HeadTitle>
                    {t('Clinical')}
                </HeadTitle>
                <FilterGroupIcons isShow={showFilters} handleFilter={() => setShowFilters(!showFilters)} handleRefresh={handleRefresh} />
            </TitleWrapper>
        </>
    )
}

export default ClinicalHeader