import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  Grid,
  InputBase,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import SearchIcon from "@mui/icons-material/Search";
import IconButton from "@mui/material/IconButton";
import AutoComplete from "../components/AutoComplete";
import FormControlLabel from "@mui/material/FormControlLabel";
import DataGrid, { Column, Pager, Paging } from "devextreme-react/data-grid";
import "devextreme/dist/css/dx.light.css";

function UserRequest() {
  const Item = styled(Paper)(({ theme }) => ({
    padding: theme.spacing(1),
  }));

  const options = [
    { label: "Option 1", value: 1 },
    { label: "Option 2", value: 2 },
  ];

  const data = [
    {
      id: 1,
      Subject: ["No Invite Subject Specified", "UmerKhan"],
      Clint: 30,
      InviteProgress: "",
      Status: "Hiking",
      User: "Jay",
    },
    {
      id: 2,
      Subject: ["No Invite Subject Specified"],
      Clint: 30,
      InviteProgress: "",
      Status: "Hiking",
      User: "Jay",
    },
    {
      id: 3,
      Subject: ["No Invite Subject Specified"],
      Clint: 30,
      InviteProgress: "",
      Status: "Hiking",
      User: "Jay",
    },
    {
      id: 4,
      Subject: ["No Invite Subject Specified"],
      Clint: 30,
      InviteProgress: "",
      Status: "Hiking",
      User: "Jay",
    },
  ];

  return (
    <>
      <Grid container sx={{ marginTop: "10px" }}>
        <Grid item sm={10}>
          <Box sx={{ fontSize: "16px", color: "#5e5e5e" }}>
            <span>FileInvite</span> <KeyboardArrowRightIcon />{" "}
            <span>Invite</span> <KeyboardArrowRightIcon />{" "}
            <span>All Invite</span>
            <Typography
              key="3"
              sx={{
                color: "#5e5e5e",
                //   fontSize: "16px",
                fontWeight: "300",
                marginTop: "5px",
              }}
              variant="h4"
            >
              Invites | Keep track of all your invites
            </Typography>
          </Box>
        </Grid>

        <Grid item sm={2}>
          <Box>
            <Button
              fullWidth
              variant="outlined"
              sx={{
                height: "50px",
                marginTop: "10px",
                fontSize: "16px",
                color: "#7a7a7a",
                fontWeight: "600",
                border: "3px solid #7a7a7a",
                borderRadius: "5px",
                "&:hover": {
                  // Your hover styles here
                  border: "3px solid #7a7a7a", // Example hover style
                  background: "none",
                },
              }}
            >
              <KeyboardArrowRightIcon sx={{ fontSize: "30px" }} /> Export
              Invites
            </Button>
          </Box>
        </Grid>
      </Grid>

      <Box sx={{ flexGrow: 1, marginTop: "50px" }}>
        <Grid container spacing={2}>
          <Grid item xs={3}>
            <Box
              sx={{
                border: "1px solid #7a7a7a",
                height: "50px",
                background: "#fff",
                borderRadius: "5px",
                display: "flex",
              }}
            >
              <InputBase
                // sx={{}}
                placeholder="Search..."
                inputProps={{ "aria-label": "search google maps" }}
                sx={{
                  paddingLeft: "20px",
                  paddingTop: "10px",
                  paddingBottom: "10px",
                }}
              />
              <IconButton
                type="button"
                sx={{ p: "10px", marginLeft: "100px" }}
                aria-label="search"
              >
                <SearchIcon />
              </IconButton>
            </Box>
          </Grid>

          <Grid item xs={3}>
            <Box className="custom-autocomplete">
              <Autocomplete
                options={options}
                getOptionLabel={(option) => option.label}
                // sx={{border: '1px solid red'}}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    variant="outlined"
                    sx={{
                      height: "100px",
                      ".MuiInputBase-root": {
                        height: "50px",
                        background: "#fff",
                        border: "none",
                        borderRadius: "5px",
                      },
                    }}
                  />
                )}
              />
            </Box>
          </Grid>

          <Grid item xs={3}>
            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <FormControlLabel
                control={<Checkbox />}
                label={
                  <Typography
                    sx={{
                      fontSize: "20px",
                      fontWeight: "400",
                      color: "#7a7a7a",
                    }}
                  >
                    Include Closed
                  </Typography>
                }
              />
            </Box>
          </Grid>

          <Grid item xs={3}>
            <Item>xs=8</Item>
          </Grid>
        </Grid>
      </Box>

      <Grid container>
        <Grid item sm={12}>
          <Box
            sx={{
              "& .dx-row": {
                borderBottom: "2px solid #ddd",
              },
              "& .dx-header-row > td > .dx-datagrid-text-content:not(.dx-sort-indicator):not(.dx-header-filter-indicator)":
                {
                  fontWeight: "450",
                  color: "#5e5e5e",
                  fontSize: "14px",
                  textTransform: "uppercase",
                },
            }}
          >
            <DataGrid dataSource={data} keyExpr="id" className="table-grid">
              <Column caption="Subject" cell />
              <Column dataField="Clint" caption="Clint" />
              <Column dataField=" InviteProgress" caption=" InviteProgress" />
              <Column
                dataField="Status"
                caption="Status"
              />
              <Column dataField="User" caption="User" />
              <Pager
                allowedPageSizes={[5, 10, 20]}
                showPageSizeSelector={true}
                showInfo={true}
              />
              <Paging defaultPageSize={5} />
            </DataGrid>
          </Box>
        </Grid>
      </Grid>
    </>
  );
}

export default UserRequest;
