import React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Box, Button } from "@mui/material";
import LibraryBooksOutlinedIcon from "@mui/icons-material/LibraryBooksOutlined";
// import Button from '@mui/material/Button';
import DataNotFound from "../../components/DataNotFound";

function convertDate(dateString) {
  // Extract the timestamp from the input string
  const timestamp = parseInt(dateString.substring(6, dateString.length - 2));

  // Create a Date object from the timestamp
  const date = new Date(timestamp);

  // Get day, month, and year components
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
  const year = date.getFullYear();

  // Format the date as dd/mm/yyyy
  return `${day}/${month}/${year}`;
}

function RecievedForms() {
  const onBoardingDetailsByClientId = sessionStorage.getItem(
    "onBoardingDetailsByClientId"
  )
    ? JSON.parse(sessionStorage.getItem("onBoardingDetailsByClientId"))
    : [];
  // console.log("dsjksgdsgds sdfsdfsdf",JSON.parse(JSON.parse(`"${onBoardingDetailsByClientId[0].FormLink}"`)));
  // console.log("dsjksgdsgds",JSON.parse(JSON.parse(onBoardingDetailsByClientId[0].FormLink)));
  // const formData = [];
  let formData = [];
  try {
    formData = onBoardingDetailsByClientId.length > 0 &&
    onBoardingDetailsByClientId[0].FormLink
      ? JSON.parse(JSON.parse(onBoardingDetailsByClientId[0].FormLink))
      : [];
  } catch (error) {
    formData = [];
  }

  return (
    <Box className="pt-2">
      {formData.length === 0 ? (
        <DataNotFound />
      ) : formData.length > 0 ? (
        <TableContainer component={Paper} className="mt-2 table-bg">
          <Table
            size="small"
            className="table custom-table table-mobile"
            stickyHeader
            aria-label="sticky table"
          >
            <TableHead>
              <TableRow>
                <TableCell>Description</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Received On</TableCell>
                {/* <TableCell>Status</TableCell> */}
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {formData.map((row, index) => (
                <TableRow
                  key={index}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell scope="row" data-th="Date">
                    {row?.Description ? row?.Description : "Not Available"}
                  </TableCell>
                  <TableCell data-th="Survey">
                    {row?.Status ? row.Status : "Not Available"}
                  </TableCell>
                  <TableCell data-th="Survey">
                    {row?.checked_out_on
                      ? convertDate(row.checked_out_on)
                      : "Not Available"}
                  </TableCell>
                  {/* <TableCell  data-th='Status'>
                                    <span className='font-12 badge text-bg-success '>{row.fat}</span>
                                </TableCell> */}
                  <TableCell data-th="Action">
                    <Button
                      className="btn-blue me-2"
                      startIcon={<LibraryBooksOutlinedIcon />}
                      size="small"
                      onClick={() => {
                        window.open(row.link, "_blank");
                      }}
                    >
                      <span className="d-md-block d-none">Fill Form</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        ""
      )}
    </Box>
  );
}

export default RecievedForms;
