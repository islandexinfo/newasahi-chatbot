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
    avatar: 'data:image/webp;base64,UklGRk4IAABXRUJQVlA4IEIIAACwNwCdASqgAKAAPlkmj0UjoiGZysaoOAWEsoBjeTRuP6++sqQ3k/yiD3doEKgZG8Mpq4PPX4hbeJbdrxxO/uB7SwucbWJhH4NfJpzVcDrIsCOwFL8mAT+pc7iOuqzUJf1i458Lz3IdJITY7r4os5PfCWESoaSg6oDSvMHcslchyTYG4Is04LP6M55qfdLSGRCUO+eU/3xyHTGYskWr3/m8jVRDj7a2a61dIWtJCGPWGc/zm8poSx+abFoQQ6lQnUic1o8zHkjwQb08fYGyqgEOp3GXVSvbxjjjSVtFq+QGJDTPBLfpeKIZoBXW+3p3Ha+bQxqb+BuGgOgZ0MD5AaCIXtGfi+nA2m4+UG2EhhHsFivasgpF7u6b5OQWP1WOMaXdnnm1yRVHoSAyAVQQKQq/WGszssXUBHFdu1ZAVgTBDdk5MwgN5y6eDRKyT2wGO3WhNOICDgGh4bfahwVCK5a5Lr/H00Z0BbD9Tag0w9v1qRbsU+8ACXIAuyzYJ67h87XzvFzcLZSCyeciIzrQm7S5TDa3c97ww7lemDwLi0XJcDIJXNVznpDLBG7EVIHSEuV4UittXIomV3JvmkNlI2+bmjQxgOeEAP704QF8lB9UYixPDuryw4H/eytuKLpOm9x3dGdfMdWRRdO5JIi/AIfhSsdVdsZtLl6oVAcgbpasgA4fCdm3rN9yxbk6PkbhmL6hBQ/KVqxrKBtbG0xyhNNAgw8GdOg7tJMqW4PtmSy1R3EUtw8ExDnkaNQH8mmaVryweneDozttjZ3LSbzpeNwPfJgKvjRas2+URcurQhki3wt0eHKA7SubrUYTYJyYCj2jcWSmGg/kwy5LY0w6etmLSplpC0zdpuVPHsALlh7AOmMBAcizoBvzZuY3/uNUsJbimqG9rpgbD5xn6JPgzNdUgCOs7/RmgBVvZjPbUuwJ8WzTD+SRvP3mbtEj5AYBGlX9iPAUtRQVGoGr5taBlQpsmcakafDtlGiQ8Yeu8iZU6ykIIPzW5IEMTIsWgp5Bu6GY+6G/0mRh/dThO2ivJTg8k1BVsvw2aRGYDoY+iMdyLE5KJmDVTPiKAnVUSzIgi73iBhpQbdFKrI905S58JqEHaYU+5Vo1V443HMhtvyufS0shEtSI5XHtb5VT6wmV5lPYTIvwqE/keStB2j14Ltv65vKehTIl9byyUnqz5G6cpE4qFF21zawZmfgoEqtvOfVvpsuHnwLvLND0hO2wYUEofA9oOcbKEsvdnUTr/Z9uknLBS3gV4uhw7KNXYkEs8+lOkm/p7jrHF579G4+rj5Verhmm/Zk+zUNdslAVbeX+tBM5sxMmWM3DoasTMGpiGPb2bHq262wRNeIm1LnWuwOb4LrxBIgva2SGhJG4DLYGRgFk9f4TagwHCYsXTx2iL/K3zrfD1IwzHHiXammDo0o+HGhIp/dEIjeIPLT73X2wt/1k2SEILEgoCMvLA7pMYYQIGTafuphjfE90RP3Kp45EnW1QYDIKokkw1jbVeCCG97MqOc1nS7kyPtvUEhLlKHElfdYhM+R519eYfh595na/u/l8oCYBvKAT4lvYUOwCeZBnmBtffptKlPOTLGyfANhML1C1wS14tmjuHJNBLqwtM8tjhBE237+i3sfXV7rdB6xjsKgOPMeIE6cJ2RYQOhT85UHb/g2jw4BWvkplCxlIB5WcSQh5g6szg3g4jKwRQafT2YWM8z+Z1tXA9rnObvhm/z2hxXqwuoc8mSYgJWJ/ZVWSiEE6es6OZAUKkzD5rl5QHTo8j23792cTWnxP7a0QW0V3uiCtVHG5c4rbf5iAKmuUtLqHBrgQSVmi+D7x5lfM5Sv6/97+rlEfROrx2o8BreOoA4DLoH6SNz6mcuQc2NN0QbNX+3+KzBZilWZQC4cbImaRH0Lo4mvtgsgnFrHljHdEqWif2MmV5f6NNV72Hl/XLYlTfzGoGFbR5Oqssq4U0r2IHO4vLAIyCkm3XP9v7+O6PTWX3sJeonG2VkLoX89EWmHWV9jBEYYuS8ITT9cNrxB41D7cqDdP3Y54WsyS0WRHMh3jsBHhygfq/zPDCx0dJc13rh9Gd/GbqyFsqPa3WRvXFyMbB8afvc2jKRc+AEwSSU8ahC3NRoHlBb9m/0MLXAV94wRpu1hHwPbHeCH34n+NkD51SSIhYmrq5OV+CperGEx0cA6RRRIEnSE9UhI5TKUsQThaHhtEhKw0Q5CkREAwFjsQHpBaPq/iAfCu5c8Sndy79xg4gm6ml9wVToDi3OCiHMA186jKsLvPoSDO+lV2x31iQfLOtfcdJ2s6n4g4nJRypsa/xiUF7TopXtzSEspACXBSjVWat9GYVQLqtWXfnwmvuLtsRpe1lNDRaaQ+c6i7r5oRdE6N4nE+5xuvGIMjGknwlcxUaeN31VitTSeDCp9r8IWEYE2VTX1MKho3h3Qn7yGfhRJ58XrFhrqp5H1il6OiKjmYHcWr5EPSbZURndoIq97dCKlEQkLHAUOPO3LeRn3kIW/lWY+zZekrrWgFK5r1ui3GACB+EXnif8vEPwG7aVYpTjr3fCZc3L5MFpt7tORiZjWVjMxdGV+XJqmPIOIOuH+xv+Zr2HmiBH7fJykBzIozQNtb87pUJ//llNOjaEvDWlTvI0UxSyb1x7AXWtZTSTFpiKVN+WVI5k1Kvv9C1VoMBIzs+NSmYMgL1tuEcecgIUsHYvGuQRr05JwmJ2j974sMkx8VCuXhBBGGQMhfo0FsvRwKT7W3t30/eBzhB2REr6YrJFrIQCeihUPlpP+vjbvnYBK0DqowlPi7iuA9pOav194Ot3NAAA==',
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
  /* ===== 表示する言語（ready:true の言語だけが画面に出ます） ===== */
  var LANGS = [
    { id: 'ja', label: '日本語', welcome: 'ようこそ', choose: 'ご利用の言語を選んでください', ready: true },
    { id: 'en', label: 'English', welcome: 'Welcome', choose: 'Please choose your language', ready: true }
  ];

  /* ===== 決まり文句 ===== */
  var UI = {
    ja: {
      title: 'Villa New Asahi', sub: 'チャット相談｜ちはる', staff: 'スタッフ', name: 'ちはる',
      greetReply: 'こんにちは。ご質問を入力いただくか、下のボタンからお選びください。', thanksReply: 'どういたしまして。ほかにもお知りになりたいことがございましたら、お気軽にどうぞ。', logNote: 'いただいたご質問は、回答をよりよくするために記録しております。お名前やお電話番号などは入力しないようお願いいたします。', launcher: 'チャットで相談', placeholder: '質問を入力（例：駐車場）', send: '送信', close: '閉じる',
      lang: '言語', home: '最初に戻る',
      welcome: 'ようこそ', chooseLang: 'ご利用の言語を選んでください', soon: '準備中',
      greet: 'こんにちは。ヴィラニューアサヒのスタッフ、ちはるです。\n知りたいことをボタンから選ぶか、下の欄に質問を入力してください。',
      pick: '知りたいことを選んでください。', more: 'ほかの質問を見る', morePick: 'こちらからお選びください。',
      back: '最初に戻る', solved: '疑問は解決しましたか？', yes: '解決した', no: '解決しない',
      thanks: 'お役に立ててよかったです。ほかにも気になることがあれば、お気軽にどうぞ。',
      maybe: 'こちらの質問でしょうか？', none: 'どれも違う',
      nohit: '申し訳ございません。お答えできる内容が見つかりませんでした。\n言葉を変えて入力するか、下のボタンから選んでください。',
      askStaff: 'スタッフに問い合わせる',
      contactWeb: 'お手数をおかけします。スタッフが直接お答えしますので、こちらからお問い合わせください。\n・[公式LINE]({line})\n・お電話：{tel}\n・メール：{mail}',
      contactTablet: 'お手数をおかけします。スタッフが直接お答えしますので、こちらまでご連絡ください。\n・お電話：{tel}\n・[公式LINE]({line})\nお怪我や体調不良など急ぎの場合は、「滞在中のこと」の「怪我や体調不良のときは？」もご覧ください。',
      cats: { yoyaku: '予約・料金', stay: '滞在中のこと', room: 'お部屋・設備', acc: 'アクセス・駐車場', osusume: '周辺・おすすめ' }
    },
    en: {
      title: 'Villa New Asahi', sub: 'Chat | Staff Chiharu', staff: 'Staff', name: 'Chiharu',
      greetReply: 'Hello! Please type your question or choose a topic below.', thanksReply: 'You\'re welcome. If there is anything else you would like to know, please feel free to ask.', logNote: 'Questions are recorded to help us improve our answers. Please do not enter your name, phone number or other personal details.', launcher: 'Chat with us', placeholder: 'Type a question (e.g. parking)', send: 'Send', close: 'Close',
      lang: 'Language', home: 'Start over',
      welcome: 'Welcome', chooseLang: 'Please choose your language', soon: 'Coming soon',
      greet: 'Hi! I\'m Chiharu, a staff member at Villa New Asahi.\nPlease choose a topic below or type your question.',
      pick: 'What would you like to know?', more: 'More questions', morePick: 'Here are more questions.',
      back: 'Back to start', solved: 'Did this answer your question?', yes: 'Yes, thanks', no: 'No',
      thanks: 'Glad I could help! Feel free to ask anything else.',
      maybe: 'Did you mean one of these?', none: 'None of these',
      nohit: 'Sorry, I couldn\'t find an answer to that.\nPlease try other words, or choose from the buttons below.',
      askStaff: 'Contact our staff',
      contactWeb: 'Sorry about that. Our staff will be happy to help. Please contact us here:\n・[Official LINE]({line})\n・Phone: 0980-79-9233 (from outside Japan: +81-980-79-9233)\n・Email: {mail}',
      contactTablet: 'Sorry about that. Our staff will be happy to help. Please contact us here:\n・Phone: 0980-79-9233 (from outside Japan: +81-980-79-9233)\n・[Official LINE]({line})\nIf someone is injured or feeling unwell, please also see "What if someone gets hurt or feels unwell?" under "During Your Stay".',
      cats: { yoyaku: 'Booking & Prices', stay: 'During Your Stay', room: 'Rooms & Facilities', acc: 'Access & Parking', osusume: 'Local Tips' }
    }
  };

  var CAT_IDS = ['yoyaku', 'stay', 'room', 'acc', 'osusume'];

  /* ===== Q&A
     q / a / kw は言語ごと（ja, en）。a の中の [文字](URL) はリンク、{book} などは上の設定に置き換わります。
     top:1 … カテゴリを開いたときに最初にボタンで出す質問（各カテゴリ4つまで）
     chk:true … 要確認（【要確認】の部分を正しい内容に直してから公開してください） ===== */
  var QA = [
    /* --- 予約・料金 --- */
    { id: "y1", cat: "yoyaku", top: 1,
      q: { ja: "料金はいくら？", en: "How much does it cost?" },
      a: {
        ja: "一棟まるごと貸切で、1泊13,000円です（税込）。5名様まで同じ料金で、人数による追加料金はございません。\n2027年2月1日以降のご宿泊は、1泊17,000円（宿泊税込み）に変わります。\n[予約フォーム]({book})で日程と人数を選ぶと、料金の目安が表示されます。",
        en: "The whole house is 13,000 yen per night (tax included). The price is the same for up to 5 people, with no extra charge per person.\nFor stays from February 1, 2027, the price will be 17,000 yen per night (including accommodation tax).\nSelect your dates and number of guests on the [booking form (Japanese)]({book}) to see an estimated price."
      },
      kw: { ja: ["料金", "値段", "いくら", "価格", "金額", "費用", "宿泊料", "代金", "宿泊費", "1泊", "一泊", "追加料金", "2027"], en: ["price", "cost", "how much", "rate", "fee", "per night"] } },
    { id: "y2", cat: "yoyaku", top: 1,
      q: { ja: "予約・空き状況の確認をしたい", en: "How do I book or check availability?" },
      a: {
        ja: "ご予約は、[予約フォーム]({book})または[公式LINE]({line})から承っております。Airbnbからもお申し込みいただけます。\n日程や人数のご相談は、お電話（{tel}）でもお受けしています。",
        en: "You can book using our [booking form (Japanese)]({book}) or our [official LINE]({line}). You can also book through Airbnb.\nTo discuss dates or group size, please call us at 0980-79-9233 (from outside Japan: +81-980-79-9233)."
      },
      kw: { ja: ["予約", "よやく", "空き", "空室", "予約方法", "申し込み", "申込", "エアビー", "airbnb", "らいん", "LINE"], en: ["book", "reserv", "availab", "vacan", "airbnb", "line"] } },
    { id: "y3", cat: "yoyaku", top: 1,
      q: { ja: "支払い方法は？", en: "How do I pay?" },
      a: {
        ja: "お支払いは、事前の銀行振込またはクレジットカード決済で承っております。\n・銀行振込：ご予約確定後にお送りするお振込先へお振込みください。\n・クレジットカード：ご予約確定後に、決済用のQRコードをお送りいたします。\nお支払いの期限は、お申し込みから1週間以内です。\nなお、Airbnbからのご予約は、Airbnbでのお支払いとなります。",
        en: "Please pay in advance by bank transfer or credit card.\n・Bank transfer: We will send you our bank details after your booking is confirmed.\n・Credit card: After your booking is confirmed, we will send you a QR code for card payment.\nPlease complete payment within one week of making your booking.\nIf you booked through Airbnb, payment is made on Airbnb."
      },
      kw: { ja: ["支払", "払い", "振込", "振り込", "かーど", "カード", "くれじっと", "クレジット", "クレカ", "決済", "QR", "期限", "現金"], en: ["pay", "bank", "transfer", "card", "credit", "cash", "deadline", "qr"] } },
    { id: "y4", cat: "yoyaku", top: 1,
      q: { ja: "キャンセル料は？", en: "What is the cancellation policy?" },
      a: {
        ja: "キャンセル料は次のとおりです（宿泊料金に対して）。\n・宿泊日の8日前まで：無料\n・宿泊日の7〜5日前：20％\n・宿泊日の4〜3日前：30％\n・宿泊日の2日前〜前日：50％\n・宿泊日当日：100％\n・ご連絡のない不泊：100％\n※台風などによる航空便・船便の欠航など、やむを得ない事情がある場合は別途対応いたします。お電話（{tel}）か[公式LINE]({line})でご相談ください。\n詳しくは[特定商取引法に基づく表記]({terms})をご覧ください。",
        en: "Cancellation fees (based on the accommodation charge):\n・8 or more days before your stay: free\n・7 to 5 days before: 20%\n・4 to 3 days before: 30%\n・2 days before or the day before: 50%\n・On the day of your stay: 100%\n・No-show without notice: 100%\n*If flights or ferries are cancelled because of a typhoon or other unavoidable reasons, we will consider your situation individually. Please call us at 0980-79-9233 or contact us on [LINE]({line}).\nFor details, see our [terms page (Japanese)]({terms})."
      },
      kw: { ja: ["きゃんせる", "キャンセル", "取り消し", "取消", "欠航", "日程変更", "返金", "何日前"], en: ["cancel", "refund", "no-show", "change date"] } },
    { id: "y5", cat: "yoyaku",
      q: { ja: "何人まで泊まれる？", en: "How many people can stay?" },
      a: {
        ja: "最大5名様までご宿泊いただけます。布団を使うお子様も人数に含めてご予約ください。\n大人と同じ布団で寝る（添い寝の）小さなお子様は、人数に含めなくて大丈夫です。",
        en: "Up to 5 people can stay. Please include children who use their own futon in the number of guests.\nYoung children who share a futon with an adult do not need to be counted."
      },
      kw: { ja: ["何人", "人数", "定員", "最大", "何名", "5名", "5人", "五人", "泊まれ", "添い寝", "大人数"], en: ["how many", "people", "guests", "capacity", "maximum", "max"] } },
    { id: "y6", cat: "yoyaku",
      q: { ja: "姉妹店はある？", en: "Do you have sister properties?" },
      a: {
        ja: "はい、ございます。ご旅行の人数やスタイルに合わせて、ぜひご検討ください。\n・[Villa Sanahama](https://villa-sanahama.com/)：伊良部島・佐良浜の大型の一棟貸しの宿です（最大20名様）。\n・[ゲストハウスONE宮古島](https://onemiyakojima.jp/)：宮古島の中心地・西里通りのそばにあるゲストハウスです。",
        en: "Yes. Please consider them depending on your group size and travel style.\n・[Villa Sanahama](https://villa-sanahama.com/): a large whole-house rental in Sarahama, Irabu Island (up to 20 people).\n・[Guesthouse ONE Miyakojima (Japanese)](https://onemiyakojima.jp/): a guesthouse near Nishizato Street in central Miyakojima."
      },
      kw: { ja: ["姉妹", "系列", "ほかの宿", "他の宿", "大人数", "さなはま", "サナハマ", "ONE", "わん", "ゲストハウス"], en: ["sister", "other propert", "sanahama", "guesthouse", "one", "bigger group"] } },
    { id: "y7", cat: "yoyaku",
      q: { ja: "ペットと一緒に泊まれる？", en: "Can we bring pets?" },
      a: {
        ja: "申し訳ございませんが、ペットを連れてのご宿泊はお受けしておりません。ご理解いただけますと幸いです。",
        en: "We are sorry, but pets are not allowed at Villa New Asahi. Thank you for your understanding."
      },
      kw: { ja: ["ペット", "ぺっと", "犬と", "犬を", "犬連れ", "愛犬", "いぬ", "猫", "ねこ", "わんちゃん", "動物を連れ"], en: ["pet", "dog", "cat", "animal"] } },
    /* --- 滞在中のこと --- */
    { id: "s1", cat: "stay", top: 1,
      q: { ja: "チェックイン・チェックアウトの時間は？", en: "What are the check-in and check-out times?" },
      a: {
        ja: "チェックインは15:00から、チェックアウトは10:00までです。10時以降は清掃が入りますので、それまでにご退出をお願いいたします。\n鍵はキーボックスでお渡しするセルフチェックインです。暗証番号は、ご予約ごとにお知らせいたします。\n早めのチェックインやお荷物の預かりは、事前にご相談ください（当日のご相談ですと、対応できない場合がございます）。",
        en: "Check-in is from 15:00 (3 PM), and check-out is by 10:00 (10 AM). Cleaning starts at 10:00, so please leave by then.\nCheck-in is self check-in with a key box. We will send you the code for each booking.\nIf you would like to check in early or leave your luggage, please ask us in advance (we may not be able to help if you ask on the day)."
      },
      kw: { ja: ["ちぇっくいん", "ちぇっくあうと", "チェックイン", "チェックアウト", "何時", "時間", "到着", "早く", "遅く", "荷物", "預け", "預か", "あーりー", "鍵", "キーボックス", "セルフ"], en: ["check-in", "check in", "checkin", "check-out", "check out", "checkout", "what time", "arrive", "early", "luggage", "key", "self"] } },
    { id: "s2", cat: "stay", top: 1,
      q: { ja: "スタッフはいる？困ったときの連絡先は？", en: "Are there staff on site? Who should we contact if we need help?" },
      a: {
        ja: "スタッフは常駐しておりません。お困りのことがありましたら、[公式LINE]({line})のメッセージか、お電話（{tel}、受付10:00〜20:00）でご連絡ください。\n「ニューアサヒに宿泊中」とお伝えいただくとスムーズです。",
        en: "There are no staff on site. If you need help, please send us a message on [LINE]({line}) or call us at 0980-79-9233 (from outside Japan: +81-980-79-9233), 10:00-20:00.\nIt helps if you tell us that you are staying at New Asahi."
      },
      kw: { ja: ["スタッフ", "すたっふ", "常駐", "連絡先", "困った", "問い合わせ", "電話", "緊急", "管理人"], en: ["staff", "contact", "help", "phone", "call", "emergency", "manager"] } },
    { id: "s3", cat: "stay", top: 1,
      q: { ja: "チェックアウトのときにすることは？", en: "What should we do when we check out?" },
      a: {
        ja: "チェックアウトは10:00までにお願いいたします。お帰りの際は、次のことをお願いいたします。\n・お忘れ物がないか、もう一度ご確認ください。\n・使ったリネン類（シーツ・タオルなど）は、使っていないものと分けてまとめてください。\n・ゴミは分別してまとめてください。\n・エアコンと電気を消してください。\n・玄関の鍵を閉めて、鍵をキーボックスに戻してください。\nご協力ありがとうございます。またのお越しをお待ちしております。",
        en: "Please check out by 10:00 AM. Before you leave, please:\n・Check once more that you have not left anything behind.\n・Gather the used linens (sheets, towels, etc.) separately from the unused ones.\n・Sort and gather the trash.\n・Turn off the air conditioner and lights.\n・Lock the front door and return the key to the key box.\nThank you for your cooperation. We hope to see you again."
      },
      kw: { ja: ["チェックアウト", "ちぇっくあうと", "帰る", "帰り", "退出", "片付け", "しーつ", "シーツ", "リネン", "掃除"], en: ["check out", "checkout", "leave", "before leaving", "linen", "sheets", "clean up"] } },
    { id: "s4", cat: "stay", top: 1,
      q: { ja: "ゴミはどうすればいい？", en: "What should we do with the trash?" },
      a: {
        ja: "ゴミは「可燃ゴミ・カン・ビン・ペットボトル」の4種類に分けてお願いいたします。キッチンにゴミ袋をご用意しています。",
        en: "Please separate the trash into 4 types: burnable, cans, glass bottles and PET bottles. Trash bags are provided in the kitchen."
      },
      kw: { ja: ["ゴミ", "ごみ", "分別", "ゴミ袋", "捨て", "缶", "ペットボトル"], en: ["trash", "garbage", "rubbish", "recycl", "bottle", "can"] } },
    { id: "s5", cat: "stay",
      q: { ja: "タバコは吸える？", en: "Can we smoke?" },
      a: {
        ja: "申し訳ございませんが、敷地内・館内ともに禁煙です。",
        en: "We are sorry, but smoking is not allowed anywhere on the property, inside or outside."
      },
      kw: { ja: ["たばこ", "タバコ", "煙草", "喫煙", "禁煙", "灰皿", "電子たばこ"], en: ["smok", "cigarette", "tobacco", "vape", "ashtray"] } },
    { id: "s6", cat: "stay",
      q: { ja: "夜に騒いでもいい？", en: "Can we make noise at night?" },
      a: {
        ja: "まわりに建物が少なく、大きな音や声は遠くまで届きます。夜遅くに屋外で過ごされるときは、ご近所へのご配慮をお願いいたします。",
        en: "There are few buildings around, so loud sounds and voices travel far. If you are outside late at night, please be considerate of our neighbors."
      },
      kw: { ja: ["騒音", "うるさ", "夜", "大きな声", "音", "近所", "騒い", "花火"], en: ["noise", "loud", "night", "neighbor", "party"] } },
    { id: "s7", cat: "stay",
      q: { ja: "虫やヤモリは出る？", en: "Are there insects or geckos?" },
      a: {
        ja: "木々に囲まれた自然のなかにあるため、ヤモリやクモなどの小さな生き物がおります。チェックイン前に清掃をしておりますが、ヤモリのフンやクモの巣が見つかることがございます。\nヤモリは「家守」とも書き、家を守ってくれる存在といわれています。そっと見守っていただけるとうれしいです。蚊取り線香もご用意しています。",
        en: "Because the house is surrounded by trees and nature, there are small creatures such as geckos and spiders. We clean before every check-in, but you may still find gecko droppings or spider webs.\nIn Japan, geckos are said to protect the house. We would be happy if you could let them be. Mosquito coils are also provided."
      },
      kw: { ja: ["虫", "むし", "やもり", "ヤモリ", "くも", "クモ", "蚊", "か取り", "生き物", "虫除"], en: ["insect", "bug", "gecko", "spider", "mosquito", "lizard"] } },
    { id: "s8", cat: "stay",
      q: { ja: "怪我や体調不良のときは？", en: "What if someone gets hurt or feels unwell?" },
      a: {
        ja: "館内に救急箱がございますので、ご利用ください。\n夜間・休日は、「宮古島市休日夜間救急診療所」を受診できます。\n・場所：平良字下里427-1（宮古病院の建物内）\n・診療科目：内科・小児科・外科\n・月〜土：17:00〜23:00／日曜・休日：13:00〜（受付は22:30まで）\n命に関わる緊急の場合は、119番で救急車を呼んでください。",
        en: "There is a first-aid kit in the house.\nAt night and on holidays, you can visit the Miyakojima City Holiday & Night Emergency Clinic.\n・Address: 427-1 Hirara Shimozato (inside the Miyako Hospital building)\n・Internal medicine, pediatrics, surgery\n・Mon-Sat 17:00-23:00 / Sun & holidays from 13:00 (last admission 22:30)\nIn a life-threatening emergency, call 119 for an ambulance."
      },
      kw: { ja: ["怪我", "けが", "ケガ", "体調", "病院", "救急", "熱が", "発熱", "熱っぽ", "具合", "診療所", "薬", "救急箱"], en: ["hurt", "injur", "sick", "unwell", "hospital", "clinic", "doctor", "emergency", "first aid", "fever"] } },
    { id: "s9", cat: "stay",
      q: { ja: "忘れ物をしたら？", en: "What if we leave something behind?" },
      a: {
        ja: "チェックアウトの前に、お忘れ物がないかご確認ください。\n・食品のお忘れ物は、その日のうちに処分いたします。\n・そのほかのお忘れ物は1か月保管し、その間に現地でお渡しできなかった場合は処分いたします。\n郵送は基本的にお受けしておりませんが、どうしてもの場合は着払いで対応いたします。お電話（{tel}）か[公式LINE]({line})でご連絡ください。",
        en: "Please check that you have not left anything behind before you check out.\n・Food left behind is thrown away the same day.\n・Other items are kept for one month. If they are not picked up at the house during that time, they will be disposed of.\nAs a rule we do not mail items, but if it is really necessary we can send them by cash on delivery (you pay the shipping cost). Please call us at 0980-79-9233 or contact us on [LINE]({line})."
      },
      kw: { ja: ["忘れ物", "わすれもの", "落とし物", "置き忘れ", "郵送", "送って"], en: ["left behind", "forgot", "forgotten", "lost item", "lost and found", "mail"] } },
    { id: "s10", cat: "stay",
      q: { ja: "物を壊してしまったら？", en: "What if we break something?" },
      a: {
        ja: "備品などを壊してしまった場合は、お電話（{tel}）か[公式LINE]({line})で、必ずご連絡をお願いいたします。清掃のときに破損が見つかった場合は、こちらからご連絡することがございます。",
        en: "If you break something, please be sure to contact us by phone at 0980-79-9233 or on [LINE]({line}). If we find damage when cleaning, we may contact you."
      },
      kw: { ja: ["壊し", "壊れ", "こわし", "割って", "割れ", "破損", "故障", "汚し"], en: ["broke", "broken", "damage", "break"] } },
    { id: "s11", cat: "stay",
      q: { ja: "台風のときは？", en: "What should we do during a typhoon?" },
      a: {
        ja: "台風などの自然災害のときは、不要不急の外出はお控えください。\n飛行機や船が欠航した場合などの延泊や、滞在期間の短縮には、できるかぎり柔軟に対応いたします。お電話（{tel}）か[公式LINE]({line})でご相談ください。",
        en: "During a typhoon or other natural disaster, please avoid going out unless necessary.\nIf flights or ferries are cancelled, we will do our best to be flexible about extending or shortening your stay. Please call us at 0980-79-9233 or contact us on [LINE]({line})."
      },
      kw: { ja: ["台風", "たいふう", "災害", "地震", "嵐", "欠航", "延泊", "大雨"], en: ["typhoon", "storm", "disaster", "earthquake", "extend", "cancelled flight"] } },
    /* --- お部屋・設備 --- */
    { id: "r1", cat: "room", top: 1,
      q: { ja: "どんなお部屋？寝具は？", en: "What is the house like? What about bedding?" },
      a: {
        ja: "一棟まるごと貸切の宿です（最大5名様）。\n広々としたワンルームのようなリビング・寝室で、ソファ2台と布団5組をご用意しています。リビングの中央には、はしごで上がれる木組みのやぐらがございます。\nエアコン・扇風機・テレビもございます。写真は[館内・設備のページ]({rooms})でご覧いただけます。",
        en: "You will have the whole house to yourselves (up to 5 people).\nThe living room and bedroom is one spacious, open room with 2 sofas and 5 futon sets. In the middle of the room there is a wooden loft you can climb with a ladder.\nThere is also an air conditioner, an electric fan and a TV. See photos on the [Rooms & Facilities page (Japanese)]({rooms})."
      },
      kw: { ja: ["部屋", "へや", "寝室", "リビング", "布団", "ふとん", "ベッド", "寝具", "やぐら", "ソファ", "エアコン", "テレビ", "間取り"], en: ["room", "bed", "futon", "bedding", "sofa", "living", "layout", "air condition", "tv"] } },
    { id: "r2", cat: "room", top: 1,
      q: { ja: "キッチンで料理できる？", en: "Can we cook in the kitchen?" },
      a: {
        ja: "はい、調理器具や食器がそろったキッチンをお使いいただけます。\n・冷蔵庫、電子レンジ、炊飯器、電気ケトル\n・電磁調理器、カセットコンロ（カセットボンベつき）\n・鍋、フライパン、調理器具、食器、カトラリー\n・砂糖、塩、料理酒、みりん、醤油、サラダ油\n・キッチンペーパー、布巾、スポンジ、ゴミ袋",
        en: "Yes, there is a fully equipped kitchen.\n・Refrigerator, microwave, rice cooker, electric kettle\n・Induction cooktop, portable gas stove (with gas canisters)\n・Pots, frying pans, cooking utensils, tableware and cutlery\n・Sugar, salt, cooking sake, mirin, soy sauce and salad oil\n・Paper towels, dish cloths, sponges and trash bags"
      },
      kw: { ja: ["キッチン", "きっちん", "料理", "自炊", "調理", "冷蔵庫", "電子レンジ", "炊飯器", "調味料", "鍋", "食器", "コンロ"], en: ["kitchen", "cook", "fridge", "refrigerator", "microwave", "rice cooker", "stove", "pan", "seasoning"] } },
    { id: "r3", cat: "room", top: 1,
      q: { ja: "お風呂やアメニティはある？", en: "Is there a bath? What toiletries are provided?" },
      a: {
        ja: "はい、足を伸ばせる浴槽つきのバスルームがございます。洗面所とトイレ（温水洗浄便座つき）は、それぞれ独立しています。\nシャンプー、コンディショナー、ボディソープ、洗顔料、ハンドソープ、歯ブラシ、歯磨き粉、フェイスタオル、バスタオルをご用意しています。",
        en: "Yes, there is a bathroom with a bathtub big enough to stretch your legs. The washroom and the toilet (with a bidet seat) are separate.\nWe provide shampoo, conditioner, body soap, face wash, hand soap, toothbrushes, toothpaste, face towels and bath towels."
      },
      kw: { ja: ["風呂", "ふろ", "浴槽", "湯船", "シャワー", "アメニティ", "シャンプー", "タオル", "歯ブラシ", "ドライヤー", "トイレ", "持ち物"], en: ["bath", "shower", "toiletr", "amenit", "shampoo", "towel", "toothbrush", "toilet", "what to bring"] } },
    { id: "r4", cat: "room", top: 1,
      q: { ja: "洗濯機・乾燥機はある？", en: "Is there a washing machine or dryer?" },
      a: {
        ja: "はい、洗濯機と乾燥機を無料でお使いいただけます。洗濯洗剤は備え付けです（柔軟剤はございません）。洗濯物干しもございます。",
        en: "Yes, both the washing machine and dryer are free to use. Laundry detergent is provided (fabric softener is not). There is also a drying rack."
      },
      kw: { ja: ["洗濯", "せんたく", "乾燥機", "洗剤", "柔軟剤", "コインランドリー"], en: ["wash", "laundry", "dryer", "detergent", "softener"] } },
    { id: "r5", cat: "room", top: 1,
      q: { ja: "子ども連れでも過ごしやすい？", en: "Is the house suitable for children?" },
      a: {
        ja: "お子様連れの方にも過ごしやすいよう、おもちゃ、子ども用の食器、ジョイントマットをご用意しています。\nお庭にはツリーパークとブランコがございます。お子様が遊ぶときは、保護者の方の目の届く場所でお願いいたします。\nなお、屋上やバルコニーでの事故・落下物については責任を負いかねますので、ご注意ください。",
        en: "To help families with children enjoy their stay, we provide toys, children's tableware and foam play mats.\nThe garden has a tree park and a swing. Please keep an eye on children while they play.\nPlease note that we cannot take responsibility for accidents or falling objects on the rooftop or balcony."
      },
      kw: { ja: ["子ども", "こども", "子供", "子連れ", "赤ちゃん", "幼児", "おもちゃ", "ブランコ", "ツリーパーク", "家族", "キッズ", "ベビー"], en: ["child", "kid", "baby", "toddler", "family", "toy", "swing", "tree park"] } },
    { id: "r6", cat: "room", top: 1,
      q: { ja: "BBQはできる？", en: "Can we have a barbecue?" },
      a: {
        ja: "はい、ウッドデッキやお庭でお楽しみいただけます。BBQセット（コンロ・網・トング・炭）は有料でお貸ししていますので、ご利用の際は事前にお問い合わせください。\n火の取り扱いにご注意いただき、炭の処分と後片付けまでお願いいたします。",
        en: "Yes, you can enjoy a barbecue on the wooden deck or in the garden. We rent a BBQ set (grill, grate, tongs and charcoal) for a fee, so please contact us in advance.\nPlease be careful with fire, and dispose of the charcoal and clean up afterwards."
      },
      kw: { ja: ["BBQ", "バーベキュー", "ばーべきゅー", "焼肉", "炭", "コンロ", "グリル"], en: ["bbq", "barbecue", "grill", "charcoal"] } },
    { id: "r7", cat: "room",
      q: { ja: "屋上や庭は使える？", en: "Can we use the rooftop and garden?" },
      a: {
        ja: "はい、屋上やツリーパーク、ウッドデッキなど、敷地内は自由にお使いいただけます。\n屋上は、まわりに明かりが少ないため、晴れた夜にはたくさんの星が見えます。ドアを開けるときは強風にご注意ください。",
        en: "Yes, you are free to use the whole property, including the rooftop, tree park and wooden deck.\nThere are few lights around, so on clear nights you can see many stars from the rooftop. Please be careful of strong winds when opening the door."
      },
      kw: { ja: ["屋上", "おくじょう", "星", "星空", "庭", "にわ", "ウッドデッキ", "デッキ", "バルコニー", "外"], en: ["rooftop", "roof", "star", "garden", "yard", "deck", "balcony", "outside"] } },
    { id: "r8", cat: "room",
      q: { ja: "ほかにどんな備品がある？", en: "What other items are available?" },
      a: {
        ja: "救急箱、清掃用品、ヨガマット、ブルーシート、蚊取り線香、チャッカマン、ティッシュペーパーなどをご用意しています。\n海遊びに使えるグッズもございますので、現地で直接ご確認ください。",
        en: "We have a first-aid kit, cleaning supplies, yoga mats, a picnic tarp, mosquito coils, a lighter, tissues and more.\nThere are also some items you can use at the beach, so please check them at the house."
      },
      kw: { ja: ["備品", "ほかに", "他に", "ヨガマット", "ブルーシート", "海遊び", "シュノーケル", "浮き輪", "マリン", "救急箱"], en: ["other items", "supplies", "yoga", "tarp", "beach", "snorkel", "float", "equipment"] } },
    { id: "r9", cat: "room", top: 1,
      q: { ja: "Wi-Fiはある？", en: "Is there Wi-Fi?" },
      a: {
        ja: "はい、無料のWi-Fiをご利用いただけます。\nパスワードは、館内でご案内しております。わからない場合は、[公式LINE]({line})かお電話（{tel}）でお気軽にお問い合わせください。",
        en: "Yes, free Wi-Fi is available.\nThe password is shown inside the villa. If you cannot find it, please contact us on [LINE]({line}) or call us at 0980-79-9233 (from outside Japan: +81-980-79-9233)."
      },
      kw: { ja: ["wifi", "Wi-Fi", "わいふぁい", "ワイファイ", "ネット", "インターネット", "回線", "パスワード"], en: ["wifi", "wi-fi", "internet", "password", "wireless"] } },
    /* --- アクセス・駐車場 --- */
    { id: "a1", cat: "acc", top: 1,
      q: { ja: "場所・行き方は？", en: "Where is the house and how do I get there?" },
      a: {
        ja: "住所：沖縄県宮古島市下地川満802-7\n「ツンフグ牧場」の向かいです。カーナビでは「ツンフグ牧場」で検索すると見つけやすくなります。\n・宮古空港から車で約8分\n・下地島空港から車で約32分\n・繁華街（西里通り）から車で約15分\n[Googleマップで見る](https://www.google.com/maps/search/?api=1&query=%E6%B2%96%E7%B8%84%E7%9C%8C%E5%AE%AE%E5%8F%A4%E5%B3%B6%E5%B8%82%E4%B8%8B%E5%9C%B0%E5%B7%9D%E6%BA%80802-7)",
        en: "Address: 802-7 Shimoji Kawamitsu, Miyakojima City, Okinawa\nThe house is across the road from \"Tsunfugu Farm\". Searching for \"ツンフグ牧場\" (Tsunfugu Farm) in your car navigation makes it easy to find.\n・About 8 minutes by car from Miyako Airport\n・About 32 minutes by car from Shimojishima Airport\n・About 15 minutes by car from the downtown area (Nishizato Street)\n[Open in Google Maps](https://www.google.com/maps/search/?api=1&query=%E6%B2%96%E7%B8%84%E7%9C%8C%E5%AE%AE%E5%8F%A4%E5%B3%B6%E5%B8%82%E4%B8%8B%E5%9C%B0%E5%B7%9D%E6%BA%80802-7)"
      },
      kw: { ja: ["場所", "住所", "アクセス", "行き方", "どこ", "地図", "空港", "何分", "ナビ", "ツンフグ", "下地", "川満", "西里"], en: ["where", "address", "access", "location", "map", "airport", "get there", "directions", "navigation"] } },
    { id: "a2", cat: "acc", top: 1,
      q: { ja: "駐車場はある？", en: "Is there parking?" },
      a: {
        ja: "はい、宿の前に無料の駐車スペースがございます。",
        en: "Yes, there is free parking in front of the house."
      },
      kw: { ja: ["駐車", "ちゅうしゃ", "車", "くるま", "パーキング", "レンタカー"], en: ["park", "car", "rental car"] } },
    { id: "a3", cat: "acc",
      q: { ja: "空港への送迎はある？", en: "Do you offer airport pickup?" },
      a: {
        ja: "申し訳ございませんが、空港への送迎は行っておりません。\n宮古空港からは車で約8分です。レンタカーかタクシーのご利用をおすすめいたします（無料の駐車場がございます）。",
        en: "We are sorry, but we do not offer airport pickup or drop-off.\nMiyako Airport is about 8 minutes away by car. We recommend a rental car or a taxi (free parking is available)."
      },
      kw: { ja: ["送迎", "そうげい", "迎え", "むかえ", "送り", "タクシー", "たくしー", "バス"], en: ["pickup", "pick up", "pick-up", "shuttle", "transfer", "taxi", "bus"] } },
    { id: "a4", cat: "acc", top: 1,
      q: { ja: "近くにスーパーやコンビニはある？", en: "Are there supermarkets or convenience stores nearby?" },
      a: {
        ja: "はい、車で数分のところにございます。\n・[ファミリーマート宮古上地店](https://www.google.com/maps/search/?api=1&query=%E3%83%95%E3%82%A1%E3%83%9F%E3%83%AA%E3%83%BC%E3%83%9E%E3%83%BC%E3%83%88+%E5%AE%AE%E5%8F%A4%E4%B8%8A%E5%9C%B0%E5%BA%97)：一番近いコンビニです（24時間営業）。\n・[Aコープ下地店](https://www.google.com/maps/search/?api=1&query=A%E3%82%B3%E3%83%BC%E3%83%97+%E4%B8%8B%E5%9C%B0%E5%BA%97)：近くのスーパーです。島の野菜やお弁当もございます（日曜定休）。\n品ぞろえの多い大型スーパーは、平良の市街地方面（車で10〜15分ほど）にございます。\n・[マックスバリュ宮古南店](https://www.google.com/maps/search/?api=1&query=%E3%83%9E%E3%83%83%E3%82%AF%E3%82%B9%E3%83%90%E3%83%AA%E3%83%A5+%E5%AE%AE%E5%8F%A4%E5%8D%97%E5%BA%97)（24時間営業）\n・[サンエー宮古島シティ](https://www.google.com/maps/search/?api=1&query=%E3%82%B5%E3%83%B3%E3%82%A8%E3%83%BC%E5%AE%AE%E5%8F%A4%E5%B3%B6%E3%82%B7%E3%83%86%E3%82%A3)\n※営業時間は変わることがございますので、お出かけ前にご確認ください。",
        en: "Yes, there are a few stores within a few minutes by car.\n・[FamilyMart Miyako Uechi](https://www.google.com/maps/search/?api=1&query=FamilyMart+Miyako+Uechi): the nearest convenience store (open 24 hours).\n・[A Coop Shimoji](https://www.google.com/maps/search/?api=1&query=A+Coop+Shimoji+Miyakojima): a nearby supermarket with local vegetables and bento boxes (closed on Sundays).\nFor a wider selection, there are large supermarkets toward central Hirara (about 10 to 15 minutes by car).\n・[MaxValu Miyako Minami](https://www.google.com/maps/search/?api=1&query=MaxValu+Miyako+Minami) (open 24 hours)\n・[San-A Miyakojima City](https://www.google.com/maps/search/?api=1&query=San-A+Miyakojima+City)\n*Opening hours may change, so please check before you go."
      },
      kw: { ja: ["スーパー", "すーぱー", "コンビニ", "こんびに", "買い物", "かいもの", "買い出し", "ファミマ", "ファミリーマート", "マックスバリュ", "サンエー", "コープ", "食材", "お弁当", "弁当", "ATM", "お酒"], en: ["supermarket", "grocer", "convenience", "store", "shop", "shopping", "familymart", "food", "atm", "buy"] } },
    /* --- 周辺・おすすめ --- */
    { id: "o1", cat: "osusume", top: 1,
      q: { ja: "近くに牧場がある？", en: "Is there a farm nearby?" },
      a: {
        ja: "はい、道を渡った向かいに、ヤギや牛、にわとりに会える「ツンフグ牧場」がございます。歩いてすぐなので、朝のお散歩にもぴったりです。\n営業時間などは、[ツンフグ牧場のInstagram](https://www.instagram.com/tsunfugu_farm)でご確認ください。",
        en: "Yes. Across the road there is \"Tsunfugu Farm\", where you can meet goats, cows and chickens. It is just a short walk, perfect for a morning stroll.\nPlease check the [farm Instagram](https://www.instagram.com/tsunfugu_farm) for opening hours."
      },
      kw: { ja: ["牧場", "ぼくじょう", "ヤギ", "やぎ", "牛", "動物", "ツンフグ", "散歩"], en: ["farm", "goat", "cow", "animal", "walk", "tsunfugu"] } },
    { id: "o2", cat: "osusume", top: 1,
      q: { ja: "おすすめのマリンショップは？", en: "Where can I book marine activities?" },
      a: {
        ja: "シュノーケリングやダイビングなどのお店をお探しの場合は、[宮古島美ら海連絡協議会の加盟ショップ一覧](https://m-chura.com/shops/)をご参考ください。海の環境保護と安全管理のガイドラインを守るお店が掲載されています。\nなお、加盟ショップでは「美ら海協力金」（1日500円）へのご協力が呼びかけられています。",
        en: "If you are looking for snorkeling, diving or other marine activities, please see the [member shop list of the Miyakojima Marine Council (Japanese)](https://m-chura.com/shops/). The listed shops follow guidelines for marine environmental protection and safety management.\nPlease note that member shops ask visitors to contribute to the \"Churaumi\" marine conservation fund (500 yen per day)."
      },
      kw: { ja: ["まりん", "マリン", "しゅのーけ", "シュノーケル", "だいびんぐ", "ダイビング", "ツアー", "アクティビティ", "体験", "ショップ", "美ら海"], en: ["marine", "snorkel", "diving", "dive", "tour", "activit", "boat"] } },
    { id: "o3", cat: "osusume", top: 1,
      q: { ja: "ブログやInstagramはある？", en: "Do you have a blog or Instagram?" },
      a: {
        ja: "はい、[ブログ](https://villa-new-asahi.com/blog)では宿のことや過ごし方をご紹介しています。\n最新の様子は[Instagram]({insta})でも発信しています。",
        en: "Yes. Our [blog (Japanese)](https://villa-new-asahi.com/blog) introduces the house and ideas for your stay.\nYou can also follow us on [Instagram]({insta})."
      },
      kw: { ja: ["ブログ", "記事", "インスタ", "Instagram", "写真", "SNS"], en: ["blog", "instagram", "photo", "sns"] } }
  ];
  /* ===== 文字の正規化 ===== */
  function normJa(s) {
    s = (s || '').normalize('NFKC').toLowerCase();
    s = s.replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); });
    return s.replace(/[\s\-ー・、。,.!?！？「」『』()（）]/g, '');
  }
  function normEn(s) {
    s = (s || '').normalize('NFKC').toLowerCase().replace(/[^a-z0-9\-]+/g, ' ');
    return ' ' + s.replace(/\s+/g, ' ').trim() + ' ';
  }
  function bigrams(s) {
    var r = {};
    for (var i = 0; i < s.length - 1; i++) r[s.substr(i, 2)] = 1;
    return r;
  }
  var idx = {};
  function index(lang) {
    if (idx[lang]) return idx[lang];
    var en = lang === 'en';
    idx[lang] = QA.map(function (x) {
      var kws = (x.kw[lang] || []).map(function (k) { return en ? normEn(k).trim() + (/ $/.test(k) ? ' ' : '') : normJa(k); })
        .filter(function (k) { return k.length >= 2; });
      return { x: x, kw: kws, nq: en ? normEn(x.q[lang]) : normJa(x.q[lang]) };
    });
    return idx[lang];
  }
  function search(text, lang) {
    var en = lang === 'en';
    var t = en ? normEn(text) : normJa(text);
    if (!t.trim()) return [];
    var tb = bigrams(t);
    var res = index(lang).map(function (o) {
      var sc = 0;
      o.kw.forEach(function (k) {
        var hit = en ? t.indexOf(' ' + k) >= 0 : t.indexOf(k) >= 0;
        if (hit) sc += 2 + Math.min(k.length, 4);
      });
      var qb = bigrams(o.nq), h = 0, n = 0;
      for (var b in qb) { n++; if (tb[b]) h++; }
      if (n) sc += (h / n) * (en ? 4 : 6);
      return { x: o.x, s: sc };
    }).filter(function (r) { return r.s >= 3; });
    res.sort(function (a, b) { return b.s - a.s; });
    return res.slice(0, 3);
  }

  /* ===== 状態 ===== */
  var MODE = (function () {
    var m = (document.currentScript && document.currentScript.getAttribute('data-mode')) || '';
    if (!m) { try { m = new URLSearchParams(location.search).get('mode') || ''; } catch (e) {} }
    return m === 'tablet' ? 'tablet' : 'site';
  })();
  var TAB = MODE === 'tablet';
  var IDLE_MS = 120000; /* タブレット：操作がないと最初の画面に戻るまでの時間 */

  function readyLang(id) { return LANGS.some(function (l) { return l.id === id && l.ready; }); }
  function detectLang() {
    try { var saved = localStorage.getItem('newasahiChatLang'); if (saved && readyLang(saved)) return saved; } catch (e) {}
    var nav = ((navigator.languages && navigator.languages[0]) || navigator.language || 'ja').toLowerCase();
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('zh') === 0 && readyLang('zh')) return 'zh';
    if (nav.indexOf('ko') === 0 && readyLang('ko')) return 'ko';
    return 'en';
  }
  var L = TAB ? 'ja' : detectLang();
  function U(key) { return (UI[L] && UI[L][key] !== undefined) ? UI[L][key] : UI.en[key]; }
  function fill(s) {
    return String(s).replace(/\{(\w+)\}/g, function (m, k) { return CONF[k] !== undefined ? CONF[k] : m; });
  }

  /* ===== 画面 ===== */
  var host = document.createElement('div');
  host.id = 'newasahi-chatbot';
  document.body.appendChild(host);
  var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
  var T = CONF.yellow, B = CONF.navy, G = CONF.gold;

  var css = '' +
    ':host{all:initial}' +
    '*{box-sizing:border-box;font-family:"Hiragino Maru Gothic ProN","Hiragino Sans","Noto Sans JP","Noto Sans TC","Noto Sans KR","Yu Gothic",Meiryo,sans-serif;letter-spacing:.02em}' +
    'button{font:inherit}' +
    /* 右下の「チャットで相談」ボタン */
    '.btn{position:fixed;right:20px;bottom:var(--sc-bottom,24px);transition:bottom .25s;z-index:2147483000;display:flex;align-items:center;gap:10px;height:66px;padding:0 22px 0 8px;border:0;border-radius:64px;background:' + T + ';color:' + B + ';cursor:pointer;box-shadow:0 6px 18px rgba(27,29,54,.25),inset 0 0 0 1.5px ' + G + ';transition:transform .2s}' +
    '.btn::after{content:"";position:absolute;right:34px;bottom:-11px;border-style:solid;border-width:12px 0 0 14px;border-color:' + T + ' transparent transparent transparent}' +
    '.btn:hover{transform:translateY(-2px)}' +
    '.btn .av{width:52px;height:52px;border:3px solid #fff}' +
    '.bt small{color:#235a77}' +
    '.bt{display:flex;flex-direction:column;align-items:flex-start;line-height:1.25}' +
    '.bt b{font-size:17px;font-weight:700}' +
    '.bt small{font-size:11.5px;font-weight:400;letter-spacing:.03em;margin-top:2px;display:flex;align-items:center;gap:4px}' +
    '.gl{width:13px;height:13px;flex:none}.cv{width:12px;height:12px;flex:none}' +
    '.btn.hide{display:none}' +
    'button:focus-visible{outline:3px solid ' + B + ';outline-offset:2px}' +
    /* ウィンドウ */
    '.win{position:fixed;right:20px;bottom:24px;z-index:2147483001;width:370px;height:min(620px,calc(100vh - 48px));background:#f6fbfd;border-radius:16px;box-shadow:0 12px 40px rgba(27,29,54,.28);display:none;flex-direction:column;overflow:hidden}' +
    '.win.open{display:flex}' +
    '.hd{background:' + T + ';color:' + B + ';border-bottom:1px solid #a9d3e8;padding:12px 14px;display:flex;align-items:center;gap:10px}' +
    '.hd .tt{font-size:16px;flex:1;font-weight:700;line-height:1.3;min-width:0}' +
    '.hd .tt span,.hd small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.hd small{font-size:11.5px;font-weight:400;opacity:.95}' +
    '.hd .av{width:42px;height:42px}' +
    '.ib{background:rgba(255,255,255,.75);border:1px solid #9ccbe3;color:' + B + ';border-radius:64px;padding:0 10px;height:34px;font-size:12.5px;font-weight:700;cursor:pointer;white-space:nowrap;display:flex;align-items:center;gap:4px;flex:none}' +
    '.ib .gl{width:15px;height:15px}' +
    '.ib:hover{background:#fff}' +
    '.ib:focus-visible,.x:focus-visible{outline:3px solid ' + B + ';outline-offset:1px}' +
    '.x{background:none;border:0;color:' + B + ';font-size:26px;line-height:1;cursor:pointer;width:40px;height:40px;margin:-8px -6px -8px 0}' +
    '.log{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:10px}' +
    '.av{flex:none;width:38px;height:38px;border-radius:50%;overflow:hidden;background:' + T + ';color:' + B + ';display:flex;align-items:center;justify-content:center;font-weight:700;border:2px solid #fff;box-shadow:0 1px 3px rgba(27,29,54,.18)}' +
    '.av img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.av.hide{visibility:hidden;height:0}' +
    '.row{display:flex;gap:8px;align-items:flex-start;align-self:flex-start;max-width:92%}' +
    '.nm{font-size:11.5px;color:#536a76;margin:0 0 2px 2px}' +
    '.m{padding:10px 13px;border-radius:8px;font-size:14.5px;line-height:1.7;white-space:pre-wrap;word-break:break-word;color:' + CONF.ink + '}' +
    '.bot{background:#fff;border:1px solid #d3e9f3;border-top-left-radius:2px}' +
    '.me{background:' + T + ';color:' + B + ';border:1px solid #a9d3e8;align-self:flex-end;max-width:86%;border-top-right-radius:2px}' +
    '.bot a{color:#2c6d8f;font-weight:700}' +
    '.chips{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;margin-left:46px;max-width:calc(96% - 46px)}' +
    '.chip{border:1.5px solid ' + G + ';background:#fff;color:' + B + ';border-radius:64px;padding:8px 14px;font-size:13.5px;cursor:pointer;text-align:left;min-height:38px}' +
    '.chip:not(:disabled):hover{background:' + T + ';color:' + B + '}' +
    '.chip.sub{border-color:#bcd6e3;color:#4a5f6b}' +
    '.chip:disabled{opacity:.45;cursor:default}' +
    '.typing{display:flex;gap:5px;align-items:center;padding:14px 16px}' +
    '.typing i{width:7px;height:7px;border-radius:50%;background:' + G + ';opacity:.35;display:block}' +
    '@media(prefers-reduced-motion:no-preference){.typing i{animation:dot 1s infinite}.typing i:nth-child(2){animation-delay:.15s}.typing i:nth-child(3){animation-delay:.3s}.m,.chips{animation:fi .25s ease}}' +
    '@keyframes dot{0%,60%,100%{opacity:.35;transform:none}30%{opacity:1;transform:translateY(-3px)}}' +
    '@keyframes fi{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}' +
    '.ft{display:flex;gap:8px;padding:10px;background:#fff;border-top:1px solid #d3e9f3}' +
    '.nt{margin:0;padding:0 12px 9px;background:#fff;font-size:11px;line-height:1.5;color:#7d8a91}.nt:empty{display:none}.tab .nt{font-size:13px;padding:0 max(24px,calc((100% - 860px)/2)) 12px}' +
    '.in{flex:1;border:1.5px solid #c7dde8;border-radius:8px;padding:10px 12px;font-size:16px;outline:none;min-width:0;color:' + CONF.ink + '}' +
    '.in:focus{border-color:' + G + '}' +
    '.send{border:1.5px solid ' + G + ';background:' + T + ';color:' + B + ';border-radius:64px;padding:0 18px;font-size:14px;font-weight:700;cursor:pointer;min-height:44px}' +
    /* 言語選択画面 */
    '.lang{position:absolute;inset:0;background:#f6fbfd;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;z-index:2}' +
    '.lang.show{display:flex}' +
    '.lang .av{width:96px;height:96px;border-width:4px}' +
    '.lang h2{margin:4px 0 0;font-size:24px;color:' + B + ';line-height:1.3}' +
    '.lang p{margin:0 0 6px;color:#4a5f6b;font-size:14px;line-height:1.6}' +
    '.lgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:420px}' +
    '.lb{border:2px solid ' + G + ';background:#fff;color:' + B + ';border-radius:14px;padding:14px 10px;font-size:17px;font-weight:700;cursor:pointer;min-height:64px}' +
    '.lb:not(:disabled):hover,.lb.cur{background:' + T + ';color:' + B + '}' +
    '.lb small{display:block;font-size:11.5px;font-weight:400;margin-top:2px}' +
    '.lb:disabled{border-color:#c7dde8;color:#8aa2ae;cursor:default}' +
    '.lx{position:absolute;top:10px;right:10px;background:none;border:0;font-size:26px;color:#4a5f6b;cursor:pointer;width:44px;height:44px}' +
    '.win{position:fixed}' +
    '.body{position:relative;flex:1;display:flex;flex-direction:column;min-height:0}' +
    '@media(max-width:520px){.win{right:0;bottom:0;width:100%;height:100%;border-radius:0}.btn{right:12px;bottom:var(--sc-bottom-sp,16px);height:58px;padding:0 16px 0 6px}.btn .av{width:46px;height:46px}.bt b{font-size:15px}.bt small{font-size:11px}}' +
    /* タブレット用（全画面・大きい文字） */
    '.tab .win{inset:0;width:100%;height:100%;border-radius:0;box-shadow:none}' +
    '.tab .hd{padding:16px 24px}' +
    '.tab .hd .tt{font-size:21px}.tab .hd small{font-size:13.5px}.tab .hd .av{width:52px;height:52px}' +
    '.tab .ib{height:42px;font-size:15px;padding:0 16px}' +
    '.tab .log{padding:22px max(24px,calc((100% - 860px)/2));gap:14px}' +
    '.tab .m{font-size:18px;padding:14px 18px}.tab .nm{font-size:13.5px}' +
    '.tab .av{width:48px;height:48px}' +
    '.tab .chips{margin-left:58px;gap:10px}' +
    '.tab .chip{font-size:17px;padding:12px 20px;min-height:52px}' +
    '.tab .ft{padding:14px max(24px,calc((100% - 860px)/2))}' +
    '.tab .in{font-size:18px;padding:14px 16px}.tab .send{font-size:17px;padding:0 26px;min-height:54px}' +
    '.tab .lang .av{width:130px;height:130px}.tab .lang h2{font-size:32px}.tab .lang p{font-size:17px}' +
    '.tab .lgrid{max-width:560px;gap:14px}.tab .lb{font-size:22px;min-height:84px}' +
    /* タブレット用の画面をスマホで開いたとき：見出しの名前が隠れないよう、ボタンを小さくして言語ボタンは地球儀だけにする */
    '@media(max-width:600px){.tab .hd{padding:10px 12px;gap:8px}.tab .hd .tt{font-size:16px}.tab .hd small{font-size:11.5px}.tab .hd .av{width:40px;height:40px}.tab .ib{height:36px;font-size:13px;padding:0 10px}.tab .lbtn span{display:none}.tab .lbtn .gl{width:18px;height:18px}.tab .log{padding:14px 12px;gap:10px}.tab .m{font-size:15.5px;padding:10px 13px}.tab .av{width:38px;height:38px}.tab .chips{margin-left:46px;gap:6px}.tab .chip{font-size:14.5px;padding:9px 14px;min-height:42px}.tab .ft{padding:10px}.tab .in{font-size:16px;padding:10px 12px}.tab .send{font-size:14px;padding:0 18px;min-height:44px}.tab .lang .av{width:96px;height:96px}.tab .lang h2{font-size:24px}.tab .lang p{font-size:14px}.tab .lb{font-size:17px;min-height:64px}}' +
    /* サイト版をとても狭い画面で開いたとき */
    '@media(max-width:360px){.lbtn span{display:none}}';

  var GLOBE = '<svg class="gl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>';
  var CHEV = '<svg class="cv" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

  function avHtml() {
    var safe = String(CONF.avatar).replace(/["<>]/g, '');
    return '<span class="av">' + (safe ? '<img src="' + safe + '" alt="">' : 'ち') + '</span>';
  }

  root.innerHTML = '<style>' + css + '</style><div class="wrap' + (TAB ? ' tab' : '') + '">' +
    (TAB ? '' : '<button class="btn" type="button">' + avHtml() + '<span class="bt"><b class="bl"></b><small class="bs"></small></span></button>') +
    '<div class="win" role="dialog">' +
    '<div class="hd">' + avHtml() + '<div class="tt"><span class="t1"></span><small class="t2"></small></div>' +
    '<button class="ib lbtn" type="button"></button>' +
    (TAB ? '<button class="ib hbtn" type="button"></button>' : '<button class="x" type="button">×</button>') +
    '</div>' +
    '<div class="body"><div class="log" aria-live="polite"></div>' +
    '<form class="ft"><input class="in" type="text"><button class="send" type="submit"></button></form><p class="nt"></p>' +
    '<div class="lang">' + (TAB ? '' : '<button class="lx" type="button">×</button>') + avHtml() +
    '<h2 class="lh"></h2><p class="lp"></p><div class="lgrid"></div></div></div>' +
    '</div></div>';

  var $ = function (s) { return root.querySelector(s); };
  var wrap = $('.wrap'), win = $('.win'), log = $('.log'), inp = $('.in'), btn = $('.btn'), langEl = $('.lang');
  var started = false, lastWho = '', gen = 0;

  function applyText() {
    if (btn) {
      /* 今の言語以外で使える言語を、その言語の文字で並べる（例：日本語の画面なら「English OK」） */
      var others = LANGS.filter(function (l) { return l.ready && l.id !== L; }).map(function (l) { return l.label; });
      var hint = others.length === 1 ? others[0] + ' OK' : others.join('・');
      btn.setAttribute('aria-label', U('launcher') + ' (' + hint + ')');
      $('.bl').textContent = U('launcher');
      $('.bs').innerHTML = GLOBE + '<span></span>';
      $('.bs span').textContent = hint;
    }
    win.setAttribute('aria-label', U('title'));
    $('.t1').textContent = U('title');
    $('.t2').textContent = U('sub');
    var cur = LANGS.filter(function (l) { return l.id === L; })[0];
    $('.lbtn').innerHTML = GLOBE + '<span></span>' + CHEV;
    $('.lbtn span').textContent = cur ? cur.label : U('lang');
    $('.lbtn').setAttribute('aria-label', U('lang') + ': ' + (cur ? cur.label : ''));
    if (TAB) $('.hbtn').textContent = U('home'); else $('.x').setAttribute('aria-label', U('close'));
    inp.placeholder = U('placeholder');
    $('.nt').textContent = U('logNote') || '';
    inp.setAttribute('aria-label', U('placeholder'));
    $('.send').textContent = U('send');
    var ready = LANGS.filter(function (l) { return l.ready; });
    $('.lh').textContent = TAB ? ready.map(function (l) { return l.welcome; }).join(' / ') : U('welcome');
    $('.lp').textContent = TAB ? ready.map(function (l) { return l.choose; }).join('\n') : U('chooseLang');
    $('.lp').style.whiteSpace = 'pre-line';
    var grid = $('.lgrid');
    grid.innerHTML = '';
    ready.forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'lb' + (l.id === L && !TAB ? ' cur' : '');
      b.textContent = l.label;
      b.onclick = function () { setLang(l.id); };
      grid.appendChild(b);
    });
  }

  function showLang(on) {
    langEl.classList.toggle('show', on);
    if (TAB) root.querySelectorAll('.hd .ib').forEach(function (b) { b.style.visibility = on ? 'hidden' : ''; });
  }

  function setLang(id) {
    track('lang', (LANGS.filter(function (l) { return l.id === id; })[0] || {}).label || id);
    L = id;
    if (!TAB) { try { localStorage.setItem('newasahiChatLang', id); } catch (e) {} }
    applyText();
    showLang(false);
    restart();
  }

  function restart() {
    gen++;
    queue = Promise.resolve();
    log.innerHTML = '';
    lastWho = '';
    home();
  }

  function scroll() {
    try { log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' }); } catch (e) { log.scrollTop = log.scrollHeight; }
  }

  /* 表示の順番待ち：ボットの発言は「入力中…」を挟んで1つずつ出す */
  var queue = Promise.resolve();
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function later(fn) {
    var g = gen;
    queue = queue.then(function () { if (g === gen) return fn(); }).catch(function () {});
  }

  function renderText(el, text) {
    text = fill(text);
    var re = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, last = 0, m;
    while ((m = re.exec(text))) {
      el.appendChild(document.createTextNode(text.slice(last, m.index)));
      var a = document.createElement('a');
      a.href = m[2]; a.target = '_blank'; a.rel = 'noopener'; a.textContent = m[1];
      el.appendChild(a);
      last = re.lastIndex;
    }
    el.appendChild(document.createTextNode(text.slice(last)));
  }

  function botRow(withName) {
    var el = document.createElement('div');
    el.className = 'row';
    var first = lastWho !== 'bot';
    var tmp = document.createElement('span');
    tmp.innerHTML = avHtml();
    var av = tmp.firstChild;
    if (!first) av.className += ' hide';
    el.appendChild(av);
    var col = document.createElement('div');
    if (first && withName) {
      var nm = document.createElement('div');
      nm.className = 'nm';
      nm.textContent = U('name');
      col.appendChild(nm);
    }
    el.appendChild(col);
    return { el: el, col: col };
  }

  function render(text, who) {
    if (who === 'me') log.querySelectorAll('.chip').forEach(function (x) { x.disabled = true; });
    var d = document.createElement('div');
    d.className = 'm ' + who;
    renderText(d, text);
    if (who === 'bot') {
      var row = botRow(true);
      row.col.appendChild(d);
      log.appendChild(row.el);
    } else {
      log.appendChild(d);
    }
    lastWho = who;
    scroll();
  }

  function say(text, who) {
    who = who || 'bot';
    if (who === 'me') { render(text, 'me'); return; }
    later(function () {
      var row = botRow(false);
      var dots = document.createElement('div');
      dots.className = 'm bot typing';
      dots.innerHTML = '<i></i><i></i><i></i>';
      row.col.appendChild(dots);
      log.appendChild(row.el);
      scroll();
      return wait(550 + Math.min(text.length * 6, 650)).then(function () {
        row.el.remove();
        render(text, 'bot');
      });
    });
  }

  function chips(list) {
    later(function () { return wait(200).then(function () { showChips(list); }); });
  }
  function showChips(list) {
    var w = document.createElement('div');
    w.className = 'chips';
    list.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (c.sub ? ' sub' : '');
      b.textContent = c.label;
      b.onclick = c.go;
      w.appendChild(b);
    });
    log.appendChild(w);
    lastWho = 'chips';
    scroll();
  }

  /* ===== 利用ログ（Googleスプレッドシートへ記録） =====
     CONF.logUrl が空のときは何も送りません。
     電話番号・メールアドレス・長い数字は送る前に「＊＊＊」に置き換えます。 */
  var LOG_MAX = 80, logCount = 0;
  var SID = (function () {
    var s = '';
    try { s = sessionStorage.getItem('scSid') || ''; } catch (e) {}
    if (!s) {
      s = Date.now().toString(36).slice(-5) + Math.random().toString(36).slice(2, 7);
      try { sessionStorage.setItem('scSid', s); } catch (e) {}
    }
    return s;
  })();
  function mask(s) {
    return String(s == null ? '' : s)
      .replace(/[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}/g, '＊＊＊')
      .replace(/[0-9０-９][0-9０-９\-－ー‐ 　()（）]{8,}[0-9０-９]/g, '＊＊＊')
      .replace(/[0-9０-９]{7,}/g, '＊＊＊')
      .slice(0, 200);
  }
  function qLabel(id) {
    var x = QA.filter(function (o) { return o.id === id; })[0];
    return x ? id + '｜' + (x.q.ja || x.q.en) : id;
  }
  function track(type, data, result) {
    if (!CONF.logUrl || logCount >= LOG_MAX) return;
    logCount++;
    var demo = /github\.io$|localhost|127\.0\.0\.1/.test(location.hostname);
    var p = {
      site: CONF.siteId || '', place: TAB ? 'タブレット' : (demo ? 'テスト' : 'Webサイト'),   /* タブレット用の画面は、GitHubのページでも「タブレット」として記録する */
      lang: L, sid: SID, type: type, data: mask(data), result: mask(result || ''),
      page: location.hostname + location.pathname
    };
    try {
      fetch(CONF.logUrl, { method: 'POST', mode: 'no-cors', keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(p) }).catch(function () {});
    } catch (e) {}
  }

  function q(x) { return x.q[L] || x.q.en; }
  function a(x) { return x.a[L] || x.a.en; }
  function qChip(x) { return { label: q(x), go: function () { answer(x); } }; }
  function backChip() { return { label: U('back'), sub: true, go: function () { say(U('back'), 'me'); home(); } }; }

  function menu() {
    chips(CAT_IDS.map(function (id) {
      var label = U('cats')[id];
      return { label: label, go: function () { say(label, 'me'); showCat(id); } };
    }));
  }

  function showCat(id) {
    track('cat', (UI.ja.cats && UI.ja.cats[id]) || id);
    say(U('pick'));
    var inCat = QA.filter(function (x) { return x.cat === id; });
    var list = inCat.filter(function (x) { return x.top; }).map(qChip);
    var rest = inCat.filter(function (x) { return !x.top; });
    if (rest.length) {
      list.push({ label: U('more'), sub: true, go: function () {
        say(U('more'), 'me');
        say(U('morePick'));
        chips(rest.map(qChip).concat([backChip()]));
      } });
    }
    list.push(backChip());
    chips(list);
  }

  function answer(x, silent) {
    if (!silent) say(q(x), 'me');
    if (!silent) track('answer', qLabel(x.id));
    say(a(x));
    say(U('solved'));
    chips([
      { label: U('yes'), go: function () { say(U('yes'), 'me'); track('yes', qLabel(x.id)); say(U('thanks')); menu(); } },
      { label: U('no'), sub: true, go: function () { say(U('no'), 'me'); track('no', qLabel(x.id)); contact(); } }
    ]);
  }

  function contact() {
    say(TAB ? U('contactTablet') : U('contactWeb'));
    menu();
  }

  function home() {
    say(U('greet'));
    menu();
  }

  /* あいさつ・お礼だけの入力には、検索せずに返事をする */
  var GREET_RE = /^(こんにちは|こんにちわ|こんばんは|こんばんわ|おはよう(ございます)?|はじめまして|よろしく(おねがいします|お願いします|おねがいいたします|お願いいたします)?|もしもし|はいさい|hello|hi|hey|hiya|goodmorning|goodafternoon|goodevening)$/;
  var THANKS_RE = /^(ありがとう(ございます|ございました)?|ありがと|どうも(ありがとう(ございます|ございました)?)?|thanks?(alot|so much|somuch)?|thankyou(verymuch|somuch)?|thx|ty)$/;
  function smallTalk(text) {
    var t = normJa(text).replace(/[~〜♪☆★…]+/g, '').replace(/(さん|ちゃん|さま|様)$/, '');
    if (GREET_RE.test(t)) return 'greet';
    if (THANKS_RE.test(t)) return 'thanks';
    return '';
  }
  /* 入力した言葉が、1つの回答のキーワードとまったく同じなら、その回答を返す */
  function exactKw(text, lang) {
    var en = lang === 'en';
    var t = en ? normEn(text).trim() : normJa(text);
    if (!t) return null;
    var hit = index(lang).filter(function (o) { return o.kw.some(function (k) { return k.trim() === t; }); });
    return hit.length === 1 ? hit[0].x : null;
  }

  function ask(text) {
    say(text, 'me');
    var st = smallTalk(text);
    if (st) {
      track('free', text, st === 'greet' ? 'あいさつ' : 'お礼');
      say(U(st === 'greet' ? 'greetReply' : 'thanksReply'));
      menu();
      return;
    }
    var ex = exactKw(text, L);
    if (ex) {
      track('free', text, '回答：' + qLabel(ex.id));
      answer(ex, true);
      return;
    }
    var r = search(text, L);
    /* 今の言語で見つからないときは、ほかの言語の言葉でも探す（英語画面で日本語を入力した場合など） */
    if (!r.length) {
      LANGS.forEach(function (l) { if (!r.length && l.ready && l.id !== L) r = search(text, l.id); });
    }
    if (r.length && (r.length === 1 || r[0].s >= r[1].s * 1.5) && r[0].s >= 6) {
      track('free', text, '回答：' + qLabel(r[0].x.id));
      answer(r[0].x, true);
    } else if (r.length) {
      track('free', text, '候補：' + r.map(function (o) { return o.x.id; }).join(', '));
      say(U('maybe'));
      var list = r.map(function (o) { return qChip(o.x); });
      list.push({ label: U('none'), sub: true, go: function () { say(U('none'), 'me'); track('nohit', text, '候補に該当なし'); contact(); } });
      chips(list);
    } else {
      track('free', text, '答えられなかった');
      say(U('nohit'));
      chips([{ label: U('askStaff'), sub: true, go: function () { say(U('askStaff'), 'me'); contact(); } }]);
      menu();
    }
  }

  function toggle(open) {
    win.classList.toggle('open', open);
    if (btn) btn.classList.toggle('hide', open);
    if (open && !started) { started = true; track('open', ''); home(); }
    if (open && !TAB) setTimeout(function () { inp.focus(); }, 50);
    if (!open && btn) btn.focus();
  }

  /* タブレット：一定時間さわらないと言語選択画面に戻る */
  var idleTimer = null;
  function touch() {
    if (!TAB) return;
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function () {
      gen++; queue = Promise.resolve(); log.innerHTML = ''; lastWho = ''; inp.value = '';
      showLang(true);
    }, IDLE_MS);
  }

  if (btn) btn.onclick = function () { toggle(true); };
  if (!TAB) {
    $('.x').onclick = function () { toggle(false); };
    $('.lx').onclick = function () { showLang(false); };
    win.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
  } else {
    $('.hbtn').onclick = function () { touch(); restart(); };
  }
  $('.lbtn').onclick = function () { touch(); applyText(); showLang(true); };
  $('.ft').onsubmit = function (e) {
    e.preventDefault();
    touch();
    var v = inp.value.trim();
    if (!v) return;
    inp.value = '';
    ask(v);
  };
  ['pointerdown', 'keydown'].forEach(function (ev) { root.addEventListener(ev, touch, true); });

  applyText();
  if (TAB) {
    win.classList.add('open');
    started = true;
    showLang(true);
  }

  /* デモページ用 */
  window.NewAsahiChatbot = {
    open: function () { toggle(true); }, data: QA, cats: CAT_IDS, ui: UI, langs: LANGS,
    search: function (t, l) { return search(t, l || L); }, setLang: setLang, mode: MODE, fill: fill
  };
})();
