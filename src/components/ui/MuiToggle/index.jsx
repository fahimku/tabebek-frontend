import React, { useState } from "react";
import { ToggleGroup } from "../../../services/shared/sharedStyle";

const MuiToggle = (props) => {
  const { children, border } = props;
  const [alignment, setAlignment] = useState("active");

  return (
    <ToggleGroup
      value={alignment}
      exclusive
      onChange={(e, newAlignment) => setAlignment(newAlignment)}
      aria-label="services Platform"
      fullWidth
      sx={{
        border: border || "none",
      }}
    >
      {children}
    </ToggleGroup>
  );
};

export default MuiToggle;
