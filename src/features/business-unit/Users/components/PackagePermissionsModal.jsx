import React, { useState, useEffect } from "react";
import { Button, Typography, Grid, Modal, Box } from "@mui/material";
import {
  cancelIconStyle,
  customTable,
  gridStyle,
  iconStyle,
  modalMain,
  tableCellIcons,
  title,
} from "../../../comapny-profile/profile.style";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useDispatch, useSelector } from "react-redux";
import FlipCameraAndroidIcon from "@mui/icons-material/FlipCameraAndroid";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import DeleteIcon from "@mui/icons-material/Delete";
import CancelIcon from "@mui/icons-material/Cancel";
import {
  GetSelectedBusinessUnitClassification,
  GetSelectedBusinessUnitSubClassification,
} from "../config/UsersApi";
import { HandlePackagePermissions } from "../config/UsersSlice";
import MuiModal from "../../../../components/ui/MuiModal";
import NoData from "../../../../components/ui/NoData";
import MuiMultiSelect from "../../../../components/form/MuiMultiselect";

const ServicePermissionsModal = ({ business_unit_id, open, close }) => {
  const dispatch = useDispatch();
  const {
    selectedBusinessUnitClassificationList,
    selectedBusinessUnitSubClassificationList,
    packagePermissionsList,
  } = useSelector((state) => state.UsersSlice);
  // console.log(packagePermissionsList);

  const [classificationMode, setClassificationMode] = useState(null);
  const [actionId, setActionId] = useState("");
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  const [classification_id, setClassification_id] = useState({});
  const [sub_classification_id, setSub_classification_id] = useState([]);

  useEffect(() => {
    dispatch(GetSelectedBusinessUnitClassification(business_unit_id?.id));
  }, []);

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        HandlePackagePermissions({
          actionId,
          classificationMode,
          classification_id,
          sub_classification_id,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
      setActionId(false);
      setClassificationMode(null);
    }
  }, [isConfirm]);

  const handlePermissions = () => {
    dispatch(
      HandlePackagePermissions({
        classificationMode,
        classification_id,
        sub_classification_id,
      })
    );
    handleReset();
  };

  const handleUpdatePermission = (seletcteItem, index) => {
    setClassification_id(seletcteItem.classification_id);
    setSub_classification_id(seletcteItem.sub_classification_id);
    setClassificationMode(index);
  };

  const handleReset = () => {
    setClassification_id({});
    setSub_classification_id([]);
    setClassificationMode(null);
  };

  return (
    <Modal
      open={open}
      onClose={close}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
      sx={{
        overflowY: "scroll",
      }}
    >
      <Box sx={modalMain}>
        <CancelIcon
          sx={cancelIconStyle}
          onClick={() => {
            close();
            setClassification_id({});
            setSub_classification_id([]);
          }}
        />
        <Grid
          container
          spacing={2}
          sx={{
            marginBottom: "2rem",
          }}
        >
          <Grid item xs={12} >
            <Typography variant="h5" sx={title}>
              Package Permissions
            </Typography>
          </Grid>
          <Grid item xs={12} md={4} >
            <MuiMultiSelect
              list={selectedBusinessUnitClassificationList}
              label="Package Classification"
              value={
                classification_id || [selectedBusinessUnitClassificationList[0]]
              }
              defaultValue={
                classification_id || [selectedBusinessUnitClassificationList[0]]
              }
              isOptionEqualToValue={(option, value) =>
                option.value === value.value
              }
              getOptionLabel={(option) => option?.name || ""}
              handleChange={(value) => {
                setSub_classification_id([]);
                dispatch(GetSelectedBusinessUnitSubClassification(value?.id));
                setClassification_id(value);
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} >
            <MuiMultiSelect
              list={selectedBusinessUnitSubClassificationList}
              label="Package sub Classification"
              multiple={true}
              value={
                sub_classification_id || [
                  [selectedBusinessUnitSubClassificationList[0]],
                ]
              }
              defaultValue={
                sub_classification_id || [
                  [selectedBusinessUnitSubClassificationList[0]],
                ]
              }
              isOptionEqualToValue={(option, value) =>
                option.value === value.value
              }
              getOptionLabel={(option) =>
                option?.name ||
                selectedBusinessUnitSubClassificationList[0]?.name
              }
              handleChange={(value) => setSub_classification_id(value)}
            />
          </Grid>
          <Grid item xs={12} md={4} >
            <Button
              variant="contained"
              size="small"
              sx={{
                fontSize: "12px",
                height: "40px",
                marginRight: { xs: "0", md: "1rem" },
                width: { xs: "100%", md: "8rem" },
                float: "left",
              }}
              onClick={() => handlePermissions()}
            >
              {classificationMode ? "Update" : "Save"}
            </Button>
            <Button
              variant="contained"
              sx={{
                fontSize: "12px",
                height: "40px",
                width: { xs: "100%", md: "8rem" },
                float: "left",
                backgroundColor: "#FF706F",
              }}
              endIcon={<FlipCameraAndroidIcon />}
              onClick={() => handleReset()}
            >
              Reset
            </Button>
          </Grid>
        </Grid>
        {packagePermissionsList?.length !== 0 ? (
          <TableContainer sx={customTable} component={Paper}>
            <Table aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell>Services Classification</TableCell>
                  <TableCell>Services sub Classification</TableCell>
                  <TableCell align="center">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {packagePermissionsList?.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>{item?.classification_id?.name}</TableCell>
                    <TableCell>
                      {item?.sub_classification_id?.map((subItem) => (
                        <span key={subItem?.id}>{subItem?.name}, </span>
                      ))}
                    </TableCell>
                    <TableCell sx={tableCellIcons}>
                      <DeleteIcon
                        sx={iconStyle}
                        onClick={() => {
                          setActionId(true);
                          setOpenDelete(true);
                          setClassificationMode(index);
                        }}
                      />
                      <BorderColorIcon
                        sx={iconStyle}
                        onClick={() => handleUpdatePermission(item, index)}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <NoData value="Classifications" />
        )}
        <MuiModal
          open={openDelete}
          close={() => setOpenDelete(false)}
          isdelete={setIsConfirm}
        ></MuiModal>
      </Box>
    </Modal>
  );
};

export default ServicePermissionsModal;
