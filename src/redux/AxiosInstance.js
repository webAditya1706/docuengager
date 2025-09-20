import axios from "axios";
// https://development.docuengager.com/DSDesktopWebService.asmx?op=Json_getRecentTaskList
// true = US, false = UK
let origin = false;

// ---- Define servers ---- //
const servers = {
  us: {
    dsdesktopwebservice: "https://mydocusoft.net/DSDesktopWebService.asmx/",
    portalClient: "https://portal.mydocusoft.net/clientservices.asmx/",
    portalUser: "https://portal.mydocusoft.net/portaluserservices.asmx/",
    docuEngagerClient: "https://portal.mydocusoft.net/ClientServices.asmx/",
    WhatsAppservice: "https://digitalpractice.net/whatsAppApis/apis/",
    calendlyService: "https://digitalpractice.net/calendly/",
    docuSMSApi: "https://mydocusoft.net/dswebclientmanager.asmx/",
    practiceTestOnlyForTesting:
      "https://accountancy.mydocusoft.net/PracticeServices.asmx",
    PracticeServices:
      "https://accountancy.mydocusoft.net/PracticeServices.asmx/",
    AccountancyMydocusoft:
      "https://accountancy.mydocusoft.net/PracticeServices.asmx",
    OutlookMydocusoft:
      "https://Outlook.mydocusoft.net/DocusoftUploadService.asmx",
    documentSignUrl: "https://signing.mydocusoft.net/",
    portalMydocusoftURL: "https://portal.mydocusoft.net/",
    formeditorDocument: "https://Formeditor.mydocusoft.net/",
    dateFormate: "MM/DD/YYYY",
  },

  uk: {
    dsdesktopwebservice: "https://mydocusoft.com/dsdesktopwebservice.asmx/",
    portalClient: "https://portal.mydocusoft.com/clientservices.asmx/",
    portalUser: "https://portal.mydocusoft.com/portaluserservices.asmx/",
    docuEngagerClient: "https://portal.mydocusoft.com/ClientServices.asmx/",
    WhatsAppservice: "https://digitalpractice.net/whatsAppApis/apis/",
    calendlyService: "https://digitalpractice.net/calendly/",
    docuSMSApi: "https://mydocusoft.com/dswebclientmanager.asmx/",
    practiceTestOnlyForTesting:
      "https://accountancy.mydocusoft.com/PracticeServices.asmx",
    PracticeServices:
      "https://accountancy.mydocusoft.com/PracticeServices.asmx/",
    AccountancyMydocusoft:
      "https://accountancy.mydocusoft.com/PracticeServices.asmx",
    OutlookMydocusoft:
      "https://outlook.mydocusoft.com/DocusoftUploadService.asmx",
    documentSignUrl: "https://signing.docusms.uk/",
    portalMydocusoftURL: "https://portal.mydocusoft.com/",
    formeditorDocument: "https://formeditor.docuengager.com/",
    dateFormate: "DD/MM/YYYY",
  },
};

// ---- Select environment ---- //
const activeServer = origin ? servers.us : servers.uk;

// ---- Helper to create axios instances ---- //
const createClient = (baseURL, timeout = 500000) =>
  axios.create({ baseURL, timeout });

// ---- Export APIs ---- //

export const dsdesktopwebservice = createClient(
  activeServer.dsdesktopwebservice
);
export const portalClient = createClient(activeServer.portalClient, 50000);
export const portalUser = createClient(activeServer.portalUser, 50000);
export const docuEngagerClient = createClient(activeServer.docuEngagerClient);
export const WhatsAppservice = createClient(activeServer.WhatsAppservice);
export const calendlyService = createClient(activeServer.calendlyService);
export const practiceTestOnlyForTesting = createClient(
  activeServer.practiceTestOnlyForTesting
);
export const docuSMSApi = createClient(activeServer.docuSMSApi);
export const PracticeServices = createClient(activeServer.PracticeServices);
export const OutlookMydocusoft = createClient(activeServer.OutlookMydocusoft);
export const AccountancyMydocusoftURL = createClient(
  activeServer.AccountancyMydocusoft
);
export const AccountancyMydocusoft = createClient(
  activeServer.AccountancyMydocusoft
);
// site URL
export const EngagerDocumentSignURL = activeServer.documentSignUrl;
export const portalMydocusoftSiteURL = activeServer.portalMydocusoftURL;
export const DateFormateRule = activeServer.dateFormate;
export const FormeditorDocumentURL = activeServer.formeditorDocument;
export const geoOriginIndicator = origin;
