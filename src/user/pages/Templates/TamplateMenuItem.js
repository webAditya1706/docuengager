import { MoreVert as MoreVertIcon } from "@mui/icons-material";
import DeleteIcon from "@mui/icons-material/Delete";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import EditIcon from "@mui/icons-material/Edit";
import CopyIcon from "@mui/icons-material/FileCopy";
import { Box, IconButton, Menu, MenuItem, Typography } from "@mui/material";
import { useState } from "react";

const ITEM_HEIGHT = 48;
const options = [
  { label: "Edit", icon: <EditIcon /> },
  { label: "Copy", icon: <CopyIcon /> },
  { label: "Delete", icon: <DeleteIcon /> },
];

const TemplateMenuItem = ({
  item,
  setSelectedTemplate,
  handleClickOpenModal,
  deleteTemplate,
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMenuItemClick = (action, item) => {
    setSelectedTemplate({ action: action?.label, data: item });
    handleClose();
    
    switch (action?.label) {
      case "Edit":
        // Implement edit functionality here
        handleClickOpenModal();
        break;
      case "Copy":
        console.log("Copy action for template");
        break;
      case "Delete":
        deleteTemplate(item);
        console.log("Delete action for template");
        break;
      default:
        break;
    }
  };

  return (
    <MenuItem className="p-0">
      <Box className="custom-tabs-box-icon">
        <DescriptionOutlinedIcon className="font-26 text-blue mb-2" />
      </Box>
      <Box>
        <Typography variant="body1" className="font-12 text-gray text-wrap">
          {item.TemplateName}
        </Typography>
      </Box>
      <Box className="file-details-dropdown">
        <IconButton
          aria-label="more"
          aria-controls={open ? "long-menu" : undefined}
          aria-haspopup="true"
          onClick={handleClick}
          size="small"
          className="p-0"
        >
          <MoreVertIcon className="font-18" />
        </IconButton>
        <Menu
          id="long-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          PaperProps={{
            style: {
              maxHeight: ITEM_HEIGHT * 4.5,
              width: "20ch",
            },
          }}
          className="custom-dropdown"
        >
          {options.map((option) => (
            <MenuItem
              key={option}
              onClick={() => handleMenuItemClick(option, item)}
            >
              <span className="me-1">{option.icon}</span>
              {option.label}
            </MenuItem>
          ))}
        </Menu>
      </Box>
    </MenuItem>
  );
};

export default TemplateMenuItem;
