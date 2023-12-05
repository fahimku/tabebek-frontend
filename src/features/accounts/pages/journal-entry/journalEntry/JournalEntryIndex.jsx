import React, { useState, useEffect } from 'react';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { useNavigate } from 'react-router-dom';
function JournalEntryIndex() {
  const navigate = useNavigate();

  return (
    <>
      <TitleWrapper>
        <HeadTitle>{t('Journal Entry')}</HeadTitle>
        <Wrapper>
          <MuiSubmitBtn
            variant="contained"
            text={t('Create Journal')}
            onClick={() => {
              navigate('accounts/accounts-journal-add');
              
            }}
          />
        </Wrapper>
        
      </TitleWrapper>
    </>
  );
}

export default JournalEntryIndex;
