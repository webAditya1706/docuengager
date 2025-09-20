import DeleteIcon from "@mui/icons-material/Delete";
import DraftsOutlinedIcon from "@mui/icons-material/DraftsOutlined";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";
import UnsubscribeIcon from "@mui/icons-material/Unsubscribe";
import {
  Box,
  Checkbox,
  IconButton,
  Menu,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { OpenPendingMessageModalReducer } from "../../../redux/adityaReducer";
import { GetAllSentMessages_Json_Redux } from "../../../redux/api_helper";
import {
  ad_MessageDeleted_Action,
  ad_MessageRetracted_Action,
  ad_MessageUnRetracted_Action,
  ad_SendReminderByMsgId_Json_Action,
} from "../../../redux/dev_aditya_action";
import { userBodyDAtaa } from "../../../utils/RequestsFunction";

function Row(props) {
  const { row, value, originalData, selectedItem, setSelectedItem, isChecked } =
    props;
  const [open, setOpen] = React.useState(false);

  // dropdown
  const [MessageanchorEl, MessagesetAnchorEl] = React.useState(null);
  const Messageopen = Boolean(MessageanchorEl);
  const handleClick = (event) => {
    MessagesetAnchorEl(event.currentTarget);
  };

  const handleTableBodyCheck = (e) => {
    const checkValue = e.target.checked;
    if (checkValue) {
      setSelectedItem((prevdata) => [...prevdata, row]);
    } else {
      const filterData = selectedItem.filter(
        (item) => item?.MessageNo !== row?.MessageNo
      );
      setSelectedItem(filterData);
    }
  };

  const MessagehandleClose = () => {
    MessagesetAnchorEl(null);
  };

  const getSentMassage = () => {
    let body = {
      ...userBodyDAtaa,
      ccode: "",
    };

    dispatch(GetAllSentMessages_Json_Redux(body, function (res) {}));
  };

  const HandleUntractMessage = (data) => {
    MessagesetAnchorEl(null);
    dispatch(
      ad_MessageRetracted_Action({ messageID: data?.MessageNo }, (res) =>
        getSentMassage()
      )
    );

    MessagesetAnchorEl(null);
  };

  const HandleDeleteMessaage = (data) => {
    MessagesetAnchorEl(null);
    dispatch(
      ad_MessageDeleted_Action({ messageID: data?.MessageNo }, (res) =>
        getSentMassage()
      )
    );
  };

  const HandleReminderMessge = () => {
    MessagesetAnchorEl(null);
    let body = {
      messageID: row?.MessageNo,
      forApproval: row?.ApprovalRequested,
      isAppcodeReq: false,
      forApprovalId: "",
      contactEmail: row.History[3]?.customerId,
      copyEmail: true,
    };
    dispatch(
      ad_SendReminderByMsgId_Json_Action(body, (res) => {
        console.log("✌️res --->", res);
      })
    );
  };

  const HandleUnRetractMessage = (data) => {
    MessagesetAnchorEl(null);
    dispatch(
      ad_MessageUnRetracted_Action({ messageID: data?.MessageNo }, (res) =>
        getSentMassage()
      )
    );
  };

  const OnViewMessage = () => {
    MessagesetAnchorEl(null);
    let customerId = row.History[3].customerId;
    const data = {
      PortalDocID: row.MessageNo,
      Section: row.DueDate,
      Subject: row.Subject,
      Issued: formatDate(row.Issued),
      Viewed: formatDate(row.Viewed),
      ClientName: row.ReferenceName,
      Status: "Yes", // Assuming the status is "Yes" in this case
      MessageID: row.MessageID,
      customerId: customerId,
      TabIndex: value,
    };

    // Navigate with the state
    navigate("/user/portalmessage/sent/outgoing-message-viewer", {
      state: data,
    });
    closeModal();
  };

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const formatDate = (date) => moment(date).format("DD-MM-YYYY");

  const closeModal = () => dispatch(OpenPendingMessageModalReducer(false));
  return (
    <React.Fragment>
      {
        <TableRow
          sx={{ "& > *": { borderBottom: "unset" } }}
          onDoubleClick={() => {
            let customerId = row.History[3].customerId;
            const data = {
              PortalDocID: row.MessageNo,
              Section: row.DueDate,
              Subject: row.Subject,
              Issued: formatDate(row.Issued),
              Viewed: formatDate(row.Viewed),
              ClientName: row.ReferenceName,
              Status: "Yes", // Assuming the status is "Yes" in this case
              MessageID: row.MessageID,
              customerId: customerId,
              TabIndex: value,
            };

            // Navigate with the state
            navigate("/user/portalmessage/sent/outgoing-message-viewer", {
              state: data,
            });
            closeModal();
          }}
        >
          <TableCell className="table-arrow">
            <IconButton
              aria-label="expand row"
              size="small"
              onClick={() => setOpen(!open)}
            >
              <Checkbox
                onChange={handleTableBodyCheck}
                checked={isChecked}
                size="small"
                className="font-12"
              />
            </IconButton>
          </TableCell>
          <TableCell scope="row" align="left" data-th="Subject">
            {row.Subject}
          </TableCell>
          <TableCell align="center" data-th="Recipient">
            <div className="clearfix">
              <p>{row.Recipient}</p>
              <span className="badge text-bg-primary">
                {row?.ReferenceName}
              </span>
            </div>
          </TableCell>
          <TableCell align="center" data-th="Approval Requested">
            <span>
              {row.Section.includes(".") ? row.Section.slice(3) : row.Section}
            </span>
          </TableCell>
          <TableCell align="center" data-th="Issued On">
            {row.IssuedOn}
          </TableCell>

          <TableCell data-th="Status">
            <Box className="d-flex align-items-center justify-content-center">
              <Box className="ms-2">
                <IconButton
                  id="basic-button"
                  aria-controls={Messageopen ? "basic-menu" : undefined}
                  aria-haspopup="true"
                  aria-expanded={Messageopen ? "true" : undefined}
                  onClick={handleClick}
                  size="small"
                  className="p-1 btn-icon"
                >
                  <MoreVertIcon className="font-18" />
                </IconButton>
                <Menu
                  id="basic-menu"
                  anchorEl={MessageanchorEl}
                  open={Messageopen}
                  onClose={MessagehandleClose}
                  MenuListProps={{
                    "aria-labelledby": "basic-button",
                  }}
                  className="custom-dropdown"
                >
                  {Number(value) === 1 && (
                    <MenuItem onClick={() => HandleUntractMessage(row)}>
                      <UnsubscribeIcon className="me-2" />
                      Retract Message
                    </MenuItem>
                  )}

                  {Number(value) === 3 && (
                    <MenuItem onClick={() => HandleUnRetractMessage(row)}>
                      <UnsubscribeIcon className="me-2" />
                      Unretract Message
                    </MenuItem>
                  )}

                  {Number(value) === 1 && (
                    <MenuItem onClick={() => HandleDeleteMessaage(row)}>
                      <DeleteIcon className="me-2" /> Delete Message
                    </MenuItem>
                  )}
                  <MenuItem onClick={HandleReminderMessge}>
                    <NotificationsActiveOutlinedIcon className="me-2" /> Send
                    Reminder
                  </MenuItem>
                  <MenuItem onClick={OnViewMessage}>
                    <DraftsOutlinedIcon className="me-2" /> View Message
                  </MenuItem>
                </Menu>
              </Box>
            </Box>
          </TableCell>
        </TableRow>
      }
    </React.Fragment>
  );
}

const PendingMessageComponant = ({
  TableHeder,
  TableBodyData,
  setSelectedItem,
  selectedItem,
  originalData,
}) => {
  const [checked, setChecked] = useState(false);

  const handleChecked = (e) => {
    const chackValue = e.target.checked;
    setChecked(chackValue);
    chackValue ? setSelectedItem(originalData) : setSelectedItem([]);
  };

  useEffect(() => {
    originalData.length === selectedItem.length
      ? setChecked(true)
      : setChecked(false);
  }, [selectedItem, originalData]);

  return (
    <div>
      <Table
        className="table custom-table table-mobile"
        stickyHeader
        aria-label="sticky table"
      >
        <TableHead>
          <TableRow>
            {TableHeder &&
              TableHeder.length > 0 &&
              TableHeder.map((item, index) =>
                index === 0 ? (
                  <React.Fragment key={index}>
                    <TableCell
                    //   className="lato-semibold text-white"
                    //   align="center"
                    >
                      <Checkbox
                        onChange={handleChecked}
                        checked={checked}
                        sx={{ zIndex: 10000 }}
                      />
                    </TableCell>
                  </React.Fragment>
                ) : (
                  <React.Fragment key={index}>
                    {
                      <TableCell className="lato-semibold" align="center">
                        {item}
                      </TableCell>
                    }
                  </React.Fragment>
                )
              )}
          </TableRow>
        </TableHead>

        <TableBody>
          {TableBodyData &&
            TableBodyData.length > 0 &&
            TableBodyData?.map((row, index) => {
              const isChecked = selectedItem.some(
                (item) => item.MessageNo === row.MessageNo
              );

              return (
                <Row
                  key={index}
                  row={row}
                  value={1}
                  setSelectedItem={setSelectedItem}
                  selectedItem={selectedItem}
                  originalData={originalData}
                  isChecked={isChecked}
                />
              );
            })}
        </TableBody>
      </Table>
    </div>
  );
};

export default PendingMessageComponant;
