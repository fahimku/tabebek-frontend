import React from "react";
import PropTypes from "prop-types";
import { useTheme } from "@emotion/react";

const MuiIcon = (props) => {
  const theme = useTheme();
  const iconStyle = {
    fontSize: "20px",
    fill: theme.palette.primary.main,
    margin: "0 5px",
    "&:hover": {
      fill: theme.palette.btnColor.main,
    },
  };

  const styledImage = React.cloneElement(props.statusImage, {
    style: iconStyle,
  });
  return styledImage;
};

MuiIcon.propTypes = {
  statusImage: PropTypes.element,
};

export default MuiIcon;
