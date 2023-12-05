import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  Box,
  FormControlLabel,
  Checkbox,
  IconButton,
  Collapse,
} from "@mui/material";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { handlePermissions, handleRoleTableToggle } from "../config/RolesSlice";

const PermissionsTable = () => {
  const dispatch = useDispatch();
  const { permissionsList } = useSelector((state) => state.RolesSlice);
  // console.log(permissionsList)

  const [open, setOpen] = useState("");

  const handleChecked = (e, selectedId) => {
    const { checked, name } = e.target;
    const newState = permissionsList.map((obj) => {
      if (selectedId === obj?.id) {
        const newValue = obj?.subList.map((subItem) => {
          return {
            ...subItem,
            [name]: checked,
          };
        });
        return {
          ...obj,
          [name]: checked,
          subList: newValue,
        };
      } else {
        const newValue = obj?.subList.map((subItem) => {
          if (selectedId === subItem?.id) {
            return {
              ...subItem,
              [name]: checked,
            };
            // return {
            //   ...obj,
            //   [name]: checked ? null : false,
            //   subList: {
            //     ...subItem,
            //     [name]: checked,
            //   },
            // };
          }
          return subItem;
        });
        return {
          ...obj,
          // [name]: checked ? null : false,
          subList: newValue,
        };
      }
    });
    dispatch(handlePermissions(newState));
  };

  return (
    <>
      {permissionsList?.map((item, index) => (
        <TableBody key={item?.id}>
          <TableRow
            sx={{
              borderBottom: item?.role_check ? "none" : "1px solid #F5F5F5",
            }}
          >
            <TableCell sx={{ width: "7.5rem" }}>
              {item.value}
              <IconButton
                aria-label="expand row"
                size="small"
                onClick={() => {
                  console.log(!item?.role_check);
                  dispatch(
                    handleRoleTableToggle({
                      newValue: !item?.role_check,
                      index,
                    })
                  );
                  setOpen(item?.keyword);
                }}
              >
                {item?.role_check ? (
                  <KeyboardArrowUpIcon />
                ) : (
                  <KeyboardArrowDownIcon />
                )}
              </IconButton>
            </TableCell>
            <TableCell sx={{ width: "7.5rem" }}>
              <FormControlLabel
                control={
                  <Checkbox
                    size="sm"
                    name="read"
                    checked={item?.read || false}
                    onChange={(e) => handleChecked(e, item.id)}
                  />
                }
              />
            </TableCell>
            <TableCell sx={{ width: "7.5rem" }}>
              <FormControlLabel
                control={
                  <Checkbox
                    size="sm"
                    name="write"
                    checked={item?.write || false}
                    onChange={(e) => handleChecked(e, item.id)}
                  />
                }
              />
            </TableCell>
            <TableCell sx={{ width: "7.5rem" }}>
              <FormControlLabel
                control={
                  <Checkbox
                    size="sm"
                    name="delete"
                    checked={item?.delete || false}
                    onChange={(e) => handleChecked(e, item.id)}
                  />
                }
              />
            </TableCell>
            <TableCell sx={{ width: "7.5rem" }}>
              <FormControlLabel
                control={
                  <Checkbox
                    size="sm"
                    name="approve"
                    checked={item?.approve || false}
                    onChange={(e) => handleChecked(e, item.id)}
                  />
                }
              />
            </TableCell>
          </TableRow>
          <TableRow
          // sx={{
          //   display: open ? "table-row" : "none",
          // }}
          >
            <TableCell
              style={{
                paddingBottom: 0,
                paddingTop: 0,
                height: "auto",
              }}
              colSpan={5}
            >
              {item?.subList?.length !== 0 ? (
                <Collapse in={item?.role_check} timeout="auto" unmountOnExit>
                  <Box sx={{ margin: "0 -16px" }}>
                    <Table size="small" aria-label="simple table">
                      <TableBody>
                        {item?.subList?.map((subItem) => (
                          <TableRow key={subItem?.id}>
                            <TableCell
                              sx={{
                                fontSize: "12px !important",
                                width: "7.5rem",
                              }}
                            >
                              {subItem?.value}
                            </TableCell>
                            <TableCell
                              sx={{
                                fontSize: "12px !important",
                                width: "7.5rem",
                              }}
                            >
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    size="sm"
                                    name="read"
                                    checked={subItem?.read || false}
                                    onChange={(e) =>
                                      handleChecked(e, subItem.id)
                                    }
                                  />
                                }
                              />
                            </TableCell>
                            <TableCell
                              sx={{
                                fontSize: "12px !important",
                                width: "7.5rem",
                              }}
                            >
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    size="sm"
                                    name="write"
                                    checked={subItem?.write || false}
                                    onChange={(e) =>
                                      handleChecked(e, subItem.id)
                                    }
                                  />
                                }
                              />
                            </TableCell>
                            <TableCell
                              sx={{
                                fontSize: "12px !important",
                                width: "7.5rem",
                              }}
                            >
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    size="sm"
                                    name="delete"
                                    checked={subItem?.delete || false}
                                    onChange={(e) =>
                                      handleChecked(e, subItem.id)
                                    }
                                  />
                                }
                              />
                            </TableCell>
                            <TableCell
                              sx={{
                                fontSize: "12px !important",
                                width: "7.5rem",
                              }}
                            >
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    size="sm"
                                    name="approve"
                                    checked={subItem?.approve || false}
                                    onChange={(e) =>
                                      handleChecked(e, subItem.id)
                                    }
                                  />
                                }
                              />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </Box>
                </Collapse>
              ) : (
                <Collapse in={item?.role_check} timeout="auto" unmountOnExit>
                  <Box
                    sx={{
                      textAlign: "center",
                      padding: "0.5rem",
                      fontSize: "1rem",
                      textTransform: "uppercase",
                      color: "darkgray",
                      borderRadius: "5px",
                    }}
                  >
                    No Permission
                  </Box>
                </Collapse>
              )}
            </TableCell>
          </TableRow>
        </TableBody>
      ))}
    </>
  );
};

export default PermissionsTable;
