import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import DraftsIcon from "@mui/icons-material/Drafts";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import ClearOutlinedIcon from "@mui/icons-material/ClearOutlined";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import Zoom from "@mui/material/Zoom";
import {
  Button,
  FormControl,
  Grid,
  Menu,
  MenuItem,
  Pagination,
  Select,
  Stack,
  Tooltip,
} from "@mui/material";
import Box from "@mui/material/Box";
import RefreshIcon from "@mui/icons-material/Refresh";
import Checkbox from "@mui/material/Checkbox";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import moment from "moment";
import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CustomDateRangePicker from "../../components/CustomDateRangePicker";
import CustomeSerchBar from "../../components/CustomeSerchBar";
import CustomLoader from "../../components/CustomLoader";
import NoData from "../../components/NoData";
import { Json_Portal_GetClientListByEmail_Redux } from "../../redux/ak_api_helper";
import {
  getPortalUsersInboxNew_Json,
  markMessageAsViewed,
} from "../../redux/dev_chetan_api_helper";
import {
  setApprovalCertificateBase64,
  setPortalUserInboxMessage,
} from "../../redux/dev_chetan_slice";
import { convertToDateFormat } from "../../utils/RequestsFunction";
import CamposeMessage from "./CamposeMessage";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import DoDisturbOutlinedIcon from "@mui/icons-material/DoDisturbOutlined";
import { Ad_LoaderReducer } from "../../redux/adityaReducer";

function createData(
  Subject,
  Section,
  ReceivedDate,
  ActionBy,
  Status,
  PortalDocID,
  EmailID,
  ForApproval,
  FileApproved,
  Expired,
  ViewedDate,
  SenderName,
  ExpiryDate
) {
  return {
    Subject,
    Section,
    ReceivedDate,
    ActionBy,
    Status,
    PortalDocID,
    EmailID,
    ForApproval,
    FileApproved,
    Expired,
    ViewedDate,
    SenderName,
    ExpiryDate,
    history: [
      {
        date: "Section",
        customerId: `: ${
          Section ? (Section.includes(".") ? Section.slice(4) : Section) : ``
        }`,
      },
      {
        date: "Received Data",
        customerId: `: ${ReceivedDate}`,
        // amount: 1,
      },
      {
        date: "Action By",
        customerId: `: ${ActionBy}`,
      },
    ],
  };
}

