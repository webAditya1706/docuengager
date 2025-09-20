import { Box, Typography } from "@mui/material";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Tooltip from "@mui/material/Tooltip";
import React, { useEffect, useState } from "react";
// import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import AddIcon from "@mui/icons-material/Add";
import ApartmentIcon from "@mui/icons-material/Apartment";
import CreateIcon from "@mui/icons-material/Create";
import PersonIcon from "@mui/icons-material/Person";
import RefreshIcon from "@mui/icons-material/Refresh";
import Zoom from "@mui/material/Zoom";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import LinkDropDown from "../../../components/LinkDropDown";
import { useLocalStorage } from "../../../custom-hook/useLocalStorage";
import EditContactModal from "../../../modals/EditContactModal";
import {
  Ad_ModalValuesReducer,
  EditCompanyOpenMdalReducer,
  EditContactOpenMdalReducer,
} from "../../../redux/adityaReducer";
import {
  Json_GetClientAddresses_Redux,
  Json_GetClientCardDetails_Redux,
  Json_GetConfiguration,
  Json_Portal_GetClientListByEmail_Redux,
} from "../../../redux/ak_api_helper";
import {
  getClientIdMethod_Redux,
  getClientIdName_Redux,
  getContactEmailID_Redux,
  getFolderObject_Redux,
} from "../../../redux/akSlice";
import {
  GetAllFolders_Json_Redux,
  GetAllReceivedMessages_Json_Redux,
  GetAllReceivedMessagesByFolder_Json_Redux,
  GetAllSentMessagesByFolder_Json_Redux,
  GetClientsByFolder_Json_Redux,
  GetRetractedMessages_Json_Redux,
  Json_GetAccountUsersContactsByClient_Redux,
} from "../../../redux/api_helper";
import { getAllContactsByClientID } from "../../../redux/dev_chetan_api_helper";
import { handleOpenContactModal } from "../../../redux/docuSlice";
import { setOpenCompanyModal } from "../../../redux/modalSlice";
import { useGetUserSentMessage } from "../../../utils/RequestsFunction";

