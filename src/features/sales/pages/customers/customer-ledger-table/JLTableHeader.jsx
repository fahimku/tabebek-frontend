import React from 'react';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { t } from 'i18next';
import JLTableImportExportDropdown from './JLTableImportExportDropdown';

const JLTableHeader = () => {
  return (
    <>
      <TitleWrapper>
        <GoBack to="/accounts" />
        <HeadTitle>{t('Journal Ledger')}</HeadTitle>
        <Wrapper>
          <JLTableImportExportDropdown />
        </Wrapper>
      </TitleWrapper>
    </>
  );
};

export default JLTableHeader;
