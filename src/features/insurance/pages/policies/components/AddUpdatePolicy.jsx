import React from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import AddUpdatePolicyClasses from "./AddUpdatePolicyClasses";
import AddUpdatePolicyDetail from "./AddUpdatePolicyDetail";

const AddUpdatePolicy = () => {
  const { id } = useParams();
  const { singlePolicy } = useSelector((state) => state.PolicySlice);

  return (
    <>
      <AddUpdatePolicyDetail />
      {(id || singlePolicy?.id) && <AddUpdatePolicyClasses />}
    </>
  );
};

export default AddUpdatePolicy;
