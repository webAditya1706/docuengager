import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { Box, Button, Tooltip } from "@mui/material";
import Zoom from "@mui/material/Zoom";
import moment from "moment";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import CustomLoader from "../../../components/CustomLoader";
import DataGridComposeMessage from "../../../components/DataGridComposeMessage";
import NoData from "../../../components/NoData";
import { useLocalStorage } from "../../../custom-hook/useLocalStorage";
import { GetAllReceivedMessages_Json_Redux } from "../../../redux/api_helper";
import { setGetAllSentMessagesLoding } from "../../../redux/docuSlice";
import PortalMessagesFilters from "./PortalMessagesFilters";

function ReceivedMessages({ value }) {
  let dispatch = useDispatch();
  const { getAllReceivedMessages, getAllSentMessagesLoding } = useSelector(
    (state) => state.docu
  );

  const [originalData, setOriginalData] = useState([]); // Holds unfiltered data
  const [filteredData, setFilteredData] = useState([]);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [filterEnable, setFilterEnable] = useState(false);

  const gridRef = useRef(null);

  const itemsPerPage = 10; // Number of items per page

  let objReq = useLocalStorage("accid");

  let receivedObj = {
    accid: objReq.accid,
    email: objReq.email,
    password: objReq.password,
    ccode: "",
    emailAddress: "",
  };

  React.useEffect(() => {
    dispatch(setGetAllSentMessagesLoding(true));
    PageLoad();
  }, [dispatch]);

  let count = 0;
  const PageLoad = () => {
    if (count >= 5) {
      dispatch(setGetAllSentMessagesLoding(false));
      return;
    }
    if (getAllReceivedMessages.length === 0) {
      dispatch(
        GetAllReceivedMessages_Json_Redux(receivedObj, function (res) {
          count = count + 1;
          if (!res) {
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
    { index: 1, tabHeader: "Subject" },
    { index: 2, tabHeader: "Sender" },
    { index: 3, tabHeader: "Issued On" },
    { index: 4, tabHeader: "Viewed On" },
    { index: 5, tabHeader: "Section" },
    { index: 6, tabHeader: "Reference ID" },
    { index: 7, tabHeader: "Status" },
  ];

  // getAllReceivedMessages
  // Create a JSON object from the array using the map method
  const jsonObjectArray = useMemo(() => {
    return getAllReceivedMessages.map((item) => {
      let documentNo = "Not available";
      if (item["Document No"]) {
        documentNo = item["Document No"];
      }

      let objectAll = {
        Subject: item?.Subject ? item.Subject : "Not available",
        Recipient: item["Contact Name"]
          ? item["Contact Name"]
          : "Not available",
        ApprovalRequested: item["To be Approved"]
          ? item["To be Approved"]
          : "Not available",
        IssuedOn: item.Issued
          ? moment(item.Issued).format("DD/MM/yyyy")
          : "Not available",
        Section: item.Section ? item.Section : "Not available",
        Viewed: item.Viewed
          ? moment(item.Viewed).format("DD/MM/yyyy")
          : "Not available",
        ReferenceName: item["Client Name"]
          ? item["Client Name"]
          : "Not available",
        MessageNo: item["Message No"] ? item["Message No"] : "Not available",
        History: [
          {
            date: "Reference ID",
            customerId: ": " + item.CCode ? item.CCode : "Not available",
          },
          {
            date: "Date Approved",
            customerId:
              ": " + item["Date Approved"]
                ? moment(item["Date Approved"]).format("DD/MM/yyyy")
                : "Not available",
          },

          {
            date: "Email ID",
            customerId: ": " + item.EMailId ? item.EMailId : "Not available",
          },
          {
            date: "Docusoft ID",
            customerId: ": " + documentNo,
          },
        ],
      };
      return objectAll;
    });
  }, [getAllReceivedMessages]);

  //Add paginations
  useEffect(() => {
    setOriginalData(jsonObjectArray);
    setFilteredData(jsonObjectArray);
  }, [jsonObjectArray]);

  const paginatedData = useMemo(() => {
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    return filteredData.slice(indexOfFirstItem, indexOfLastItem);
  }, [currentPage, filteredData]);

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
        ) : paginatedData && paginatedData.length > 0 ? (
          <>
            <DataGridComposeMessage
              TableHeader={TableHeader}
              TableData={originalData}
              value={value}
              filterEnable={filterEnable}
              gridRef={gridRef}
            />
          </>
        ) : paginatedData.length === 0 ? (
          <NoData messsage="No Message Here" />
        ) : (
          ""
        )}
      </Box>
    </>
  );
}

export default ReceivedMessages;
