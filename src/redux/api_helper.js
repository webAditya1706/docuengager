import {
  AccountancyMydocusoft,
  docuSms,
  dsdesktopwebservice,
  portalClient,
  portalUser,
} from "./AxiosInstance";
import {
  fetchdocuRequestDataClient,
  fetchdocuRequestDataClientAll,
  setAddDSRequest_Redux,
  setAllContactsRedux,
  setAllReceivedMessages_Redux,
  setAllSentMessages_Redux,
  setApproveRequestedDocument_Redux,
  setDisapproveRequestedDocument_Redux,
  setDocumentRequests_Redux,
  setFolderData_Redux,
  setGetAccountUsersContactsByClient_Redux,
  setGetClientCardDetails_Redux,
  setGetClientsByFolder_Redux,
  setGetForwardUserList_Redux,
  setGetMessageAttachments_Redux,
  setGetSectionsByFolder_Redux,
  setGetUsersEmailSignature_Redux,
  setJson_ExplorerSearchDoc_Redux,
  setPortalCCData,
  setPortalDocReqTemplatesLiset_Redux,
  setPortalRequestDocuments_Redux,
  setPortalSectionData,
  setPortalToData,
  setPortalUsersRequestedDocs2_Redux,
  setPortalUsersRequestedDocs_Redux,
  setRequestedDocumentAsByteArray_Redux,
  setRetractedMessages_Json_Redux,
} from "./docuSlice";

import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { setOpenComposeMessageModal } from "./modalSlice";

import {
  clientBodyaccIdData,
  clientBodyaccidData,
  portalUserExcuteAPI,
} from "../utils/RequestsFunction";

let accid = {
  accid: localStorage.getItem("agrno"),
  email: localStorage.getItem("Email"),
  password: localStorage.getItem("password"),
};

let accId = {
  accId: localStorage.getItem("agrno") ? localStorage.getItem("agrno") : "0003",
  email: localStorage.getItem("Email")
    ? localStorage.getItem("Email")
    : "patrick@docusoft.net",
  password: localStorage.getItem("password")
    ? localStorage.getItem("password")
    : "UGF0cmljazEyMy4=",
};

const userBody = {
  accid: localStorage.getItem("accid") ? localStorage.getItem("accid") : "0003",
  email: localStorage.getItem("Email"),
  EmailId: localStorage.getItem("EmailId"),
  password: localStorage.getItem("password"),
};

const clientBody = {
  accId: localStorage.getItem("accIdClient")
    ? localStorage.getItem("accIdClient")
    : "0003",
  username: localStorage.getItem("EmailClient"),
  sPassword: localStorage.getItem("passwordClient")
    ? localStorage.getItem("passwordClient")
    : "All",
};

const LoginClient = localStorage.getItem("LoginClient");

export const fetchdocuRequestData =
  (cusTomerEmail, tempId) => async (dispatch) => {
    if (LoginClient) {
      let body = {
        ...clientBody,
        template: tempId ? tempId : "0",
        filterBy: "All",
        username: cusTomerEmail || clientBody.username,
      };

      try {
        let res = await portalUser.post(
          "PortalUsersRequestedDocs2New_Json",
          body
        );

        if (res && res.data) {
          let str = res.data;
          let parsedData =
            typeof str.d === "string" ? JSON.parse(str.d) : str.d;

          const arrayUniqueByKey = [
            ...new Map(
              parsedData.map((item) => [item["TemplateName"], item])
            ).values(),
          ];
          dispatch(fetchdocuRequestDataClient(arrayUniqueByKey));
          dispatch(fetchdocuRequestDataClientAll(parsedData));
          return parsedData;
        }
      } catch (error) {
        console.error("Network error: No response received from server", error);
      }
    } else {
      let obj = {
        ...accId,
        username: cusTomerEmail || localStorage.getItem("EmailClient"),
        sPassword: tempId ? tempId : "0",
        filterBy: "All",
      };

      try {
        let res = await portalClient.post(
          "PortalUsersRequestedDocs2_Json",
          obj
        );

        if (res && res.data) {
          let str = res.data;
          let parsedData =
            typeof str.d === "string" ? JSON.parse(str.d) : str.d;

          const arrayUniqueByKey = [
            ...new Map(
              parsedData.map((item) => [item["TemplateName"], item])
            ).values(),
          ];
          dispatch(fetchdocuRequestDataClient(arrayUniqueByKey));
          dispatch(fetchdocuRequestDataClientAll(parsedData));
          return parsedData;
        }
      } catch (error) {
        console.error("Network error: No response received from server", error);
      }
    }
  };

