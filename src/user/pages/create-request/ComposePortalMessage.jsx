// import React, { useEffect } from 'react';
import { Box, Button, Grid, TextField } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import AutoComplete from "../../../components/AutoComplete";
import CheckboxesMultiSelectTags from "../../../components/CheckBoxesMultiSelectTags";
import { useLocalStorage } from "../../../custom-hook/useLocalStorage";
import {
  GetAllFolders_Json_Redux,
  GetClientsByFolder_Json_Redux,
  GetPortalDocReqTemplates_Json_Redux,
  GetSectionsByFolder_Json_Redux,
  GetUsersEmailSignature_Json_Redux,
  Json_GetForwardUserList_Redux,
  Json_GetWebTemplatesList_Redux,
} from "../../../redux/api_helper";
// import Button from '@mui/material/Button';
import { v4 as uuidv4 } from "uuid";
import {
  handleOpenContactModal,
  setComposePortalMgsObj_Redux,
  setGUID_Redux,
} from "../../../redux/docuSlice";
// import AddIcon from '@mui/icons-material/Add';
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import { useLocation } from "react-router-dom";

import { SimpleTreeView } from "@mui/x-tree-view/SimpleTreeView";
import { TreeItem } from "@mui/x-tree-view/TreeItem";
import CustomLoader from "../../../components/CustomLoader";
import { Ad_ModalValuesReducer } from "../../../redux/adityaReducer";
import {
  ad_Json_GetHtmlFromRtf_Action,
  ad_Json_GetStandardLetterData_Action,
  ad_Json_GetWebTemplates_Action,
} from "../../../redux/dev_aditya_action";
import { getAllContactsByClientID } from "../../../redux/dev_chetan_api_helper";
import { setOpenCompanyModal } from "../../../redux/modalSlice";
import CustomEditor from "./CustomEditor";

