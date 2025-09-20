import { Button } from "@mui/base";
import CommentIcon from "@mui/icons-material/Comment";
import { Box, Typography } from "@mui/material";
import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import user from "../assets/images/user-2.svg";
import {
  addCommentClientrequest,
  Dmessage_CommentAddedByToken_Json_Action,
  Dmessage_GetAllCommentsByToken_Json_Action,
  getMessagerequest,
} from "../redux/dev_aditya_action";
import { savePortalMessgeComment } from "../redux/dev_chetan_api_helper";
import HtmlEditorDX from "../user/pages/create-request/HtmlEditor";
import { GetrequestTime } from "../utils/RequestsFunction";

function Comments({
  portalDocID,
  formMessageViewer = "No",
}) {
  const { requestcommentList, ad_Dm_Api_Body } = useSelector(
    (state) => state.aditya
  );
  const isClient = localStorage.getItem("LoginClient");
  const [searchParams] = useSearchParams();
  const Code = searchParams.get("Code");

  const [comment, setComment] = useState("");
  const [editorText, setEditorText] = useState("");
  const dispatch = useDispatch();

  const handleEditorChange = (value) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(value, "text/html");

    const plainText = doc.body.textContent || "";

    setComment(plainText);
    setEditorText(value);
  };

  const saveMessageComment = () => {
    if (comment && comment.trim().length > 0) {
      if (isClient && formMessageViewer === "No") {
        let body = {
          messageID: portalDocID,
          comment: comment.trim(),
        };
        dispatch(
          addCommentClientrequest(body, (res) => {
            dispatch(
              getMessagerequest({ messageID: portalDocID }, (res) => {
                setComment("");
                setEditorText("");
              })
            );
          })
        );
      } else {
        let body = {
          messageID: portalDocID,
          response: comment.trim(),
        };
        dispatch(
          savePortalMessgeComment(body, () => {
            setComment("");
            setEditorText("");
          })
        );
      }
    } else {
      toast.error("Comment string is empty");
    }
  };

  const DirectMessageComment = () => {
    if (comment && comment.trim().length > 0) {
      let comBody = {
        ...ad_Dm_Api_Body,
        response: comment.trim(),
        username: "",
      };

      dispatch(
        Dmessage_CommentAddedByToken_Json_Action(comBody, (res) => {
          dispatch(
            Dmessage_GetAllCommentsByToken_Json_Action(ad_Dm_Api_Body, () => {})
          );
          setComment("");
          setEditorText("");
        })
      );
    } else {
      toast.error("Comment string is empty");
    }
  };

  useMemo(() => {
    if (Code) {
      return;
    } else {
      dispatch(
        getMessagerequest({ messageID: portalDocID }, (res) => {
          setComment("");
          setEditorText("");
        })
      );
    }
  }, [portalDocID, Code, dispatch]);

  const renderCommnet = useMemo(() => {
    return (
      <Box className="p-2">
        {requestcommentList.length > 0 &&
          requestcommentList.map((item, key) => (
            <Box
              className="d-flex align-items-center justify-content-center"
              key={key}
            >
              {isClient ?<Box
                  className="d-flex align-items-center justify-content-center border-bottom p-3 mb-2 flex-wrap flex-sm-nowrap rounded "
                  sx={{ background: "#ffffff", width: "100%" }}
                >
                  <Box className="d-flex align-items-start my-2 justify-content-center">
                    <>
                      <img
                        src={user}
                        height={30}
                        width={30}
                        className="me-2"
                        alt="User"
                      />
                    </>
                  </Box>
                  <Box className="w-100 ms-2 ">
                    <Box
                      className="d-flex align-items-center justify-content-between "
                      sx={{ height: "40px" }}
                    >
                      <p className=" font-12 text-wrap lato-semibold">
                        The following response was{" "}
                        {item?.Commenter ? "sent " : "received"}:
                      </p>
                      <p>{GetrequestTime(item?.DateOfRemark)}</p>
                    </Box>

                    <Box className="d-flex align-items-center justify-content-between mb-2">
                      <span className="font-12" sx={{ color: "#808080" }}>
                        {item?.Remark}
                      </span>
                    </Box>
                  </Box>
                </Box>:<Box
                  className="d-flex align-items-center justify-content-center border-bottom p-3 mb-2 flex-wrap flex-sm-nowrap rounded "
                  sx={{ background: "#ffffff", width: "100%" }}
                >
                  <Box className="d-flex align-items-start my-2 justify-content-center">
                    <>
                      <img
                        src={user}
                        height={30}
                        width={30}
                        className="me-2"
                        alt="user"
                      />
                    </>
                  </Box>
                  <Box className="w-100 ms-2 ">
                    <Box
                      className="d-flex align-items-center justify-content-between "
                      sx={{ height: "40px" }}
                    >
                      <p className=" font-12 text-wrap lato-semibold">
                        The following response was{" "}
                        {item?.Commenter ? "received" : "sent"}:
                      </p>
                      <p>{GetrequestTime(item?.DateOfRemark)}</p>
                    </Box>

                    <Box className="d-flex align-items-center justify-content-between mb-2">
                      <span className="font-12" sx={{ color: "#808080" }}>
                        {item?.Remark}
                      </span>
                    </Box>
                  </Box>
                </Box>}
            </Box>
          ))}
      </Box>
    );
  }, [requestcommentList, isClient]);

  return (
    <Box className="" sx={{ background: "#f5f5f5", padding: "15px" , borderRadius: "8px" }}>
      <Box sx={{ height: "225px",background: "#fff" }} className="mb-2 position-relative">
        <Typography
          variant="h3"
          className="font-18 text-black lato-semibold  p-2 pb-0"
        >
          Comment
        </Typography>
        <Box className="editor-height-200 compose-editor mt-2">
          <HtmlEditorDX
            templateDataMarkup={editorText}
            handleEditorChange={handleEditorChange}
          />
        </Box>

        {Code ? (
          <Box className="d-flex align-items-center justify-content-end comment-button">
            <Button
              variant="contained"
              className="btn-blue mt-2 "
              startIcon={<CommentIcon />}
              onClick={DirectMessageComment}
            >
              <CommentIcon className="font-20 me-1" />
              comment
            </Button>
          </Box>
        ) : (
          <Box className="d-flex align-items-center justify-content-end comment-button gap-2">           
            <Button
              variant="contained"
              className="btn-blue mt-2 "
              startIcon={<CommentIcon />}
              onClick={saveMessageComment}
            >
              <CommentIcon className="font-20 me-1" />
              comment
            </Button>
          </Box>
        )}
      </Box>

      <Box>
        <Box
          className="my-2"
          sx={{
            maxHeight: "calc(100vh - 350px)",
            overflow: "auto",
          }}
        >

          {renderCommnet}

        </Box>
      </Box>
    </Box>
  );
}

export default Comments;