export const sonamConfirmMessage = (txt, callBack) => (dispatch) => {
  console.log(txt, "==========txt");

  Swal.fire({
    // title: "Are you sure you want to delete this item?",
    text: txt,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes !",
  }).then((result) => {
    if (result.isConfirmed) {
      return callBack(true);
    } else {
      return callBack(false);
    }
  });
};

export const RequestedDocumentCreated_Json = () => {};

export const sonamConfirmMessage1 =
  (txt, oldFile, newFile, callBack) => (dispatch) => {
    Swal.fire({
      // title: "Are you sure you want to delete this item?",
      text: txt,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes !",
      html: `
        <p>${txt}</p><br>
        <p>Existing File : ${oldFile}</p><br>
        <p>New File : ${newFile}</p>
        
    `,
    }).then((result) => {
      if (result.isConfirmed) {
        return callBack(true);
      } else {
        return callBack(false);
      }
    });
  };
export const ConvertToPdf_Json_Redux = (obj, callBack) => async (dispatch) => {
  try {
    const response = await portalClient.post("ConvertToPdf_Json", {
      ...accid,
      ...obj,
    });
    if (response?.data) {
      callBack(response?.data?.d);
    }
  } catch (error) {
    console.log(
      "Network error: No response received from server ConvertToPdf_Json",
      error
    );
  }
};

export const Json_AddDSRequest_Redux = (obj, callBack) => (dispatch) => {
  try {
    const response = dsdesktopwebservice.post("Json_AddDSRequest", obj);
    callBack(response);
    dispatch(setAddDSRequest_Redux(response));
  } catch (error) {
    console.log("Network error: No response received from server", error);
  }
};

export const Json_GetForwardUserList_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      const response = await dsdesktopwebservice.post(
        "Json_GetForwardUserList",
        obj
      );

      let js;
      try {
        js = JSON.parse(JSON.stringify(response?.data));
      } catch (jsonError) {
        console.error("Error parsing JSON:", jsonError);
        return;
      }
      callBack(JSON.parse(js.d)); // Use the parsed JSON
      dispatch(setGetForwardUserList_Redux(JSON.parse(js.d))); // Dispatch the parsed JSON
    } catch (error) {
      console.error("Network error:", error);
    }
  };

export const Json_GetFolderData_Redux = (obj, callBack) => async (dispatch) => {
  try {
    let res = await dsdesktopwebservice.post("Json_GetFolderData", obj);

    if (res?.d) {
      let str = JSON.parse(JSON.stringify(res?.data));
      callBack(str?.d);
      dispatch(setFolderData_Redux(str?.d));
    } else {
      callBack([]);
    }
  } catch (error) {
    console.log(
      "Network error: No response received from server, Json_GetFolderData_Redux",
      error
    );
  }
};
export const GetPortalSections_Json = (obj, callBack) => async (dispatch) => {
  if (LoginClient) {
    try {
      let res = await portalUser.post(
        "/GetPortalSectionsNew_Json",
        clientBodyaccidData
      );
      if (res?.data) {
        let str = JSON.parse(JSON.stringify(res?.data));
        callBack(JSON.parse(str?.d));
        dispatch(setPortalSectionData(JSON.parse(str?.d)));
      } else {
        callBack([]);
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetPortalSections_Json",
        error
      );
    }
  } else {
    try {
      let res = await portalUser.post("/GetPortalSections_Json", obj);
      if (res?.data) {
        let str = JSON.parse(JSON.stringify(res?.data));
        callBack(JSON.parse(str?.d));
        dispatch(setPortalSectionData(JSON.parse(str?.d)));
      } else {
        callBack([]);
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetPortalSections_Json",
        error
      );
    }
  }
};
export const Json_GetClientListByEmail =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await dsdesktopwebservice.post(
        "/Json_GetClientListByEmail",
        obj
      );
      // console.log(res, "GetPortalSections_Jso2222n");
      if (res?.data) {
        let str = JSON.parse(JSON.stringify(res?.data));
        // let parseData = JSON.parse(str);
        console.log(str.d, "Json_GetClientListByEmail");
        callBack(JSON.parse(str?.d));
      } else {
        callBack([]);
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetPortalSections_Json",
        error
      );
    }
  };