function Row(props) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { row, messageType } = props;

  const status = (() => {
    if (row?.Expired === "Yes") {
      return "Expired";
    }
    if (row?.ForApproval === "No") {
      return "For Info";
    }
    if (row?.FileApproved === null && row?.ForApproval === "Yes") {
      return "Pending";
    }
    if (row?.FileApproved === "Yes" && row?.ForApproval === "Yes") {
      return "Approved";
    }
    if (row?.FileApproved === "No" && row?.ForApproval === "Yes") {
      return "Disapproved";
    }
    return "Pending";
  })();

  return (
    <React.Fragment>
      <TableRow
        sx={{ "& > *": { borderBottom: "unset" } }}
        onDoubleClick={() => {
          // dispatch(markMessageAsViewed(row.PortalDocID));
          dispatch(setApprovalCertificateBase64("undefined"));
          const stateData = {
            PortalDocID: row.PortalDocID,
            Subject: row.Subject,
            Section: row.Section,
            ActionBy: row.ActionBy,
            Status: row.Status,
            ReceivedDate: row.ReceivedDate,
            ExpiryDate: row?.ExpiryDate,
            EmailID: row.EmailID,
            messageStatus: status,
            isClient: true, // Assuming 'isClient' is always true
            senderName: row.SenderName,
          };
          if (messageType === "unRead") {
            dispatch(markMessageAsViewed(row.PortalDocID));
          }
          // Use navigate with the state object
          navigate("/client/portalmessage/inboxes/incoming-message-viewer", {
            state: stateData,
          });
        }}
        className="pointer"
        hover
        aria-label="a dense table"
      >
        <TableCell style={{ width: "70px" }}>
          <Tooltip
            slots={{
              transition: Zoom,
            }}
            title={`${convertToDateFormat(row?.ViewedDate)}`}
            arrow
          >
            {/* {convertToDateFormat(row?.ViewedDate)} */}
            <DraftsIcon className="font-16 me-1" style={{ color: "#7196e7" }} />
            {/* <EmailOutlinedIcon className="font-16 me-1" style={{color: '#7196e7'}} /> */}
          </Tooltip>

          <Tooltip
            title="Requested"
            slots={{
              transition: Zoom,
            }}
            arrow
          >
            {row?.ForApproval === "Yes" ? (
              <MarkEmailReadIcon
                className="font-16 me-1"
                style={{ color: "#7196e7" }}
              />
            ) : (
              <DoDisturbOutlinedIcon
                className="font-16 me-1"
                style={{ color: "#7196e7" }}
              />
            )}
            {/* <DoDisturbOutlinedIcon className="font-16 me-1" style={{color: '#7196e7'}} /> */}
          </Tooltip>
        </TableCell>
        <TableCell
          data-th="Subject"
          align="left"
          scope="row"
          className={row.ViewedDate === null ? "lato-semibold" : ""}
          sx={{ maxWidth: 200 }}
        >
          {row.Subject ? row.Subject : "Not Available"}
        </TableCell>
        <TableCell
          align="left"
          data-th="Section"
          className={row.ViewedDate === null ? "lato-semibold" : ""}
        >
          {row?.Section && row?.Section?.includes(".")
            ? row.Section.slice(3).trim()
            : row?.Section || "No Section"}
        </TableCell>
        <TableCell
          align="center"
          className={row.ViewedDate === null ? "lato-semibold" : ""}
          data-th="ReceivedDate"
        >
          {row.ReceivedDate}
        </TableCell>
        <TableCell
          align="center"
          data-th="ActionBy"
          className={row.ViewedDate === null ? "lato-semibold" : ""}
        >
          {row.ActionBy === "Invalid date" ? "Not Assigned" : row.ActionBy}
        </TableCell>
        <TableCell
          align="center"
          data-th="Status"
          className={row.ViewedDate === null ? "lato-semibold" : ""}
        >
          <Box className="d-flex align-items-center justify-content-end ">
            {/* <Button className="btn-blue">View Detail</Button> */}
            <Chip
              label={status}
              size="small"
              style={{
                borderRadius: "3px",
                fontSize: "12px",
                height: "20px",
                // width: "100px",
              }}
              className={
                row.Expired === "Yes"
                  ? "chips-warning"
                  : row.ForApproval === "No"
                  ? "chips bg-primary"
                  : (row.FileApproved === null || row.FileApproved === "No") &&
                    row.ForApproval === "Yes"
                  ? "chips bg-warning"
                  : row.FileApproved === "Yes" && row.ForApproval === "Yes"
                  ? "chips-accepted"
                  : row.FileApproved === "Yes" && row.ForApproval === "No"
                  ? "chips-warning"
                  : ""
              }
            />
          </Box>
        </TableCell>
      </TableRow>
    </React.Fragment>
  );
}

