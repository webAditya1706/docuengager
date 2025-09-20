import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  ad_GetAllContacts: [],
  ad_GetAllClientList: [],
  requestcommentList: [],
  getDocumentStatusList: [],
  editCompanyModal: false,
  editContactModal: false,
  OpenPendingMessageModal: false,
  signDocument: {},
  directMessageAllData: {},
  draftFormData: {},
  ad_ClientId: {},
  ad_Loader: false,
  ad_MessageAttachmentList: [],
  ad_Dm_Api_Body: {},
  rtk_getAllDocumentsPubUser: [],
  rtk_getAllContactsPubUser: [],
  selectedContactRtk: {},
  RtkEditContactModalOpen: false,
  messageDetail: {
    messagedata: {},
    attachments: [],
    message: "",
  },
  modalValues:{
    folder:null,
    company:null,
    contact:null
  }
};

const adityaReducer = createSlice({
  name: "ak_Slice",
  initialState,
  reducers: {
    Ad_ModalValuesReducer: (state, action) => {
      state.modalValues = {...state.modalValues, ...action.payload}
    },
    GetAllContacts_reducer: (state, action) => {
      state.ad_GetAllContacts = action.payload;
    },
    GetAllClientList_reducer: (state, action) => {
      state.ad_GetAllClientList = action.payload;
    },
    GetAllRequestComments: (state, { payload }) => {
      state.requestcommentList = payload;
    },
    GetDocumentStatusReducer: (state, { payload }) => {
      state.getDocumentStatusList = payload;
    },
    EditCompanyOpenMdalReducer: (state, { payload }) => {
      state.editCompanyModal = !state.editCompanyModal;
    },
    EditContactOpenMdalReducer: (state, { payload }) => {
      state.editContactModal = payload;
    },
    SignDocSaveReducer: (state, { payload }) => {
      const parseData = JSON.parse(payload);
      state.signDocument = parseData[0];
    },
    OpenPendingMessageModalReducer: (state, { payload }) => {
      state.OpenPendingMessageModal = payload;
    },
    DraftFormDataReducer: (state, { payload }) => {
      state.draftFormData = payload;
    },
    Ad_SetClientIdReducer: (state, { payload }) => {
      state.ad_ClientId = payload;
    },
    // direct message viwer
    Ad_DirectMessageApiBody: (state, { payload }) => {
      state.ad_Dm_Api_Body = { ...payload };
    },
    DirectMessageAllReducer: (state, { payload }) => {
      state.directMessageAllData = payload;
    },
    Ad_DirectMessageAttachmentList_Reducer: (state, { payload }) => {
      state.ad_MessageAttachmentList = [...payload];
    },
    Ad_MessageDetail_Reducer: (state, { payload }) => {
      state.messageDetail.messagedata = payload?.MessageData? payload?.MessageData[0]: {};
      state.messageDetail.attachments = payload?.Attachments ? [...payload?.Attachments]: [];
      
      state.messageDetail.message = payload?.Message[0]?.Message ? payload?.Message[0]?.Message: null;
    },
    Ad_LoaderReducer: (state, { payload }) => {
      if (payload) {
        state.ad_Loader = payload;
      } else {
        state.ad_Loader = !state.ad_Loader;
      }
    },
    Rtk_GetPubUserDocsReducer: (state, action) => {
      state.rtk_getAllDocumentsPubUser = action.payload;
    },
    Rtk_GetAllContactPubUser: (state, action) => {
      state.rtk_getAllContactsPubUser = action.payload;
    },
    Rtk_Save_selectedContact: (state, action) => {
      state.selectedContactRtk = action.payload;
    },
    RtkEditContactModalReducer: (state, action) => {
      state.RtkEditContactModalOpen = action.payload;
    },
  },
});

export const {
  Ad_ModalValuesReducer,
  GetAllContacts_reducer,
  GetAllClientList_reducer,
  GetAllRequestComments,
  EditCompanyOpenMdalReducer,
  EditContactOpenMdalReducer,
  SignDocSaveReducer,
  DirectMessageAllReducer,
  OpenPendingMessageModalReducer,
  DraftFormDataReducer,
  Ad_DirectMessageApiBody,
  Ad_SetClientIdReducer,
  Ad_DirectMessageAttachmentList_Reducer,
  Ad_MessageDetail_Reducer,
  Ad_LoaderReducer,
  Rtk_GetPubUserDocsReducer,
  Rtk_GetAllContactPubUser,
  Rtk_Save_selectedContact,
  RtkEditContactModalReducer,
} = adityaReducer.actions;
export default adityaReducer.reducer;
