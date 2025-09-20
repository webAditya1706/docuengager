import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import {
  Box,
  CircularProgress,
  Grid,
  ListItemIcon,
  Typography,
} from "@mui/material";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MenuList from "@mui/material/MenuList";
import Zoom from "@mui/material/Zoom";
import * as React from "react";

import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import CloseIcon from "@mui/icons-material/Close";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Tooltip from "@mui/material/Tooltip";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useLocalStorage } from "../../../custom-hook/useLocalStorage";
import {
  ConvertToPdf_Json_Redux,
  GetSignatureCreationStatus_Json_Redux,
  Json_ExplorerSearchDoc_Redux,
  Json_GetItemBase64DataById_Redux,
  PrepareDocumentsForPublish_Json_Redux,
  RemoveFilesForUpload_Json_Redux,
} from "../../../redux/api_helper";

import DataGrid, {
  Column,
  FilterRow,
  Pager,
  Paging,
  SearchPanel,
} from "devextreme-react/data-grid";
import { useRef } from "react";
import Swal from "sweetalert2";
import DocuTextField from "../../../cmp-utils/DocuTextField";
import CustomLoader from "../../../components/CustomLoader";
import GetFileType from "../../../components/FileType";
import {
  ad_Portal_Message_CreatZip_Action,
  ad_RenameAttachment_Json_action,
} from "../../../redux/dev_aditya_action";
import { setAttachementTab_Redux } from "../../../redux/docuSlice";
import { EngagerDocumentSignURL } from "../../../redux/AxiosInstance";

const ITEM_HEIGHT = 48;

