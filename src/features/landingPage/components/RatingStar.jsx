import { Box } from "@material-ui/core";
import React, { useState } from "react";
import { Rating } from "react-simple-star-rating";

const RatingStar = () => {
  const [rating, setRating] = useState(3);

  // Catch Rating value
  const handleRating = (rate) => {
    setRating(rate);

    // other logic
  };
  // Optinal callback functions
  const onPointerEnter = () => console.log("Enter");
  const onPointerLeave = () => console.log("Leave");
  const onPointerMove = (value, index) => console.log(value, index);

  return (
    <Box>
      <Rating
        onClick={handleRating}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onPointerMove={onPointerMove}
        size={20}
        /* Available Props */
      />
    </Box>
  );
};
export default RatingStar;
