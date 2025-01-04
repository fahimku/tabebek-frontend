import React from 'react';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';

export const EmailDisplay = ({ email, hasPermission }) => {
  const maskEmail = (email) => {
    if (!email) return '';
    const [localPart, domain] = email.split('@');
    const maskedLocalPart = localPart.slice(0, 2) + '*'.repeat(localPart.length - 2);
    return `${maskedLocalPart}@${domain}`;
  };

  return (
    <div>
      {!hasPermission ? (
        <span>{email}</span>
      ) : (
        <HtmlTooltip title="You don't have permission to view the full email">
          <span>{maskEmail(email)}</span>
        </HtmlTooltip>
      )}
    </div>
  );
};
