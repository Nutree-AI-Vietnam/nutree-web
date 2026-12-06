import type { DeleteAccountCopy } from '../../delete-account-content';

export const deleteAccount: DeleteAccountCopy = {
  title: '刪除您的 Nutree 帳號',
  description: '說明如何在 App 中刪除 Nutree 帳號、本網站不做哪些事，以及刪除帳號並不會取消商店訂閱。',
  heading: '刪除您的 Nutree 帳號',
  limitation:
    '本頁說明 App 內現有的刪除功能，以及如何聯絡 Nutree。本頁不會送出刪除請求、不會呼叫刪除端點，也不承諾資料會在特定日期前清除。僅提供說明並不符合商店的一項規定，該規定要求提供一個讓使用者能實際請求刪除帳號與資料的網頁。',
  stepsTitle: '在 Nutree App 中',
  steps: '開啟「設定」，接著點選「帳號管理」，再點選「刪除帳號」。App 內的這項功能，是 Nutree 目前公布的刪除途徑。',
  subscriptionTitle: '訂閱',
  subscription:
    '刪除 Nutree 帳號並不會取消由 Apple App Store、Google Play 或其他商店收費的訂閱。請向向您收費的商店取消該訂閱。已公布的取消步驟請見取消頁面。',
  photos: '餐點照片會被儲存，用於餐點紀錄。本頁並未說明這些照片或其他帳號資料會在哪個日期前清除。',
  contactTitle: '尋求協助',
  contact:
    '本網站無法替您刪除帳號。您可以寄送 Email 至已公布的客服信箱，或透過已公布的 Facebook Messenger 聊天傳送訊息尋求協助。收到回覆並不代表保證資料已被清除。',
  messengerLabel: 'Facebook Messenger',
  cancellationLabel: '取消訂閱',
  cancellationHref: '/zh-tw/cancellation',
  faqLabel: '常見問題',
  faqHref: '/zh-tw/faq',
};