export default function PortalInbox({
  messageList,
  setMessageList,
  refreashMessage,
  messageType,
  loader,
  setLoader,
}) {
  const label = { inputProps: { "aria-label": "Checkbox demo" } };
  const [searchInput, setSearchInput] = React.useState("");
  const [filterCriteria, setFilterCriteria] = React.useState({});
  const [renderMessageList, setRenderMessageList] = React.useState([]);
  const [clearcalenderFiler, setClearcalenderFiler] = React.useState(false);

  const dispatch = useDispatch();
  React.useEffect(() => {
    dispatch(Json_Portal_GetClientListByEmail_Redux());
  }, []);
  

  let sectionList = [];
  messageList?.map((itm) => {
    if (!sectionList.includes(itm?.ItemName)) {
      sectionList.push(itm?.ItemName);
    }
  });

  const [openComposeMessageBox, setOpenComposeMessageBox] =
    React.useState(false);

  React.useEffect(() => {
    refreashMessage();
  }, [dispatch]);

  React.useEffect(() => {
    setRenderMessageList(messageList)
  },[messageList])

  let allInboxMessages = [];
  if (messageList.length > 0) {
    allInboxMessages = renderMessageList.map((itm) => {
      return createData(
        itm.Subject,
        itm.ItemName,
        moment(itm.ADate).format("DD/MM/YYYY"),
        moment(itm.ActionDate).format("DD/MM/YYYY"),
        itm.ForApproval,
        itm.PortalDocID,
        itm.EmailID,
        itm.ForApproval,
        itm.FileApproved,
        itm.Expired,
        itm.ViewedDate,
        itm.CName,
        moment(itm.ExpiryDate).format("DD/MM/YYYY")
      );
    });
  }

  const [currentPage, setCurrentPage] = React.useState(1);
  const handleChange = (e, value) => {
    setCurrentPage(value);
  };
  let itemsPerPage = 20;
  const totalPages = Math.ceil(renderMessageList.length / itemsPerPage);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = allInboxMessages.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  React.useEffect(() => {
    let timer;

    if (searchInput.length >= 2) {
      timer = setTimeout(() => {
        setLoader(true);

        setFilterCriteria((prev) => ({
          ...prev,
          Subject: [searchInput],
        }));

        setTimeout(() => {
          setLoader(false);
        }, 2000);
      }, 2000);
    } else {
      setFilterCriteria((prev) => ({
        ...prev,
        Subject: [],
      }));
      setTimeout(() => {
        setLoader(false);
      }, 2000);
    }

    return () => clearTimeout(timer); // Clear timeout on input change
  }, [searchInput]);

  const handleInboxMessageSearch = (e) => {
    setSearchInput(e.target.value);
  };

  const handleDateRangePicker = (date) => {
    if (
      date.startDate === "clear" &&
      Object.keys(filterCriteria).includes("ADate")
    ) {
      let temp = { ...filterCriteria };
      delete temp["ADate"];
      setFilterCriteria(temp);
      return;
    }
    setFilterCriteria({
      ...filterCriteria,
      ADate: [date.startDate, date.endDate],
    });
  };

  React.useMemo(() => {
    if (Object.keys(filterCriteria).length > 0) {
      let fltData = messageList.filter(function (obj) {
        return Object.keys(filterCriteria).every(function (key) {
          if (key === "ADate") {
            if (
              moment(obj.ADate)._d >= filterCriteria["ADate"][0] &&
              moment(obj.ADate)._d <= filterCriteria["ADate"][1]
            ) {
              return true;
            }
          } else {
            return (
              (Array.isArray(filterCriteria[key]) &&
                filterCriteria[key].some(function (criteria) {
                  return String(obj[key])
                    .toLowerCase()
                    .includes(String(criteria.toLowerCase()));
                })) ||
              filterCriteria[key].length === 0
            );
          }
        });
      });
      setRenderMessageList(fltData);
    } else {
      if (messageList.length > 0)
        setRenderMessageList(messageList);
    }
  }, [filterCriteria]);

  const handleDescending = (target) => {
    switch (target) {
      case "Subject":
        const sortedData = [...renderMessageList].sort((a, b) =>
          b.Subject.localeCompare(a.Subject)
        );
        setRenderMessageList(sortedData);
        return;
      case "Received Date":
        const sortByRecDate = [...renderMessageList].sort(
          (a, b) => moment(a.ADate).toDate() - moment(b.ADate).toDate()
        );
        setRenderMessageList(sortByRecDate);
        return;
      default:
        return [];
    }
  };

  const handleAscending = (target) => {
    switch (target) {
      case "Subject":
        const sortedData = [...renderMessageList].sort((a, b) =>
          a.Subject.localeCompare(b.Subject)
        );
        setRenderMessageList(sortedData);
        return;
      case "Received Date":
        const sortByRecDate = [...renderMessageList].sort(
          (a, b) => moment(b.ADate).toDate() - moment(a.ADate).toDate()
        );
        setRenderMessageList(sortByRecDate);
        return;
      default:
        return [];
    }
  };

  const handleSorting = (e, target) => {
    let boolean = e.target.checked;
    if (boolean) {
      handleDescending(target);
    } else {
      handleAscending(target);
    }
  };

  const RefreashPage = () => {
    setFilterCriteria({});
    refreashMessage();
    setSearchInput("");
    setClearcalenderFiler(true);
  };

  return (
    <Box className="mt-2">
      <Box className="d-flex align-items-center d-block d-sm-none justify-content-between ">
        <Typography
          variant="body2"
          className="title mb-1 nowrap d-block d-sm-none font-16"
        >
          Message Inbox
        </Typography>
      </Box>

      <Box className="d-flex white-box   justify-content-between flex-wrap">
        <Box className="d-flex align-items-center">
          <CustomeSerchBar
            className="mb-2 "
            value={searchInput}
            onChange={handleInboxMessageSearch}
          />
        </Box>

        <Box className="d-flex align-items-center flex-wrap ms-3 justify-content-between">
          <Box className=" d-flex">
            <CustomDateRangePicker
              strText={"Filter By Date"}
              tooltipTlt={"Recieved Date"}
              onChange={() => {}}
              setDateObj={handleDateRangePicker}
              clearcalenderFiler={clearcalenderFiler}
            />
          </Box>
          <Box>
            <Tooltip title="Refresh" arrow>
              <Button onClick={RefreashPage} className="btn-blue p-0 m-0">
                <RefreshIcon fontSize="small" />
              </Button>
            </Tooltip>
          </Box>
        </Box>
      </Box>

      {loader && <CustomLoader />}
      {allInboxMessages.length > 0 ? (
        <>
          <TableContainer
            className="mt-2 table-bg table-height"
            component={Paper}
            sx={{ boxShadow: "none" }}
          >
            <Table
              size="small"
              className="custom-table table table-mobile"
              stickyHeader
              aria-label="sticky table"
            >
              <TableHead>
                <TableRow>
                  <TableCell />
                  <TableCell
                    className="lato-semibold py-0"
                    sx={{ maxWidth: 200 }}
                  >
                    Subject
                    <Checkbox
                      {...label}
                      icon={<ArrowUpwardIcon />}
                      checkedIcon={<ArrowDownwardIcon />}
                      onChange={(e) => handleSorting(e, "Subject")}
                    />
                  </TableCell>
                  <TableCell
                    className="lato-semibold py-0"
                    onClick={() => handleDescending("Section")}
                  >
                    Section
                  </TableCell>
                  <TableCell className="lato-semibold py-0" align="center">
                    Received Date
                    <Checkbox
                      {...label}
                      icon={<ArrowUpwardIcon />}
                      checkedIcon={<ArrowDownwardIcon />}
                      onChange={(e) => handleSorting(e, "Received Date")}
                    />
                  </TableCell>
                  <TableCell className="lato-semibold py-0" align="center">
                    {" "}
                    Action By
                  </TableCell>

                  <TableCell className="lato-semibold py-0" align="right">
                    <Box className="pe-4">Status</Box>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {currentItems.length > 0 ? (
                  currentItems.map((row, i) => (
                    <Row row={row} key={i} messageType={messageType} />
                  ))
                ) : (
                  <NoData message={"No Match Found"} />
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      ) : (
        <NoData message="No Message Here" />
      )}

      <Box className="mt-2">
        {Number(totalPages) !== (1 || 0) && (
          <Pagination
            count={totalPages}
            page={currentPage}
            variant="outlined"
            shape="rounded"
            onChange={handleChange}
          />
        )}
      </Box>

      <Box className="compose-messages">
        {openComposeMessageBox && (
          <CamposeMessage setOpenComposeMessageBox={setOpenComposeMessageBox} />
        )}
      </Box>
    </Box>
  );
}
