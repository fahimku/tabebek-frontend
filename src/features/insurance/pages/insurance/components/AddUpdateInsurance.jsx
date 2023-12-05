import { Grid, ToggleButton } from "@mui/material";
import { t } from "i18next";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { Box } from "@mui/system";
import MuiToggle from "../../../../../components/ui/MuiToggle";
import InsuranceServices from "./InsuranceServices";
import Classes from "./Classes";
import CustomerDetail from "./CustomerDetail";
import InsuranceCompanyDetails from "./InsuranceCompanyDetails";
import InsurancePackages from "./InsurancePackages";
import InsuranceMedicines from "./InsuranceMedicines";
import InsuranceOthers from "./InsuranceOthers";
import GeneralDocuments from "../../../../../components/ui/GeneralDocuments";

const AddUpdateInsurance = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { viewSingleInsuranceCompany } = useSelector(
    (state) => state.InsuranceSlice
  );
  // console.log(viewSingleInsuranceCompany);

  const [check, setCheck] = useState(0);

  return (
    <>
      <Grid container spacing={3}>
        <Grid item xs={12} lg={7}>
          <InsuranceCompanyDetails />
        </Grid>
        <Grid item xs={12} lg={5}>
          <CustomerDetail />
        </Grid>
        <Grid item xs={12} lg={7}>
          {(id || viewSingleInsuranceCompany?.id) && <Classes />}
        </Grid>
        <Grid item xs={12} lg={5}>
          {(id || viewSingleInsuranceCompany?.id) && (
            <GeneralDocuments
              type="insurance_creditor_company_document"
              idFromCom={id || viewSingleInsuranceCompany?.id}
              compType="insurance"
            />
          )}
        </Grid>
      </Grid>
      {id || viewSingleInsuranceCompany?.id ? (
        <Box mt={3}>
          <MuiToggle>
            <ToggleButton value="active" onClick={() => setCheck(0)}>
              {t("services")}
              {/* <sub>{`(${servicesList?.total_active_service})`}</sub> */}
            </ToggleButton>
            <ToggleButton value="packages" onClick={() => setCheck(1)}>
              {t("packages")}
              {/* <sub>{`(${servicesList?.total_archived_service})`}</sub> */}
            </ToggleButton>
            <ToggleButton value="medicines" onClick={() => setCheck(2)}>
              {t("medicines")}
              {/* <sub>{`(${servicesList?.total_active_service})`}</sub> */}
            </ToggleButton>
            <ToggleButton value="others" onClick={() => setCheck(3)}>
              {t("others")}
              {/* <sub>{`(${servicesList?.total_archived_service})`}</sub> */}
            </ToggleButton>
          </MuiToggle>
          {check === 0 ? <InsuranceServices /> : null}
          {check === 1 ? <InsurancePackages /> : null}
          {check === 2 ? <InsuranceMedicines /> : null}
          {check === 3 ? <InsuranceOthers /> : null}
        </Box>
      ) : (
        ""
      )}
    </>
  );
};

export default AddUpdateInsurance;
