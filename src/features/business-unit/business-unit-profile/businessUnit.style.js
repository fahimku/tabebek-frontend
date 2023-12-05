import theme from "../../../theme";

const { primary, gray } = theme.palette;

const businessUnitTabs = {
  display: "flex",
  alignItems: "center",
  // justifyContent: { xs: "center", sm: "flex-start" },
  flexWrap: "wrap",
  marginTop: "10px",
};

const buCard = {
  position: "relative",
  display: "flex",
  alignItems: "center",
  borderRadius: "10px",
  background: "#FFFFFF",
  boxShadow: "0px 0 6px rgb(185 185 185 / 24%)",
  "& .editIcon": {
    fill: gray.dark,
    fontSize: { xs: "16px", xxxl: "20px" },
    position: "absolute",
    top: "5px",
    right: "10px",
    cursor: "pointer",
    "& :hover": {
      fill: "red",
    },
  },
  "& .buLogoImg": {
    width: { xs: "10rem", xxxl: "154px" },
    height: { xs: "auto", xxxl: "106px" },
    margin: { xs: "14px", xl: "18px", xxxl: "25px" },
    borderRadius: "5px",
  },
  "& .buCardDesc": {
    width: "50%",
    "& .MuiTypography-root": {
      color: primary.light,
      fontSize: { xs: "12px", lg: "14px" },
      textTransform: "uppercase",
      span: {
        color: gray.dark,
      },
    },
  },
};

const tobTabs = {
  fontSize: { xs: "12px", md: "14px" },
  // width: { xs: "100%", sm: "8rem", xl: "10rem" },
  height: "40px",
  marginRight: { xs: "0", sm: "10px", xl: "30px" },
  marginBottom: { xs: "10px", xxxl: "0" },
  textTransform: "capitalize",
};

const integrationCard = {
  padding: "20px",
  position: "relative",
  borderRadius: "10px",
  background: "#FFFFFF",
  boxShadow: "0px 10px 40px rgba(0, 0, 0, 0.24)",
  height: { xs: "100%", md: "18rem" },

  "& .cardWrapper": {
    display: { xs: "block", md: "flex" },
    justifyContent: "space-between",
  },

  "& .inputBox": {
    margin: "20px 0",
  },
  "& .MuiAvatar-img": {
    width: "auto",
    height: "auto",
  },
  "& .migrationLogo": {
    width: { xs: "120px", xxxl: "154px" },
    height: { xs: "90px", xxxl: "106px" },
    borderRadius: "5px",
  },

  "& .bottomSection": {
    display: { xs: "block", md: "flex" },
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "12px",
  },
};

export { businessUnitTabs, buCard, tobTabs, integrationCard };
