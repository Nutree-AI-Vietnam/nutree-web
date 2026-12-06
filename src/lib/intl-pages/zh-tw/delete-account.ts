import type { DeleteAccountCopy } from '../../delete-account-content';

export const deleteAccount: DeleteAccountCopy = {
  title: '删除您的 Nutree 账户',
  description: '说明如何在应用中删除 Nutree 账户、本网站不提供的功能，以及删除账户并不会取消应用商店订阅这一事实。',
  heading: '删除您的 Nutree 账户',
  limitation:
    '本页面说明应用内现有的删除功能以及如何联系 Nutree。本页面不会发送删除请求，不会调用删除接口，也不承诺数据将在某一日期之前被删除。仅提供指引并不能满足应用商店的一项规则，即要求提供一个让用户可以实际请求删除账户和数据的网页。',
  stepsTitle: '在 Nutree 应用中',
  steps: '打开“设置”，然后选择“账户管理”，再选择“删除账户”。应用内的该功能是 Nutree 目前公布的删除途径。',
  subscriptionTitle: '订阅',
  subscription:
    '删除 Nutree 账户并不会取消由 Apple App Store、Google Play 或其他应用商店收费的订阅。请通过向您收费的应用商店取消该订阅。已公布的取消步骤见取消页面。',
  photos: '餐食照片会被存储，用于餐食历史记录。本页面不说明这些照片或其他账户数据将在哪一日期之前被删除。',
  contactTitle: '寻求帮助',
  contact:
    '本网站无法为您删除账户。您可以发送电子邮件至已公布的支持邮箱，或通过已公布的 Facebook Messenger 聊天窗口发送消息寻求帮助。获得答复并不意味着数据已被删除。',
  messengerLabel: 'Facebook Messenger',
  cancellationLabel: '取消订阅',
  cancellationHref: '/zh-tw/cancellation',
  faqLabel: '常见问题',
  faqHref: '/zh-tw/faq',
};