export const PortalUsersCompanyList_Json =
  (obj, callBack) => async (dispatch) => {
    if (LoginClient) {
      try {
        let res = await portalUser.post(
          "/PortalUsersCompanyListNew_Json",
          clientBodyaccIdData
        );
        // console.log(res, "GetPortalSections_Jso2222n");
        if (res?.data) {
          let str = JSON.parse(JSON.stringify(res?.data));
          callBack(JSON.parse(str?.d));
        } else {
          callBack([]);
        }
      } catch (error) {
        console.log(
          "Network error: No response received from server, GetPortalSections_Json",
          error
        );
      }
    } else {
      try {
        let res = await portalUser.post("/PortalUsersCompanyList_Json", obj);
        // console.log(res, "GetPortalSections_Jso2222n");
        if (res?.data) {
          let str = JSON.parse(JSON.stringify(res?.data));
          callBack(JSON.parse(str?.d));
        } else {
          callBack([]);
        }
      } catch (error) {
        console.log(
          "Network error: No response received from server, GetPortalSections_Json",
          error
        );
      }
    }
  };
export const PortalUsersInbox_Json = (obj, callBack) => async (dispatch) => {
  try {
    let res = await portalUser.post("/PortalUsersInbox_Json", obj);
    if (res?.data) {
      let str = JSON.parse(JSON.stringify(res?.data));
      console.log(str.d, "PortalUsersInbox_Json");
      callBack(JSON.parse(str?.d));
    } else {
      callBack([]);
    }
  } catch (error) {
    console.log(
      "Network error: No response received from server, GetPortalSections_Json",
      error
    );
  }
};

export const GetPortalManagers_Json = (obj, callBack) => async (dispatch) => {
  if (LoginClient) {
    console.log("=============>");

    const res = await portalUserExcuteAPI(
      "GetPortalManagersNew_Json",
      clientBodyaccidData
    );

    if (res) {
      dispatch(setPortalToData(res));
      dispatch(setPortalCCData(res));
      callBack(res);
    }
  } else {
    try {
      let res = await portalUser.post("/GetPortalManagers_Json", obj);

      if (res?.data) {
        let str = JSON.parse(JSON.stringify(res?.data));
        callBack(JSON.parse(str?.d));
        dispatch(setPortalToData(JSON.parse(str?.d)));
        dispatch(setPortalCCData(JSON.parse(str?.d)));
      } else {
        callBack([]);
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetPortalManagers_Json",
        error
      );
    }
  }
};

export const getFileExtension = (fileName) => {
  return fileName.slice(((fileName.lastIndexOf(".") - 1) >>> 0) + 2); // Extracts file extension
};

export const RequestedDocumentCreated_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalUser.post("RequestedDocumentCreated_Json", obj);
      if (res) {
        let js = JSON.parse(JSON.stringify(res.data));
        callBack(js);
      } else {
        callBack(false);
      }
    } catch (error) {
      callBack(false);
      console.log(
        "Network error: No response received from server, RequestedDocumentCreated_Json",
        error
      );
    }
  };

export const RequestedDocumentCreatedNew_Json =
  (obj, callBack) => async (dispatch) => {
    try {
      // let res = await portalClient.post("RequestedDocumentCreated_Json", obj);
      let res = await portalUser.post("RequestedDocumentCreatedNew2_Json", obj);
      if (res) {
        let js = JSON.parse(JSON.stringify(res.data));
        callBack(js);
      } else {
        callBack(false);
      }
    } catch (error) {
      callBack(false);
      console.log(
        "Network error: No response received from server, RequestedDocumentCreated_Json",
        error
      );
    }
  };

