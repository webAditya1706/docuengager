import { Box, Button } from "@mui/material";

import { useDispatch } from "react-redux";

import { toast } from "react-toastify";
import { useLocalStorage } from "../../../custom-hook/useLocalStorage";

import DeleteIcon from "@mui/icons-material/Delete";
import MessageIcon from "@mui/icons-material/Message";
import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";
import SnippetFolderIcon from "@mui/icons-material/SnippetFolder";

import { useState } from "react";
import { useLocation } from "react-router-dom";
import UploadRequestDoc from "../../../components/RequestComponant/UploadRequestDoc";
import { Ad_LoaderReducer } from "../../../redux/adityaReducer";
import {
  DeleteRequestedDocumentFromClient_Json,
  DocusoftRequestedDocument_Json,
  RenewRequestedDocument_Json_Redux,
  fetchdocuRequestData,
  sonamConfirmMessage,
} from "../../../redux/api_helper";
import { SendReminderUserAction } from "../../../redux/dev_aditya_action";
import { UpdateRequestedDocStatusAction_Json_ReduxClient } from "../../../redux/dev_sonam_api_helper";
import { AdRemoveLoaderFuntion } from "../../../utils/RequestsFunction";

const UserRequestButtons = ({ data, accordionIndex, id }) => {
  const location = useLocation();
  const { customerId, EmailID } = location?.state || {};

  let objReq = useLocalStorage("accid");
  const [preview, setPreview] = useState();
  const userBody = {
    accId: localStorage.getItem("accid"),
    email: localStorage.getItem("Email"),
    password: localStorage.getItem("password"),
    emailid: customerId,
  };

  const dispatch = useDispatch();

  let newObject = {
    ...objReq,
    accId: objReq.accid,
    username: objReq.EmailId,
    sPassword: id,
    filterBy: "All",
  };
  delete newObject.accid;

  const sendRenewRequestedDocument = (data) => {
    dispatch(Ad_LoaderReducer());
    dispatch(
      sonamConfirmMessage(
        "Are you sure you want send to Renewal Document",
        function (res) {
          if (res) {
            let renealObj = {
              accId: objReq.accid,
              email: objReq.email,
              password: objReq.password,
              emailid: data.EmailId,
              templateID: data.DocTempId,
              docid: data.DocId,
            };
            dispatch(
              RenewRequestedDocument_Json_Redux(renealObj, function (res) {
                AdRemoveLoaderFuntion(dispatch, false);
                if (res) {
                  // Show success message
                  toast.success("Renewal requested document Successfully.");
                } else {
                  // Show error message
                  AdRemoveLoaderFuntion(dispatch, false);
                  toast.error("Something wrong to renewal requested document.");
                }
              })
            );
          }
        }
      )
    );
  };

  const docuSoftDocument = (data) => {
    dispatch(Ad_LoaderReducer());
    if (data["Item No"]) {
      return;
    }
    let moveDocuObject = {
      accId: objReq.accid,
      email: objReq.email,
      password: objReq.password,
      emailID: data.EmailId,
      docTempId: data.DocTempId,
      docID: data.DocId,
      folderid: data.Folder,
    };
    dispatch(
      DocusoftRequestedDocument_Json(moveDocuObject, function (res) {
        if (res) {
          // Show success message
          toast.success("Document DocuSofted successfully!");
          dispatch(fetchdocuRequestData(customerId));
          AdRemoveLoaderFuntion(dispatch, false);
        } else {
          // Show error message
          AdRemoveLoaderFuntion(dispatch, false);
          toast.error("something wrong.");
        }
      })
    );
  };

  const removeDocument = (data) => {
    dispatch(
      sonamConfirmMessage(
        "Are you sure you want to remove this document",
        function (res) {
          if (res) {
            dispatch(Ad_LoaderReducer());
            let removeObj = {
              accId: objReq.accid,
              email: objReq.email,
              password: objReq.password,
              emailid: data.EmailId,
              templateID: data.DocTempId,
              docid: data.DocId,
            };
            dispatch(
              DeleteRequestedDocumentFromClient_Json(removeObj, function (res) {
                if (res) {
                  // Show success message
                  dispatch(fetchdocuRequestData(customerId));
                  toast.success("Removed : Successfully.");
                  AdRemoveLoaderFuntion(dispatch, false);
                } else {
                  // Show error message
                  AdRemoveLoaderFuntion(dispatch, false);
                  toast.error("Removed : Something wrong.");
                }
              })
            );
          }
        }
      )
    );
  };

  const handleSendNewButton = () => {
    dispatch(Ad_LoaderReducer());
    let uploadobj = {
      ...userBody,
      sPassword: "0",
      docTempId: data?.DocTempId,
      docID: data?.DocId,
      statusId: "2",
    };

    dispatch(
      UpdateRequestedDocStatusAction_Json_ReduxClient(
        uploadobj,
        function (res) {
          dispatch(fetchdocuRequestData(customerId));
          AdRemoveLoaderFuntion(dispatch, false);
        }
      )
    );
  };

  const SendReminderFuntion = () => {
    dispatch(Ad_LoaderReducer());
    dispatch(
      SendReminderUserAction(
        {
          messageID: data?.PortalMsgId,
          contactEmail: data.EmailId,
        },
        () => {
          AdRemoveLoaderFuntion(dispatch, false);
        }
      )
    );
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "end",
      }}
      className="mt-4"
    >
      {Number(data?.RequestDocStatus) === 6 ||
      Number(data?.RequestDocStatus) == 7 ? (
        <Button
          variant="contained"
          className="btn-blue ms-2"
          size="small"
          onClick={() => sendRenewRequestedDocument(data)}
          startIcon={<MessageIcon />}
        >
          Send Renewal Email
        </Button>
      ) : (
        ""
      )}

      {[3, 4, 5, 6, 7].includes(Number(data.RequestDocStatus)) ? (
        <Button
          variant="contained"
          className="btn-blue ms-2"
          size="small"
          onClick={() => docuSoftDocument(data)}
          startIcon={<SnippetFolderIcon />}
        >
          {data["Item No"]
            ? `Document saved in DMS (${data["Item No"]})`
            : "Docusoft"}
        </Button>
      ) : (
        ""
      )}

      {(Number(data.Status) === 0 && Number(data?.RequestDocStatus) === 4) ||
      (Number(data.Status) >= 1 &&
        Number(data.Status) <= 3 &&
        [4, 5, 6, 7].includes(Number(data.RequestDocStatus))) ? (
        <Button
          variant="contained"
          className="btn-blue ms-2"
          size="small"
          onClick={handleSendNewButton}
          startIcon={<SnippetFolderIcon />}
        >
          Send New
        </Button>
      ) : (
        ""
      )}

      {Number(data.Status) == 0 &&
      [2, 5, 6, 7].includes(Number(data.RequestDocStatus)) ? (
        <UploadRequestDoc accordionItem={data} setPreview={setPreview} id={id}/>
      ) : (
        ""
      )}

      {Number(data?.RequestDocStatus) === 2 &&
      [1, 2, 3].includes(data.Status) ? (
        <Button
          variant="contained"
          className="btn-blue ms-2"
          size="small"
          onClick={SendReminderFuntion}
          startIcon={<NotificationsActiveOutlinedIcon />}
        >
          Send Reminder
        </Button>
      ) : (
        ""
      )}

      <Button
        variant="contained"
        className="btn-red ms-2"
        size="small"
        onClick={() => removeDocument(data)}
        startIcon={<DeleteIcon />}
      >
        Delete
      </Button>
    </Box>
  );
};

export default UserRequestButtons;
