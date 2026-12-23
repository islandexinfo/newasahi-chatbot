/*!
 * Villa New Asahi チャットボット v1.0（AIなし・仕込み回答のみ／日本語・英語）
 * 使い方
 *   サイト：<script src="https://islandexinfo.github.io/newasahi-chatbot/chatbot.js" defer></script>
 *   タブレット：tablet.html を開く（data-mode="tablet" で全画面表示）
 */
(function () {
  if (window.__newasahiChatbotLoaded) return;
  window.__newasahiChatbotLoaded = true;

  /* ===== 設定（淡い水色を地に、文字は濃紺・線は青。ヴィラニューアサヒ公式サイトの色に合わせています） ===== */
  var CONF = {
    siteId: 'ニューアサヒ',
    /* 利用ログの送り先（GASのウェブアプリURL）。空のときは記録しません */
    logUrl: 'https://script.google.com/macros/s/AKfycbyReR84vpFOr4DZMwuDFTW3VkSn01AjQ82pospvE0OrG1ScCpS9VC13BFqxetGWhtvayQ/exec',
    avatar: '__AVATAR__',
    tel: '0980-79-9233',
    mail: 'info@villa-new-asahi.com',
    site: 'https://villa-new-asahi.com/',
    book: 'https://villa-new-asahi.com/reserve',
    line: 'https://lin.ee/VHJQWT7',
    faq: 'https://villa-new-asahi.com/faq',
    rooms: 'https://villa-new-asahi.com/rooms',
    terms: 'https://villa-new-asahi.com/transaction',
    insta: 'https://www.instagram.com/villa_newasahi/',
    yellow: '#dff0f8',
    gold: '#3a87ad',
    navy: '#1d3a4a',
    ink: '#2b3338'
  };