export const DeleteRequestedDocument_Json =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalUser.post("DeleteRequestedDocument_Json", obj);
      if (res) {
        let js = JSON.parse(JSON.stringify(res.data.d));
        callBack(JSON.parse(js));
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, DeleteRequestedDocument_Json",
        error
      );
    }
  };
export const GetAllFolders_Json_Redux = (callBack) => async (dispatch) => {
  try {
    let res = await portalClient.post("GetAllFolders_Json", { ...accid });
    if (res?.data) {
      let str = JSON.parse(JSON.stringify(res?.data));
      if (str?.d && str.d.trim()) {
        const parsedData = JSON.parse(str.d);
        if (parsedData && Array.isArray(parsedData)) {
          callBack(parsedData);
        } else {
          console.warn("Empty or invalid data:", str.d);
          callBack(null);
        }
      } else {
        callBack([]);
      }
    }
  } catch (error) {
    callBack("data not found");
    console.log(
      "Network error: No response received from server, GetAllFolders_Json",
      error
    );
  }
};

export const PortalDocTemplateDeleted_Json_Redux =
  (o, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("PortalDocTemplateDeleted_Json", {
        ...accId,
        ...o,
      });
      if (res?.data) {
        let str = JSON.parse(JSON.stringify(res?.data));
        if (str?.d) {
          callBack(str.d);
        }
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, PortalDocTemplateDeleted_Json",
        error
      );
    }
  };

export const Json_GetClientCardDetails_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await AccountancyMydocusoft.post(
        "Json_GetClientCardDetails",
        obj
      );
      if (res?.data) {
        let str = JSON.parse(JSON.stringify(res?.data));
        if (str?.d) {
          let js = JSON.parse(str?.d);
          dispatch(setGetClientCardDetails_Redux(js));
          callBack(js);
        }
      } else {
        toast.warning("User Not Found");
        callBack(false);
      }
    } catch (error) {
      toast.warning("Something went wromg");

      console.log(
        "Network error: No response received from server, Json_GetClientCardDetails",
        error
      );
    }
  };

//Create method for get all contacts
export const GetAllContactsJsonRedux = (obj, callBack) => async (dispatch) => {
  try {
    let res = await portalClient.post("GetAllContacts_Json", obj);
    if (res) {
      let str = JSON.parse(JSON.stringify(res.data));
      callBack(JSON.parse(str.d));
      dispatch(setAllContactsRedux(JSON.parse(str.d)));
    }
  } catch (error) {
    console.log(
      "Network error: No response received from server, GetAllContactsJsonRedux",
      error
    );
  }
};

export const GetClientsByFolder_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("GetAllClientsByFolder_Json", obj);
      if (res?.data) {
        let str = JSON.parse(JSON.stringify(res?.data));
        if (str?.d) {
          callBack(JSON.parse(str?.d));
          dispatch(setGetClientsByFolder_Redux(JSON.parse(str?.d)));
        }
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetAllClientsByFolder_Json",
        error
      );
    }
  };

export const GetSectionsByFolder_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("GetSectionsByFolder_Json", obj);
      if (res?.data) {
        let str = JSON.parse(JSON.stringify(res?.data));
        if (str?.d) {
          callBack(JSON.parse(str?.d));
          dispatch(setGetSectionsByFolder_Redux(JSON.parse(str?.d)));
        }
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetSectionsByFolder_Json",
        error
      );
    }
  };

export const GetPortalDocReqTemplates_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("GetPortalDocReqTemplates_Json", {
        ...accId,
        ...obj,
      });
      if (res?.data) {
        let js = JSON.parse(JSON.stringify(res?.data));
        callBack(JSON.parse(js?.d));
        dispatch(setPortalDocReqTemplatesLiset_Redux(JSON.parse(js?.d)));
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetPortalDocReqTemplates_Json",
        error
      );
    }
  };

export const PortalDocTemplateExists_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("PortalDocTemplateExists_Json", obj);
      if (res?.data) {
        callBack(res?.data?.d);
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, PortalDocTemplateExists_Json",
        error
      );
    }
  };
export const PortalRequestedDocCreated_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("PortalRequestedDocCreated22_Json", {
        ...accId,
        ...obj,
      });
      if (res?.data) {
        callBack(res?.data?.d);
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, PortalRequestedDocCreated22_Json",
        error
      );
    }
  };
