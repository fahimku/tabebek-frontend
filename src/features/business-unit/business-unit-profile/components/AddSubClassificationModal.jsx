import React, { useState, useEffect } from "react";
import {
  TextField,
  Typography,
  Grid,
  Modal,
  Box,
  Button,
  TablePagination,
} from "@mui/material";
import {
  cancelIconStyle,
  customInput,
  gridStyle,
  modalMain,
  title,
  customTable,
  iconStyle,
  paginationStyle,
  tableCellIcons,
} from "../../../comapny-profile/profile.style";
import { useDispatch, useSelector } from "react-redux";
import CancelIcon from "@mui/icons-material/Cancel";
import FlipCameraAndroidIcon from "@mui/icons-material/FlipCameraAndroid";
import {
  AddClassifications,
  DeleteClassification,
  GetClassification,
  GetSubClassification,
  UpdateClassification,
} from "../config/BusinessUnitApi";
import DeleteIcon from "@mui/icons-material/Delete";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import NoData from "../../../../components/ui/NoData";
import MuiModal from "../../../../components/ui/MuiModal";

const AddSubClassificationModal = ({ open, close, parent_id }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { subClassificationsList, singleBusinessUnitData } = useSelector(
    (state) => state.BusinessUnitProfileSlice
  );

  const [subclassificationName, setSubclassificationName] = useState();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [updateItem, setUpdateItem] = useState(null);
  const [actionId, setActionId] = useState("");
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  let body = {
    id: parent_id,
    pagination: {
      start_point: page,
      limit: rowsPerPage,
    },
  };

  // useEffect(() => {
  //   dispatch(GetSubClassification(body));
  // }, []);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteClassification(actionId)).then(() => {
        dispatch(GetSubClassification(body));
        setSubclassificationName("");
        setIsConfirm(false);
        setOpenDelete(false);
        setSubclassificationName("");
        setUpdateItem("");
      });
    }
  }, [isConfirm]);

  const handleClassification = () => {
    if (subclassificationName !== "") {
      if (updateItem !== null) {
        const addObj = {
          id: updateItem.id,
          name: subclassificationName,
          parent_id: parent_id,
          business_unit_id: id || singleBusinessUnitData?.id,
        };
        dispatch(UpdateClassification(addObj)).then(() => {
          dispatch(GetSubClassification(body));
          dispatch(
            GetClassification({
              id: id,
              pagination: {
                start_point: page,
                limit: rowsPerPage,
              },
            })
          );
          setSubclassificationName("");
          setUpdateItem(null);
        });
      } else {
        const addObj = {
          name: subclassificationName,
          parent_id: parent_id,
          business_unit_id: id || singleBusinessUnitData?.id,
        };
        dispatch(AddClassifications(addObj)).then(() => {
          dispatch(GetSubClassification(body));
          dispatch(
            GetClassification({
              id: id,
              pagination: {
                start_point: page,
                limit: rowsPerPage,
              },
            })
          );
          setSubclassificationName("");
        });
      }
    } else {
      toast.warning("please fill Name.");
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
    dispatch(GetSubClassification(parent_id));
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value));
    setPage(0);
    dispatch(GetSubClassification(parent_id));
  };

  return (
    <Modal
      open={open}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={modalMain}>
        <CancelIcon sx={cancelIconStyle} onClick={() => close()} />
        <Grid
          container
          spacing={5}
          sx={{
            marginBottom: "3rem",
          }}
        >
          <Grid item xs={12}>
            <Typography variant="h5" sx={title}>
              Add Sub-Classifications
            </Typography>
          </Grid>
          <Grid item xs={12} lg={6} >
            <TextField
              fullWidth
              focused
              sx={customInput}
              label="Sub Clasification"
              variant="outlined"
              size="small"
              value={subclassificationName}
              onChange={(e) => setSubclassificationName(e.target.value)}
            />
          </Grid>
          <Grid item xs={12} lg={6} >
            <Button
              variant="contained"
              sx={{
                fontSize: "12px",
                marginRight: { xs: "0", md: "1rem" },
                marginBottom: { xs: "1rem", md: "0" },
                height: "40px",
                width: { xs: "100%", md: "8rem" },
              }}
              onClick={handleClassification}
            >
              {updateItem ? "UPDATE" : "SAVE"}
            </Button>
            <Button
              variant="contained"
              sx={{
                fontSize: "12px",
                height: "40px",
                width: { xs: "100%", md: "8rem" },
                backgroundColor: "#FF706F",
              }}
              endIcon={<FlipCameraAndroidIcon />}
              onClick={() => {
                setSubclassificationName("");
                setUpdateItem("");
              }}
            >
              Reset
            </Button>
          </Grid>
        </Grid>
        {subClassificationsList?.total_rows !== 0 ? (
          <>
            <TableContainer sx={customTable} component={Paper}>
              <Table aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>Sub Classification</TableCell>
                    <TableCell align="center">Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {subClassificationsList?.data?.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.name}</TableCell>
                      <TableCell sx={tableCellIcons}>
                        <BorderColorIcon
                          sx={iconStyle}
                          onClick={() => {
                            setUpdateItem(item);
                            setSubclassificationName(item.name);
                          }}
                        />
                        <DeleteIcon
                          sx={iconStyle}
                          onClick={() => {
                            setActionId(item.id);
                            setOpenDelete(true);
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              component="div"
              sx={paginationStyle}
              rowsPerPageOptions={[10, 25, 50, 100]}
              count={subClassificationsList?.total_rows}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </>
        ) : (
          <NoData value="Classification" />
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

export default AddSubClassificationModal;
