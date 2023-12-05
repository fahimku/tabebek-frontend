import React from "react";

const PermissionsGate = ({ children, access }) => {
  if (!access) return <></>;

  return <>{children}</>;
};
export default PermissionsGate;