export const PortalRequestedDocUpdated_Json1_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("PortalRequestedDocUpdated2_Json", {
        ...accId,
        ...obj,
      });
      if (res?.data) {
        callBack(res?.data?.d);
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, PortalRequestedDocUpdated2_Json",
        error
      );
    }
  };

export const PortalDocTemplateCreated_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("PortalDocTemplateCreated_Json", obj);
      if (res?.data) {
        callBack(res?.data);
        // dispatch(setPortalDocReqTemplatesLiset_Redux(JSON.parse(js?.d)))
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, PortalDocTemplateCreated_Json",
        error
      );
    }
  };
export const MessagePublishedPortalTask_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post(
        "MessagePublishedPortalTask2_Json",
        obj
      );
      if (res?.data) {
        //let js = JSON.parse(JSON.stringify(res?.data));
        callBack(res?.data);
        // dispatch(setPortalDocReqTemplatesLiset_Redux(JSON.parse(js?.d)))
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, MessagePublishedPortalTask_Json",
        error
      );
    }
  };
export const MessageUploaded_Json = (obj, callBack) => async (dispatch) => {
  if (LoginClient) {
    const res = await portalUser.post("MessageUploadedNew_Json", obj);
    if (res) {
      toast.success("Sent message successfully!");
      dispatch(setOpenComposeMessageModal(false));
      callBack(res);
    }
  } else {
    try {
      let res = await portalUser.post("MessageUploaded_Json", obj);
      if (res?.data) {
        let js = JSON.parse(JSON.stringify(res?.data));
        toast.success("Sent message successfully!");
        dispatch(setOpenComposeMessageModal(false));
        callBack(JSON.parse(js));
        // dispatch(setPortalDocReqTemplatesLiset_Redux(JSON.parse(js?.d)))
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, MessageUploaded_Json",
        error
      );
    }
  }
};
export const Json_ExplorerSearchDoc_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await dsdesktopwebservice.post("Json_ExplorerSearchDoc", obj);
      if (res?.data) {
        let js = JSON.parse(JSON.stringify(res?.data));
        if (js?.d) {
          callBack(JSON.parse(js?.d));
          dispatch(setJson_ExplorerSearchDoc_Redux(JSON.parse(js?.d)));
        }
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, Json_ExplorerSearchDoc",
        error
      );
    }
  };

export const GetUsersEmailSignature_Json_Redux = (obj) => async (dispatch) => {
  try {
    let res = await portalClient.post("GetUsersEmailSignature_Json", obj);
    if (res?.data) {
      dispatch(setGetUsersEmailSignature_Redux(res?.data?.d));
    }
  } catch (error) {
    console.log(
      "Network error: No response received from server, GetUsersEmailSignature_Json",
      error
    );
  }
};

export const Json_Portal_GetClientListByEmail = () => async (dispatch) => {
  try {
    let pload = {
      agrno: localStorage.getItem("accIdClient"),
      ContactEmail: localStorage.getItem("EmailClient"),
    };
    let res = await dsdesktopwebservice.post(
      "Json_Portal_GetClientListByEmail",
      pload
    );
    if (res?.data) {
      let js = JSON.parse(JSON.stringify(res?.data));
      if (js?.d) {
        // callBack(js?.d);
        dispatch(setGetUsersEmailSignature_Redux(js?.d));
      }
    }
  } catch (error) {
    console.log(
      "Network error: No response received from server, GetUsersEmailSignature_Json",
      error
    );
  }
};

export const Json_GetItemBase64DataById_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await dsdesktopwebservice.post(
        "Json_GetItemBase64DataById",
        obj
      );
      if (res?.data) {
        let js = res?.data;
        if (js?.d) {
          callBack(js?.d);
        }
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, Json_GetItemBase64DataById",
        error
      );
    }
  };
export const RemoveFilesForUpload_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("RemoveFilesForUpload_Json", obj);
      if (res?.data) {
        let js = res?.data;
        if (js?.d) {
          callBack(js?.d);
        }
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, RemoveFilesForUpload_Json",
        error
      );
    }
  };

