import React from 'react';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';

export const PhoneDisplay = ({ phoneNumber, hasPermission }) => {
  return (
    <div>
      {!hasPermission ? (
        <span>{phoneNumber}</span>
      ) : (
        <HtmlTooltip title="You don't have permission to view the full number">
          <span>{phoneNumber.replace(/.(?=.{4})/g, '*')}</span>
        </HtmlTooltip>
      )}
    </div>
  );
};

export const IqamaDisplay = ({ iqama, hasPermission }) => {
  return (
    <div>
      {!hasPermission ? (
        <span>{iqama}</span>
      ) : (
        <HtmlTooltip title="You don't have permission to view the full Iqama ID">
          <span>{iqama.replace(/.(?=.{4})/g, '*')}</span>
        </HtmlTooltip>
      )}
    </div>
  );
};

// Usage example remains the same
