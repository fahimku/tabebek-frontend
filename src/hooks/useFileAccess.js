import { useState } from 'react';
import { toast } from 'react-toastify';

const useFileAccess = (patientFileCredentialStatus, userPatientFileAccess) => {
  const [hasAccess, setHasAccess] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const checkAccess = () => {
    console.log(patientFileCredentialStatus, userPatientFileAccess);
    if (patientFileCredentialStatus) {
      // Global access is allowed
      setHasAccess(true);
      setShowPasswordModal(false);
    } else if (userPatientFileAccess) {
      // Requires password validation
      setShowPasswordModal(true);
    } else {
      // Access denied
      setHasAccess(false);
      setShowPasswordModal(false);
      toast.warn("You don't have permission to view.");
    }
  };

  return {
    hasAccess,
    setHasAccess,
    showPasswordModal,
    checkAccess,
    closePasswordModal: () => setShowPasswordModal(false),
  };
};

export default useFileAccess;