export const PrepareDocumentsForPublish_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("PrepareDocumentsForPublish_Json", obj);
      if (res?.data) {
        let js = JSON.parse(JSON.stringify(res?.data));
        if (js?.d) {
          callBack(js?.d);
        }
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, PrepareDocumentsForPublish_Json",
        error
      );
    }
  };

export const GetSignatureCreationStatus_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("GetSignatureCreationStatus_Json", {
        ...accid,
        ...obj,
      });
      if (res?.data) {
        let js = JSON.parse(JSON.stringify(res?.data));
        if (js?.d) {
          callBack(js?.d);
        } else {
          callBack(js.d);
        }
      } else {
        callBack(res?.data);
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetSignatureCreationStatus_Json",
        error
      );
    }
  };

export const GetMessageAttachments_Json_Redux =
  (messageId) => async (dispatch) => {
    try {
      let res = await portalClient.post("GetMessageAttachments_Json", {
        ...accid,
        ...{ messageId: messageId },
      });

      if (res?.data) {
        let js = JSON.parse(JSON.stringify(res?.data));

        let dt = JSON.parse(js?.d);
        if (dt.length > 0) {
          let groupedByPortalDocId = dt.reduce((acc, doc) => {
            if (!acc[doc.PortalDocId]) {
              acc[doc.PortalDocId] = [];
            }
            acc[doc.PortalDocId].push(doc);
            return acc;
          }, []);
          dispatch(setGetMessageAttachments_Redux(dt));
        } else {
          dispatch(setGetMessageAttachments_Redux([]));
        }
      } else {
        dispatch(setGetMessageAttachments_Redux([]));
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetMessageAttachments_Json",
        error
      );
    }
  };

export const Json_GetWebTemplatesList_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await AccountancyMydocusoft.post("Json_GetSMSTemplate", obj);
      if (res?.data) {
        let js = JSON.parse(JSON.stringify(res?.data));
        if (js?.d) {
          callBack(JSON.parse(js?.d));
        }
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, Json_GetWebTemplatesList",
        error
      );
    }
  };

export const Json_GetStandardLetterData_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await dsdesktopwebservice.post(
        "Json_GetStandardLetterData",
        obj
      );
      if (res?.data) {
        let js = JSON.parse(JSON.stringify(res?.data));
        if (js?.d) {
          callBack(JSON.parse(js?.d));
        }
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, Json_GetStandardLetterData",
        error
      );
    }
  };

export const Json_GetHtmlFromRtf_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await dsdesktopwebservice.post("Json_GetHtmlFromRtf", obj);
      if (res?.data) {
        let js = JSON.parse(JSON.stringify(res?.data));
        if (js?.d) {
          callBack(js?.d);
        }
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, Json_GetHtmlFromRtf",
        error
      );
    }
  };

//Get All documents requests
export const GetDocumentRequests_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("GetDocumentRequests_Json", obj);
      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        callBack(JSON.parse(str.d));
        dispatch(setDocumentRequests_Redux(JSON.parse(str.d)));
      } else {
        callBack(false);
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetDocumentRequests_Json",
        error
      );
      callBack(false);
    }
  };

//sign and approve the request
export const SignRequestedDocument_Json =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalUser.post("SignRequestedDocumentNew_Json", obj);
      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        callBack(str.d);
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, SignRequestedDocument_Json",
        error
      );
    }
  };

//Get Portal documents requests By Id
export const PortalRequestedDocDeleted_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      const response = await portalClient.post(
        "PortalRequestedDocDeleted_Json",
        { ...accId, ...obj }
      );
      if (response?.data) {
        callBack(response?.data?.d);
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server PortalRequestedDocDeleted_Json",
        error
      );
    }
  };

export const PortalRequestedDocUpdated1_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      const response = await portalClient.post("PortalRequestedDocUpdated1", {
        ...accId,
        ...obj,
      });
      if (response?.data) {
        callBack(response?.data?.d);
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server PortalRequestedDocUpdated1",
        error
      );
    }
  };

export const GetPortalRequestDocuments_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("GetPortalRequestDocuments_Json", {
        ...accId,
        ...obj,
      });
      if (res?.data?.d) {
        let str = JSON.parse(JSON.stringify(res?.data));
        callBack(JSON.parse(str?.d));
        dispatch(setPortalRequestDocuments_Redux(JSON.parse(str?.d)));
      } else {
        callBack({});
        dispatch(setPortalRequestDocuments_Redux([]));
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetPortalRequestDocuments_Json",
        error
      );
    }
  };

