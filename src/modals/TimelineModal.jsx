import CloseIcon from "@mui/icons-material/Close";
import LinearScaleIcon from "@mui/icons-material/LinearScale";
import PersonIcon from "@mui/icons-material/Person";
import { Box, Tooltip } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Zoom from "@mui/material/Zoom";
import moment from "moment";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import DataNotFound from "../components/DataNotFound";
import { GetMessageViewHistory_Json } from "../redux/dev_sonam_api_helper";

function TimelineModal({ location }) {
  const { PortalDocID: messageID, customerId: userEmailid } =
    location?.state || {};
  const [open, setOpen] = React.useState(false);
  const { viewHistoryData } = useSelector((state) => state.dev_sonam);
  const handleClickOpen = () => {
    setOpen(true);
  };

  const dispatch = useDispatch();

  const handleClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    if (open) {
      dispatch(GetMessageViewHistory_Json(messageID, userEmailid));
    }
  }, [open]);

  return (
    <>
      <Tooltip
        title="Timeline"
        slots={{
          transition: Zoom,
        }}
        arrow
      >
        <Button
          className="min-width-auto ms-1"
          size="small"
          onClick={handleClickOpen}
        >
          <LinearScaleIcon className="text-black" />
        </Button>
      </Tooltip>

      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        className="custom-modal modal-lg"
        maxWidth={"sm"}
      >
        <Box className="d-flex align-items-center justify-content-between modal-head">
          <Box className="clearfix">
            <DialogTitle>Timeline </DialogTitle>
          </Box>

          {/*  */}
          <Button onClick={handleClose} autoFocus>
            <CloseIcon />
          </Button>
        </Box>

        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            <Box className="activity-timeline activity-timeline-2 pe-3">
              <ul className="timeline-ul">
                {Array.isArray(viewHistoryData) && viewHistoryData.length ? (
                  viewHistoryData.map((item, index) => (
                    <li>
                      <Box className="datetime">
                        <span>
                          {item.ViewDateTime
                            ? moment(item.ViewDateTime).format(
                                "DD/MM/YYYY HH:mm:ss"
                              )
                            : "Date not available"}
                        </span>
                      </Box>
                      <Box className="line-dotted">
                        <Box className="line-time"></Box>
                        <Box className="circle-time"></Box>
                        <Box className="circle-border"></Box>
                      </Box>
                      <Box className="timeline-details">
                        <Box className="icon-time-status"></Box>
                        <Box className="content-time">
                          <h5>
                            {item.IPAddress
                              ? `Viewed from IP: ${item?.IPAddress}`
                              : ""}
                          </h5>
                          <Box className="user-name pt-2 mt-2 d-flex align-items-center">
                            <PersonIcon className="me-1" />{" "}
                            <p className="mb-0">
                              {item?.Name ? item?.Name : item?.UserID}
                            </p>
                          </Box>
                        </Box>
                      </Box>
                    </li>
                  ))
                ) : (
                  <DataNotFound />
                )}
              </ul>
            </Box>
          </DialogContentText>
        </DialogContent>

        <DialogActions className="p-4 pt-0">
          <Button
            onClick={handleClose}
            startIcon={<CloseIcon />}
            className="btn-red"
            variant="outlined"
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default TimelineModal;
