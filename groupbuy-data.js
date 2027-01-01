// 團購排程資料：只改這個檔案，頁面會自己分成「正在開團／即將開團／已結束」。
// 日期都是台灣時間。只寫日期 2027-01-14 代表到當天晚上結束；要指定時間就寫 2027-01-14 20:00。
// name 品名｜tag 小標籤，例如「第三團」（可留空）｜note 一句說明（可留空）｜start 開團｜end 截止｜url 團購頁網址（https 開頭，開團期間才能點）
// short 日曆上的短名（可留空，預設用 name）
// imgs 首頁拼貼用的 5 張圖，第一張最大（可留空，留空首頁只顯示文字）
// soon 還沒定日期時寫的字，例如「1 月底開團」｜done: true 提早收單，直接放到已結束
window.GROUP_BUYS = [
  { name: 'Fabrizio 日本品牌皮夾', short: 'Fabrizio 皮夾', imgs: ['media/home/gb-fabrizio-1.jpg', 'media/home/gb-fabrizio-2.jpg', 'media/home/gb-fabrizio-3.jpg', 'media/home/gb-fabrizio-4.jpg', 'media/home/gb-fabrizio-5.jpg'], tag: 'New', note: '義大利植鞣頭層牛皮', start: '2027-01-03', end: '2027-01-14', url: '' },
  { name: '發現茶', tag: '第三團', start: '2027-01-11', end: '2027-01-24', url: '' },
  { name: 'Oolab', tag: '第四團', start: '2027-02-12', end: '2027-02-25', url: '' },
  { name: '真皮包包', tag: '每月固定團', note: '大小餃子、珠寶盒、餐費錢包', start: '2026-12-25', end: '2027-01-01', url: '', done: true },
  { name: 'MOFT 手機支架', short: 'MOFT 支架', tag: '第二團', start: '2026-12-17', end: '2026-12-22', url: '' },
  { name: '籌碼K線年訂閱組合包', short: '籌碼K線', start: '2026-12-10', end: '2026-12-22', url: '' }
];
// 頁面最下面的小提醒，不需要就清空
window.GROUP_BUY_NOTE = 'AZIO 尚未有團購規劃';