export const CheckDocumentForSignature_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("CheckDocumentForSignature_Json", {
        ...accId,
        ...obj,
      });
      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        callBack(JSON.parse(str.d));
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, CheckDocumentForSignature_Json",
        error
      );
    }
  };

export const CheckDocumentForFormFilling_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("CheckDocumentForFormFilling_Json", {
        ...accId,
        ...obj,
      });
      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        callBack(JSON.parse(str.d));
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, CheckDocumentForFormFilling_Json",
        error
      );
    }
  };

export const UpdateRequestedDocStatusAction_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("UpdateRequestedDocStatusAction_Json", {
        ...accId,
        ...obj,
      });
      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        callBack(str.d);
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, UpdateRequestedDocStatusAction_Json",
        error
      );
    }
  };

export const PortalDocTemplateUpdated_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("PortalDocTemplateUpdated_Json", {
        ...accId,
        ...obj,
      });
      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        callBack(str.d);
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, PortalDocTemplateUpdated_Json",
        error
      );
    }
  };

//Get Request Details by docu temp id
export const PortalUsersRequestedDocs_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("PortalUsersRequestedDocs_Json", obj);

      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        if (str?.d) {
          console.log("PortalUsersRequestedDocs_Json", JSON.parse(str.d));
          callBack(JSON.parse(str.d));
          dispatch(setPortalUsersRequestedDocs_Redux(JSON.parse(str.d)));
        }
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, PortalUsersRequestedDocs_Json",
        error
      );
    }
  };

export const ApproveRequestedDocument_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("ApproveRequestedDocument_Json", obj);
      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        callBack(JSON.parse(str.d));
        dispatch(setApproveRequestedDocument_Redux(JSON.parse(str.d)));
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, ApproveRequestedDocument_Json",
        error
      );
    }
  };

//DisapproveRequestedDocument docx by temp and doc Id from requested Details
export const DisapproveRequestedDocument_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post(
        "DisapproveRequestedDocument_Json",
        obj
      );
      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        callBack(JSON.parse(str.d));
        dispatch(setDisapproveRequestedDocument_Redux(JSON.parse(str.d)));
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, DisapproveRequestedDocument_Json",
        error
      );
    }
  };

//RequestedDocumentAsByteArray_Json Get Request docx by base 64
export const RequestedDocumentAsByteArray_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post(
        "RequestedDocumentAsByteArray2_Json",
        obj
      );
      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        callBack(str.d);
        dispatch(setRequestedDocumentAsByteArray_Redux(str.d));
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, RequestedDocumentAsByteArray_Json",
        error
      );
    }
  };

export const RequestedDocumentAsByteArray_Json_ReduxData =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post(
        "RequestedDocumentAsByteArray_Json",
        obj
      );
      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        callBack(str.d);
        // dispatch(setRequestedDocumentAsByteArray_ReduxData(str.d))
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, RequestedDocumentAsByteArray_Json",
        error
      );
    }
  };

//Get contacts details with client id from folders
export const Json_GetAccountUsersContactsByClient_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post(
        "Json_GetAccountUsersContactsByClient",
        obj
      );
      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        callBack(str.d);
        dispatch(setGetAccountUsersContactsByClient_Redux(str.d));
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, Json_GetAccountUsersContactsByClient",
        error
      );
    }
  };

//Save and share documents on docusoft
export const DocusoftRequestedDocument_Json =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("DocusoftRequestedDocument_Json", obj);
      if (res) {
        let js = JSON.parse(JSON.stringify(res.data.d));
        if (res?.data.d == "") {
          callBack({ d: true });
        } else {
          callBack(JSON.parse(js));
        }
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, DocusoftRequestedDocument_Json",
        error
      );
    }
  };

//Delete documents
export const DeleteRequestedDocumentFromClient_Json =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("DeleteRequestedDocument_Json", obj);
      if (res) {
        let js = JSON.parse(JSON.stringify(res.data.d));
        callBack(JSON.parse(js));
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, DeleteRequestedDocumentFromClient_Json",
        error
      );
    }
  };

