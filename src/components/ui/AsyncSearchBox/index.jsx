import { CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import PropTypes from "prop-types";
import MuiAutoComplete from "../../form/MuiAutoComplete";

const sleep = (delay = 0) =>
  new Promise((resolve) => {
    setTimeout(resolve, delay);
  });

const AsyncSearchBox = ({
  label,
  name,
  placeholder,
  optionLabel,
  searchApi,
  onObjChange,
  handleOnOpen,
}) => {
  const dispatch = useDispatch();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [searchObj, setSearchObj] = useState(null);
  const [searchedList, setSearchedList] = useState([]);
  let loading = open && search?.length !== 0 && searchedList?.length === 0;

  useEffect(() => {
    let active = true;

    if (!loading) {
      return undefined;
    }

    (async () => {
      await sleep(1e3);

      if (active) {
        dispatch(searchApi(search))
          .unwrap()
          .then(({ data: { data } }) => {
            setSearchedList(data);
            loading = false;
          });
      }
    })();

    return () => {
      active = false;
    };
  }, [loading]);

  useEffect(() => {
    if (!open) {
      setSearchedList([]);
    }
  }, [open]);

  const handleSearchObj = (newValue) => {
    onObjChange(newValue);
    setSearchObj(newValue);
    setSearch("");
  };

  return (
    <MuiAutoComplete
      label={label}
      name={name}
      open={open}
      onOpen={() => {
        handleOnOpen();
        setSearchObj(null);
        setOpen(true);
      }}
      onClose={() => {
        setOpen(false);
      }}
      placeholder={placeholder}
      loading={loading}
      list={searchedList}
      getOptionLabel={optionLabel}
      inputValue={search}
      onInputChange={(newValue) => setSearch(newValue)}
      value={searchObj}
      changehandler={(newValue) => handleSearchObj(newValue)}
      endIcon={loading && <CircularProgress color="inherit" size={20} />}
    />
  );
};

AsyncSearchBox.propTypes = {
  label: PropTypes.string,
  name: PropTypes.string,
  placeholder: PropTypes.string,
  optionLabel: PropTypes.func,
  searchApi: PropTypes.func,
  onObjChange: PropTypes.func,
  handleOnOpen: PropTypes.func,
};

AsyncSearchBox.defaultProps = {
  label: "",
  name: "",
  placeholder: "search..",
  optionLabel: () => null,
  searchApi: () => null,
  onObjChange: () => null,
  handleOnOpen: () => null,
};

export default AsyncSearchBox;
