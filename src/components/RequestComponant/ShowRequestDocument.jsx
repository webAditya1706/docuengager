import DownloadIcon from "@mui/icons-material/Download";
import { Box, Button, Tooltip, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import Zoom from "@mui/material/Zoom";
import {
  GetDocTypeIcon2Requests,
  RequestDownloadFile,
} from "../../utils/RequestsFunction";
import { useDispatch } from "react-redux";
import { GetRequestDocumentAction } from "../../redux/dev_aditya_action";
import { toast } from "react-toastify";

const ShowRequestDocument = ({ DocumentData, accordionItem }) => {
  const [DocPrew, setDocPrew] = useState();
  const dispatch = useDispatch();
  // Function to convert Base64 string to a Uint8Array
  function base64ToUint8Array(base64) {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  }

  // Function to handle preview
  const handlePreview = async () => {
    if (!DocPrew) {
      await getDoc((docData) => {
        PreviewDocument(docData);
      });
    } else {
      PreviewDocument(DocPrew);
    }
  };

  const PreviewDocument = (docData) => {
    if (docData && (docData.DocData || docData.DocData2)) {
      const byteArray = base64ToUint8Array(docData.DocData || docData.DocData2);
      const mimeType =
        docData.DocExtension || docData?.DocExt === "pdf"
          ? "application/pdf"
          : docData.DocExtension === "docx"
          ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          : docData.DocExtension === "xlsx"
          ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          : docData.DocExtension === "xls"
          ? "application/vnd.ms-excel"
          : docData.DocExtension === ".pdf"
          ? "application/pdf"
          : "application/octet-stream";

      const blob = new Blob([byteArray], { type: mimeType });
      const url = URL.createObjectURL(blob);

      if (mimeType === "application/pdf") {
        // Open PDF in a new tab
        window.open(url);
      }
    } else {
      console.error("Document data is not available for preview");
    }
  };

  const getDoc = (callback) => {
    let obj = {
      DocTempId: accordionItem.DocTempId,
      DocId: accordionItem.DocId,
    };
    dispatch(
      GetRequestDocumentAction(obj, (res) => {
        const json = JSON.parse(res);
        console.log("requset Doc :=> ", json);
        if (json.length) {
          if (json[0]?.DocData || json[0]?.DocData2) {
            setDocPrew(json[0]);
            callback(json[0]);
          } else if(json[1]?.DocData || json[1]?.DocData2) {
            setDocPrew(json[1]);
            callback(json[1]);
          }else {
            setDocPrew(json[2]);
            callback(json[2]);
          }

        } else {
          toast.error("Dovument not found");
        }
      })
    );
  };

  const DownloadDocument = async (e) => {
    if (!DocPrew) {
      await getDoc((docData) => {
        RequestDownloadFile(e, docData);
      });
    } else {
      RequestDownloadFile(e, DocPrew);
    }
  };

  return (
    <Box className="d-flex flex-wrap main-email-attachment w-100">
      <Box
        className="email-attachment mb-0 d-flex p-0 w-100"
        title={
          DocumentData && DocumentData.PortalName
            ? DocumentData.PortalName
            : "Not Available"
        }
        onDoubleClick={() => handlePreview()}
      >
        <Box className="download">
          <Tooltip
            title="Download"
            placement="top"
            slots={{
              transition: Zoom,
            }}
            arrow
          >
            <Button
              className="min-width-auto"
              size="small"
              onClick={DownloadDocument}
            >
              <DownloadIcon className="text-blue font-20" />
            </Button>
          </Tooltip>
        </Box>

        <img
          src={GetDocTypeIcon2Requests(
            accordionItem?.DocExt || accordionItem?.DocExtension
          )}
          style={{ width: 28 }}
          alt="DocExtension"
        />
        <Typography
          sx={{
            fontSize: "13px",
            fontWeight: "550",
          }}
          className="d-flex align-items-center"
        >
          <span className="d-inline-block ms-2">
            {(() => {
              const { DocName, DocExt, DocExtension } = accordionItem || {};
              const rawExt =
                typeof DocExt === "string" && DocExt.trim() !== ""
                  ? DocExt
                  : typeof DocExtension === "string" &&
                    DocExtension.trim() !== ""
                  ? DocExtension
                  : "";

              const ext = rawExt
                ? rawExt.startsWith(".")
                  ? rawExt
                  : `.${rawExt}`
                : "";

              return DocName ? `${DocName}${ext}` : "Not Available";
            })()}
          </span>
        </Typography>
      </Box>
    </Box>
  );
};

export default React.memo(ShowRequestDocument);
