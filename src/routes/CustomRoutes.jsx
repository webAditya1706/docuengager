import { Route, Routes } from "react-router-dom";
import AdditionalInformation from "../client/pages/AdditionalInformation.jsx";
import CamposeMessage from "../client/pages/CamposeMessage";
import ClientDashboard from "../client/pages/ClientDashboard";
import ClientHome from "../client/pages/ClientHome";
import ClientLogin from "../client/pages/ClientLogin";
import ClientLogout from "../client/pages/ClientLogout";
import ClientProfile from "../client/pages/ClientProfile";
import ClientSetting from "../client/pages/ClientSetting";
import ClientSharebox from "../client/pages/ClientSharebox";
import DirectMessageViewer from "../client/pages/DirectMessageViewer.jsx";
import DocuRequest from "../client/pages/DocuRequest";
import IncomngMessageViewerNew from "../client/pages/IncomngMessageViewerNew.jsx";
import MessageViewer from "../client/pages/MessageViewer.jsx";
import MyDocuments from "../client/pages/MyDocuments.jsx";
import NewDemoTab from "../client/pages/NewDemoTab.jsx";
import NewProfileSetup from "../client/pages/NewProfileSetup.jsx";
import NewRequest from "../client/pages/NewRequest.jsx";
import PortalSendinbox from "../client/pages/PortalSendinbox";
import Proposal from "../client/pages/Proposal.jsx";
import ActionsOutstandingMessages from "../client/pages/clientInbox/ActionsOutstandingMessages.jsx";
import ApprovedMessages from "../client/pages/clientInbox/ApprovedMessages.jsx";
import DisapproveMessages from "../client/pages/clientInbox/DisapproveMessages.jsx";
import ExpiredMessages from "../client/pages/clientInbox/ExpiredMessages.jsx";
import ForApprovalMessage from "../client/pages/clientInbox/ForApprovalMessages.jsx";
import ForInformationMessage from "../client/pages/clientInbox/ForInformationMessages.jsx";
import HeighPriorityMessage from "../client/pages/clientInbox/HeighPriorityMessages.jsx";
import UnreadMessage from "../client/pages/clientInbox/UnreadMessages.jsx";
import PageNotFound from "../components/PageNotFound";
import PreviewNewTAb from "../components/PreviewNewTab";
import SideBar from "../components/SidebarNav";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Home from "../pages/Home";
import Logout from "../pages/Logout";
import Settings from "../pages/Settings";
import UploadForm from "../pages/UploadForm";
import ClientDetails from "../pages/clientDetails/ClientDetails.jsx";
import Login from "../pages/login";
import AllRequests from "../user/pages/AllRequests";
import ContactDetails from "../user/pages/ContactDetails";
import Setting from "../user/pages/Setting/Setting";
import ShareBox from "../user/pages/ShareBox";
import CreateTemplate from "../user/pages/Templates/CreateTemplate";
import Templates from "../user/pages/Templates/Templates";
import CreateNewRequest from "../user/pages/create-request/create-new-request";
import AllInvites from "../user/pages/invites/AllInvites";
import PortalMessages from "../user/pages/portal-messages/PortalMessages";
import UserNewPortalMesage from "../user/pages/portal-messages/UserNewPortalMesage";
import InitialRoute from "./InitialRoute";
import ProtectedRoute from "./ProtectedRoute";

