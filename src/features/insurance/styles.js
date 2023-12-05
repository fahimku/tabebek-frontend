import {
  Avatar,
  Box,
  Container,
  FormControl,
  Grid,
  Icon,
  OutlinedInput,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import SystemUpdateAltIcon from "@mui/icons-material/SystemUpdateAlt";
import { styled } from "@mui/material/styles";
import MoreVertIcon from "@mui/icons-material/MoreVert";

// simple
// export const SvgIconStyle = {
//   fontSize: "20px",
//   fill: (theme) => theme.palette.primary.main,
//   cursor: "pointer",
//   margin: "0 10px",
//   "&:hover": {
//     fill: (theme) => theme.palette.btnColor.main,
//   },
// };

// styled

export const InsuranceBoardWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  margin: "1rem 0",
  padding: "1.2rem",
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.common.white,
  borderRadius: "5px",
  height: "6rem",
}));

export const InsuranceBoardcard = styled(Typography)(({ theme }) => ({
  borderLeft: `1px solid ${theme.palette.common.white}`,
  padding: "0 1rem",
  textAlign: "center"
}));

export const InsuranceBoardTitle = styled(Typography)(({ theme }) => ({
  color: `${theme.palette.common.white}`,
  //   fontSize: "1.1rem",
}));

export const InsuranceBoardNumber = styled(Typography)(({ theme }) => ({
  color: `${theme.palette.common.white}`,
  fontSize: "1.5rem",
  fontWeight: "bold",
}));