function PortalMessagesFilters({ filterType }) {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(Json_Portal_GetClientListByEmail_Redux());
    // refreshData();
  }, []);

  const [getFolder, setGetFolders] = React.useState([]);
  const [getClientsByFolder, setClientsByFolder] = React.useState([]);
  const [getCustomersByClient, setCustomersByClient] = React.useState([]);
  const [folderSet, setfolderId] = React.useState(0);
  const [clientSet, setClientCode] = React.useState("");
  const [shakingClass, setShakingClass] = React.useState(false);

  const [params, setsearchParams] = useSearchParams();
  const argno = params.get("argno");
  const folderId = params.get("folderId");
  //Set label
  const [folerLabelSet, setFolderLabel] = React.useState("All");
  const [clientLabelSet, setClientLabel] = React.useState("All");
  const [contactLabelSet, setContactLabel] = React.useState("All");
  useEffect(() => {
    if (folderId && getFolder.length > 0) {
      let obj = getFolder.find(
        (data) => Number(data?.FolderID) === Number(folderId)
      );
      getFolderObject(folderId, obj);
    }
  }, [folderId, getFolder]);

  useEffect(() => {
    if (argno && getClientsByFolder.length > 0) {
      let obj = getClientsByFolder.find((data) => data?.ClientID == argno);
      if (obj) {
        getClientIdMethod(argno, obj);
      }
    }
  }, [argno, getClientsByFolder]);

  let objReq = useLocalStorage("accid");
  const [FolderObject, setFolderObject] = useState();
  const [ClientIdMethod, setClientIdMethod] = useState();
  const fetchSentUserMessages = useGetUserSentMessage();
  const [editContactModal, setEditContactModal] = useState(false);
  // dropdown
  const [EditanchorEl, EditsetAnchorEl] = React.useState(null);
  const Editopen = Boolean(EditanchorEl);
  const EdithandleClick = (event) => {
    if (clientLabelSet === "All" || clientLabelSet === "Select") {
      toast.warning("Please select folder and client");
      setShakingClass(true);
      // Reset the shake after the animation duration (500ms in this case)
      setTimeout(() => setShakingClass(false), 500);

      return;
    }
    EditsetAnchorEl(event.currentTarget);
  };
  const EdithandleClose = () => {
    EditsetAnchorEl(null);
  };

  const hanleModalOpne = () => {
    // dispatch(setOpenCompanyModal(true));
    dispatch(EditCompanyOpenMdalReducer(true));
  };
  const hanleModalOpneContact = () => {
    // dispatch(handleOpenContactModal(true));
    dispatch(EditContactOpenMdalReducer());
    setEditContactModal(true);
  };
  // dropdown
  const [AddanchorEl, AddsetAnchorEl] = React.useState(null);
  const Addopen = Boolean(AddanchorEl);
  const AddhandleClick = (event) => {
    AddsetAnchorEl(event.currentTarget);
  };
  const AddhandleClose = () => {
    AddsetAnchorEl(null);
  };
  const createClient = () => {
    AddsetAnchorEl(null);
    dispatch(setOpenCompanyModal(true));
  };
  //Added all filters data by 1 jun 2023
  React.useEffect(() => {
    dispatch(
      GetAllFolders_Json_Redux(function (res) {
        if (Array.isArray(res)) {
          setGetFolders(res);
          dispatch(
            Ad_ModalValuesReducer({
              folder: res[0],
              company: null,
              contact: null,
            })
          );
        }
      })
    );
    dispatch(Json_GetConfiguration());
  }, [dispatch]);

  const [isVisible, setIsVisible] = useState(false);
  const getFolderObject = (event, value) => {
    setIsVisible(true);
    if (value && value.FolderID) {
      dispatch(getFolderObject_Redux(`${value.FolderID}`));
      dispatch(
        Ad_ModalValuesReducer({ folder: value, company: null, contact: null })
      );
      setFolderObject(value.FolderID);
      setFolderLabel(value.Folder); //Set folder label
      setClientLabel("Select");
      setContactLabel("Select");
      const newObj = { ...objReq, folder: parseInt(value.FolderID) };
      dispatch(
        GetClientsByFolder_Json_Redux(newObj, function (res) {
          setClientsByFolder(res);
        })
      );

      //Filter data sections
      setfolderId(parseInt(value.FolderID));
    } else {
      setClientsByFolder([]);
    }
  };

  //Get custome r details clients and folders
  const getClientIdMethod = async (event, value) => {
    console.log(
      "🚀 ~ PortalMessagesFilters.jsx:182 ~ getClientIdMethod ~ value:",
      value
    );
    EditsetAnchorEl(null);
    const updatedParams = new URLSearchParams(params);
    updatedParams.delete("contactNo"); // Remove the 'contactNo' parameter
    setsearchParams(updatedParams); // Update the URL
    // console.log("getClientIdMethod called with value: ", value);
    setIsVisible(true);

    if (value) {
      dispatch(getClientIdMethod_Redux(`${value.ClientID}`));
      dispatch(getClientIdName_Redux(`${value.Client}`));
      dispatch(Ad_ModalValuesReducer({ company: value, contact: null }));
      setContactLabel("Select");
      setClientIdMethod(value.ClientID);
      setClientLabel(value.Client);

      let filterClientObj = {
        accid: objReq.accid,
        email: objReq.email,
        password: objReq.password,
        emailAddress: "",
        folder: folderSet,
        ccode: value.ClientID,
      };

      console.log(`Contact obj=============${filterType} : `, filterClientObj);
      if (filterType == 1) {
        dispatch(
          GetAllSentMessagesByFolder_Json_Redux(
            filterClientObj,
            function (res) {}
          )
        );
      } else if (filterType == 2) {
        //recieved messages
        dispatch(
          GetAllReceivedMessagesByFolder_Json_Redux(
            filterClientObj,
            function (res) {}
          )
        );
      } else {
        dispatch(
          GetRetractedMessages_Json_Redux(filterClientObj, function (res) {})
        );
      }

      const contactObj = {
        agrno: objReq.accid,
        Email: objReq.email,
        password: objReq.password,
        Clientid: value.ClientID,
      };

      dispatch(
        Json_GetAccountUsersContactsByClient_Redux(contactObj, function (res) {
        })
      );

      const contactList = await dispatch(
        getAllContactsByClientID(value.ClientID, FolderObject)
      );

      if (contactList && contactList.length > 0) {
        const filterContact = contactList.filter(
          (contact) => contact?.OriginatorNo === value.ClientID
        );
        setCustomersByClient(filterContact);
      }
    } else {
      setCustomersByClient([]);
    }
    const body = {
      agrno: localStorage.getItem("agrno"),
      Email: localStorage.getItem("Email"),
      password: localStorage.getItem("password"),
    };

    const clientCardData = {
      ...body,
      intProjectId: FolderObject,
      strOrignatorNumber: value?.ClientID,
    };

    const clientAddress = {
      ...body,
      clientId: value.ClientID,
    };

    setTimeout(() => {
      dispatch(Json_GetClientCardDetails_Redux(clientCardData));
    }, 1000);

    setTimeout(() => {
      dispatch(Json_GetClientAddresses_Redux(clientAddress));
    }, 1000);
  };

  const getContactfilters = (event, value) => {
    setsearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      newParams.set("contactNo", value?.ContactNo);
      return newParams;
    });
    dispatch(Ad_ModalValuesReducer({ contact: value }));
    dispatch(getContactEmailID_Redux(`${value["E-Mail"]}`));
    // localStorage.setItem('getContactEmailID', `${value.EmailId}`);
    setIsVisible(true);
    setContactLabel(
      value.Title + " " + value["First Name"] + " " + value["Last Name"]
    );
    let filterContactObj = {
      accid: objReq.accid,
      email: objReq.email,
      password: objReq.password,
      emailAddress: value["E-Mail"] ? value["E-Mail"] : objReq.EmailId,
      folder: folderSet,
      ccode: clientSet,
    };
    if (filterType == 1) {
      dispatch(
        GetAllSentMessagesByFolder_Json_Redux(
          filterContactObj,
          function (res) {}
        )
      );
    } else if (filterType == 2) {
      //recieved messages
      dispatch(
        GetAllReceivedMessagesByFolder_Json_Redux(
          filterContactObj,
          function (res) {}
        )
      );
    } else {
      dispatch(
        GetRetractedMessages_Json_Redux(filterContactObj, function (res) {})
      );
    }
  };

  //Create contact and open modal by click contact
  const createContactModalOpen = () => {
    AddsetAnchorEl(null);
    dispatch(handleOpenContactModal(true));
  };

  const refreshData = () => {
    let receivedObj = {
      accid: objReq.accid,
      email: objReq.email,
      password: objReq.password,
      ccode: "",
      // emailAddress: "",
    };

    if (Number(filterType) === 1) fetchSentUserMessages(); // Call the function returned by the hook
    if (Number(filterType) === 2)
      dispatch(
        GetAllReceivedMessages_Json_Redux(receivedObj, function (res) {})
      );
    if (Number(filterType) === 3) {
      let retrackObj = {
        accid: objReq.accid,
        email: objReq.email,
        password: objReq.password,
        ccode: "",
        emailAddress: "",
      };
      dispatch(GetRetractedMessages_Json_Redux(retrackObj, function (res) {}));
    }

    dispatch(getFolderObject_Redux(`${"All"}`));
    setFolderLabel("All");
    dispatch(getClientIdName_Redux(`${"All"}`));
    setContactLabel("All");
    setClientLabel("All");
    setContactLabel("All");

    const updatedParams = new URLSearchParams(params);
    updatedParams.delete("contactNo"); // Remove the 'contactNo' parameter
    setsearchParams(updatedParams); // Update the URL
  };

  const closeContactModal = () => {
    setEditContactModal(false);
  };

  return (
    <Box className="d-flex justify-content-between flex-wrap">
      {/* {loading ? 'Loading...' : ''} */}
      {getFolderObject && getFolderObject.length > 0 && (
        <Box className="d-flex flex-wrap">
          <Box
            className={`d-flex align-items-center me-1 shake-element ${
              shakingClass ? "shake" : ""
            }`}
          >
            <Typography className="lato-medium font-12" variant="Body1">
              Folder:
            </Typography>

            <LinkDropDown
              label={folerLabelSet}
              ddType={"1"}
              dataOpt={getFolder || []}
              changeMethod={getFolderObject}
              isVisible={isVisible}
              setIsVisible={setIsVisible}
            />
          </Box>
          <Box
            className={`d-flex align-items-center me-1 shake-element ${
              shakingClass ? "shake" : ""
            }`}
          >
            <Typography className="lato-medium font-12" variant="Body1">
              Client:
            </Typography>

            <LinkDropDown
              label={clientLabelSet}
              ddType={"2"}
              dataOpt={getClientsByFolder || []}
              changeMethod={getClientIdMethod}
              isVisible={isVisible}
              setIsVisible={setIsVisible}
            />
          </Box>
          <Box className="d-flex align-items-center me-1">
            <Typography className="lato-medium font-12" variant="Body1">
              Contact:
            </Typography>
            <LinkDropDown
              label={contactLabelSet}
              ddType={"3"}
              dataOpt={getCustomersByClient || []}
              changeMethod={getContactfilters}
              isVisible={isVisible}
              setIsVisible={setIsVisible}
            />
          </Box>
        </Box>
      )}

      <Box className="d-flex">
        <Tooltip
          title="Edit"
          slots={{
            transition: Zoom,
          }}
          arrow
        >
          <Button className="min-width-auto" onClick={EdithandleClick}>
            <CreateIcon className="text-black font-18" />
          </Button>
        </Tooltip>

        {clientLabelSet != "All" && clientLabelSet != "Select" && (
          <Menu
            id="basic-menu"
            anchorEl={EditanchorEl}
            open={Editopen}
            onClose={EdithandleClose}
            MenuListProps={{
              "aria-labelledby": "basic-button",
            }}
          >
            {ClientIdMethod && (
              <MenuItem onClick={hanleModalOpne}>
                <PersonIcon className="me-2" /> Client
              </MenuItem>
            )}
            {contactLabelSet != "All" && contactLabelSet != "Select" && (
              <MenuItem onClick={hanleModalOpneContact}>
                <ApartmentIcon className="me-2" /> Contact
              </MenuItem>
            )}
          </Menu>
        )}

        <Tooltip
          title="Add"
          slots={{
            transition: Zoom,
          }}
          arrow
        >
          <Button className="min-width-auto" onClick={AddhandleClick}>
            <AddIcon className="text-black font-18" />
          </Button>
        </Tooltip>
        <Menu
          className="custom-dropdown"
          id="basic-menu"
          anchorEl={AddanchorEl}
          open={Addopen}
          onClose={AddhandleClose}
          MenuListProps={{
            "aria-labelledby": "basic-button",
          }}
        >
          <MenuItem onClick={createClient}>
            <PersonIcon className="me-2" /> Client
          </MenuItem>
          {contactLabelSet && (
            <MenuItem onClick={createContactModalOpen}>
              <ApartmentIcon className="me-2" /> Contact
            </MenuItem>
          )}
        </Menu>

        <Tooltip
          title="Refresh"
          slots={{
            transition: Zoom,
          }}
          arrow
        >
          <Button className="min-width-auto">
            <RefreshIcon className="text-black font-18" onClick={refreshData} />
          </Button>
        </Tooltip>
      </Box>

      {
        <EditContactModal
          open={editContactModal}
          close={closeContactModal}
          refreshData={refreshData}
        />
      }
    </Box>
  );
}

export default PortalMessagesFilters;
