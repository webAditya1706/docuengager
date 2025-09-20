import AddIcon from "@mui/icons-material/Add";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { Box, Button, Tooltip } from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import Zoom from "@mui/material/Zoom";
import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import CustomLoader from "../components/CustomLoader";
import {
  Ad_LoaderReducer,
  Ad_ModalValuesReducer,
} from "../redux/adityaReducer";
import { GetAllFolders_Json_Redux } from "../redux/api_helper";
import { Json_GetSupplierListByProject } from "../redux/dev_chetan_api_helper";
import { setOpenCompanyModal } from "../redux/modalSlice";
import CompanyGrid from "./CompanyGrid";

export default function Companies({ chgObj, setChgObj }) {
  const { ad_Loader } = useSelector(({ aditya }) => aditya);
  let dispatch = useDispatch();
  const { clientListByProjectId: getCustomersByClient } = useSelector(
    (state) => state.dev_chetan
  );
  const [getFolder, setGetFolders] = React.useState([]);
  const [filterEnable, setFilterEnable] = React.useState(false);

  const [selectedFolder, setSelectedFolder] = React.useState({
    FolderID: "15",
    Folder: "Client",
  });
  const [searchQuery, setSearchQuery] = React.useState("");

  React.useEffect(() => {
    dispatch(Ad_LoaderReducer(true));
    pageLoadData();
  }, [dispatch]);

  const pageLoadData = async () => {
    await dispatch(
      GetAllFolders_Json_Redux(async function (res) {
        setGetFolders(res);
        setSelectedFolder(res[0]);
        dispatch(
          Ad_ModalValuesReducer({
            folder: res[0],
            company: null,
            contact: null,
          })
        );
        await dispatch(Json_GetSupplierListByProject(res[0]?.FolderID));
      })
    );
    setTimeout(() => {
      dispatch(Ad_LoaderReducer(false));
    }, 1000);
  };

  const getFolderObject = (event, value) => {
    if (value && value.FolderID) {
      setSelectedFolder(value);
      dispatch(
        Ad_ModalValuesReducer({ folder: value, company: null, contact: null })
      );
      dispatch(Json_GetSupplierListByProject(value.FolderID));
    }
  };

  const filteredContacts = getCustomersByClient?.filter((contact) =>
    Object.values(contact).some(
      (value) =>
        value &&
        value.toString().toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  const handleOpenCompanymodal = () => {
    dispatch(setOpenCompanyModal(true));
  };

  return ad_Loader ? (
    <CustomLoader />
  ) : (
    <>
      <Box className="relative">
        <Box className="search-area">
            <Box className="d-flex align-items-center justify-content-start justify-content-xl-end flex-wrap mb-1">
            <Box className="bg-white me-2 custom-autocomplete">
              <Autocomplete
                value={selectedFolder}
                disablePortal
                id="combo-box-demo"
                options={getFolder || []}
                getOptionLabel={(option) => option.Folder}
                onChange={getFolderObject}
                size="small"
                renderInput={(params) => (
                  <TextField {...params} label="Folder" />
                )}
                style={{ width: "240px" }}
              />
            </Box>

            <Tooltip
              title="Create Company"
              slots={{
                transition: Zoom,
              }}
              arrow
            >
              <Button
                className="min-width-auto"
                onClick={handleOpenCompanymodal}
              >
                <AddIcon className="text-black font-18" />
              </Button>
            </Tooltip>

            <Tooltip
              title="Filter"
              slots={{
                transition: Zoom,
              }}
              arrow
            >
              <Button
                className="min-width-auto"
                onClick={() => setFilterEnable(!filterEnable)}
              >
                <FilterAltIcon className="text-black font-18" />
              </Button>
            </Tooltip>
          </Box>
        </Box>
      </Box>
      {/* <hr /> */}
      <Box className="mt-0">
        <CompanyGrid
          dataSourceOptions={filteredContacts}
          selectedFolder={selectedFolder}
          filterEnable={filterEnable}
        />
      </Box>
    </>
  );
}
