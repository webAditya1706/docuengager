import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Autocomplete, Box, Paper, TextField } from "@mui/material";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import Tooltip from "@mui/material/Tooltip";
import Zoom from '@mui/material/Zoom';
import React, { useEffect } from "react";

function LinkDropDown({
  ddType,
  label,
  dataOpt,
  changeMethod,
  isVisible,
  setIsVisible,
}) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setIsVisible(false);
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const uniqueDataOpt = dataOpt?.map((item, index) => ({
    ...item,
    id: item.id || index, // Ensure every item has a unique id
  }));

  useEffect(() => {
    if (Boolean(isVisible)) {
      setAnchorEl(null);
    }
  }, [isVisible]);

  return (
    <Box className="select-dropdown">
      <Tooltip title="Add" slots={{
        transition: Zoom,
      }} arrow>
        <Button
          id="basic-button"
          aria-controls={open ? "basic-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          onClick={handleClick}
          sx={{
            width: '150px', // Fixed width as per your design
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            textTransform: 'none',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          <span
            style={{
              overflow: 'hidden',
              whiteSpace: 'nowrap',
              textOverflow: 'ellipsis',
              flex: 1,
            }}
          >
            {label}
          </span>
          <KeyboardArrowDownIcon />
        </Button>

      </Tooltip>

      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        className="search-list-main custom-dropdown custum-dropdown-2"
      >
        <Paper className="custom-select-dropdown">
          {ddType && ddType == 1 ? (
            <Box className="custom-autocomplete">
              <Autocomplete
                disablePortal
                id="combo-box-demo"
                options={uniqueDataOpt}
                getOptionLabel={(option) => option?.Folder}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                onChange={changeMethod}
                size="small"
                open={true}
                renderInput={(params) => <TextField {...params} label="All" />}
                className="w-100"
              />
            </Box>
          ) : ddType && ddType == 2 ? (
            <Box className="custom-autocomplete">
              <Autocomplete
                disablePortal
                id="combo-box-demo"
                options={uniqueDataOpt}
                getOptionLabel={(option) => option.Client}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                onChange={changeMethod}
                size="small"
                open={true}
                renderInput={(params) => <TextField {...params} label="All" />}
                className="w-100"
              />
            </Box>
          ) : (
            <Box className="custom-autocomplete">
              <Autocomplete
                disablePortal
                id="combo-box-demo"
                options={uniqueDataOpt}
                getOptionLabel={(option) =>
                  option.Title +
                  " " +
                  option["First Name"] +
                  " " +
                  option["Last Name"]
                }
                isOptionEqualToValue={(option, value) => option.id === value.id}
                onChange={changeMethod}
                size="small"
                open={true}
                renderInput={(params) => <TextField {...params} label="All" />}
                className="w-100"
              />
            </Box>
          )}
        </Paper>
      </Menu>
    </Box>
  );
}

export default LinkDropDown;
