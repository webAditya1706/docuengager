import {
  Box,
  CircularProgress,
  Grid,
  ListItemIcon,
  ListItemText,
  MenuItem,
  MenuList,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";

import AutoComplete from "../../../components/AutoComplete";
import SendIcon from "@mui/icons-material/Send";
import Button from "@mui/material/Button";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import CustomDatePicker from "../../../components/CustomDatePicker";
import GetFileType from "../../../components/FileType";
import NoData from "../../../components/NoData";
import {
  GetAllSentMessages_Json_Redux,
  MessagePublishedPortalTask_Json_Redux,
  UpdateRequestedDocStatusAction_Json_Redux
} from "../../../redux/api_helper";
import {
  setActionDate_Redux,
  setApproval,
  setAttachementTab_Redux,
  setComposePortalMgsObj_Redux,
  setExpireDate_Redux,
  setGUID_Redux,
  setPortalRequestDocuments_Redux,
  setPriority,
  setRequestDocument_Redux,
} from "../../../redux/docuSlice";
import RequestDocuments from "./RequestDocuments";

const agrno = localStorage.getItem("agrno");
const password = localStorage.getItem("password");
const Email = localStorage.getItem("Email");

function Summary() {
  
  ////////////////// Priority
  let priorityarr = [
    { id: 1, name: "Normal" },
    { id: 2, name: "High" },
  ];

  let forApproval = [
    { id: 1, name: "Yes" },
    { id: 2, name: "No" },
  ];
  const sentObj = {
    accid: localStorage.getItem("agrno"),
    email: localStorage.getItem("Email"),
    password: localStorage.getItem("password"),
    ccode: "",
    // emailAddress: "",
  };


  const navigate = useNavigate();
  let dispatch = useDispatch();

  let redx = useSelector((state) => state.docu.ComposePortalMgsObj);
  let docRe = useSelector((state) => state.docu.RequestDocumnets);
  let redxAtt = useSelector((state) => state.docu.AttachmentTab);
  let dateDx = useSelector((state) => state.docu);
  const [templateDataMarkup, setTemplateDataMarkup] = useState(null);
  const [actionDate, setActionDte] = useState(null);
  const [expireDate, setExpireDate] = useState(null);
  const [loadingAddDocumnet, setloadingAdddocument] = React.useState(false);


  useEffect(() => {
    setTemplateDataMarkup(redx?.TextEditor);
  }, [redx?.TextEditor]);

  const UpdateRequestedDocStatusAction_Json = () => {
    //docRe
    try {
      let docidJoin = dateDx?.PortalRequestDocuments?.map((e) => e.DocId).join(
        ","
      );
      let obj = {
        emailid: redx.ToEmail[0]["E-Mail"],
        sPassword: "0",
        docTempId: dateDx?.PortalRequestDocuments[0].DocTempId,
        docID: docidJoin,
        statusId: 2,
      };
      dispatch(
        UpdateRequestedDocStatusAction_Json_Redux(obj, function (res) {
          if (res) {
            console.log("UpdateRequestedDocStatusAction_Json_Redux", res);
          }
        })
      );
    } catch (error) {
      console.log(
        "Network error: No response received from server, UpdateRequestedDocStatusAction_Json",
        error
      );
    }
  };

  async function CreatePortalMessage() {
    setloadingAdddocument(false);
    const renderApi = async () => {
      let saveDataa = await saveRequest();
      if (saveDataa) {
        dispatch(GetAllSentMessages_Json_Redux(sentObj, () => {}));
        await removeData();
        setloadingAdddocument(true);
        await navigate("/user/portal-messages");
      }
    };
    renderApi();
  }

  const removeData = () => {
    dispatch(setRequestDocument_Redux([]));
    dispatch(setPortalRequestDocuments_Redux([]));
    dispatch(setComposePortalMgsObj_Redux([]));
    dispatch(setAttachementTab_Redux([]));
  };

  const saveRequest = async () => {
    try {
      if (redx.Client.ClientID && redx.FromUser.ID) {
        const ccEmail = redx.CCEmail
          ? redx.CCEmail.map((obj) => obj["E-Mail"])
          : [];
        const ToEmail = redx.ToEmail.map((obj) => obj["E-Mail"]);

        let obj = {
          accid: agrno,
          email: Email,
          password: password,
          senderID: redx.FromUser.ID,
          sectionID: redx.Section?.SecID || "",
          ccode: redx.Client.ClientID,
          recipients: ToEmail,
          subject: redx.Subject || "",
          ccs: ccEmail,
          forApproval: dateDx.Approval.name === "Yes",
          highImportance: dateDx.Priority.name === "High",
          expiryDate: expireDate ? dayjs(expireDate).format("YYYY/MM/DD") : "",
          actionDate: actionDate ? dayjs(actionDate).format("YYYY/MM/DD") : "",
          trackIt: false,
          docTemplateTaskId: docRe?.DocTempID || 0,
          docTemplateId: docRe?.DocTempID || 0,
          noMessage: false,
          message: btoa(redx?.TextEditor || ""),
          docuBoxMessage: false,
          docuBoxEmails: "",
          daysToDelete: 0,
          approvalResponse: "",
          uploadID: dateDx.GUID || toast("Guid is blank"),
          PubTaskid: 0,
        };
        // console.log("obj =========>", obj);

        return new Promise((resolve, reject) => {
          dispatch(
            MessagePublishedPortalTask_Json_Redux(obj, (res) => {
              console.log("MessagePublishedPortalTask_Json_Redux", res);
              if (res.d === "") {
                toast.success("Message Sent Successfully");
                let strGuid = uuidv4().replace(/-/g, "");
                dispatch(setGUID_Redux(strGuid));
                UpdateRequestedDocStatusAction_Json();
                resolve(true);
              } else {
                toast.error(
                  "This request has already been sent to one of the selected recipient(s)."
                );
                resolve(false);
              }
            })
          ).catch((error) => {
            console.error("Dispatch failed", error);
            reject(error);
          });
        });
      } else {
        throw new Error("ClientID or FromUser ID is missing.");
      }
    } catch (error) {
      toast.error("Please select a user (From dropdown)");
      console.error("PortMessage Failed Try again", error);
      return false;
    }
  };

  const getActionDate = (e) => {
    const formattedDate = dayjs(e).format("YYYY-MM-DD");
    console.log(dayjs(e).format("YYYY-MM-DD"));
    dispatch(setActionDate_Redux(formattedDate));
    setActionDte(formattedDate);
  };

  const getExpireDate = (e) => {
    const formattedDate = dayjs(e).format("YYYY-MM-DD");
    dispatch(setExpireDate_Redux(formattedDate));
    setExpireDate(formattedDate);
  };

  const getPriorityFun = (e, value) => {
    console.log(value);
    dispatch(setPriority(value));
  };
  
  const getForApprovalFun = (e, value) => {
    console.log(value);
    dispatch(setApproval(value));
  };

  const SigningMethods = (e) => {
    try {
      // setAttachmentAnchorEl(null);
      console.log(e);
      if (e.FileType === "pdf") {
        if (redx.ToEmail) {
          const ToEmail = redx.ToEmail.map((obj) => obj["E-Mail"]).join(",");
          const url = `https://signing.mydocusoft.net/Signing.aspx?accid=${agrno}&email=${Email}&password=${password}&sendclient=${redx.Client.ClientID}&sendemail=&clientname=${redx.Client.Client}&option=upload&file=${agrno}-${e.Guid}/${e.FileName}&to=${ToEmail}&rwndrnd=0.8166129123678032`;

          // Open the URL in a new window
          window.open(url, "_blank", "noopener,noreferrer");
          // handleCheckStatus(e);
        } else {
          toast.error("Please select an email!");
        }
      } else {
        toast.error("Please convert the file to PDF.");
      }
    } catch (error) {
      console.error("Error in SigningMethods:", error);
      toast.error("An error occurred. Please try again.");
    }
  };

  return (
    <Box>
      <Grid container spacing={1} mt={2}>
        <Grid item xs={12} md={6}>
          <Grid container spacing={1}>            

            <Grid item xs={2}>
              <Typography className="lato-semibold text-black" variant="Body2">
                Reference
              </Typography>
            </Grid>
            <Grid item xs={10}>
              <Typography variant="Body2">
                : {redx.Client ? redx.Client.Client : ""}
              </Typography>
            </Grid>

            <Grid item xs={2}>
              <Typography className="lato-semibold text-black" variant="Body2">
                From
              </Typography>
            </Grid>
            <Grid item xs={10}>
              <Typography variant="Body2">
                : {redx.FromUser ? redx.FromUser.ForwardTo : ""}
              </Typography>
            </Grid>

            <Grid item xs={2}>
              <Typography className="lato-semibold text-black" variant="Body2">
                To
              </Typography>
            </Grid>
            <Grid item xs={10}>
              {redx.ToEmail && redx.ToEmail.length > 0
                ? redx.ToEmail.map((item, index) => {
                    return (
                      <>
                        <Box className="mb-2" key={index}>
                          <Typography variant="Body2">
                            : {item["First Name"]} {item["Last Name"]}{" "}
                          </Typography>
                          <Typography variant="Body2" className="font-12">
                            ({item["E-Mail"]})
                          </Typography>
                        </Box>
                      </>
                    );
                  })
                : ""}
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={6}>
          <Grid container spacing={1}>
            <Grid item xs={2}>
              <Typography variant="Body2" className="lato-semibold">
                Folder
              </Typography>
            </Grid>
            <Grid item xs={10}>
              <Typography variant="Body2">
                : {redx.Folder ? redx.Folder.Folder : ""}
              </Typography>
            </Grid>

            <Grid item xs={2}>
              <Typography className="lato-semibold text-black" variant="Body2">
                Section
              </Typography>
            </Grid>
            <Grid item xs={10}>
              <Typography variant="Body2">
                : {redx.Section ? redx.Section.Sec : ""}
              </Typography>
            </Grid>

            <Grid item xs={2}>
              <Typography className="lato-semibold text-black" variant="Body2">
                CC
              </Typography>
            </Grid>

            <Grid item xs={10}>
              {redx.CCEmail && redx.CCEmail.length > 0
                ? redx.CCEmail.map((item, index) => {
                    return (
                      <>
                        <Box className="mb-2" key={index}>
                          <Typography variant="Body2">
                            : {item["First Name"]} {item["Last Name"]}
                          </Typography>{" "}
                          <Typography variant="Body2" className="font-12">
                            ({item["E-Mail"]})
                          </Typography>
                        </Box>
                      </>
                    );
                  })
                : ""}
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      <hr />

      <Box className="row">
        <Box className="col-lg-6">
          <Box>
            <h2 className="title font-20">{redx.Subject}</h2>
            <Typography variant="Body2" className="font-13">
              {/* <Box className="compose-editor">
                <HtmlEditorDX
                  templateDataMarkup={templateDataMarkup}
                  handleEditorChange={handleEditorChange}
                ></HtmlEditorDX>
              </Box> */}
              <Box className="compose-editor border rounded p-3" sx={{maxHeight:300, overflowX:"hidden", overflowY:"scroll"}} >
                <div
                  dangerouslySetInnerHTML={{ __html: redx.TextEditor }}
                  style={{ width: "100%" }}
                />
              </Box>
            </Typography>
          </Box>
        </Box>
        {redxAtt && redxAtt.length > 0 && (
          <Box className="col-lg-6">
            <Box>
              <h2 className="title font-20">Attached Files</h2>

              {redxAtt && redxAtt.length > 0 ? (
                <MenuList>
                  {redxAtt && redxAtt.length > 0
                    ? redxAtt.map((item, index) => {
                        return (
                          <>
                            <MenuItem key={index}>
                              <ListItemIcon>
                                <GetFileType
                                  Type={item.FileType.toLowerCase()}
                                ></GetFileType>
                              </ListItemIcon>
                              <ListItemText>{item.FileName}</ListItemText>
                              {item.Status ? (
                                <Tooltip title="Ready for signature">
                                  <Box>
                                    <span className="badge text-bg-success">
                                      Ready for signature
                                    </span>
                                  </Box>
                                </Tooltip>
                              ) : (
                                <Box>
                                  <Tooltip title="Prepare for signature">
                                    <span
                                      className="badge text-bg-primary"
                                      onClick={() => SigningMethods(item)}
                                    >
                                      Sign
                                    </span>
                                  </Tooltip>
                                </Box>
                              )}
                            </MenuItem>
                          </>
                        );
                      })
                    : ""}
                </MenuList>
              ) : (
                <NoData message="No data here" />
              )}
            </Box>
          </Box>
        )}
      </Box>

      <hr />

      {dateDx.NewRequest && (
        <>
          <RequestDocuments />
        </>
      )}

      <hr />

      <Box className="clearfix">
        <h2 className="title font-20">Additional Settings</h2>

        <Grid container spacing={2} className="align-items-end">
          <Grid item xs={6} sm={3}>
            <Typography variant="Body2">Action By</Typography>
            <CustomDatePicker comFun={getActionDate} value={actionDate} />
          </Grid>
          <Grid item xs={6} sm={3}>
            <Typography variant="Body2">Expires On</Typography>
            <CustomDatePicker comFun={getExpireDate} value={expireDate} />
          </Grid>
          <Grid item xs={6} sm={3}>
            <Box className="custom-autocomplete">
              <AutoComplete
                ComData={forApproval}
                comFun={getForApprovalFun}
                target="name"
                lable="For Approval"
                defaultValue={dateDx.Approval}
              ></AutoComplete>
            </Box>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Box className="custom-autocomplete">
              <AutoComplete
                lable="Priority"
                ComData={priorityarr}
                target="name"
                comFun={getPriorityFun}
                defaultValue={dateDx.Priority}
              />
            </Box>
          </Grid>
        </Grid>
      </Box>

      <Box className="mt-4 text-end">
        {loadingAddDocumnet ? (
          <Button variant="contained" className="btn-blue">
            <CircularProgress
              size={20}
              sx={{ color: "white", marginRight: 1 }}
            />
            Progressing...
          </Button>
        ) : (
          <Button
            onClick={CreatePortalMessage}
            className="btn-blue"
            startIcon={<SendIcon />}
          >
            Send Message
          </Button>
        )}
      </Box>
    </Box>
  );
}
export default Summary;