//Renewal request documents for Renewal
export const RenewRequestedDocument_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("RenewRequestedDocument_Json", obj);
      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        callBack(str.d);
        //  dispatch(setGetAccountUsersContactsByClient_Redux(str.d))
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, RenewRequestedDocument_Json",
        error
      );
    }
  };

//Get Sent messages by 3 jun
export const GetAllSentMessages_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      // let res = await portalClient.post("GetAllSentMessages_Json", obj);
      let res = await portalClient.post("GetAllSentMessages2_Json", obj);

      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        callBack(JSON.parse(str.d));
        dispatch(setAllSentMessages_Redux(JSON.parse(str.d)));
      } else {
        callBack(false);
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetAllSentMessages_Json",
        error
      );
      callBack(false);
    }
  };

//Get all Received messages  added by 3 jun
export const GetAllReceivedMessages_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("GetAllReceivedMessages_Json", obj);
      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        callBack(JSON.parse(str.d));
        dispatch(setAllReceivedMessages_Redux(JSON.parse(str.d)));
      } else {
        callBack(false);
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetAllReceivedMessages_Json",
        error
      );
      callBack(false);
    }
  };

//Get All RetractedMessages added by 3 jun
export const GetRetractedMessages_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("GetRetractedMessages_Json", obj);
      console.log("🚀 ~ api_helper.js:1384 ~ res:", res);
      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        if (str?.d) {
          console.log("🚀 ~ api_helper.js:1388 ~ str:", str);
          callBack(JSON.parse(str.d));
          dispatch(setRetractedMessages_Json_Redux(JSON.parse(str.d)));
        } else {
          callBack([]);
        }
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetRetractedMessages_Json",
        error
      );
    }
  };

//Get all Sent Messages By Folder  by 3 jun
export const GetAllSentMessagesByFolder_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("GetAllSentMessagesByFolder_Json", obj);
      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        callBack(JSON.parse(str.d));
        dispatch(setAllSentMessages_Redux(JSON.parse(str.d)));
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetAllSentMessagesByFolder_Json",
        error
      );
    }
  };

//Get All recieved messages  by 3 jun
export const GetAllReceivedMessagesByFolder_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post(
        "GetAllReceivedMessagesByFolder_Json",
        obj
      );
      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        callBack(JSON.parse(str.d));
        dispatch(setAllReceivedMessages_Redux(JSON.parse(str.d)));
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetAllReceivedMessagesByFolder_Json",
        error
      );
    }
  };

// Update Request documents by request details page by doc Id
export const UpdateRequestedDocStatusAction_Json_Requested =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalUser.post(
        "UpdateRequestedDocStatusAction_Json",
        obj
      );
      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        callBack(JSON.parse(str.d));
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, UpdateRequestedDocStatusAction_Json from request details",
        error
      );
    }
  };

//Get Status by status Id
export const GetRequestStatusById_Json =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalUser.post("GetRequestStatusById_Json", obj);
      if (res) {
        let js = JSON.parse(JSON.stringify(res.data.d));
        callBack(JSON.parse(js));
      }
    } catch (error) {
      console.log(
        "Network error: No response received from server, GetRequestStatusById_Json",
        error
      );
    }
  };

//Added new function for get requested details for status name
export const PortalUsersRequestedDocs2_Json_Redux =
  (obj, callBack) => async (dispatch) => {
    try {
      let res = await portalClient.post("PortalUsersRequestedDocs2_Json", obj);

      if (res) {
        let str = JSON.parse(JSON.stringify(res.data));
        if (str?.d) {
          console.log("🚀 ~ api_helper.js:1492 ~ str?.d:", str?.d);
          callBack(JSON.parse(str.d));
          dispatch(setPortalUsersRequestedDocs2_Redux(JSON.parse(str.d)));
        } else {
          dispatch(setPortalUsersRequestedDocs2_Redux([]));
        }
      }
    } catch (error) {
      dispatch(setPortalUsersRequestedDocs2_Redux([]));
      console.log(
        "Network error: No response received from server, PortalUsersRequestedDocs2_Json",
        error
      );
    }
  };