function CustomRoutes() {
  return (
    <Routes>
      <Route path="/" element={<InitialRoute />} />
      <Route path="/user/pmrv" element={<AllRequests pmrv={"pmrv"} />} />
      <Route path="/client/pmrv" element={<NewRequest pmrv={"pmrv"} />} />

      <Route path="/user/pmrv-detail" element={<AllInvites pmrv={"pmrv"} />} />
      <Route path="/client/pmrv-detail" element={<DocuRequest pmrv={"pmrv_client"} />} />

      <Route
        path="/user/portalmessage/preview-message"
        element={<MessageViewer />}
      />
      <Route path="/user" element={<ProtectedRoute Cmp={<SideBar />} />}>
        <Route index element={<Home />} />
        <Route path="dashboard" element={<ClientDashboard />} />
        <Route path="portal-messages" element={<PortalMessages />} />
        <Route path="new-portal-messages" element={<UserNewPortalMesage />} />
        <Route path="user-setting" element={<Setting />} />
        <Route path="all-invites" element={<AllInvites />} />
        <Route path="all-requests" element={<AllRequests />} />
        <Route path="templates" element={<Templates />} />
        <Route path="templates/create-templates" element={<CreateTemplate />} />
        <Route path="about" element={<About />} />
        <Route path="priview" element={<PreviewNewTAb></PreviewNewTAb>} />
        <Route path="contact">
          <Route
            path="contacts"
            element={<Contact pathurl="Contacts" tab="1" />}
          />
          <Route path="contacts/contact-details" element={<ContactDetails />} />
          <Route
            path="companies"
            element={<Contact pathurl="Companies" tab="2" />}
          />
        </Route>
        <Route path="client-details" element={<ClientDetails />} />
        <Route path="create-new-request" element={<CreateNewRequest />} />
        <Route
          path="portalmessage/inboxes/incoming-message-viewer"
          element={<IncomngMessageViewerNew />}
        />
        <Route path="share-box" element={<ShareBox />} />
        <Route path="logout" element={<Logout />} />
        <Route path="settings" element={<Settings />}></Route>
        <Route path="portalmessage">
          <Route
            path="sent/outgoing-message-viewer"
            element={<IncomngMessageViewerNew />}
          />
        </Route>
      </Route>

      <Route path="client/d-message-viewer" element={<DirectMessageViewer />} />
      <Route path="/client" element={<ProtectedRoute Cmp={<SideBar />} />}>
        <Route index element={<ClientHome />} />
        <Route path="clientdashboard" element={<ClientDashboard />} />
        <Route path="demoTab" element={<NewDemoTab />} />
        <Route path="client-Profile" element={<ClientProfile />} />
        <Route path="Client_Setting" element={<ClientSetting />} />
        <Route path="portalmessage">
          <Route path="inboxes/campose-message" element={<CamposeMessage />} />
          <Route
            path="inboxes/incoming-message-viewer"
            element={<IncomngMessageViewerNew />}
          />
          {/* <Route path="inboxes" element={<PortalInbox />} /> */}
          <Route path="unread-messages" element={<UnreadMessage />} />
          <Route path="for-approval" element={<ForApprovalMessage />} />
          <Route path="for-information" element={<ForInformationMessage />} />
          <Route path="approved-messages" element={<ApprovedMessages />} />
          <Route path="disapproved-messages" element={<DisapproveMessages />} />
          <Route path="heigh-priority-message" element={<HeighPriorityMessage />} />
          <Route path="expired-messages" element={<ExpiredMessages />} />
          <Route path="actions-outstanding-messages" element={<ActionsOutstandingMessages />} />
          <Route path="sendinboxes" element={<PortalSendinbox />} />
        </Route>
        <Route path="request-detail" element={<DocuRequest />} />
        <Route path="requests" element={<NewRequest />} />
        <Route path="clientsharebox" element={<ClientSharebox />} />
        <Route path="CamposeMessage" element={<CamposeMessage />} />
        <Route path="profileSetup" element={<NewProfileSetup />} />
        <Route path="proposal" element={<Proposal />} />
        <Route
          path="additional-information"
          element={<AdditionalInformation />}
        />
        <Route path="myDocuments" element={<MyDocuments />} />
        <Route path="logout" element={<ClientLogout />} />
      </Route>

      <Route path="/user/Login" element={<Login />} />
      <Route path="/client/ClientLogin" element={<ClientLogin />} />
      <Route path="/*" element={<PageNotFound />} />
      <Route path="/uploadForm" element={<UploadForm />} />
    </Routes>
  );
}

export default CustomRoutes;
