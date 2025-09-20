import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { Box, Button, Tooltip } from "@mui/material";
import Zoom from "@mui/material/Zoom";
import moment from "moment";
import { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import CustomLoader from "../../../components/CustomLoader";
import DataGridComposeMessage from "../../../components/DataGridComposeMessage";
import NoData from "../../../components/NoData";
import { useLocalStorage } from "../../../custom-hook/useLocalStorage";
import {
  GetRetractedMessages_Json_Redux
} from "../../../redux/api_helper";
import { setGetAllSentMessagesLoding } from "../../../redux/docuSlice";
import PortalMessagesFilters from "./PortalMessagesFilters";

function RetractedMessages({ value }) {
  let dispatch = useDispatch();
  const { getRetractedMessages, getAllSentMessagesLoding } = useSelector(
    (state) => state.docu
  );

  const gridRef = useRef();

  const [originalData, setOriginalData] = useState([]); // Holds unfiltered data
  const [filteredData, setFilteredData] = useState([]); // Holds filtered data
  const [filterEnable, setFilterEnable] = useState(false);

  let objReq = useLocalStorage("accid");

  let retrackObj = {
    accid: objReq.accid,
    email: objReq.email,
    password: objReq.password,
    ccode: "",
    emailAddress: "",
  };

  useEffect(() => {
    dispatch(setGetAllSentMessagesLoding(true));

    PageLoad();
  }, [dispatch]);

  let count = 0;

  const PageLoad = () => {
    // Increment count on each call
    count++;

    // If count exceeds limit, stop and set loading
    if (count >= 5) {
      dispatch(setGetAllSentMessagesLoding(false));
      return; // Stop further execution
    }

    // If no messages, try to fetch
    if (getRetractedMessages.length === 0) {
      dispatch(
        GetRetractedMessages_Json_Redux(retrackObj, function (res) {
          console.log("🚀 ~ RetractedMessages.jsx:64 ~ res:", res);

          // If no result, try again after 1 second
          if (!res || res.length === 0) {
            setTimeout(() => {
              PageLoad();
            }, 1000);
          } else {
            dispatch(setGetAllSentMessagesLoding(false));
          }
        })
      );
    } else {
      dispatch(setGetAllSentMessagesLoding(false));
    }
  };

  const TableHeader = [
    {
      index: 1,
      tabHeader: "Type",
    },
    {
      index: 2,
      tabHeader: "Subject",
    },
    {
      index: 3,
      tabHeader: "Recipient",
    },
    {
      index: 4,
      tabHeader: "Issued On",
    },
    {
      index: 5,
      tabHeader: "Due Date",
    },
    {
      index: 6,
      tabHeader: "Status",
    },
    {
      index: 7,
      tabHeader: "Action",
    },
  ];

  const jsonObjectArray = useMemo(() => {
    return getRetractedMessages.map((item) => {
      const approvedDate = item["Date Approved"]
        ? moment(item["Date Approved"]).format("DD/MM/yyyy")
        : "Not available";
      const viewedDate = item.Viewed
        ? moment(item.Viewed).format("DD/MM/yyyy")
        : "Not available";

      let viewStatus = "Pending";
      if (!item.Viewed) viewStatus = "Unread";
      else if (item.Viewed && item.Approved === "Yes") viewStatus = "Approved";
      else if (item.Viewed && item.Approved === "No")
        viewStatus = "Disapproved";

      return {
        Subject: item.Subject || "Not available",
        Recipient: item["Client Name"] || "Not available",
        ApprovalRequested: item["To be Approved"] || "Not available",
        IssuedOn: item.Issued
          ? moment(item.Issued).format("DD/MM/yyyy")
          : "Not available",
        DueDate: item["Due Date"]
          ? moment(item["Due Date"]).format("DD/MM/yyyy")
          : "Not available",
        Status: viewStatus,
        MessageNo: item["Message No"] || "Not available",
        MessageID: item["Message ID"] || "Not available",
        ReferenceName: item["Client Name"] || "Not available",
        History: [
          { date: "Section", customerId: item.Section || "Not available" },
          { date: "Date Approved", customerId: approvedDate },
          { date: "Viewed On", customerId: viewedDate },
          {
            date: "Email ID",
            customerId: item?.Emailid || "Not available",
          },
          {
            date: "Sent By",
            customerId: item["Sent/Received By"] || "Not available",
          },
        ],
      };
    });
  }, [getRetractedMessages]);

  useEffect(() => {
    setOriginalData(jsonObjectArray);
    setFilteredData(jsonObjectArray);
  }, [jsonObjectArray]);

  const handleClearFilters = () => {
    if (gridRef.current) {
      gridRef.current.instance.clearFilter(); // Clears all filters
    }
  };

  return (
    <>
      <Box className="d-flex align-items-center flex-wrap justify-content-between white-box py-0 pe-0 mb-0 relative mb-2">
      
        <Box className="d-flex flex-wrap search-area mt-3">
          <PortalMessagesFilters filterType={value} />
          <Tooltip
            title="Filter"
            slots={{
              transition: Zoom,
            }}
            arrow
          >
            <Button
              className="min-width-auto"
              onClick={() => {
                setFilterEnable(!filterEnable);
                handleClearFilters();
              }}
            >
              <FilterAltIcon className="text-black font-18" />
            </Button>
          </Tooltip>
        </Box>
      </Box>

      <Box>
        {getAllSentMessagesLoding ? (
          <>
            <Box>
              <CustomLoader />
            </Box>
          </>
        ) : filteredData && filteredData.length > 0 ? (
          <>
            
            <DataGridComposeMessage
              TableHeader={TableHeader}
              TableData={filteredData}
              value={value}
              filterEnable={filterEnable}
              gridRef={gridRef}
            />
          </>
        ) : (
          <NoData messsage="No Message Here" />
        )}
      </Box>      
    </>
  );
}

export default RetractedMessages;