function ComposePortalMessage() {
  const FolderId = localStorage.getItem("FolderId");
  const contentRef = useRef();

  const { GetClientsByFolderList } = useSelector((state) => state.docu);
  const ComposePortalMgsObj = useSelector(
    (state) => state.docu.ComposePortalMgsObj
  );
  const selector = useSelector((state) => state.docu);

  const handleOnchange = (value) => {
    handleObjectDispatch("TextEditor", value);
  };

  const [chgObj, setChgObj] = React.useState("");
  const [loader, setLoader] = useState(true);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const folder = searchParams.get("folder");
  const refrence = searchParams.get("refrence");
  const OriginatorNo = searchParams.get("OriginatorNo");
  const user = searchParams.get("user");
  let objReq = useLocalStorage("accid");
  let objAgr = useLocalStorage("required");
  let dispatch = useDispatch();

  const [getFolder, setGetFolders] = React.useState([]);
  const [portalUser, setPortalUser] = React.useState([]);
  const [portalUserCC, setPortalUserCC] = React.useState([]);
  const [portalUserTo, setPortalUserTo] = React.useState([]);
  const [userList, setUserList] = React.useState([]);
  const [getClient, setGetClient] = useState([]);
  const [sectionList, setSectionList] = useState([]);
  const [contactData, setContactData] = useState(null);
  const [templateDataMarkup, setTemplateDataMarkup] = useState(null);
  const [templateDataList, setTemplateDataList] = useState([]);
  const [newSectionList, setNewSectionList] = useState([]);

  const [mainObject, setMainObject] = useState({
    Folder: folder ? folder : "",
    Section: "",
    Client: refrence ? refrence : "",
    FromUser: "",
    CCEmail: "",
    ToEmail: "",
    Subject: "",
    TextEditor: "",
    Template: "",
    SMSTemplate: "",
    isSignature: null,
    isMessage: null,
  });

  const RemoveLoader = () => {
    setTimeout(() => {
      setLoader(false);
    }, 1500);
  };

  let count = 0;
  React.useEffect(() => {
    const fetchData = async () => {
      setLoader(true);
      await loadPageData();
      await getFlderData();
    };

    fetchData(); // Initiates data loading on component mount
  }, [dispatch]);

  const getFlderData = async () => {
    count++;
    if (count >= 5) {
      setLoader(false);
      return;
    }

    setLoader(true);
    if (count < 5 && getFolder.length === 0) {
      await dispatch(
        GetAllFolders_Json_Redux((res) => {
          if (Array.isArray(res) && res.length > 0) {
            setGetFolders(res);
            let result = res.filter((e) => e.FolderID === parseInt(FolderId));
            if (result.length > 0) {
              handleObjectDispatch(
                "Folder",
                ComposePortalMgsObj.Folder || result[0]
              );
              dispatch(
                Ad_ModalValuesReducer({
                  folder: ComposePortalMgsObj.Folder || result[0],
                  company: null,
                  contact: null,
                })
              );
            } else {
              console.log("no result");
            }

            RemoveLoader();
          } else {
            let count = 0;
            setTimeout(() => {
              getFlderData(count);
            }, 1500);
          }
        })
      );
    }
  };

  const loadPageData = async () => {
    setMainObject({ ...ComposePortalMgsObj });

    setTemplateDataMarkup(
      Object.keys(ComposePortalMgsObj).length !== 0
        ? ComposePortalMgsObj?.TextEditor
        : ""
    );

    if (ComposePortalMgsObj.isMessage === "true") {
      setIsChecked(true);
    } else {
      setIsChecked(false);
    }

    if (ComposePortalMgsObj.Client) {
      setTimeout(() => {
        GetPortlEmailList(ComposePortalMgsObj.Client.ClientID);
      }, 1500);
    }

    let strGuid = uuidv4().replace(/-/g, "");
    localStorage.setItem("GUID", strGuid);

    if (!selector.GUID) {
      await dispatch(setGUID_Redux(strGuid));
    }

    await dispatch(
      ad_Json_GetWebTemplates_Action((res) => {
        if (res) {
          const uniqueData = Array.from(
            new Map(res?.Table.map((item) => [item.ItemTypeId, item])).values()
          );
          setTemplateDataList(res?.Table);
          setNewSectionList(uniqueData);
        }
      })
    );

    // Non-blocking synchronous calls (ensure they do not depend on awaiting)
    getAllClientByFolderid({ folder: FolderId });
    getAllSectionByFolderid({ folderID: FolderId });
    Json_GetForwardUserList(FolderId);
    getAllTemplates(FolderId);
    setChgObj(FolderId);
    GetSMSTemplate();
    GetUsersEmailSignature_Json();
  };

  useEffect(() => {
    const data = sessionStorage.getItem("contactData");
    if (data) {
      const JsonData = JSON.parse(data);
      if (JsonData) {
        setContactData(JsonData);
      }
    }
  }, []);

  useEffect(() => {
    if (folder && getFolder) {
      const result = getFolder.find((item) => item.Folder === folder);
      if (result) {
        handleObjectDispatch("Folder", result);
      }
    }

    if (OriginatorNo && getClient) {
      const result = getClient.find((item) => item.ClientID === OriginatorNo);
      if (result) {
        handleObjectDispatch("Client", result);
      }
    }
    if (user) handleObjectDispatch("ToEmail", contactData);
  }, [folder, refrence, user, contactData, getFolder, getClient]);

  function GetUsersEmailSignature_Json() {
    let object = {};
    object.accId = localStorage.getItem("agrno");
    object.email = localStorage.getItem("Email");
    object.password = localStorage.getItem("password");
    object.managerEmail = localStorage.getItem("Email");
    try {
      dispatch(GetUsersEmailSignature_Json_Redux(object));
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetUsersEmailSignature_Json",
        error
      );
    }
  }

  function GetSMSTemplate() {
    try {
      dispatch(
        Json_GetWebTemplatesList_Redux(objAgr, function (data) {
          if (data) {
            if (data?.Table.length > 0) {
              console.log("template...", data.Table);
            }
          }
        })
      );
    } catch (error) {
      console.log(
        "Network error: No response received from server, Json_GetWebTemplatesList",
        error
      );
    }
  }

  useEffect(() => {
    dispatch(setComposePortalMgsObj_Redux(mainObject));
  }, [mainObject]); // Only re-run the effect if mainObject changes

  const handleObjectDispatch = (objectType, value) => {
    // Update mainObject state
    setMainObject((prevState) => ({
      ...prevState,
      [objectType]: value,
    }));
  };

  const getFolderObject = async (event, value) => {
    dispatch(
      Ad_ModalValuesReducer({ folder: value, company: null, contact: null })
    );
    setLoader(true);
    setPortalUser([]);
    setPortalUserTo([]);
    handleObjectDispatch("ToEmail", []);
    handleObjectDispatch("CCEmail", null);
    handleObjectDispatch("Client", {});

    handleObjectDispatch("Folder", value);
    // if (value) {
    await setChgObj(value.FolderID);
    await getAllClientByFolderid({ folder: value.FolderID });
    await getAllSectionByFolderid({ folderID: value.FolderID });
    await Json_GetForwardUserList(value.FolderID);
    await getAllTemplates(value.FolderID);
    RemoveLoader();

    // }
  };

  async function getAllTemplates(pid) {
    try {
      let o = {
        allTemplates: "true",
        folder: pid,
        forCompose: "false",
      };

      await dispatch(
        GetPortalDocReqTemplates_Json_Redux(o, (res) => {
          if (res) {
            handleObjectDispatch("Template", res);
          }
        })
      );
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetPortalDocReqTemplates_Json",
        error
      );
    }
  }

  const getClientObject = (event, value) => {
    if (value && value.ClientID) {
      handleObjectDispatch("Client", value);
      dispatch(Ad_ModalValuesReducer({ company: value, contact: null }));
      handleObjectDispatch("ToEmail", []);
      handleObjectDispatch("CCEmail", null);
      GetPortlEmailList(value.ClientID);
    } else {
      console.error("Invalid client object: ", value);
    }
  };

  const getSectionObject = (event, value) => {
    handleObjectDispatch("Section", value);
  };

  const getForwardUsernObject = (event, value) => {
    handleObjectDispatch("FromUser", value);
  };

  const GetPortlEmailList = async (cid) => {
    setLoader(true);
    setPortalUser([]);
    setPortalUserTo([]);
    try {
      let o = {
        intProjectId: chgObj ? chgObj : localStorage.getItem("FolderId"),
        strOrignatorNumber: cid,
      };
      let p = { ...objAgr, ...o };

      const contactList = await dispatch(
        getAllContactsByClientID(
          cid,
          chgObj ? chgObj : ComposePortalMgsObj?.Folder?.FolderID
        )
      );
      console.log(
        "🚀 ~ PortalMessagesFilters.jsx:205 ~ contactList:",
        contactList.length
      );

      if (contactList && contactList.length > 0) {
        const filterContact = contactList.filter(
          (contact) => contact?.OriginatorNo === cid
        );
        if (filterContact.length > 0) {
          console.log(
            "🚀 ~ ComposePortalMessage.jsx:478 ~ filteredUsers:",
            filterContact
          );
          setPortalUser(filterContact.length > 0 ? filterContact : null);
          setPortalUserCC(filterContact.length > 0 ? filterContact : null);
          setPortalUserTo(filterContact.length > 0 ? filterContact : null);
        }
        RemoveLoader();
      } else {
        setPortalUser([]);
        setPortalUserTo([]);
        RemoveLoader();
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, Json_GetClientCardDetails",
        error
      );
    }
  };

  async function getAllClientByFolderid(pid) {
    try {
      let p = { ...objReq, ...pid };
      await dispatch(
        GetClientsByFolder_Json_Redux(p, function (res) {
          if (res) {
            console.log("🚀 ~ ComposePortalMessage.jsx:518 ~ res:", res);
          }
        })
      );
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetClientsByFolder_Json",
        error
      );
    }
  }

  useEffect(
    () =>
      setGetClient(
        GetClientsByFolderList.length > 0
          ? GetClientsByFolderList.map((elment) => ({
              ...elment,
              Client: `${elment.Client} (${elment.ClientID})`,
            }))
          : []
      ),
    [GetClientsByFolderList]
  );

  async function getAllSectionByFolderid(data) {
    try {
      let payload = { ...objReq, ...data };
      await dispatch(
        GetSectionsByFolder_Json_Redux(payload, function (res) {
          if (res) {
            setSectionList(res);
          }
        })
      );
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetClientsByFolder_Json",
        error
      );
    }
  }

  async function Json_GetForwardUserList(fid) {
    try {
      let obj = { ProjectId: fid, SectionId: "-1" };
      let payload = { ...objAgr, ...obj };
      await dispatch(
        Json_GetForwardUserList_Redux(payload, function (data) {
          if (data) {
            let dt = data.Table;
            if (dt.length > 0) {
              let result = dt.filter((el) => {
                return el.CGroup !== "Yes";
              });
              if (result.length > 0) {
                result.map((el) => {
                  if (el.ID === parseInt(localStorage.getItem("UserId"))) {
                    handleObjectDispatch("FromUser", el);
                  }
                });
              }
              setUserList(result);
            }
          }
        })
      );
    } catch (error) {
      console.log("error", error);
    }
  }

  const handleAutocompleteChangeTo = (event, newValue) => {
    handleObjectDispatch("ToEmail", newValue ? newValue : null);
    if (newValue) {
      let res = portalUser.filter((user) => {
        let unk = newValue.find((u) => u.ContactNo === user.ContactNo);
        return unk === undefined;
      });
      setPortalUserCC(res);
    } else {
      console.log("selected email11", portalUser);
    }
  };

  const handleAutocompleteChangeCC = (event, newValue) => {
    handleObjectDispatch("CCEmail", newValue ? newValue : null);
    if (newValue) {
      let res = portalUser.filter((user) => {
        let unk = newValue.find((u) => u.ContactNo === user.ContactNo);
        return unk === undefined; // If unk is undefined, it means there's no matching ContactNo in newValue
      });
      setPortalUserTo(res);
    } else {
      console.log("selected email11", portalUser); // If newValue is null, log the entire portalUser
    }
  };

  const [isChecked, setIsChecked] = useState(false);

  const handleClickOpen = () => {
    dispatch(handleOpenContactModal(true));
  };

  const MessaageCompile = (msg) => {
    let rawString = msg;
    // Remove quotes
    if (rawString.startsWith('"') && rawString.endsWith('"')) {
      rawString = rawString.slice(1, -1);
    }
    // Decode unicode
    const decoded = JSON.parse(`"${rawString}"`);
    // Save in state
    console.log("🚀 ~ ComposePortalMessage.jsx:511 ~ MessaageCompile ~ decoded:", decoded)
    setTemplateDataMarkup(decoded); // store clean HTML string
    handleObjectDispatch("TextEditor", decoded);
  };

  const getMessageTemplate = async (msg) => {
    setLoader(true);
    let body = {
      strFolderId: msg?.ProjectID,
      strSectionId: msg?.ItemTypeId,
      strTemplateId: msg?.TemplateID,
      strClientId:
        ComposePortalMgsObj?.ToEmail?.length > 0
          ? ComposePortalMgsObj?.ToEmail[0]?.OriginatorNo
          : 1,
      ContactEmail:
        ComposePortalMgsObj?.ToEmail?.length > 0
          ? ComposePortalMgsObj?.ToEmail[0]["E-Mail"]
          : "aakashr.diploma2022@ssism.org",
    };

    // handleObjectDispatch("Section", msg);
    await dispatch(
      ad_Json_GetStandardLetterData_Action(body, async (res) => {
        await dispatch(
          ad_Json_GetHtmlFromRtf_Action({ strRtf: res }, async (res) => {
            await MessaageCompile(res);
            RemoveLoader();
          })
        );
      })
    );
  };

  return (
    <>
      {loader && <CustomLoader />}
      <Box className="mt-2 container-fluid">
        <Grid container spacing={2} mt={2}>
          <Grid item xl={4} md={6} xs={12}>
            <Box className="custom-autocomplete">
              <AutoComplete
                ComData={getFolder}
                target="Folder"
                comFun={getFolderObject}
                lable={"Folder"}
                size="small"
                defaultValue={
                  Object.keys(ComposePortalMgsObj).length !== 0 &&
                  ComposePortalMgsObj.Folder
                    ? ComposePortalMgsObj?.Folder
                    : ""
                }
              />
            </Box>
          </Grid>
          {ComposePortalMgsObj?.isMessage && isChecked && (
            <Grid item xl={4} md={6} xs={12}>
              <AutoComplete
                ComData={sectionList}
                target="Sec"
                comFun={getSectionObject}
                defaultValue={
                  Object.keys(mainObject).length !== 0 && mainObject.Section
                    ? mainObject?.Section
                    : ""
                }
                lable={"Section"}
              />
            </Grid>
          )}
          <Grid item xl={4} md={6} xs={12}>
            <Box className="d-flex">
              <Box className="custom-autocomplete w-100">
                <AutoComplete
                  ComData={getClient}
                  target="Client"
                  comFun={getClientObject}
                  size="small"
                  defaultValue={
                    Object.keys(ComposePortalMgsObj).length !== 0 &&
                    ComposePortalMgsObj?.Client
                      ? ComposePortalMgsObj.Client
                      : ""
                  }
                  lable={"Reference"}
                />
              </Box>
              <Button
                className="btn-blue ms-2"
                variant="contained"
                startIcon={<AddCircleOutlineIcon />}
                onClick={() => dispatch(setOpenCompanyModal(true))}
              >
                Add
              </Button>
            </Box>
          </Grid>

          <Grid item xl={4} md={6} xs={12}>
            <Box className="custom-autocomplete">
              <AutoComplete
                ComData={userList}
                target="ForwardTo"
                size="small"
                comFun={getForwardUsernObject}
                defaultValue={
                  Object.keys(ComposePortalMgsObj).length !== 0 &&
                  ComposePortalMgsObj.FromUser
                    ? ComposePortalMgsObj.FromUser
                    : ""
                }
                lable={"From"}
              />
            </Box>
          </Grid>

          <Grid item md={6} xs={12}>
            <Box className="d-flex">
              <Box className="w-100">
                <CheckboxesMultiSelectTags
                  defaultValue={
                    ComposePortalMgsObj &&
                    ComposePortalMgsObj.ToEmail &&
                    ComposePortalMgsObj.ToEmail.length > 0
                      ? ComposePortalMgsObj.ToEmail
                      : []
                  }
                  portalUserTo={portalUserTo ? portalUserTo : ""}
                  comFun={handleAutocompleteChangeTo}
                  label={"To"}
                  fildName={"E-Mail"}
                  className="w-100"
                  size="small"
                />
              </Box>

              <Button
                className="btn-blue ms-2"
                variant="contained"
                startIcon={<AddCircleOutlineIcon />}
                onClick={handleClickOpen}
              >
                Add
              </Button>
            </Box>
          </Grid>

          <Grid item md={6} xs={12}>
            <CheckboxesMultiSelectTags
              defaultValue={
                ComposePortalMgsObj &&
                ComposePortalMgsObj.CCEmail &&
                ComposePortalMgsObj.CCEmail.length > 0
                  ? ComposePortalMgsObj.CCEmail
                  : []
              }
              portalUserTo={portalUserCC ? portalUserCC : ""}
              comFun={handleAutocompleteChangeCC}
              label={"CC"}
              size="small"
              fildName={"E-Mail"}
            />
          </Grid>

          <Grid item xs={12} className="mb-2">
            <TextField
              // required
              label="Subject"
              variant="outlined"
              value={ComposePortalMgsObj?.Subject || ""}
              fullWidth
              size="small"
              fontSize="small"
              onChange={(e) => {
                handleObjectDispatch("Subject", e.target.value);
              }}
            />
          </Grid>
        </Grid>

        {!isChecked && (
          <Box className="row">
            <Box className="col-lg-3">
              <Box sx={{}} className="message-template-list">
                <SimpleTreeView>
                  {sectionList.length > 0 &&
                    sectionList.map((sec, secInd) => (
                      <TreeItem
                        itemId={`tree-item-${secInd}`}
                        label={sec?.Sec}
                        key={secInd}
                        className="font-12"
                        onClick={(e) => getSectionObject(e, sec)}
                      >
                        {
                          templateDataList?.length > 0 &&
                            templateDataList.map(
                              (tempMessge, tempInd) =>
                                tempMessge?.ItemTypeId === sec?.SecID &&
                                tempMessge?.ProjectID ===
                                  ComposePortalMgsObj?.Folder?.FolderID && (
                                  <TreeItem
                                    itemId={`grid-community${tempInd}`}
                                    label={tempMessge?.Description}
                                    onClick={() =>
                                      getMessageTemplate(tempMessge)
                                    }
                                    className="font-12"
                                  />
                                )
                            )
                        }
                      </TreeItem>
                    ))}
                </SimpleTreeView>
              </Box>
            </Box>

            <Box className="col-lg-9">
              <Grid item xs={7} className="compose-editor yadav">
                <CustomEditor
                  contentRef={contentRef}
                  templateDataMarkup={templateDataMarkup}
                  setTemplateDataMarkup={setTemplateDataMarkup}
                  handleOnchange={handleOnchange}
                />

              </Grid>
            </Box>
          </Box>
        )}
      </Box>
    </>
  );
}

export default ComposePortalMessage;
