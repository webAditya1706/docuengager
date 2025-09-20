import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import PersonIcon from "@mui/icons-material/Person";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import GetFileType from "../../../components/FileType";

import { useDispatch } from "react-redux";
import OrderApprove from "../../../assets/images/icons/OrderApprove.svg";
import Signature from "../../../assets/images/icons/icons8-autograph-24.png";
import {
  ad_RegisterItem_Json_Action,
  requestDocumentStatusAction,
} from "../../../redux/dev_aditya_action";
import {
  downloadShareboxDocument,
  getPortalMessageDocuments,
} from "../../../redux/dev_chetan_api_helper";
import {
  setDocDetailForPreviewURL,
  setshareboxDocForPreviewURL,
} from "../../../redux/dev_chetan_slice";
import { setOpenDocumentPreviewModal } from "../../../redux/modalSlice";
import { portalMydocusoftSiteURL } from "../../../redux/AxiosInstance";

const AttachmentStatusComponant = ({
  portalDocId,
  itm,
  index,
  EdithandleClick,
  EditanchorEl,
  EditsetAnchorEl,
  MessageID,
  handleDocumentViewer,
}) => {
  const dispatch = useDispatch();

  const [docuStatusList, setDocuStatusList] = useState([]);
  const [approvedNum, setApprovedNum] = useState(0);
  const [forSigningNum, setForSigningnum] = useState(0);

  useEffect(() => {
    let body = {
      docName: itm?.PortalName,
      messageId: portalDocId,
    };

    dispatch(
      requestDocumentStatusAction(body, (res) => {
        setDocuStatusList(res);
      })
    );
  }, [itm?.PortalName, dispatch, portalDocId]);

  useEffect(() => {
    if (docuStatusList.length > 0) {
      // Reset the counters before updating
      let approvalCount = 0;
      let approvedCount = 0;
      let signingCount = 0;

      // Count based on conditions
      docuStatusList.forEach((data) => {
        if (data.Approved === "Yes") {
          approvedCount += 1;
        }
        if (data.ForApproval === "Yes") {
          approvalCount += 1;
        }
        if (data.ForSigning === "Yes") {
          signingCount += 1;
        }
      });

      // Update the state with the final counts
      setApprovedNum(approvedCount);
      setForSigningnum(signingCount);
    }
  }, [docuStatusList]); // Depend only on docuStatusList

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

  const PreviewAttachment = (data) => {
    // EditsetAnchorEl(null);
    let url = `${portalMydocusoftSiteURL}Preview.aspx?accid=${portalObj.accid}&attachment=${data.Attachid}&Id=${portalDocId}&extension=${data.DocExtension}`;
    dispatch(setOpenDocumentPreviewModal(true));
    dispatch(setshareboxDocForPreviewURL(url));
    dispatch(setDocDetailForPreviewURL(data));
  };

  const EdithandleClose = (index) => {
    let temp = { ...EditanchorEl };
    delete temp[index];
    EditsetAnchorEl(temp);
  };

  const DocusoftedDocumnet = (data) => {
    let obj = {
      portalDocId: portalDocId,
      attachId: data?.Attachid,
      folderID: localStorage.getItem("FolderId"),
    };
    dispatch(
      ad_RegisterItem_Json_Action(obj, (data) => {
        dispatch(getPortalMessageDocuments(portalDocId));
      })
    );
  };

  const PreviewNewTab = (data) => {
    // EditsetAnchorEl(null);
    let url = `${portalMydocusoftSiteURL}Preview.aspx?accid=${portalObj.accid}&attachment=${data.Attachid}&Id=${portalDocId}&extension=${data.DocExtension}`;
    dispatch(setshareboxDocForPreviewURL(url));
    dispatch(setDocDetailForPreviewURL(data));
    window.open(url, "_blank");
  };

  const DownloadAttachment = (data) => {
    dispatch(
      downloadShareboxDocument(
        portalDocId,
        data.Attachid,
        data.DocExtension,
        data.PortalName
      )
    );
  };

  return (
    <Accordion key={portalDocId} className="accordian-box m-2 ">
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        aria-controls={`panel${index}-content`}
        id={`panel${index}-header`}
      >
        <Box className="d-flex justify-content-between w-100 flex-wrap">
          <Box className="d-flex alignitems-center">
            <GetFileType Type={itm?.DocExtension?.slice(1)}></GetFileType>
            <Box sx={{ marginLeft: "5px" }}>
              <Typography
                sx={{
                  fontSize: "15px",
                  fontWeight: "550",
                }}
                className="d-flex align-items-center"
              >
                <span className="d-inline-block ms-2">{itm.PortalName}</span>
              </Typography>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "550",
                }}
                className="d-flex align-items-center"
              >
                <span className="d-inline-block ms-2">
                  {itm?.DDate
                    ? dayjs(parseInt(itm.DDate.match(/\d+/)[0], 10)).format(
                        "ddd DD MMM YYYY HH:mm"
                      )
                    : null}
                </span>
              </Typography>
            </Box>
          </Box>
          <Box className="d-flex align-items-center mx-2">
            <Box className="d-flex me-2 border-end pe-2">
              <PersonIcon className="font-20" />
              <Typography className="lato-semibold font-14 ps-1">
                {docuStatusList.length}
              </Typography>
            </Box>
            <Box className="d-flex me-2 border-end pe-2">
              <Typography className="lato-semibold font-14 ps-1">
                {forSigningNum}/{docuStatusList.length}
              </Typography>
            </Box>
            <Box className="d-flex me-2 border-end pe-2">
              <Typography className="lato-semibold font-14 ps-1">
                {approvedNum}/{docuStatusList.length}
              </Typography>
            </Box>
            <Box>
              <Button
                className="min-width-auto"
                onClick={(e) => {
                  e.stopPropagation();
                  EdithandleClick(e, index);
                }}
                id="basic-button"
                aria-haspopup="true"
                aria-expanded={
                  Boolean(EditanchorEl[index]) ? "true" : undefined
                }
              >
                <MoreVertIcon className="text-black" />
              </Button>
              <Menu
                id="basic-menu"
                anchorEl={EditanchorEl[index]}
                open={Boolean(EditanchorEl[index])}
                onClose={() => EdithandleClose(index)}
                MenuListProps={{
                  "aria-labelledby": "basic-button",
                }}
                className="custom-dropdown"
              >
                <MenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    EdithandleClose(index);
                    if (handleDocumentViewer) {
                      handleDocumentViewer(itm);
                    } else {
                      PreviewAttachment(itm);
                    }
                  }}
                >
                  Preview Document
                </MenuItem>
                {!itm?.ItemID && (
                  <MenuItem
                    onClick={(e) => {
                      e.stopPropagation();
                      DocusoftedDocumnet(itm);
                      EdithandleClose(index);
                    }}
                  >
                    DocuSoft Document
                  </MenuItem>
                )}
                <MenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    DownloadAttachment(itm);
                    EdithandleClose(index);
                  }}
                >
                  Download Document
                </MenuItem>
                <MenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    EdithandleClose(e);
                    EdithandleClose(index);
                  }}
                >
                  View as flipbook
                </MenuItem>
                <MenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    PreviewNewTab(itm);
                    EdithandleClose(index);
                  }}
                >
                  View in new tab
                </MenuItem>
              </Menu>
            </Box>
          </Box>
        </Box>
      </AccordionSummary>
      <AccordionDetails>
        {docuStatusList.length > 0 &&
          docuStatusList.map((Item, ind) => (
            <Box
              key={ind}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "5px",
                marginTop: "5px",
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: "15px",
                    fontWeight: "550",
                  }}
                  className="d-flex align-items-center"
                >
                  <span className="d-inline-block ms-2">{Item.Emailid}</span>
                </Typography>
              </Box>
              <Box>
                <img
                  src={OrderApprove}
                  style={{
                    marginRight: "15px",
                  }}
                  alt="OrderApprove"
                />
                <img
                  src={Signature}
                  style={{
                    marginRight: "15px",
                  }}
                  alt="Signature"
                />
              </Box>
            </Box>
          ))}
        {/*  ))} */}
      </AccordionDetails>
    </Accordion>
  );
};

export default AttachmentStatusComponant;
