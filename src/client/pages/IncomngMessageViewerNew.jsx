import PrintIcon from "@mui/icons-material/Print";
import {
  Alert,
  Box,
  Button,
  Card,
  CircularProgress,
  Grid,
  Tab,
  Tooltip,
  Typography,
  Zoom,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import React, { useCallback, useEffect, useMemo, useRef } from "react";
import NoData from "../../components/NoData";
import DrawIcon from "@mui/icons-material/Draw";
import RefreshIcon from "@mui/icons-material/Refresh";

import DownloadIcon from "@mui/icons-material/Download";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import csv from "../../assets/images/files-icon/csv.png";
import doc from "../../assets/images/files-icon/doc.png";
import jpg from "../../assets/images/files-icon/jpg.png";
import pdf from "../../assets/images/files-icon/pdf.png";
import png from "../../assets/images/files-icon/png.png";
import text from "../../assets/images/files-icon/text.png";
import xls from "../../assets/images/files-icon/xls.png";
import userImg from "../../assets/images/user-2.svg";
import { GetSignature_Json_Redux } from "../../redux/ak_api_helper";
import { setOpenSignDocument } from "../../redux/modalSlice";

import { TabContext, TabList, TabPanel } from "@mui/lab";
import dayjs from "dayjs";
import ReactToPrint from "react-to-print";
import Comments from "../../components/Comments";
import CustomLoader from "../../components/CustomLoader";
import TimelineModal from "../../modals/TimelineModal";
import { Ad_MessageDetail_Reducer } from "../../redux/adityaReducer";
import { GetMessageAttachments_Json_Redux } from "../../redux/api_helper";
import {
  ad_DownloadAllDoc_Action,
  GetMessageDetailbyPortalDocId,
} from "../../redux/dev_aditya_action";
import {
  downloadShareboxDocument,
  getApprovalCertificate,
  getApprovalCommentsHtml,
  getMessageHtml,
  getPortalMessageComments,
  getPortalMessageDocuments,
} from "../../redux/dev_chetan_api_helper";
import {
  setInboxMessageHtmlLoading,
  setOpenFromInbox,
  setPortalDocIdForSignDocModal,
  setPortalMessageDocumentsLoading,
} from "../../redux/dev_chetan_slice";
import AttachmentStatusComponant from "../../user/componants/requestComponant/AttachmentStatusComponant";
import {
  DownloaadBase64Documents,
  DownloadBase64File,
} from "../../utils/RequestsFunction";
import ClientRequestDetails from "./ClientRequestDetails";
import { portalMydocusoftSiteURL } from "../../redux/AxiosInstance";

export default function IncomngMessageViewerNew() {
  const location = useLocation();

  const {
    portalMessageDocuments,
    portalMessageComments,
    approvalCertificateBase64,
    portalApprovalCommentsHtml,
    inboxMessageHtmlLoading,
    portalMessageDocumentsLoading,
  } = useSelector((state) => state.dev_chetan);

  const { messagedata, attachments, message } = useSelector(
    ({ aditya }) => aditya?.messageDetail
  );
  console.log(
    "🚀 ~ IncomngMessageViewerNew.jsx:82 ~ messagedata:",
    messagedata
  );

  const {
    PortalDocID: portalDocID,
    Subject,
    ReferenceName,
    ClientName,
    customerId,
    ViewDate,
    MessageID,
    isClient,
    senderName,
  } = location?.state || {};

  const signBody = {
    accid: localStorage.getItem("accIdClient"),
    sPassword: localStorage.getItem("passwordClient"),
    username: localStorage.getItem("EmailClient"),
  };

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [EditanchorEl, EditsetAnchorEl] = React.useState({});
  const [messageStatus, setmessageStatus] = React.useState(null);
  const [selectDocumentURL, setSelectDocumentURL] = React.useState({});
  const [docuLoading, setDocuLoading] = React.useState(true);

  const [value, setValue] = React.useState("1");
  const [newTab, setNewTab] = React.useState("1");
  console.log("🚀 ~ IncomngMessageViewerNew.jsx:116 ~ newTab:", newTab)
  const EdithandleClick = (event, index) => {
    EditsetAnchorEl({ ...EditanchorEl, [index]: event.currentTarget });
  };

  const clientLoginStatus = localStorage.getItem("LoginClient");
  const accid = clientLoginStatus
    ? localStorage.getItem("accIdClient")
    : localStorage.getItem("accid");

  useEffect(() => {
    const userredirect = location.pathname.includes("/user");
    if (!portalDocID) {
      if (userredirect) navigate("/user/portal-messages");
      else navigate("/client/portalmessage/unread-messages");
    }

    return () => {
      dispatch(Ad_MessageDetail_Reducer());
    };
  }, [portalDocID, dispatch, location.pathname, navigate]);

  const checkMessageExpire = (msg) => {
    if (!msg?.ExpiryDate) return false; // no expiry date, treat as not expired

    const today = dayjs();
    const expiry = dayjs(msg.ExpiryDate);

    return today.isAfter(expiry, "day");
  };

  useEffect(() => {
    if (messagedata) {
      if (messagedata?.IsExpiry && checkMessageExpire(messagedata)) {
        setmessageStatus("Expired");
      } else if (messagedata?.ForApproval === "No") {
        setmessageStatus("For Info");
      } else if (
        messagedata?.ForApproval === "Yes" &&
        messagedata?.FileApproved === "Yes"
      ) {
        setmessageStatus("Approved");
      } else {
        setmessageStatus("Pending");
      }
    }
  }, [messagedata]);

  useEffect(() => {
    if (portalMessageDocuments.length) {
      handleDocumentViewer(portalMessageDocuments[0]);
    }else{
      setNewTab("1")
    }
  }, [portalMessageDocuments]);

  const ApproveApi = () => {
    if (messageStatus === "Approved") {
      dispatch(getPortalMessageComments(portalDocID));
      dispatch(getMessageHtml(portalDocID));
      dispatch(getApprovalCertificate(portalDocID));
      dispatch(getApprovalCommentsHtml(portalDocID));
    }
  };

  useEffect(ApproveApi, [messageStatus]);

  const Item = styled("div")(({ theme }) => ({
    padding: theme.spacing(0.5),

    color: theme.palette.text.secondary,
  }));

  let count = 0;

  const PageLoadAPI = useCallback(async () => {
    dispatch(Ad_MessageDetail_Reducer());
    dispatch(setInboxMessageHtmlLoading(true));

    let obj = {
      PortalDocId: portalDocID,
    };

    if (count >= 5) {
      dispatch(setInboxMessageHtmlLoading(false));
      return;
    }

    if (count < 5) {
      await dispatch(
        GetMessageDetailbyPortalDocId(obj, (res) => {
          if (!res) {
            count++;
            setTimeout(() => {
              PageLoadAPI();
            }, 2000);
            return;
          } else {
            count = 0;
            dispatch(setInboxMessageHtmlLoading(false));
          }
        })
      );

      if (clientLoginStatus === null) {
        await dispatch(GetMessageAttachments_Json_Redux(portalDocID));
      }

      await dispatch(getPortalMessageDocuments(portalDocID));
      // messagedata && dispatch(setInboxMessageHtmlLoading(false));
    }
  }, [portalDocID]);

  useMemo(() => {
    PageLoadAPI();

    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    return () => {
      dispatch(setInboxMessageHtmlLoading(true));
      dispatch(setPortalMessageDocumentsLoading(true));
    };
  }, [portalDocID]);

  const docTypeIcon = (target) => {
    switch (target) {
      case ".pdf":
        return pdf;
      case ".txt":
        return text;
      case ".docx":
        return doc;
      case ".jpg":
        return jpg;
      case ".jpeg":
        return jpg;
      case ".png":
        return png;
      case ".xls":
        return xls;
      case ".csv":
        return csv;
      default:
        return text;
    }
  };

  const downloadFile = (e, doc) => {
    e.stopPropagation();
    dispatch(
      downloadShareboxDocument(
        portalDocID,
        doc.Attachid,
        doc.DocExtension,
        doc.PortalName
      )
    );
  };

  const downloadAllDocs = (e) => {
    if (isClient) {
      portalMessageDocuments.forEach((doc) => {
        downloadFile(e, doc);
      });
    } else {
      dispatch(
        ad_DownloadAllDoc_Action(portalDocID, (res) => {
          let paylod = {
            DocFileName: Subject,
            DocExtension: ".zip",
            Attachment: res,
          };
          DownloaadBase64Documents(paylod);
        })
      );
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // tabs
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleInnerTab = (event, newValue) => {
    setNewTab(newValue);
    console.log("New Tab Value:", newValue);
  };

  // accorion

  const DownLoadCertificate = (e) => {
    if (approvalCertificateBase64) {
      DownloadBase64File(approvalCertificateBase64, "Certificate.pdf");
    }
  };

  const componentRef = useRef();

  const formattedDate = (timestamp) => dayjs(timestamp).format("DD/MM/YYYY");

  function isBase64Text(str) {
    const base64Regex = /^[A-Za-z0-9+/=\s]+$/;
    if (!str || typeof str !== "string") return false;

    if (!base64Regex.test(str)) return false;

    try {
      const decoded = atob(str);
      return /^[\x00-\x7F]*$/.test(decoded);
    } catch (err) {
      return false;
    }
  }

  const handleDocumentViewer = (doc) => {
    console.log("=======================>");
    
    setNewTab("3");
    let url = `${portalMydocusoftSiteURL}Preview.aspx?accid=${accid}&attachment=${
      doc?.AttachId ? doc?.AttachId : doc.Attachid
    }&Id=${portalDocID}&extension=${doc.DocExtension}`;
    console.log("🚀 ~ IncomngMessageViewerNew.jsx:338 ~ url:", url);
    setSelectDocumentURL(url);
  };

  return (
    <>
      <div className="px-0">
        {inboxMessageHtmlLoading && messagedata ? (
          <CustomLoader />
        ) : messagedata &&
          typeof messagedata === "object" &&
          Object.keys(messagedata).length ? (
          <>
            {messageStatus === "Expired" && (
              <Box className="mb-3">
                <Alert variant="filled" severity="error">
                  This message has expired
                </Alert>
              </Box>
            )}

            <Box
              ref={componentRef}
              sx={{ width: "100%", typography: "body1", marginTop: "12px" }}
            >
              <TabContext value={value}>
                {messageStatus !== "Expired" && messagedata?.Template && (
                  <Box className="clearfix">
                    <TabList
                      onChange={handleChange}
                      aria-label="lab API tabs example"
                      className="custom-tabs mb-0 flex-wrap-tabs min-h-auto"
                    >
                      <Tab label="Message" value="1" />
                      <Tab label="Request" value="2" />
                    </TabList>
                  </Box>
                )}
                <TabPanel value="1" className="p-0">
                  <Box className="clearfix">
                    <Box className="white-box">
                      <Box className="d-flex align-items-center justify-content-between">
                        <Box className="d-flex justify-content-between">
                          <h2 className="title semibold">
                            {messagedata?.Subject
                              ? messagedata?.Subject
                              : "Not Available"}
                          </h2>
                        </Box>
                      </Box>

                      <Box className="mt-1">
                        <Box className="d-flex justify-content-between align-items-center flex-wrap">
                          <Box className="d-flex align-items-center mb-3 mb-sm-0">
                            <Box className="me-3">
                              {userImg && (
                                <img
                                  src={userImg}
                                  height={35}
                                  width={35}
                                  style={{
                                    borderRadius: "50%",
                                    background: "#eea706",
                                  }}
                                  alt="userImg"
                                />
                              )}
                            </Box>

                            <Box>
                              <Typography
                                variant="h3"
                                className="font-14 lato-semibold"
                              >
                                {messagedata?.CName
                                  ? messagedata?.CName
                                  : senderName}
                              </Typography>

                              <Typography variant="p">
                                {clientLoginStatus
                                  ? messagedata?.PUser
                                  : messagedata?.EmailID}
                              </Typography>
                            </Box>
                          </Box>

                          <Box className="d-flex ">
                            <Box className="d-flex flex-wrap">
                              {ReferenceName ? (
                                <>
                                  {messagedata?.ItemName ? (
                                    <Box className="me-3 border-end pe-3 text-center">
                                      <p className="lato-semibold">Section</p>
                                      <p className="text-gray font-12 lato-medium">
                                        {messagedata?.ItemName}
                                      </p>
                                    </Box>
                                  ) : (
                                    ""
                                  )}
                                  <Box className="me-3 border-end pe-3 text-center">
                                    <p className="lato-semibold">Send Date</p>
                                    <p className="text-gray font-12 lato-medium">
                                      {messagedata?.ActionDate}
                                    </p>
                                  </Box>
                                  <Box className="me-3 border-end pe-3 text-center">
                                    <p className="lato-semibold">View On</p>
                                    <p className="text-gray font-12 lato-medium">
                                      {ViewDate}
                                      {messagedata?.ActionDate}
                                    </p>
                                  </Box>
                                  <Box className="me-3 border-end pe-3 text-center">
                                    <p className="lato-semibold">Reference</p>
                                    <p className="text-gray font-12 lato-medium">
                                      {ReferenceName}
                                    </p>
                                  </Box>
                                </>
                              ) : ClientName ? (
                                <>
                                  {messagedata?.ItemName ? (
                                    <Box className="me-3 border-end pe-3 text-center">
                                      <p className="lato-semibold">Section</p>
                                      <p className="text-gray font-12 lato-medium">
                                        {messagedata?.ItemName
                                          ? messagedata?.ItemName
                                          : "Not available"}
                                      </p>
                                    </Box>
                                  ) : (
                                    ""
                                  )}
                                  {messagedata?.ADate && (
                                    <Box className="me-3 border-end pe-3 text-center">
                                      <p className="lato-semibold">Issued on</p>
                                      <p className="text-gray font-12 lato-medium">
                                        {formattedDate(messagedata?.ADate)}
                                      </p>
                                    </Box>
                                  )}
                                  {messagedata?.LatestDate && (
                                    <Box className="me-3 border-end pe-3 text-center">
                                      <p className="lato-semibold">Viewed on</p>
                                      <p className="text-gray font-12 lato-medium">
                                        {messagedata?.LatestDate
                                          ? formattedDate(
                                              messagedata?.LatestDate
                                            )
                                          : "NA"}
                                      </p>
                                    </Box>
                                  )}
                                </>
                              ) : (
                                <>
                                  {messagedata?.ItemName && (
                                    <Box className="me-3 border-end pe-3 text-center">
                                      <p className="lato-semibold">Section</p>
                                      <p className="text-gray font-12 lato-medium">
                                        {messagedata?.ItemName
                                          ? messagedata?.ItemName
                                          : "Not Available"}
                                      </p>
                                    </Box>
                                  )}
                                  {messagedata?.ADate && (
                                    <Box className="me-3 border-end pe-3 text-center">
                                      <p className="lato-semibold">
                                        Recived Date
                                      </p>
                                      <p className="text-gray font-12 lato-medium">
                                        {messagedata?.ADate
                                          ? formattedDate(messagedata?.ADate)
                                          : "NA"}
                                      </p>
                                    </Box>
                                  )}
                                  {messagedata?.ActionDate && (
                                    <Box className="me-3 border-end pe-3 text-center">
                                      <p className="lato-semibold">
                                        Action By Date
                                      </p>
                                      <p className="text-gray font-12 lato-medium">
                                        {messagedata?.ActionDate
                                          ? formattedDate(
                                              messagedata?.ActionDate
                                            )
                                          : "NA"}
                                      </p>
                                    </Box>
                                  )}
                                  {messagedata?.ExpiryDate && (
                                    <Box className="me-3 border-end pe-3 text-center">
                                      <p className="lato-semibold">
                                        Expiry Date
                                      </p>
                                      <p className="text-gray font-12 lato-medium">
                                        {messagedata?.ExpiryDate
                                          ? formattedDate(
                                              messagedata?.ExpiryDate
                                            )
                                          : "NA"}
                                      </p>
                                    </Box>
                                  )}
                                </>
                              )}
                            </Box>

                            <ReactToPrint
                              trigger={() => (
                                <Tooltip
                                  title="Preview"
                                  slots={{
                                    transition: Zoom,
                                  }}
                                  arrow
                                  placement="top"
                                >
                                  <Button
                                    className="min-width-auto "
                                    size="small"
                                    onClick={handlePrint}
                                  >
                                    <PrintIcon className="text-black" />
                                  </Button>
                                </Tooltip>
                              )}
                              content={() => componentRef.current}
                            />
                            {!clientLoginStatus && (
                              <TimelineModal location={location} />
                            )}
                          </Box>
                        </Box>

                        <hr className="m-2" />
                      </Box>

                      <Box>
                        <Grid container rowSpacing={1}>
                          {portalMessageDocuments.length > 0 && (
                            <Grid
                              item
                              xs={12}
                              lg={messageStatus === "Expired" ? 12 : 12}
                              className="pt-0"
                            >
                              <Item>
                                <Box className="d-flex justify-content-between mb-0 align-items-center">
                                  <Typography
                                    variant="h3"
                                    className="font-18 text-black lato-semibold mb-0"
                                  >
                                    Attachments
                                  </Typography>
                                  {portalMessageDocuments.length > 1 && (
                                    <Button
                                      onClick={downloadAllDocs}
                                      variant="contained"
                                      className="btn-blue mb-2"
                                      size="small"
                                      startIcon={<DownloadIcon />}
                                    >
                                      Download All
                                    </Button>
                                  )}
                                </Box>

                                {/* message Document */}
                                <Grid
                                  container
                                  spacing={2}
                                  className="main-email-attachment w-100 mt-1"
                                >
                                  {clientLoginStatus ? (
                                    portalMessageDocumentsLoading ? (
                                      <CustomLoader />
                                    ) : (
                                      attachments.length > 0 &&
                                      attachments.map((doc, index) => (
                                        <Grid
                                          item
                                          xs={12}
                                          sm={6}
                                          md={4}
                                          lg={3}
                                          key={index}
                                        >
                                          <Box
                                            className="email-attachment w-100 d-flex align-items-center justify-content-between p-0"
                                            title={
                                              doc?.PortalName || "Not Available"
                                            }
                                            onClick={() =>
                                              handleDocumentViewer(doc)
                                            }
                                            // onDoubleClick={() =>
                                            //   handlePreview(doc)
                                            // }
                                          >
                                            <Box className="d-flex align-items-center">
                                              <img
                                                src={docTypeIcon(
                                                  doc.DocExtension
                                                )}
                                                style={{ width: 28 }}
                                                alt="docTypeIcon"
                                              />
                                              <Typography
                                                sx={{
                                                  fontSize: "13px",
                                                  fontWeight: "550",
                                                }}
                                                className="d-flex align-items-center ms-2"
                                              >
                                                {doc?.DocFileName
                                                  ? doc?.DocFileName +
                                                    doc?.DocExtension
                                                  : "Not Available"}
                                              </Typography>
                                            </Box>
                                            <Box className="d-flex align-items-center">
                                              <Tooltip
                                                slots={{
                                                  transition: Zoom,
                                                }}
                                                title="Download"
                                                arrow
                                                placement="top"
                                              >
                                                <Button
                                                  className="min-width-auto"
                                                  size="small"
                                                  onClick={(e) =>
                                                    downloadFile(e, doc)
                                                  }
                                                >
                                                  <DownloadIcon className="text-blue font-20" />
                                                </Button>
                                              </Tooltip>
                                            </Box>
                                          </Box>
                                        </Grid>
                                      ))
                                    )
                                  ) : null}
                                </Grid>
                              </Item>
                            </Grid>
                          )}
                          <hr className="" />
                          {!clientLoginStatus && attachments.length > 0 && (
                            <Grid item xs={12}>
                              <Box className="request-details-accordian d-flex flex-wrap ">
                                {!clientLoginStatus &&
                                  portalMessageDocuments.map((itm, index) => (
                                    <AttachmentStatusComponant
                                      key={itm.id || index}
                                      portalDocId={portalDocID}
                                      itm={itm}
                                      index={index}
                                      EdithandleClick={EdithandleClick}
                                      EditanchorEl={EditanchorEl}
                                      EditsetAnchorEl={EditsetAnchorEl}
                                      MessageID={MessageID}
                                      handleDocumentViewer={
                                        handleDocumentViewer
                                      }
                                    />
                                  ))}
                              </Box>
                            </Grid>
                          )}

                          <Box
                            sx={{
                              width: "100%",
                              typography: "body1",
                              marginTop: "12px",
                            }}
                          >
                            <TabContext value={newTab}>
                              <Box className="d-flex justify-content-between align-items-center">
                                <TabList
                                  onChange={handleInnerTab}
                                  aria-label="lab API tabs example"
                                  className="custom-tabs mb-0 flex-wrap-tabs min-h-auto"
                                >
                                  <Tab label="Message" value="1" />

                                  <Tab label="Comments" value="2" />
                                 {!messagedata?.Template && <Tab label="Document Viewer" value="3" />}
                                </TabList>
                                {isClient &&
                                  !ReferenceName &&
                                  messageStatus === "Pending" &&
                                  attachments.length > 0 && (
                                    <Button
                                      variant="contained"
                                      checkCircleIcon
                                      size="small"
                                      startIcon={<DrawIcon />}
                                      className="btn-blue me-2 mb-3"
                                      onClick={() => {
                                        dispatch(
                                          GetSignature_Json_Redux({
                                            ...signBody,
                                          })
                                        );
                                        dispatch(setOpenSignDocument(true));
                                        dispatch(
                                          setPortalDocIdForSignDocModal(
                                            portalDocID
                                          )
                                        );
                                        dispatch(setOpenFromInbox(true));
                                      }}
                                    >
                                      Sign & Approve
                                    </Button>
                                  )}
                              </Box>

                              <TabPanel value="1" className="p-0">
                                <Grid item xs={12} className="pt-0">
                                  <Item>
                                    {message ? (
                                      <Box>
                                        <Box className="font-12">
                                          <div>
                                            {isBase64Text(message) ? (
                                              <pre
                                                style={{
                                                  whiteSpace: "pre-wrap",
                                                  wordBreak: "break-word",
                                                }}
                                                dangerouslySetInnerHTML={{
                                                  __html: decodeURIComponent(
                                                    atob(message)
                                                  ),
                                                }}
                                              />
                                            ) : (
                                              <div
                                                dangerouslySetInnerHTML={{
                                                  __html: message,
                                                }}
                                              ></div>
                                            )}
                                          </div>
                                        </Box>
                                      </Box>
                                    ) : (
                                      <Box>
                                        <NoData message={"Message Not Found"} />
                                      </Box>
                                    )}
                                  </Item>
                                </Grid>
                              </TabPanel>

                              <TabPanel value="2" className="p-0">
                                {(messageStatus === "For Info" ||
                                  messageStatus === "Pending" ||
                                  ReferenceName ||
                                  ClientName) &&
                                  messageStatus !== "Approved" && (
                                    <Comments
                                      portalDocID={portalDocID}
                                      portalMessageComments={
                                        portalMessageComments
                                      }
                                      ClientName={ClientName}
                                      customerId={customerId}
                                    />
                                  )}

                                {messageStatus === "Approved" && (
                                  <Box>
                                    <Box className="mb-2">
                                      <Typography
                                        variant="h2"
                                        className="font-18 lato-semibold"
                                      >
                                        Comments
                                      </Typography>
                                      <div
                                        dangerouslySetInnerHTML={{
                                          __html: portalApprovalCommentsHtml,
                                        }}
                                        className="single-user-comments "
                                      ></div>
                                    </Box>
                                  </Box>
                                )}
                              </TabPanel>
                              <TabPanel value="3" className="p-0">
                                {docuLoading && (
                                  <Box
                                    sx={{
                                      height: "570px",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      backgroundColor: "#f5f5f5",
                                    }}
                                  >
                                    <CircularProgress />
                                  </Box>
                                )}

                                {selectDocumentURL && (
                                  <iframe
                                    src={selectDocumentURL}
                                    width="100%"
                                    height="570px"
                                    frameBorder="0"
                                    allowFullScreen
                                    title="Embedded Content"
                                    style={{
                                      display: docuLoading ? "none" : "block",
                                    }}
                                    onLoad={() => setDocuLoading(false)}
                                  />
                                )}
                              </TabPanel>
                            </TabContext>
                          </Box>
                        </Grid>
                      </Box>
                    </Box>

                    {messageStatus === "Approved" && (
                      <Box className="white-box mt-2">
                        <Box className="d-flex align-items-center gap-3">
                          <Typography
                            className="font-18 text-black lato-semibold"
                            variant="h3"
                          >
                            Certificate of approval
                          </Typography>
                          <Button
                            onClick={DownLoadCertificate}
                            variant="contained"
                            sx={{
                              padding: "5px",
                              marginRight: "10px",
                            }}
                            className="btn-blue font-12"
                            startIcon={<DownloadIcon />}
                          >
                            Download Certificate
                          </Button>
                        </Box>

                        <hr />

                        <Box>
                          <Grid container spacing={1} className="mt-2">
                            <Grid
                              item
                              sm={12}
                              md={12}
                              lg={12}
                              xl={12}
                              sx={{
                                height: "400px",
                                overflow: "auto",
                              }}
                              className="pe-2 w-100"
                            >
                              <Card sx={{ border: "1px solid black" }}>
                                {!approvalCertificateBase64 ? (
                                  <>
                                    <CustomLoader />
                                  </>
                                ) : (
                                  <iframe
                                    src={`data:application/pdf;base64,${approvalCertificateBase64}`}
                                    width="100%"
                                    height="700px"
                                    frameBorder="0"
                                    allowFullScreen
                                    title="Embedded Content"
                                  ></iframe>
                                )}
                              </Card>
                            </Grid>
                          </Grid>
                        </Box>
                      </Box>
                    )}
                  </Box>
                </TabPanel>

                <TabPanel value="2" className="p-0">
                  <ClientRequestDetails />
                </TabPanel>
              </TabContext>
            </Box>
          </>
        ) : (
          <NoData message={"Data not found"} />
        )}
      </div>
    </>
  );
}