const agrno = localStorage.getItem("agrno");
const password = localStorage.getItem("password");
const Email = localStorage.getItem("Email");
function Attachments() {
  let req = useLocalStorage("required");
  let accid = useLocalStorage("accid");

  let redx = useSelector((state) => state.docu.ComposePortalMgsObj);
  let redxAtt = useSelector((state) => state.docu.AttachmentTab);
  let mainDex = useSelector((state) => state.docu);
  let dispatch = useDispatch();

  React.useEffect(() => {
    console.log("🚀 ~ Attachments.jsx:67 ~ redx:", redx);
  }, [redx]);

  const [selectedFiles, setSelectedFiles] = React.useState([]);
  const [intervalId, setIntervalId] = React.useState(null);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [loadingAddDocumnet, setloadingAdddocument] = React.useState(false);
  const [anchorEls, setAnchorEls] = React.useState({}); // Store anchors per item
  const [loader, setLoader] = React.useState(false);
  const [modalLoader, setModalLoader] = React.useState(false);
  ////////////////////////////////////DMS Document
  const [documentLisdoc, setOpenDocumentList] = React.useState(false);
  const [dmsDocumentList, setDMSDocumentList] = React.useState([]);
  //const [allMode, setAllMode] = useState('allPages');
  const [selectedRows, setSelectedRows] = React.useState([]);
  const [renameDocument, setRenameDocument] = React.useState("");
  const [selectDocument, setSelectDocument] = React.useState(null);
  const [zipSelectDocument, setZipSelectDocument] = React.useState([]);
  const [editAttachment, setEditAttachment] = React.useState(false);
  const [doccPrieviewUrl, setDoccPrieviewUrl] = React.useState("");
  console.log(selectedFiles, "======> selectedFiles");

  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const FilePreviewhandleClickOpen = (doc) => {
    console.log("🚀 ~ Attachments.jsx:98 ~ doc:", doc);
    const base64Data = doc?.Preview || doc?.data || "";

    if (
      typeof base64Data !== "string" ||
      !base64Data.startsWith("data:application/pdf;base64,")
    ) {
      console.error("Invalid document format:", base64Data);
      return;
    }

    const base64String = base64Data.split(",")[1];
    const byteCharacters = atob(base64String);
    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: "application/pdf" });
    const blobUrl = URL.createObjectURL(blob);

    setDoccPrieviewUrl(blobUrl); // Set the preview URL to show in <Box>
  };

  const getFileExtension = (fileName) => {
    // Split the file name by the dot (.)
    const parts = fileName.split(".");
    // Return the last part, which is the extension
    return parts[parts.length - 1];
  };

  const removeLoader = () => {
    setTimeout(() => {
      setLoader(false);
    }, 1000);
  };

  const removeModalLoader = () => {
    setTimeout(() => {
      setModalLoader(false);
    }, 1000);
  };

  // React.useEffect(() => {
  //   clearInterval(intervalId);
  //   setIntervalId(null);
  // }, [intervalId]);

  React.useEffect(() => {
    clearInterval(intervalId);
    setIntervalId(null);

    if (redxAtt.length > 0) {
      setSelectedFiles(redxAtt);
    }
  }, []);

  React.useEffect(() => {
    dispatch(setAttachementTab_Redux(selectedFiles));
  }, [selectedFiles]);

  const handleFileSelect = (event) => {
    setLoader(true);
    const files = event.target.files;
    const selectedFilesArray = Array.from(files);
    const filesData = [];
    let completeCounter = 0;
    selectedFilesArray.forEach((file, index) => {
      const reader = new FileReader();
      completeCounter++;
      reader.onload = () => {
        let fileByte = reader.result.split(";")[1].replace("base64,", "");
        const fileData = {
          FileName: file.name,
          Base64: fileByte ? fileByte : "", // Base64 data of the file
          FileSize: file.size,
          Preview: reader.result, // Data URL for preview
          DocId: "",
          Guid: mainDex.GUID ? mainDex.GUID : toast("GUID is blank"),
          FileType: getFileExtension(file.name).toLowerCase(),
          Status: false,
        };

        filesData.push(fileData);
        // Check if this is the last file
        if (index === selectedFilesArray.length - 1) {
          setSelectedFiles((prevUploadedFiles) => [
            ...prevUploadedFiles,
            ...filesData,
          ]);

          if (completeCounter === selectedFilesArray.length) {
            PrepareDocumentsForPublish_Json(filesData, 1);
          }
        }
      };
      reader.readAsDataURL(file); // Read file as data URL (base64)
    });
    setAnchorEl(null);
  };

  const handleDocumentClickOpen = () => {
    setAnchorEl(null);
    setDMSDocumentList([]);
    if (redx.Client && redx.Client.ClientID) {
      Json_ExplorerSearchDoc();
      setOpenDocumentList(true);
    } else {
      toast.warn("Select Referece !");
    }
  };

  const Json_ExplorerSearchDoc = () => {
    let cid = redx.Client.ClientID;
    let fid = redx.Folder.FolderID;
    try {
      if (cid && fid) {
        let obj = {};
        obj.ProjectId = fid;
        obj.ClientId = cid;
        obj.sectionId = "-1";
        let p = { ...req, ...obj };
        dispatch(
          Json_ExplorerSearchDoc_Redux(p, function (data) {
            if (data) {
              let tble6 = data.Table6;
              setDMSDocumentList(tble6);
            }
          })
        );
      }
    } catch (error) {
      console.log("ExplorerSearchDoc", error);
    }
  };
  // Define the function to render cells based on the 'Type' column
  const renderTypeCell = (data) => {
    return <GetFileType Type={data.value.toLowerCase()}></GetFileType>;
  };
  const pageSizes = [10, 25, 50, 100];

  const handleCloseDocumentList = () => {
    setOpenDocumentList(false);
  };

  const handleSelectionChanged = (selectedItems) => {
    setSelectedRows(selectedItems.selectedRowsData);
  };

  const AddDocuments = () => {
    setloadingAdddocument(true);
    let filesData = [];

    let completedOperations = 0;
    selectedRows.forEach((row, index) => {
      Json_GetItemBase64DataById(row, function (base64data) {
        const fileData = {
          FileName: row.Description + "." + row.Type,
          Base64: base64data ? base64data : "", // Base64 data of the file
          FileSize: "",
          Preview: "", // Data URL for preview
          DocId: row["Registration No."],
          Guid: mainDex.GUID ? mainDex.GUID : toast("GUID is blank"),
          FileType: row["Type"].toLowerCase(),
          Description: row.Description,
          Status: false,
        };
        filesData.push(fileData);
        completedOperations++; // Increment the completed operations counter
        // Check if all operations are completed
        if (completedOperations === selectedRows.length) {
          // Add new files to the uploadedFiles array
          setSelectedFiles((prevUploadedFiles) => [
            ...prevUploadedFiles,
            ...filesData,
          ]);

          PrepareDocumentsForPublish_Json(filesData, 2);
          setOpenDocumentList(false);
          setloadingAdddocument(false);
        }
      });
    });
  };

  function Json_GetItemBase64DataById(item, callBack) {
    try {
      let obj = {};
      obj.ItemId = item["Registration No."];
      let p = { ...req, ...obj };
      dispatch(
        Json_GetItemBase64DataById_Redux(p, function (data) {
          if (data) {
            if (data !== "No Data Exist") {
              return callBack(data);
            } else {
            }
          }
        })
      );
    } catch (error) {
      console.log("Json_GetItemBase64DataById error", error);
    }
  }

  async function PrepareDocumentsForPublish_Json(filedata, ids) {
    try {
      const ItemId = filedata.map((obj) => obj.DocId);
      const fileNames = filedata.map((obj) => obj["FileName"]);
      const fileDataBase64 = filedata
        .filter((obj) => obj["Base64"] !== "")
        .map((obj) => obj["Base64"]);
      let o = {};
      o.uploadID = mainDex.GUID;
      o.filenames = fileNames;
      o.attachments = fileDataBase64;
      o.itemNos = ids === 1 ? null : ItemId;
      let p = { ...accid, ...o };
      await dispatch(
        PrepareDocumentsForPublish_Json_Redux(p, (data) => {
          if (data) {
            console.log("PrepareDocumentsForPublish_Json", data);
            if (data === "Success") {
            }
          }
        })
      );
      setLoader(false);
    } catch (error) {
      console.log({
        status: false,
        message: "Attachment is Not Uploaded Try again",
        error: error,
      });
    }
  }

  React.useEffect(() => {
    console.log(zipSelectDocument, "====== zipSelectDocument");
  }, [zipSelectDocument]);

  const SigningMethods = (e) => {
    try {
      if (e.FileType === "pdf") {
        if (redx.ToEmail) {
          const ToEmail = redx.ToEmail.map((obj) => obj["E-Mail"]).join(",");
          const url = `${EngagerDocumentSignURL}Signing.aspx?accid=${agrno}&email=${Email}&password=${password}&sendclient=${redx.Client.ClientID}&sendemail=&clientname=${redx.Client.Client}&option=upload&file=${agrno}-${mainDex.GUID}/${e.FileName}&to=${ToEmail}&rwndrnd=0.8166129123678032`;

          console.log("🚀 ~ Attachments.jsx:352 ~ SigningMethods ~ url:", url);
          // Open the URL in a new window
          window.open(url, "_blank", "noopener,noreferrer");
          handleCheckStatus(e);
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

  const intervalRef = useRef(null);

  const handleCheckStatus = (data) => {
    // Clear existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    // Start a new interval
    intervalRef.current = setInterval(() => {
      GetSignatureCreateStatus(data);
    }, 5000);
  };

  function GetSignatureCreateStatus(e) {
    try {
      let o = { Id: mainDex.GUID, Name: e.FileName };

      dispatch(
        GetSignatureCreationStatus_Json_Redux(o, (data) => {
          if (data) {
            console.log("Response is true, clearing interval...");
            if (intervalRef.current) {
              clearInterval(intervalRef.current); // Clear interval
              intervalRef.current = null; // Reset the ref
            }

            // Update the status in selectedFiles
            const updatedFiles = selectedFiles.map((file) =>
              file.FileName === e.FileName ? { ...file, Status: true } : file
            );
            setSelectedFiles(updatedFiles);
          }
        })
      );
    } catch (error) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      console.error("Error:", error);
    }
  }

  const RemoveAttachment = async (e) => {
    try {
      let o = {
        accid: agrno,
        email: Email,
        password: password,
        uploadID: mainDex.GUID,
        filename: e.FileName,
      };

      await dispatch(
        RemoveFilesForUpload_Json_Redux(o, function (data) {
          if (data === "Success") {
            if (selectedFiles.length > 0) {
              let res = selectedFiles.filter(
                (el) => el.FileName !== e.FileName
              );
              setSelectedFiles(res);
            }
          } else {
            toast.error("Attachemnt not remove please try again !", e.FileName);
          }
        })
      );
    } catch (error) {
      console.log("Guid is blank", error);
    }
  };

  // Function to get file extension from file name
  const getFileName = (fileName) => {
    // Split the file name by the dot (.)
    const parts = fileName.split(".");
    // Return the last part, which is the extension
    return parts[0];
  };

  const FileType = (fileName) => {
    // for (var i = 0; i < fileName.length; i++) {
    let Typest = fileName.lastIndexOf(".");
    var Type = fileName.slice(Typest + 1);
    var type = Type.toUpperCase();
    return type;
  };

  function ConvertToPdf_Json(e) {
    try {
      let obj = {
        Guid: mainDex.GUID,
        FileName: e.FileName,
      };
      dispatch(
        ConvertToPdf_Json_Redux(obj, function (data) {
          if (data) {
            let fname = getFileName(data);
            let res = selectedFiles.map((file) => {
              if (getFileName(file.FileName) === fname) {
                return {
                  ...file,
                  FileName: data,
                  FileType: FileType(data).toLowerCase(),
                };
              } else {
                return file;
              }
            });
            setSelectedFiles(res);
            toast.success("Converted File !");
          }
        })
      );
    } catch (error) {
      console.log({
        status: false,
        message: "Folder is Blank Try again",
        error: error,
      });
    }
  }

  function DeleteFile(e, d) {
    e.preventDefault();
    e.stopPropagation();

    Swal.fire({
      // title: "Are you sure you want to delete this item?",
      text: "Are you sure you want to delete this item?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        setLoader(true);

        await RemoveAttachment(d);
        removeLoader();
      }
    });
  }

  const RenameDocument = (e, item) => {
    // console.log("✌️e, item --->", e, item);
    setEditAttachment(true);
    setSelectDocument({ itemNo: e, item });
  };

  const handleMenuOpen = (event, index) => {
    setAnchorEls((prev) => ({ ...prev, [index]: event.currentTarget }));
  };

  const handleMenuClose = (index) => {
    setAnchorEls((prev) => ({ ...prev, [index]: null }));
  };

  const handleMenuItemClick = (action, index) => {
    action(); // Perform the specific action
    handleMenuClose(index); // Close the menu for the specific item
  };

  const handleInputChange = (e) => {
    setRenameDocument(e.target.value);
  };

  const handleUpdateDocument = () => {
    setModalLoader(true);
    if (renameDocument && renameDocument.length > 2) {
      let fileName = selectDocument?.item?.FileName
        ? selectDocument?.item?.FileName.split(".")
        : selectDocument?.item?.Name.split(".");
      console.log(selectDocument, "===== selectDocument");

      let obj = {
        portalDocId: mainDex.GUID,
        attachId: selectDocument?.itemNo + 1,
        docName: `${renameDocument}.${fileName[1]}`,
      };

      dispatch(
        ad_RenameAttachment_Json_action(obj, function (data) {
          if (data === "Success") {
            // let fname = getFileName(data);
            let res = selectedFiles.map((file, index) => {
              if (index === Number(selectDocument?.itemNo)) {
                console.log(
                  "✌️selectDocument?.itemNo --->",
                  selectDocument?.itemNo
                );
                return {
                  ...file,
                  FileName: `${renameDocument}.${fileName[1]}`,
                  FileType: fileName[1],
                };
              } else {
                return file;
              }
            });
            setSelectedFiles(res);
            toast.success("File renamed !");
            setRenameDocument(null);
            setEditAttachment(false);
            removeModalLoader();
          } else {
            toast.warn(data);
            removeModalLoader();
          }
        })
      );
    } else {
      toast.warning("Document name is not vailed");
      removeModalLoader();
    }
  };

  const HandleSelectedAttachments = (event, attachment, index) => {
    let attachId = index + 1;
    console.log(
      event.ctrlKey,
      event.metaKey,
      "======= event.ctrlKey, event.metaKey"
    );

    setZipSelectDocument((prevAttachments) => {
      if (event.ctrlKey || event.metaKey) {
        // If Ctrl/Cmd is pressed → Toggle selection of clicked attachment
        const exists = prevAttachments.some(
          (item) => item.attachId === attachId
        );

        if (exists) {
          // Remove if already selected
          return prevAttachments.filter((item) => item.attachId !== attachId);
        } else {
          // Add new selection without clearing previous selections
          return [...prevAttachments, { ...attachment, attachId }];
        }
      } else {
        // Single click → Select only the clicked attachment (clear previous selection)
        return [{ ...attachment, attachId }];
      }
    });
  };

  const attachmentIsExusts = (index) => {
    let attachId = index + 1;
    return zipSelectDocument.some((item) => item?.attachId === attachId);
  };

  const HandleCreateZip = () => {
    console.log("zip ceated");
    const hasInvalidFile = zipSelectDocument.some(
      (doc) => doc?.FileType !== "pdf" && doc?.MimeType !== "application/pdf"
    );
    console.log(hasInvalidFile, "====== hasInvalidFile");
    console.log(zipSelectDocument, "====== zipSelectDocument");

    if (hasInvalidFile) {
      toast.error("You have selectyed other type of document");
      return;
    }

    const atchName = zipSelectDocument
      .map((atch) => atch?.FileName || atch?.Name)
      .filter(Boolean) // optional: removes undefined/null
      .join(", ");
    console.log("===== atchName", atchName);
    const payload = {
      filenames: atchName,
      uploadID: mainDex.GUID,
      zipFilename: "documnet",
    };
    dispatch(
      ad_Portal_Message_CreatZip_Action(payload, (res) => {
        if (JSON.parse(res)) {
          console.log(JSON.parse(res)?.Table, "======= res");
          setSelectedFiles(JSON.parse(res).Table);
        } else {
          console.log("===================================");
        }
      })
    );
  };

  return (
    <Box>
      <Box className="py-4 d-flex align-items-center justify-content-center">
        <Box className="mt-2 position-relative">
          {/* loader */}
          {loader && <CustomLoader />}
          <Button
            id="basic-button"
            aria-controls={open ? "basic-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={open ? "true" : undefined}
            onClick={handleClick}
            className="btn-blue"
            startIcon={<AddCircleOutlineIcon />}
          >
            Add Attachment
          </Button>
          <Menu
            id="basic-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            MenuListProps={{
              "aria-labelledby": "basic-button",
            }}
            className="custom-dropdown"
          >
            <MenuItem>
              <Box>
                <input
                  className="d-none"
                  type="file"
                  multiple
                  onChange={handleFileSelect}
                  id="fileUpload"
                />
                <label htmlFor="fileUpload" className="d-flex">
                  <ListItemIcon>
                    <CloudUploadIcon fontSize="small" />
                  </ListItemIcon>{" "}
                  Upload File
                </label>
              </Box>
            </MenuItem>

            <MenuItem onClick={handleDocumentClickOpen}>
              <ListItemIcon>
                <CloudUploadIcon fontSize="small" />
              </ListItemIcon>{" "}
              Import from DocuSoft
            </MenuItem>
          </Menu>
        </Box>
      </Box>

      {zipSelectDocument.length > 1 && (
        <Box className="d-flex gap-2 mb-3">
          <Button
            variant="contained"
            className="btn btn-red"
            onClick={HandleCreateZip}
          >
            Create zip
          </Button>

          <Button variant="contained" className="btn btn-red">
            Merge Document
          </Button>

          <Button
            variant="contained"
            className="btn btn-red"
            onClick={() => setZipSelectDocument([])}
          >
            Clear Document
          </Button>
        </Box>
      )}
      
      <Grid container spacing={1}>
        <Grid md={6}>
          <MenuList className="p-0 attachment-list gap-2">
            {selectedFiles.map((item, index) => (
              <MenuItem
                className={`pe-2 ${
                  attachmentIsExusts(index) ? "select_attachment" : ""
                }`}
                key={index}
                onDoubleClick={() => FilePreviewhandleClickOpen(item)}
                onClick={(event) =>
                  HandleSelectedAttachments(event, item, index, item)
                }
              >
                <ListItemIcon>
                  <GetFileType Type={item.FileType} />
                </ListItemIcon>

                <Box>
                  <Typography variant="body1" className="font-14">
                    {item.FileName || item?.Name}
                  </Typography>
                  <Typography variant="body1" className="font-12">
                    ({Math.floor(Number(item.FileSize || item.Size) / 1024)} KB)
                  </Typography>
                </Box>

                <Box className="ms-auto">
                  {item.Status ? (
                    <span className="badge text-bg-success">
                      Ready for signature
                    </span>
                  ) : (
                    ""
                  )}

                  <IconButton
                    aria-label="more"
                    aria-controls={
                      anchorEls[index] ? `menu-${index}` : undefined
                    }
                    aria-expanded={Boolean(anchorEls[index])}
                    aria-haspopup="true"
                    onClick={(e) => handleMenuOpen(e, index)}
                  >
                    <MoreVertIcon />
                  </IconButton>

                  <Menu
                    id={`menu-${index}`}
                    anchorEl={anchorEls[index]}
                    open={Boolean(anchorEls[index])}
                    onClose={() => handleMenuClose(index)}
                    className="custom-dropdown"
                    PaperProps={{
                      style: {
                        maxHeight: ITEM_HEIGHT * 4.5,
                        width: "20ch",
                      },
                    }}
                  >
                    {item.FileType === "pdf" && (
                      <MenuItem
                        onClick={() =>
                          handleMenuItemClick(() => SigningMethods(item), index)
                        }
                      >
                        Signature
                      </MenuItem>
                    )}
                    <MenuItem
                      onClick={(e) =>
                        handleMenuItemClick(() => DeleteFile(e, item), index)
                      }
                    >
                      Remove
                    </MenuItem>
                    <MenuItem
                      onClick={(e) =>
                        handleMenuItemClick(
                          () => RenameDocument(index, item),
                          index
                        )
                      }
                    >
                      Rename
                    </MenuItem>
                    <MenuItem
                      className="d-none"
                      onClick={() => handleMenuItemClick(() => {}, index)}
                    >
                      Create Zip
                    </MenuItem>
                    {item.FileType && item.FileType.toLowerCase() !== "pdf" && (
                      <MenuItem
                        onClick={() =>
                          handleMenuItemClick(
                            () => ConvertToPdf_Json(item),
                            index
                          )
                        }
                      >
                        Convert to PDF
                      </MenuItem>
                    )}
                  </Menu>
                </Box>
              </MenuItem>
            ))}
          </MenuList>
        </Grid>
        <Grid md={6} maxHeight={700}>
          <Box>
            {
              doccPrieviewUrl && (
                <iframe
                  // src={doccPrieviewUrl}
                  src={`${doccPrieviewUrl}#view=FitH&navpanes=0`}
                  width="100%"
                  height="500px"
                  style={{ border: "none" }}
                  title="Document Preview"
                />
              )
              // : (
              //   <Box p={2} textAlign="center">
              //     Document Preview will be come Here
              //   </Box>
              // )
            }
          </Box>
        </Grid>
      </Grid>

      <Dialog
        open={documentLisdoc}
        // onClose={handleCloseDocumentList}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        className="custom-modal"
        maxWidth="md"
      >
        <Box className="d-flex align-items-center justify-content-between modal-head">
          <Box className="clearfix">
            <DialogTitle>{"Document List"}</DialogTitle>
          </Box>

          {/*  */}
          <Button onClick={handleCloseDocumentList}>
            <CloseIcon />
          </Button>
        </Box>

        <DialogContent className="py-0 mt-2">
          <DialogContentText id="alert-dialog-description">
            <DataGrid
              dataSource={dmsDocumentList}
              allowColumnReordering={true}
              rowAlternationEnabled={true}
              allowColumnResizing={true}
              columnAutoWidth={true}
              showBorders={true}
              width="100%"
              selectedRowKeys={selectedRows}
              selection={{ mode: "multiple" }}
              onSelectionChanged={handleSelectionChanged} // Handle selection change event
              className="table-grid table-height dx-widget custom-table  table-responsive"
            >
              <FilterRow visible={true} />
              <SearchPanel visible={true} highlightCaseSensitive={true} />

              <Column
                dataField="Type"
                caption="Type"
                cellRender={renderTypeCell} // Render cells based on condition
                width={60}
              />

              <Column
                dataField="Description"
                caption="Description"
                width={300}
                cellRender={(data) => {
                  return (
                    <Tooltip
                      title={data.data.Description}
                      placement="top-start"
                      arrow
                      slots={{
                        transition: Zoom,
                      }}
                    >
                      <Box className="text-ellipsis">
                        {data.data.Description}
                      </Box>
                    </Tooltip>
                  );
                }}
              />
              <Column
                dataField="Section"
                caption="Section"
                cellRender={(data) => {
                  return (
                    <Tooltip
                      title={data.data.Section}
                      placement="top-start"
                      arrow
                      slots={{
                        transition: Zoom,
                      }}
                    >
                      {data.data.Section}
                    </Tooltip>
                  );
                }}
              />
              {/* <Column
                                dataField="Client"
                                caption="Client"
                            /> */}
              <Pager allowedPageSizes={pageSizes} showPageSizeSelector={true} />
              <Paging defaultPageSize={10} />
            </DataGrid>

            {/* file upload end */}
          </DialogContentText>
        </DialogContent>

        <DialogActions className="p-4 pt-3">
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
              variant="contained"
              onClick={AddDocuments}
              className="btn-blue"
            >
              Add Document
            </Button>
          )}
        </DialogActions>
      </Dialog>

      <Dialog
        open={editAttachment}
        // onClose={handleCloseDocumentList}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        className="custom-modal"
        maxWidth="md"
      >
        <Box className="d-flex align-items-center justify-content-between modal-head">
          <Box className="clearfix">
            <DialogTitle>{"Rename Document"}</DialogTitle>
          </Box>

          <Button onClick={() => setEditAttachment(false)}>
            <CloseIcon />
          </Button>
        </Box>
        <DialogContent style={{maxHeight:"150px"}}>
            <DialogContentText id="alert-dialog-description">
              <DocuTextField
                type={"text"}
                fieldLabel={"Document Rename"}
                fieldName={"document_Name"}
                fieldValue={renameDocument}
                onChange={handleInputChange}
              />
            </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditAttachment(false)}>Close</Button>
          <Button onClick={handleUpdateDocument} autoFocus>
            Update
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Attachments;
