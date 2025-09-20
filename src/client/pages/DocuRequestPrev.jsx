//client/requests

import React, { useEffect, useState } from "react";
import {
  Box,
  Chip,
  Grid,
  TextField,
  Tooltip,
  Typography,
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  Zoom,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import "sweetalert2/src/sweetalert2.scss";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import { useDispatch, useSelector } from "react-redux";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import {
  RequestedDocumentAsByteArray_Json_ReduxData,
  fetchdocuRequestData,
  sonamConfirmMessage1,
} from "../../redux/api_helper";
import moment from "moment";
import GradingIcon from "@mui/icons-material/Grading";
import DrawIcon from "@mui/icons-material/Draw";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import InfoIcon from "@mui/icons-material/Info";
import { toast } from "react-toastify";
import DownloadIcon from "@mui/icons-material/Download";
import pdf from "../../assets/images/files-icon/pdf.png";
import png from "../../assets/images/files-icon/png.png";
import jpg from "../../assets/images/files-icon/jpg.png";
import doc from "../../assets/images/files-icon/doc.png";
import csv from "../../assets/images/files-icon/csv.png";
import xls from "../../assets/images/files-icon/xls.png";
import text from "../../assets/images/files-icon/text.png";
import { setOpenSignDocument } from "../../redux/modalSlice";
import { setfetchDocumentRequest } from "../../redux/docuSlice";
import { GetSignature_Json_Redux } from "../../redux/ak_api_helper";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import {
  RequestedDocumentCreated_Json_ReduxClient,
  UpdateRequestedDocStatusAction_Json_ReduxClient,
} from "../../redux/dev_sonam_api_helper";
import NoData from "../../components/NoData";
import CustomLoader from "../../components/CustomLoader";
import { setRequestDocumentData } from "../../redux/dev_sonam_slice";
import PersonIcon from "@mui/icons-material/Person";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

function DocuRequestPrev() {
  const dispatch = useDispatch();
  let accordionData = useSelector(
    (state) => state.dev_sonam.RequestDocumentData
  );
  let portalAllRequestAll = useSelector(
    (state) => state.docu.docuRequestDataClientAll
  );

  // dropdown
  const [anchorElRequests, setAnchorElRequests] = React.useState(null);
  const openRequests = Boolean(anchorElRequests);
  const RequestshandleClick = (event) => {
    setAnchorElRequests(event.currentTarget);
  };

  const RequestshandleClose = (e) => {
    setAnchorElRequests(null);
  };

  const [dragOver, setDragOver] = useState(false);
  const [Uploadcheck, setUploadcheck] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [value, setValue] = React.useState(0);
  const [RecentRequests, setRecentRequests] = useState([]);
  const [allShowDoc, setAllShowDoc] = useState(portalAllRequestAll);
  const [filterByDoc, setFilterByDoc] = useState(null);
  let { docuRequestDataClient: portalAllRequest, docuRequestDataClientLoding } =
    useSelector((state) => state.docu);

  useEffect(() => {
    if (portalAllRequest) {
      const formattedTasks = portalAllRequest.map((task) => {
        let timestamp;
        if (task.UploadedDate) {
          timestamp = parseInt(task.UploadedDate.slice(6, -2));
        }

        const date = new Date(timestamp);

        return { ...task, UploadedDate: date };
      });
      formattedTasks.sort((a, b) => b.UploadedDate - a.UploadedDate);
      setRecentRequests(formattedTasks);
    }
  }, [portalAllRequest]);

  useEffect(() => {
    setAllShowDoc(accordionData);
    if (filterByDoc !== null) {
      setAllShowDoc(
        accordionData.filter(
          (doc) => filterByDoc.TemplateName === doc.TemplateName
        )
      );
    }
  }, [filterByDoc, accordionData]);

  const handleFilterDoc = (item) => {
    setFilterByDoc(item);
  };

  const getFileExtension = (filename) => {
    const extension = filename.slice(
      ((filename.lastIndexOf(".") - 1) >>> 0) + 1
    );
    return extension ? `${extension}` : "";
  };

  const RequestedDocumentCreated_Json = (docData, DocExtension, attachment) => {
    let obj = {
      accId: localStorage.getItem("agrno")
        ? localStorage.getItem("agrno")
        : "0003",
      email: localStorage.getItem("Email")
        ? localStorage.getItem("Email")
        : "patrick@docusoft.net",
      password: localStorage.getItem("password")
        ? localStorage.getItem("password")
        : "UGF0cmljazEyMy4=",
      emailID: docData?.EmailId,
      docTempId: docData?.DocTempId,
      docID: docData?.DocId,
      DocExtension: DocExtension ? DocExtension : "",
      attachment: attachment,
    };

    try {
      console.log("Fetching");
    } catch (err) {
      console.log("Error while calling RequestedDocumentCreated_Json", err);
    }
  };

  const openFileData = (e, accordionItem) => {
    let uploadobj = {
      docTempId: accordionItem?.DocTempId,
      docID: accordionItem?.DocId,
      statusId: "3",
    };
    dispatch(
      UpdateRequestedDocStatusAction_Json_ReduxClient(
        uploadobj,
        function (res) {
          console.log(res, "UpdateRequestedDocStatusAction_Json");
        }
      )
    );
    if (accordionItem && accordionItem.DocExtension == ".docx") {
      window.open(
        `https://formeditor.docuengager.com/SharedDocEditor.aspx?accid=0003&EmailId=patrick.docusoft@outlook.com&check=SDRHTjQ0MDM=&User=${accordionItem.Individual}&DocTempId=${accordionItem.DocTempId}&DocId=${accordionItem.DocId}`,
        "_blank"
      );
    }
    if (accordionItem && accordionItem.DocExtension == ".xlsx") {
      window.open(
        `https://formeditor.docuengager.com/SharedExcelEditor.aspx?accid=0003&EmailId=patrick.docusoft@outlook.com&check=SDRHTjQ0MDM=&User=${accordionItem.Individual}&DocTempId=${accordionItem.DocTempId}&DocId=${accordionItem.DocTempId}`,
        "_blank"
      );
    }
  };

  const selectFile = (file, index, accordionItem) => {
    if (!file) {
      return;
    }

    if (accordionItem.FileWithExtension) {
      dispatch(
        sonamConfirmMessage1(
          `Are you sure you want to replace this file?`,
          accordionItem.DocName + "." + accordionItem.DocExtension,
          file.name,
          function (res) {
            if (res) {
              let uploadobj = {
                docTempId: accordionItem?.DocTempId,
                docID: accordionItem?.DocId,
                statusId: "4",
              };

              dispatch(
                UpdateRequestedDocStatusAction_Json_ReduxClient(
                  uploadobj,
                  function (res) {
                    console.log(res, "UpdateRequestedDocStatusAction_Json");
                    dispatch(fetchdocuRequestData());
                  }
                )
              );
              processFile(file, index, accordionItem);
            }
          }
        )
      );
      return;
    } else {
      let statusobj = {
        docTempId: accordionItem?.DocTempId,
        docID: accordionItem?.DocId,
        statusId: "3",
      };

      dispatch(
        UpdateRequestedDocStatusAction_Json_ReduxClient(
          statusobj,
          function (res) {
            console.log(res, "UpdateRequestedDocStatusAction_Json");
          }
        )
      );
      processFile(file, index, accordionItem);
    }
  };

  const processFile = (file, index, accordionItem) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const extension = getFileExtension(file.name);
      const base64WithoutPrefix = reader.result.split(",")[1];

      const newFile = {
        name: file.name,
        size: file.size,
        base64: base64WithoutPrefix,
        extension,
      };
      if (newFile) {
        RequestedDocumentCreated_Json(accordionItem, extension, newFile.base64);
        const updatedAccordionData = accordionData.map((item, idx) => {
          if (idx === index) {
            return {
              ...item,
              fileStore: [newFile],
              FileExtenson: extension,
              FileWithExtension: newFile.name,
              uploadStatus: "Document Uploaded",
              FileOnlyExtension: extension,
            };
          }
          return item;
        });
        dispatch(setRequestDocumentData(updatedAccordionData));
      }
    };

    reader.onerror = (error) => {
      console.error("Error reading file:", error);
    };
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e, index, accordionItem) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      selectFile(files[0], index, accordionItem);
    }
  };

  const getStatusChip = (res, requestStatus, statusForinfo) => {
    if (statusForinfo && statusForinfo == 3) {
      return <></>;
    } else {
      switch (res) {
        case "1":
          return (
            <Chip
              label={requestStatus}
              size="small"
              sx={{ background: "#0000FF" }}
              className="chips"
            />
          );
        case "2":
          return (
            <Chip
              label={requestStatus}
              size="small"
              sx={{ background: "#eea706" }}
              className="chips"
            />
          );
        case "3":
          return (
            <Chip
              label={requestStatus}
              size="small"
              sx={{ background: "#008000" }}
              className="chips"
            />
          );
        case "4":
          return (
            <Chip
              label={requestStatus}
              size="small"
              sx={{ background: "#008000" }}
              className="chips"
            />
          );
        case "5":
          return (
            <Chip
              label={requestStatus}
              size="small"
              sx={{ background: "#195e83" }}
              className="chips"
            />
          );
        case "6":
          return (
            <Chip
              label={requestStatus}
              size="small"
              sx={{ background: "#FF0000" }}
              className="chips"
            />
          );
        case "7":
          return (
            <Chip
              label={requestStatus}
              size="small"
              sx={{ background: "#A52A2A" }}
              className="chips"
            />
          );
        default:
          return <></>;
      }
    }
  };

  const getStatus = (data) => {
    switch (true) {
      case data && data.Status == "0":
        return (
          <Tooltip
            title="Request Document"
            slots={{
              transition: Zoom,
            }}
            arrow
          >
            <Button size="small" className="min-width-auto">
              <GradingIcon className="font-18 text-black" />
            </Button>
          </Tooltip>
        );
      case data && data.Status == "1":
        return (
          <Tooltip
            title="Request Signature"
            slots={{
              transition: Zoom,
            }}
            arrow
          >
            <Button size="small" className="min-width-auto">
              <DrawIcon className="font-18 text-black" />
            </Button>
          </Tooltip>
        );
      case data && data.Status == "2":
        return (
          <Tooltip
            title="Send Form"
            slots={{
              transition: Zoom,
            }}
            arrow
          >
            <Button size="small" className="min-width-auto">
              <MarkEmailReadIcon className="font-18 text-black" />
            </Button>
          </Tooltip>
        );
      case data && data.Status == "3":
        return (
          <Tooltip
            title="For Info"
            slots={{
              transition: Zoom,
            }}
            arrow
          >
            <Button size="small" className="min-width-auto">
              <InfoIcon className="font-18 text-black" />
            </Button>
          </Tooltip>
        );
      default:
        return <></>;
    }
  };

  const portalObj = {
    accid: localStorage.getItem("agrno")
      ? localStorage.getItem("agrno")
      : "0003",
    email: localStorage.getItem("Email")
      ? localStorage.getItem("Email")
      : "patrick@docusoft.net",
    password: localStorage.getItem("password")
      ? localStorage.getItem("password")
      : "UGF0cmljazEyMy4=",
    portalUserEmail: localStorage.getItem("EmailClient")
      ? localStorage.getItem("EmailClient")
      : "",
  };

  const getStatusBaseButton = (accordionIndex, accordionItem) => {
    if (
      accordionItem &&
      accordionItem.Status == "0" &&
      accordionItem.RequestDocStatus == "3"
    ) {
      return (
        <Button
          component="label"
          variant="text"
          startIcon={<AttachFileIcon />}
          className="btn-blue"
          sx={{
            padding: "5px",

            fontSize: "12px",

            marginRight: "10px",
          }}
        >
          Replace Document
          <input
            type="file"
            style={{ display: "none" }}
            onChange={(e) =>
              selectFile(e.target.files[0], accordionIndex, accordionItem)
            }
          />
        </Button>
      );
    } else {
      switch (true) {
        case accordionItem &&
          ((accordionItem.Status == "0" &&
            accordionItem.RequestDocStatus == "2") ||
            (accordionItem.Status == "0" &&
              accordionItem.RequestDocStatus == "5") ||
            (accordionItem.Status == "0" &&
              accordionItem.RequestDocStatus == "7")):
          return (
            <Button
              component="label"
              variant="text"
              startIcon={<AttachFileIcon />}
              className="btn-blue"
              sx={{
                padding: "5px",

                fontSize: "12px",

                marginRight: "10px",
              }}
            >
              Upload File
              <input
                type="file"
                style={{ display: "none" }}
                onChange={(e) =>
                  selectFile(e.target.files[0], accordionIndex, accordionItem)
                }
              />
            </Button>
          );

        case accordionItem &&
          ((accordionItem.Status == "1" &&
            accordionItem.RequestDocStatus == "2") ||
            (accordionItem.Status == "1" &&
              accordionItem.RequestDocStatus == "5")):
          return (
            <Button
              component="label"
              variant="text"
              startIcon={<DrawIcon />}
              className="btn-blue"
              sx={{
                padding: "5px",

                fontSize: "12px",

                marginRight: "10px",
              }}
              onClick={() => {
                dispatch(setOpenSignDocument(true));
                dispatch(
                  GetSignature_Json_Redux({
                    ...portalObj,
                  })
                );
                let uploadobj = {
                  docTempId: accordionItem?.DocTempId,
                  docID: accordionItem?.DocId,
                  statusId: "3",
                };

                dispatch(
                  UpdateRequestedDocStatusAction_Json_ReduxClient(
                    uploadobj,
                    function (res) {
                      console.log(res, "UpdateRequestedDocStatusAction_Json");
                    }
                  )
                );
              }}
            >
              Signature
            </Button>
          );
        case accordionItem &&
          ((accordionItem.Status == "2" &&
            accordionItem.RequestDocStatus == "2") ||
            (accordionItem.Status == "2" &&
              accordionItem.RequestDocStatus == "5") ||
            (accordionItem.Status == "2" &&
              accordionItem.RequestDocStatus == "3")):
          return (
            <Button
              component="label"
              variant="text"
              startIcon={<MarkEmailReadIcon />}
              className="btn-blue"
              sx={{
                padding: "5px",

                fontSize: "12px",

                marginRight: "10px",
              }}
              onClick={(e) => openFileData(e, accordionItem)}
            >
              Form Filling
            </Button>
          );
        default:
          return <></>;
      }
    }
  };

  useEffect(() => {
    if (portalAllRequest.length > 0 && portalAllRequestAll.length > 0) {
      if (value === 0) {
        let filterData = portalAllRequestAll.filter((item) => {
          return (
            item.TemplateName.toLowerCase() ===
            portalAllRequest[0]["TemplateName"].toLowerCase()
          );
        });

        if (filterData && filterData.length > 0) {
          dispatch(setRequestDocumentData(filterData));
        }
      }
      setExpanded(false);
    }
  }, [value, portalAllRequest, portalAllRequestAll]);

  useEffect(() => {
    dispatch(fetchdocuRequestData());
  }, []);

  const fileDownload = (data) => {
    let newObjectFile = {
      accId: localStorage.getItem("agrno")
        ? localStorage.getItem("agrno")
        : "0003",
      email: localStorage.getItem("Email")
        ? localStorage.getItem("Email")
        : "patrick@docusoft.net",
      password: localStorage.getItem("password")
        ? localStorage.getItem("password")
        : "UGF0cmljazEyMy4=",
      username: data?.EmailId,
      template: data?.DocTempId,
      docid: data?.DocId,
    };
    dispatch(
      RequestedDocumentAsByteArray_Json_ReduxData(
        newObjectFile,
        function (res) {
          if (res) {
            let base64 = "data:text/plain;base64," + res;
            let filename = data.DocName + data.DocExtension;
            const [mimePart, dataPart] = base64.split(",");
            const mimeType = mimePart.match(/:(.*?);/)[1];
            const byteCharacters = atob(dataPart);
            const byteNumbers = new Array(byteCharacters.length);
            for (let i = 0; i < byteCharacters.length; i++) {
              byteNumbers[i] = byteCharacters.charCodeAt(i);
            }
            const byteArray = new Uint8Array(byteNumbers);
            const blob = new Blob([byteArray], { type: mimeType });
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            link.parentNode.removeChild(link);
          } else {
            console.log("File not found");
          }
        }
      )
    );
  };

  const getDocumentIcon = (extension) => {
    const normalizedExtension = extension.toLowerCase();

    switch (normalizedExtension) {
      case ".pdf":
        return <img src={pdf} style={{ width: 36 }} alt="pdf_docIcon" />;
      case ".png":
        return <img src={png} style={{ width: 36 }} alt="png_docIcon" />;
      case ".docx":
        return <img src={doc} style={{ width: 36 }} alt="doc_docIcon" />;
      case ".xlsx":
      case ".xls":
        return <img src={xls} style={{ width: 36 }} alt="xls_docIcon" />;
      case ".jpg":
      case ".jpeg":
        return <img src={jpg} style={{ width: 36 }} alt="jpg_docIcon" />;
      case ".text":
        return <img src={text} style={{ width: 36 }} alt="text_docIcon" />;
      case ".csv":
        return <img src={csv} style={{ width: 36 }} alt="csv_docIcon" />;
      default:
        return null;
    }
  };

  const statusClass = (data) => {
    switch (true) {
      case data?.ExpiryDate &&
        moment(data.ExpiryDate).format("DD/MM/YYYY") <
          moment().format("DD/MM/YYYY"):
        return "expired";
      case moment(data.ExpiryDate).diff(moment(), "days") <= 2:
        return "expiring";
      case data?.IsApproved === "True":
        return "approved";
      case data?.IsApproved === "False":
        return "rejected";
      case data?.IsApproved === "":
        return "pending";
      default:
        return "pending";
    }
  };

  return (
    <Box>
      <Box className="container-fluid">
        <Box className="row">
          <Box className="col-md-12 m-auto">
            <Box className="white-box-">
              <Box className="d-flex align-items-center justify-content-between flex-wrap">
                <h2 className="title mb-0">Requests</h2>

                <div className="ms-auto me-2">
                  <Button
                    id="basic-button"
                    aria-controls={openRequests ? "basic-menu" : undefined}
                    aria-haspopup="true"
                    aria-expanded={openRequests ? "true" : undefined}
                    onClick={RequestshandleClick}
                    className="btn-blue"
                    endIcon={<KeyboardArrowDownIcon />}
                  >
                    Requests List
                  </Button>
                  <Menu
                    sx={{ maxHeight: "400px" }}
                    id="basic-menu"
                    anchorEl={anchorElRequests}
                    open={openRequests}
                    onClose={RequestshandleClose}
                    MenuListProps={{
                      "aria-labelledby": "basic-button",
                    }}
                    className="custom-dropdown"
                  >
                    {RecentRequests &&
                      RecentRequests.map((item, index) => (
                        <MenuItem
                          value={value}
                          onClick={() => {
                            RequestshandleClose();
                            handleFilterDoc(item);
                          }}
                          key={index}
                        >
                          <ListItemIcon>
                            <HowToRegIcon fontSize="small" />
                          </ListItemIcon>
                          <Typography variant="inherit">
                            {item.TemplateName}
                          </Typography>
                        </MenuItem>
                      ))}
                  </Menu>
                </div>
                <Button
                  id="basic-button"
                  onClick={() => setFilterByDoc(null)}
                  className="btn-blue me-2"
                >
                  Reset Filter
                </Button>
                <Box
                  className="search-input"
                  sx={{
                    width: 340,
                    maxWidth: "100%",
                  }}
                >
                  <SearchIcon />
                  <TextField fullWidth label="Search" size="small" />
                </Box>
              </Box>
              <hr />
              {docuRequestDataClientLoding ? (
                <>
                  <CustomLoader />
                </>
              ) : allShowDoc && allShowDoc.length > 0 ? (
                <>
                  <Box value={value} className="">
                    <Grid container spacing={2} className="mt-2">
                      {allShowDoc &&
                        allShowDoc.length > 0 &&
                        allShowDoc.map((accordionItem, accordionIndex) => (
                          <>
                            <Grid item lg={6} className="d-flex">
                              <Box
                                item
                                className={`mb-0 white-box main-details-box w-100 ${statusClass(
                                  accordionItem
                                )}`}
                              >
                                <Box>
                                  <Box className="d-flex align-items-center justify-content-between">
                                    <h2 className="lato-medium font-12">
                                      {accordionItem?.DocName}
                                    </h2>
                                    <Box className="d-flex ms-2 align-items-center">
                                      {Uploadcheck === true &&
                                      accordionItem.uploadStatus ===
                                        "Document Uploaded" ? (
                                        <Chip
                                          label="Document Uploaded"
                                          size="small"
                                          className="chips"
                                          sx={{
                                            background: "green",
                                          }}
                                        />
                                      ) : (
                                        getStatusChip(
                                          accordionItem.RequestDocStatus,
                                          accordionItem.StatusName,
                                          accordionItem.Status
                                        )
                                      )}

                                      <Box className="ms-1">
                                        {getStatus(accordionItem)}
                                      </Box>
                                    </Box>
                                  </Box>

                                  <hr />

                                  <Box>
                                    <Box className="details-box-row d-flex flex-wrap mb-0">
                                      {accordionItem?.Individual && (
                                        <Box className="details-box">
                                          <Typography className="lato-medium mb-1">
                                            Uploaded by
                                          </Typography>
                                          <Typography className="font-12 badge text-bg-info">
                                            <PersonIcon className="font-18" />{" "}
                                            {accordionItem?.Individual}{" "}
                                          </Typography>
                                        </Box>
                                      )}

                                      {accordionItem?.UploadedDate && (
                                        <Box className="details-box">
                                          <Typography className="lato-medium mb-1">
                                            Uploaded on
                                          </Typography>
                                          <Typography className="font-12 badge text-bg-primary">
                                            <CalendarMonthIcon className="font-18" />
                                            {accordionItem?.UploadedDate
                                              ? moment(
                                                  accordionItem.UploadedDate
                                                ).format("DD/MM/YYYY")
                                              : ""}
                                          </Typography>
                                        </Box>
                                      )}
                                      {accordionItem?.ApprovalDate && (
                                        <Box className="details-box">
                                          <Typography className="lato-medium mb-1">
                                            Approved date
                                          </Typography>
                                          <Typography className="font-12 badge text-bg-success">
                                            {" "}
                                            <CalendarMonthIcon className="font-18" />
                                            {accordionItem?.ApprovalDate
                                              ? moment(
                                                  accordionItem.UploadedDate
                                                ).format("DD/MM/YYYY")
                                              : ""}
                                          </Typography>
                                        </Box>
                                      )}
                                      {accordionItem?.IsApproved && (
                                        <Box className="details-box">
                                          <Typography className="lato-medium mb-1">
                                            Approved
                                          </Typography>
                                          <Typography className="font-12 badge text-bg-success">
                                            <CheckCircleIcon className="font-18" />
                                            {accordionItem?.IsApproved ===
                                            "True"
                                              ? "Yes"
                                              : "No"}
                                          </Typography>
                                        </Box>
                                      )}
                                      {accordionItem?.ApprovedByUser && (
                                        <Box className="details-box">
                                          <Typography className="lato-medium mb-1">
                                            Approved by
                                          </Typography>
                                          <Typography className="font-12 badge text-bg-success">
                                            <VerifiedUserIcon className="font-18" />{" "}
                                            {accordionItem?.ApprovedByUser}
                                          </Typography>
                                        </Box>
                                      )}
                                      {accordionItem?.ExpiryDate && (
                                        <Box className="details-box">
                                          <Typography className="lato-medium mb-1">
                                            Expiry date
                                          </Typography>
                                          <Typography className="font-12 badge text-bg-danger">
                                            <CalendarMonthIcon className="font-18" />
                                            {accordionItem?.ExpiryDate
                                              ? moment(
                                                  accordionItem.ExpiryDate
                                                ).format("DD/MM/YYYY")
                                              : ""}
                                          </Typography>
                                        </Box>
                                      )}
                                    </Box>

                                    <Box item>
                                      <Box>
                                        {((accordionItem.Status == "0" &&
                                          accordionItem.RequestDocStatus ==
                                            "2") ||
                                          (accordionItem.Status == "0" &&
                                            accordionItem.RequestDocStatus ==
                                              "5") ||
                                          (accordionItem.Status == "0" &&
                                            accordionItem.RequestDocStatus ==
                                              "7")) &&
                                        accordionItem.DocExtension == null ? (
                                          <Box className="d-flex align-items-center justify-content-between mb-3">
                                            <Box className="well-box w-100">
                                              {accordionItem.FileWithExtension ? (
                                                <Box
                                                  sx={{
                                                    border: "1px solid #f1f1f1",
                                                    boxShadow: "none",
                                                  }}
                                                  className="white-box d-flex align-items-center justify-content-between p-3 mb-2"
                                                >
                                                  <Box className="d-flex align-items-center">
                                                    <Typography
                                                      sx={{
                                                        fontSize: "16px",
                                                        fontWeight: "550",
                                                      }}
                                                      className="d-flex align-items-center"
                                                    >
                                                      {accordionItem.FileOnlyExtension
                                                        ? getDocumentIcon(
                                                            accordionItem?.FileOnlyExtension
                                                          )
                                                        : accordionItem?.DocExtension &&
                                                          getDocumentIcon(
                                                            accordionItem?.DocExtension
                                                          )}
                                                      <span className="d-inline-block ms-2">
                                                        {
                                                          accordionItem.FileWithExtension
                                                        }
                                                      </span>
                                                    </Typography>
                                                  </Box>

                                                  <Box>
                                                    {accordionItem.FileWithExtension && (
                                                      <Tooltip
                                                        title="Download"
                                                        slots={{
                                                          transition: Zoom,
                                                        }}
                                                        arrow
                                                      >
                                                        <Button
                                                          className="ms-2 min-width-auto"
                                                          size="small"
                                                          onClick={() =>
                                                            fileDownload(
                                                              accordionItem
                                                            )
                                                          }
                                                        >
                                                          <DownloadIcon className="text-blue" />
                                                        </Button>
                                                      </Tooltip>
                                                    )}
                                                  </Box>
                                                </Box>
                                              ) : (
                                                <Box
                                                  className={`file-upload text-center ${
                                                    dragOver ? "drag-over" : ""
                                                  }`}
                                                  onDragOver={handleDragOver}
                                                  onDragLeave={handleDragLeave}
                                                  onDrop={(e) =>
                                                    handleDrop(
                                                      e,
                                                      accordionIndex,
                                                      accordionItem
                                                    )
                                                  }
                                                >
                                                  <label htmlFor="fileUpload">
                                                    <UploadFileIcon className="font-32 text-gray mb-2" />
                                                    <p>
                                                      Drag and drop a file or{" "}
                                                      <a href="#">
                                                        click to upload
                                                      </a>
                                                    </p>
                                                  </label>
                                                  <input
                                                    type="file"
                                                    id="fileUpload"
                                                    onChange={(e) =>
                                                      selectFile(
                                                        e.target.files[0],
                                                        accordionIndex,
                                                        accordionItem
                                                      )
                                                    }
                                                  />
                                                </Box>
                                              )}
                                            </Box>
                                          </Box>
                                        ) : (
                                          <>
                                            {console.log(
                                              "file with extansion",
                                              accordionItem.FileWithExtension
                                            )}

                                            {accordionItem.FileWithExtension !=
                                            undefined ? (
                                              <>
                                                <Box
                                                  className="d-flex align-items-center justify-content-between mb-3"
                                                  sx={{
                                                    border: "1px solid #f1f1f1",
                                                    padding: "10px",
                                                    borderRadius: "5px",
                                                    marginTop: "10px",
                                                  }}
                                                >
                                                  <Typography
                                                    sx={{
                                                      fontSize: "16px",
                                                      fontWeight: "550",
                                                    }}
                                                    className="d-flex align-items-center"
                                                  >
                                                    {accordionItem.FileOnlyExtension
                                                      ? getDocumentIcon(
                                                          accordionItem?.FileOnlyExtension
                                                        )
                                                      : accordionItem?.DocExtension &&
                                                        getDocumentIcon(
                                                          accordionItem?.DocExtension
                                                        )}

                                                    <span className="d-inline-block ms-2">
                                                      {
                                                        accordionItem.FileWithExtension
                                                      }
                                                    </span>
                                                  </Typography>
                                                  <Box>
                                                    {accordionItem.FileWithExtension && (
                                                      <Tooltip
                                                        title="Download"
                                                        slots={{
                                                          transition: Zoom,
                                                        }}
                                                        arrow
                                                      >
                                                        <Button
                                                          className="ms-2 min-width-auto"
                                                          size="small"
                                                          onClick={() =>
                                                            fileDownload(
                                                              accordionItem
                                                            )
                                                          }
                                                        >
                                                          <DownloadIcon className="text-blue" />
                                                        </Button>
                                                      </Tooltip>
                                                    )}
                                                  </Box>
                                                </Box>
                                              </>
                                            ) : (
                                              <>
                                                <Box className="mb-3"></Box>
                                              </>
                                            )}
                                          </>
                                        )}
                                      </Box>

                                      <Box
                                        sx={{
                                          display: "flex",
                                          justifyContent: "end",
                                        }}
                                      >
                                        <>
                                          {getStatusBaseButton(
                                            accordionIndex,
                                            accordionItem
                                          )}
                                        </>
                                      </Box>
                                    </Box>
                                    {/*  */}
                                  </Box>
                                  {accordionItem?.notes &&
                                    accordionItem?.notes != null && (
                                      <Box
                                        item
                                        sx={{
                                          maxHeight: "100px",
                                          overflow: "auto",
                                        }}
                                      >
                                        <Box className="mt-1">
                                          <Typography className="lato-medium font-12 border-bottom pb-1 mb-1">
                                            Reason for disapproval{" "}
                                          </Typography>
                                          <Typography className="font-12 text-">
                                            {accordionItem?.notes}
                                          </Typography>
                                        </Box>
                                      </Box>
                                    )}
                                </Box>
                              </Box>
                            </Grid>
                          </>
                        ))}
                    </Grid>
                  </Box>
                </>
              ) : (
                <>
                  <NoData message={"No Data Here"} />
                </>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default DocuRequestPrev;
