import React, { memo, useEffect, useState } from "react";
import { Drawer, DrawerHeader } from "../style-utils/sidebarNavUtils";
import {
  IconButton,
  Divider,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import logo from "../assets/images/logo.svg";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ReportGmailerrorredOutlinedIcon from "@mui/icons-material/ReportGmailerrorredOutlined";
import CurrencyExchangeRoundedIcon from "@mui/icons-material/CurrencyExchangeRounded";
import ScreenShareIcon from "@mui/icons-material/ScreenShare";
import AssignmentTurnedInOutlinedIcon from "@mui/icons-material/AssignmentTurnedInOutlined";
import MailIcon from "@mui/icons-material/Mail";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import DoNotDisturbOffOutlinedIcon from "@mui/icons-material/DoNotDisturbOffOutlined";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import MarkEmailUnreadOutlinedIcon from "@mui/icons-material/MarkEmailUnreadOutlined";
import ThumbUpAltOutlinedIcon from "@mui/icons-material/ThumbUpAltOutlined";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import RequestQuoteIcon from "@mui/icons-material/RequestQuote";
import ApartmentIcon from "@mui/icons-material/Apartment";
import PersonIcon from "@mui/icons-material/Person";
import ContactPageIcon from "@mui/icons-material/ContactPage";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  setAllPortalUserInboxMessage,
  setInboxMessageLoading,
  setPortalUserInboxMessage,
} from "../redux/dev_chetan_slice";

const userTabs = [
  {
    tabLink: "/user/portal-messages",
    tabName: "Portal Messages",
    icon: <InboxIcon />,
    subTab: [],
  },
  {
    tabName: "Request",
    icon: <MarkEmailReadIcon />,
    subTab: [
      {
        tabLink: "/user/all-requests",
        tabName: "All Requests",
        icon: <RequestQuoteIcon />,
      },
      {
        tabLink: "/user/templates",
        tabName: "Request Templates",
        icon: <MailIcon />,
      },
    ],
  },
  {
    tabLink: "/user/share-box",
    tabName: "Share Box",
    icon: <MarkEmailReadIcon />,
    subTab: [],
  },
  {
    tabName: "Contact",
    icon: <ContactPageIcon />,
    subTab: [
      {
        tabLink: "/user/contact/contacts",
        tabName: "Contacts",
        icon: <PersonIcon />,
      },
      {
        tabLink: "/user/contact/companies",
        tabName: "Companies",
        icon: <ApartmentIcon />,
      },
    ],
  },
  {
    tabLink: "/user/logout",
    tabName: "Logout",
    icon: <ExitToAppIcon />,
    subTab: [],
  },
];

const clientTabs = [
  {
    tabName: "Inbox",
    icon: <InboxIcon />,
    subTab: [
      {
        tabLink: "/client/portalmessage/unread-messages",
        tabName: "Unread",
        icon: <MarkEmailUnreadOutlinedIcon />,
      },
      {
        tabLink: "/client/portalmessage/for-approval",
        tabName: "For Approval",
        icon: <AssignmentTurnedInOutlinedIcon />,
      },
      {
        tabLink: "/client/portalmessage/for-information",
        tabName: "For Information",
        icon: <InfoOutlinedIcon />,
      },
      {
        tabLink: "/client/portalmessage/approved-messages",
        tabName: "Approved",
        icon: <ThumbUpAltOutlinedIcon />,
      },
      {
        tabLink: "/client/portalmessage/disapproved-messages",
        tabName: "Not Approved",
        icon: <DoNotDisturbOffOutlinedIcon />,
      },
      {
        tabLink: "/client/portalmessage/heigh-priority-message",
        tabName: "Priority",
        icon: <ReportGmailerrorredOutlinedIcon />,
      },
      {
        tabLink: "/client/portalmessage/actions-outstanding-messages",
        icon: <CurrencyExchangeRoundedIcon />,
        tabName: "Actions Outstanding",
      },
      {
        tabLink: "/client/portalmessage/expired-messages",
        tabName: "Expired ",
        icon: <WarningAmberRoundedIcon />,
      },
    ],
  },
  {
    tabLink: "/client/requests",
    tabName: "Document Request",
    icon: <MarkEmailReadIcon />,
    subTab: [],
  },
  {
    tabLink: "/client/clientsharebox",
    tabName: "Share Box",
    icon: <ScreenShareIcon />,
    subTab: [],
  },
  {
    tabLink: "/client/MyDocuments",
    tabName: "My Documents",
    icon: <ArticleOutlinedIcon />,
    subTab: [],
  },

  {
    tabLink: "/client/demoTab",
    tabName: "Process Request",
    icon: <MarkEmailReadIcon />,
    subTab: [],
  },
  {
    tabLink: "/client/logout",
    tabName: "Logout",
    icon: <ExitToAppIcon />,
    subTab: [],
  },
];

