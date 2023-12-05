import * as React from "react";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import {
  Link as RouterLink,
  useLocation,
  useParams,
  useRoutes,
} from "react-router-dom";
import { useRouter } from "../../../hooks/useRouter";
// import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

const breadcrumbNameMap = {
  "/company/update": "update",
  "/company": "company",

  "/business-unit": "business unit",
  "/business-unit/list/create": "create",
  "/business-unit/update/:id": "update",

  "/users": "users",
  "/users/create": "create",
  "/users/update/:id": "update",
  "/users/roles": "roles",
  "/users/roles/create": "create",
  "/users/roles/update/:id": "update",

  "/services": "services",
  "/services/list": "list",
  "/services/list/create": "create",
  "/services/list/update": "update",
  "/services/shared-list": "shared-list",
  "/services/create": "create",
  "/services/update/:id": "update",


  "/customers": "customers",
  "/customers/create": "create",
  "/customers/update": "update",
  "/customers/view": "view",

};

export const LinkRouter = (props) => <Link {...props} component={RouterLink} />;

const MuiBreadCrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  return (
    <Breadcrumbs
      aria-label="breadcrumb"
      // separator={<KeyboardArrowRightIcon />}
      sx={{
        margin: "1rem 0",
        fontSize: "14px",
      }}
    >
      {/* <LinkRouter underline="hover" color="inherit" to="/">
        Home
      </LinkRouter> */}
      {pathnames.map((value, index) => {
        const last = index === pathnames.length - 1;
        const to = `/${pathnames.slice(0, index + 1).join("/")}`;
        // const to = `${value}/`;

        return last ? (
          <Typography
            color="text.primary"
            sx={{
              color: "primary.main",
            }}
            key={to}
          >
            {breadcrumbNameMap[to]}
            {/* {to} */}
          </Typography>
        ) : (
          <LinkRouter underline="hover" color="inherit" to={to} key={to}>
            {breadcrumbNameMap[to]}
            {/* {to} */}
          </LinkRouter>
        );
      })}
    </Breadcrumbs>
  );
};

export default MuiBreadCrumbs;
