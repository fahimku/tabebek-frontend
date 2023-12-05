import React, { useState, useEffect } from "react";
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  Autocomplete,
  Grid,
  Modal,
  Box,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import {
  cancelIconStyle,
  customInput,
  customTable,
  iconStyle,
  modalMain,
  tableCellIcons,
  title,
} from "../profile.style";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useDispatch, useSelector } from "react-redux";
import FlipCameraAndroidIcon from "@mui/icons-material/FlipCameraAndroid";
import {
  AddTaxApplied,
  DeleteTaxApplied,
  GetTaxApplied,
  UpdateTaxApplied,
} from "../config/CompanyProfileApi";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import DeleteIcon from "@mui/icons-material/Delete";
import CancelIcon from "@mui/icons-material/Cancel";
import { toast } from "react-toastify";
import MuiModal from "../../../components/ui/MuiModal";
import NoData from "../../../components/ui/NoData";
import { t } from "i18next";
import { country_list } from "../../../services/shared/SharedObjects";

const AddTaxModal = ({ open, close }) => {
  const dispatch = useDispatch();
  const { taxAppliedList } = useSelector((state) => state.CompanyProfileSlice);

  const [taxMode, setTaxMode] = useState(null);
  const [actionId, setActionId] = useState("");
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [addTaxObj, setAddTaxObj] = useState({
    precentage: "",
    description: "",
    exclude_nationality: [],
    account_type: "",
    is_inclusive: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    /^\s/.test(value)
      ? (value = "")
      : name === "precentage"
      ? value <= 100
        ? setAddTaxObj({ ...addTaxObj, [name]: value })
        : toast.warning("please enter with in 100 percent tax number")
      : setAddTaxObj({ ...addTaxObj, [name]: value });
  };

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteTaxApplied(actionId)).then(() => {
        dispatch(GetTaxApplied());
        setAddTaxObj({
          precentage: "",
          description: "",
          exclude_nationality: [],
          account_type: "",
        });
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleTax = () => {
    if (
      addTaxObj.precentage !== "" &&
      addTaxObj.description !== "" &&
      addTaxObj.account_type !== ""
    ) {
      if (taxMode !== null) {
        dispatch(
          UpdateTaxApplied({
            taxMode,
            addTaxObj,
          })
        ).then(() => {
          dispatch(GetTaxApplied());
          setAddTaxObj({
            precentage: "",
            description: "",
            exclude_nationality: [],
            account_type: "",
          });
          setTaxMode(null);
        });
      } else {
        dispatch(AddTaxApplied(addTaxObj)).then(() => {
          setAddTaxObj({
            precentage: "",
            description: "",
            exclude_nationality: [],
            account_type: "",
          });
          dispatch(GetTaxApplied());
          setTaxMode(null);
        });
      }
    } else {
      toast.warning("please fill all fields");
    }
  };

  const handleUpdateTax = (taxItem) => {
    setAddTaxObj({
      precentage: taxItem?.precentage,
      description: taxItem?.description,
      exclude_nationality: taxItem?.exclude_nationality_object,
      account_type: taxItem?.account_type,
      is_inclusive: taxItem?.is_inclusive,
    });
    setTaxMode(taxItem?.id);
  };

  return (
    <Modal
      open={open}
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
            setAddTaxObj({
              precentage: "",
              description: "",
              exclude_nationality: [],
              account_type: "",
            });
          }}
        />
        <Grid
          container
          spacing={2}
          sx={{
            marginBottom: "2rem",
          }}
        >
          <Grid item xs={12}>
            <Typography variant="h5" sx={title}>
              {t("add_tax")}
            </Typography>
          </Grid>
          <Grid item xs={12} lg={4}>
            <TextField
              fullWidth
              focused
              sx={customInput}
              label={t("tax_description")}
              variant="outlined"
              size="small"
              name="description"
              value={addTaxObj.description}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12} lg={4}>
            <TextField
              fullWidth
              focused
              inputProps={{ inputMode: "numeric", pattern: "[0-9]*" }}
              sx={customInput}
              label={t("tax_percentage")}
              variant="outlined"
              size="small"
              name="precentage"
              value={addTaxObj.precentage}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12} lg={4}>
            <FormControl sx={customInput} focused fullWidth>
              <InputLabel id="account">{t("account")}</InputLabel>
              <Select
                labelId="account"
                label={t("account")}
                size="small"
                name="account_type"
                defaultValue={addTaxObj.account_type | ""}
                value={addTaxObj.account_type}
                onChange={handleChange}
              >
                <MenuItem
                  sx={{
                    justifyContent: "center",
                  }}
                  value={20}
                >
                  Twenty
                </MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={4}>
            <Autocomplete
              multiple
              id="tags-outlined"
              name="exclude_nationality"
              size="small"
              filterSelectedOptions
              getOptionLabel={(option) => option.label}
              sx={customInput}
              options={country_list}
              defaultValue={addTaxObj.exclude_nationality || []}
              value={addTaxObj.exclude_nationality || []}
              onChange={(e, value) => {
                setAddTaxObj({
                  ...addTaxObj,
                  exclude_nationality: value,
                });
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  focused
                  label={t("exclude_nationality")}
                  inputProps={{
                    ...params.inputProps,
                    autoComplete: "new-password",
                  }}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControlLabel
              label={t("is_inclusive")}
              control={
                <Checkbox
                  size="sm"
                  checked={addTaxObj.is_inclusive || false}
                  onChange={(e) =>
                    setAddTaxObj({
                      ...addTaxObj,
                      is_inclusive: e.target.checked,
                    })
                  }
                />
              }
            />
          </Grid>
          <Grid item xs={12} md={4} display="flex" justifyContent="flex-end">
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
              onClick={handleTax}
            >
              {taxMode ? t("update") : t("save")}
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
              onClick={() => {
                setAddTaxObj({
                  precentage: "",
                  description: "",
                  exclude_nationality: "",
                  account_type: "",
                });
                setTaxMode(null);
              }}
            >
              {t("reset")}
            </Button>
          </Grid>
        </Grid>
        {taxAppliedList?.total_rows !== 0 ? (
          <>
            <TableContainer sx={customTable} component={Paper}>
              <Table aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>{t("tax_description")}</TableCell>
                    <TableCell>{t("tax_percentage")}</TableCell>
                    <TableCell>{t("account")}</TableCell>
                    <TableCell>{t("exclude_nationality")}</TableCell>
                    <TableCell align="center">{t("action")}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {taxAppliedList?.data?.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.description}</TableCell>
                      <TableCell>{`${item.precentage}%`}</TableCell>
                      <TableCell>{item.account_type}</TableCell>
                      <TableCell>{item.exclude_nationality}</TableCell>
                      {/* {item.exclude_nationality?.map((exValue) => (
                        <TableCell key={exValue?.value}>
                          {exValue?.label}
                        </TableCell>
                      ))} */}
                      <TableCell sx={tableCellIcons}>
                        <DeleteIcon
                          sx={iconStyle}
                          onClick={() => {
                            setActionId(item.id);
                            setOpenDelete(true);
                          }}
                        />
                        <BorderColorIcon
                          sx={iconStyle}
                          onClick={() => handleUpdateTax(item)}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        ) : (
          <NoData value="Taxes" />
        )}
        <MuiModal
          open={openDelete}
          close={() => setOpenDelete(false)}
          isdelete={setIsConfirm}
        >
          Do you want to remove?
        </MuiModal>
      </Box>
    </Modal>
  );
};

export default AddTaxModal;