function CustomDrawer({ open, handleDrawerToggle }) {
  const [tabs, setTabs] = useState(clientTabs);
  const theme = useTheme();
  const dispatch = useDispatch();
  const [isExpand, setIsExpand] = useState(null);

  useEffect(() => {
    if (window.location.pathname.includes("/user")) {
      setTabs(userTabs);
    } else {
      setTabs(clientTabs);
    }
  }, []);

  const handleExpand = (index) => {
    setIsExpand(isExpand === index ? null : index);
  };

  return (
    <Box>
      <DrawerHeader className="btn-toggle d-md-none d-block">
        <IconButton onClick={handleDrawerToggle} className="p-0 text-black">
          <MenuOutlinedIcon />
        </IconButton>
      </DrawerHeader>

      <Drawer variant="permanent" className="left-sidebar" open={open}>
        <Divider />
        <Box Box className="text-center">
          <a href="#" className="logo">
            {/* <img src={logo} className="d-none d-md-block" /> */}
            <img
              src={
                "https://pub-e63b17b4d990438a83af58c15949f8a2.r2.dev/type/aven.png"
              }
              className="logo-icon d-block"
              alt="aven.png"
            />
          </a>
        </Box>
        <List className="navi">
          {tabs.map((tab, index) => (
            <Box key={tab.tabName} className="relative menu-list">
              <NavLink
                to={tab.tabLink ? tab.tabLink : "#"}
                className="navi-list"
                onClick={() => {
                  if (tab.tabName === "Logout") {
                    dispatch(setPortalUserInboxMessage([]));
                    dispatch(setAllPortalUserInboxMessage([]));
                    dispatch(setInboxMessageLoading(true));
                  }
                }}
              >
                <ListItem
                  disablePadding
                  sx={{ display: "block" }}
                  className="inner-navi-list text-decoration-none"
                >
                  <ListItemButton
                    sx={{
                      justifyContent: open ? "initial" : "center",
                      px: 1,
                      display: "block",
                      textAlign: "center",
                    }}
                    onClick={() => handleExpand(index)}
                  >
                    <ListItemIcon
                      sx={{
                        justifyContent: "center",
                        color: "#555f6d",
                      }}
                    >
                      {tab.icon}
                    </ListItemIcon>
                    <ListItemText
                      primary={tab.tabName}
                      sx={{ opacity: open ? 1 : 0, margin: 0 }}
                    />

                    {tab.subTab.length > 0 && (
                      <ExpandMoreIcon
                        sx={{
                          transition: "transform 0.2s",
                          transform:
                            isExpand === index
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                          marginLeft: "auto",
                        }}
                      />
                    )}
                  </ListItemButton>
                </ListItem>
              </NavLink>

              {tab.tabName === "Inbox" && tab.subTab.length > 0 ? (
                <Collapse in={isExpand === index} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding className="">
                    {tab.subTab.map((sub) => (
                      <ListItemButton
                        key={sub.tabName}
                        sx={{
                          pl: 5,
                          ml: 2,
                          mt: 0,
                          display: "flex",
                          alignItems: "center",
                          textAlign: "left",
                        }}
                        component={NavLink}
                        className="d-flex"
                        to={sub.tabLink ? sub.tabLink : "#"}
                      >
                        <ListItemIcon
                          sx={{ minWidth: "27px", color: "#555f6d" }}
                        >
                          {React.cloneElement(sub.icon, { fontSize: "small" })}
                        </ListItemIcon>

                        <ListItemText primary={sub.tabName} />
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              ) : (
                tab.subTab.length > 0 && (
                  <Collapse
                    in={isExpand === index}
                    timeout="auto"
                    unmountOnExit
                  >
                    <List component="div" disablePadding className="">
                      {tab.subTab.map((sub) => (
                        <ListItemButton
                          key={sub.tabName}
                          className="d-flex"
                          sx={{
                            pl: 5,
                            ml: 2,
                            mt: 0,
                            display: "flex",
                            textAlign: "left",
                          }}
                          component={NavLink}
                          to={sub.tabLink ? sub.tabLink : "#"}
                        >
                          <ListItemIcon
                            sx={{ minWidth: "27px", color: "#555f6d" }}
                          >
                            {React.cloneElement(sub.icon, {
                              fontSize: "small",
                            })}
                          </ListItemIcon>
                          <ListItemText primary={sub.tabName} />
                        </ListItemButton>
                      ))}
                    </List>
                  </Collapse>
                )
              )}
            </Box>
          ))}
        </List>
      </Drawer>
    </Box>
  );
}

export default memo(CustomDrawer);
