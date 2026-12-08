/* ============================================================
   GACHI ON — 다국어 레이어 (KR · EN · JP · ZH · ES)
   단순 번역이 아니라 국가별 봉사 문화·기관·시간 단위를 함께 바꿉니다.
   ============================================================ */
(function () {
  'use strict';

  const LANGS = [
    { id: 'ko', chip: 'KR', name: '한국어', locale: 'ko-KR' },
    { id: 'en', chip: 'EN', name: 'English', locale: 'en-GB' },
    { id: 'ja', chip: 'JP', name: '日本語', locale: 'ja-JP' },
    { id: 'zh', chip: 'ZH', name: '中文', locale: 'zh-CN' },
    { id: 'es', chip: 'ES', name: 'Español', locale: 'es-ES' }
  ];

  const D = {
    ko: {
      'nav.home': '오늘 곁으로', 'nav.together': '같이 갈까요', 'nav.map': '선한 지도', 'nav.meet': '선행 모임', 'nav.me': '내 선행',
      'lang.label': '언어', 'lang.note': '국가별 봉사 문화와 기관이 함께 바뀝니다',
      'demo': '체험용 데모 · 결제 기능이 없는 0원 앱이에요 · 후원은 단체 공식 페이지에서',
      'hero.kicker': '가치온 · 봉사와 선행',
      'hero.t1': '모두가 같이 만드는', 'hero.t2': '밝은 세상',
      'hero.sub': '오늘, 누군가의 하루가 조금 밝아집니다.<br>거창하지 않아도 괜찮습니다. 곁에 서 주는 것만으로.',
      'hero.cta1': '오늘의 곁 만나기', 'hero.cta2': '우리의 다섯 약속',
      'hero.badge': '결제 0원 · 후원금 0원 · 17개 거점',
      'fp.kicker': '첫 서약 · 환영 댓글',
      'fp.title': '처음 오셨나요? 한 줄로 시작해요',
      'fp.sub': '다섯 약속에 마음을 담고, 환영 인사를 한 줄 남겨 주세요. 남기면 이 카드는 <b>내 기록</b>으로 내려가고, 첫 화면은 오늘의 곁으로 열립니다.',
      'fp.step1': '약속 확인', 'fp.step2': '인사 한 줄', 'fp.step3': '내 기록에 보관',
      'fp.vow1': '약속한 시간에 서겠습니다', 'fp.vow2': '곁에 서는 사람이 되겠습니다', 'fp.vow3': '허락받은 만큼만 남기겠습니다',
      'fp.vow4': '작은 일도 끝까지 하겠습니다', 'fp.vow5': '오늘의 마음을 기록으로 잇겠습니다',
      'fp.all': '다섯 약속 모두 확인', 'fp.allon': '다섯 약속 확인됨',
      'fp.placeholder': '예: 대구 서구에서 처음 인사드립니다. 이번 주 토요일 어르신 산책부터 시작해 보려고요.',
      'fp.hint': '약속 5개 확인 + 10자 이상', 'fp.cta': '서약하고 시작하기',
      'fp.openHint': '약속을 모두 확인하면 인사 칸이 열립니다',
      'fp.need': '다섯 약속을 확인하고 인사를 남겨 주세요', 'fp.short': '인사는 10자 이상 적어 주세요',
      'fp.done': '서약을 남겼어요 · 내 기록으로 보관했습니다', 'fp.only': '신규 회원에게만 첫 화면 맨 앞에 보입니다',
      'sig.kicker': '이달의 대표 선행', 'sig.cta': '이야기 전체 보기',
      'sig.head': '이게 가치온이구나',
      'stories.title': '이번 주, 이웃의 변화', 'stories.more': '사진으로 보는 현장',
      'today.title': '오늘의 곁', 'today.more': '기록까지 남기면 점수가 됩니다',
      'g.join': '진심 서약하고 참여', 'g.record': '현장 기록 남기기', 'g.give': '공식 후원 페이지 →', 'g.verified': '기관 등록',
      'g.pts': '점', 'g.pledgeTitle': '그 자리에 서겠다는 약속', 'g.pledgeLead': '다섯 약속을 확인하면 참여가 열립니다. 참가비 0원.',
      'g.confirm': '서겠습니다', 'g.joined': '약속을 새겼습니다 · 그 자리에서 만나요', 'g.today': '오늘', 'g.tomorrow': '내일',
      'g.hour': '시간', 'g.min': '분',
      'today.feednote': '기관 공고는 담당 기관이 쓴 원문으로 표시됩니다.',
      'promise.1e': '⏱', 'promise.1t': '10분', 'promise.1s': '하루의 틈',
      'promise.2e': '🤝', 'promise.2t': '1명', 'promise.2s': '혼자이지 않게',
      'promise.3e': '💛', 'promise.3t': '후원 안내', 'promise.3s': '앱 밖 공식 페이지',
      'country.title': '한국에서의 봉사', 'country.inst': '1365 자원봉사포털 · VMS',
      'country.hours': '봉사시간은 1365·VMS 실적과 이어집니다',
      'country.note': '주민센터·복지관 공고를 매일 06:00에 모읍니다. 결제·후원금은 앱을 거치지 않습니다.',
      'country.unit': '시간', 'country.money': '0원',
      'tiles.title': '가치온에 담긴 것', 'tiles.more': '전부 0원',
      'tile.1t': '0원 입장', 'tile.1d': '결제·후원금 없이 누구나',
      'tile.2t': '서약 → 현장 → 기록', 'tile.2d': '한 줄 서약이 기록이 됩니다',
      'tile.3t': 'QR 출석', 'tile.3d': '현장에서 10초',
      'tile.4t': '활동 원장 · 금액 0원', 'tile.4d': '사람·시간·물품만 남깁니다',
      'tile.5t': '기업 ESG 챌린지', 'tile.5d': '팀으로 서면 오래 갑니다',
      'tile.6t': 'AI 안전 감시', 'tile.6d': '연락처·금전 요구 자동 차단',
      'me.signed': '서약 완료',
      'me.pledge': '내 서약 기록', 'me.pledgeMore': '첫 화면에서 내려온 기록',
      'me.empty': '아직 첫 서약을 남기지 않았어요', 'me.emptySub': '첫 화면 맨 앞에서 지금 남길 수 있습니다.',
      'me.goPledge': '홈에서 서약하기', 'me.recorded': '서약일', 'me.moved': '홈 1면에서는 내려갔고, 이 기록은 지워지지 않습니다.',
      'me.undo': '데모: 신규 상태로 되돌리기', 'me.undoNote': '확인용입니다. 되돌리면 첫 서약 카드가 다시 맨 앞에 뜹니다.',
      'me.region': '동네', 'me.comment': '환영 댓글',
      'foot.quote': '“모두가 같이 만드는 밝은 세상은<br>오늘 내 곁에서 시작됩니다.”',
      'foot.by': '「가치온」 · 모두가 같이 만드는 밝은 세상',
      'foot.demo': '모든 수치와 장소는 화면 체험용 예시입니다 · 결제·후원금 기능 없음',
      'sig.stats': '함께한 사람|골목을 돈 시간|도시락을 건넨 집',
      'sheet.sigTitle': '이달의 대표 선행', 'sheet.storyTitle': '현장 이야기',
      'sheet.close': '닫기', 'sheet.seeStory': '이 이야기로 첫 서약하기',
      'story.meals': '수요일의 배식, 3년째 같은 자리|배식|대구 서구 · 12명 · 3시간',
      'story.walk': '말없이 걷는 40분|동행|부산 동구 · 어르신 산책 · 8명',
      'story.dog': '보호소의 첫 산책|유기견|경기 남양주 · 주말 · 5명',
      'story.book': '그림책 한 권의 저녁|아이들|광주 북구 · 아동센터 · 6명',
      'story.clean': '출근 전 골목 20분|줍깅|서울 은평 · 매일 · 21명',
      'story.team': '손을 모으는 사람들|모임|전국 17개 거점 · 이달 214팀',
      'vows.title': '우리의 다섯 약속', 'vows.sub': '이 다섯 줄은 앱이 만든 규칙이 아니라, 우리가 서로에게 하는 약속입니다.', 'vows.foot': '밝은 세상은 멀리 있지 않습니다. 오늘 내 곁에서, 이 다섯 줄로 시작됩니다.',
      'gtab.note': '이 탭의 도구와 공고는 한국 시범 운영 원문(한국어)으로 표시됩니다.',
      'pi.title': '🥒 이 프로토타입, AI 비서 피클로 만들었어요', 'pi.sub': '초대 링크로 시작하면 한도 초기화 티켓 혜택을 함께 받아요.', 'pi.cta': '피클 초대받기 →',
      'toast.lang': '한국어로 보기로 했습니다', 'toast.fp': '서약을 남겼습니다 · +10점',
      'toast.fpreset': '첫 서약 카드를 다시 맨 앞으로 올렸습니다'
    },

    en: {
      'nav.home': 'Today', 'nav.together': 'Together', 'nav.map': 'Good Map', 'nav.meet': 'Circles', 'nav.me': 'My Acts',
      'lang.label': 'Language', 'lang.note': 'Volunteering culture and institutions change with the language',
      'demo': 'Demo · a zero-cost app with no payments · donations stay on each charity’s own site',
      'hero.kicker': 'Volunteering & good deeds',
      'hero.t1': 'A brighter world,', 'hero.t2': 'made together',
      'hero.sub': 'Today, someone’s day gets a little brighter.<br>It doesn’t have to be big — standing beside someone is enough.',
      'hero.cta1': 'Find today’s good', 'hero.cta2': 'Our five promises',
      'hero.badge': 'No payments · No donations handled · 17 hubs',
      'fp.kicker': 'First pledge · welcome note',
      'fp.title': 'New here? Start with one line',
      'fp.sub': 'Hold the five promises and leave a short hello. Once you do, this card moves to <b>My record</b> and the front page opens to today’s good.',
      'fp.step1': 'Check promises', 'fp.step2': 'Leave a hello', 'fp.step3': 'Kept in My record',
      'fp.vow1': 'I will be there at the promised time', 'fp.vow2': 'I will stand beside, not above', 'fp.vow3': 'I will keep only what I am allowed to',
      'fp.vow4': 'I will finish the small things', 'fp.vow5': 'I will carry today’s heart into a record',
      'fp.all': 'Check all five promises', 'fp.allon': 'All five checked',
      'fp.placeholder': 'e.g. Hello from Bristol. I’d like to start with a walk with an elder this Saturday.',
      'fp.hint': '5 promises checked + at least 10 characters', 'fp.cta': 'Sign and begin',
      'fp.openHint': 'Check all five promises to open the hello box',
      'fp.need': 'Check all five promises and leave a hello', 'fp.short': 'Please write at least 10 characters',
      'fp.done': 'Pledge kept · moved to My record', 'fp.only': 'Shown only to new members, at the very top',
      'sig.kicker': 'Story of the month', 'sig.cta': 'Read the whole story',
      'sig.head': 'So this is GACHI ON',
      'stories.title': 'This week, change next door', 'stories.more': 'The field in pictures',
      'today.title': 'Today’s good', 'today.more': 'A record turns it into points',
      'g.join': 'Pledge & join', 'g.record': 'Leave a field note', 'g.give': 'Official donation page →', 'g.verified': 'Verified partner',
      'g.pts': 'pts', 'g.pledgeTitle': 'A promise to be there', 'g.pledgeLead': 'Check the five promises to join. No fee, no payment.',
      'g.confirm': 'I will be there', 'g.joined': 'Pledged · see you there', 'g.today': 'Today', 'g.tomorrow': 'Tomorrow',
      'g.hour': 'h', 'g.min': 'min',
      'today.feednote': 'Listings appear in the language the host organization wrote them in.',
      'promise.1e': '⏱', 'promise.1t': '10 min', 'promise.1s': 'A gap in the day',
      'promise.2e': '🤝', 'promise.2t': '1 person', 'promise.2s': 'No one alone',
      'promise.3e': '💛', 'promise.3t': 'Giving', 'promise.3s': 'On the charity’s own page',
      'country.title': 'Volunteering where you are', 'country.inst': 'Points of Light · AmeriCorps (US) / NCVO (UK)',
      'country.hours': 'Hours are logged in your time zone and can be shared with partner organizations',
      'country.note': 'Listings come from local nonprofits. The app never takes a payment or a donation.',
      'country.unit': 'hours', 'country.money': '$0',
      'tiles.title': 'What is inside GACHI ON', 'tiles.more': 'All free',
      'tile.1t': 'Free to join', 'tile.1d': 'No payments, no donations',
      'tile.2t': 'Pledge → field → record', 'tile.2d': 'One pledge becomes a record',
      'tile.3t': 'QR check-in', 'tile.3d': 'Ten seconds on site',
      'tile.4t': 'Activity ledger · 0 cost', 'tile.4d': 'People, hours, goods — no money',
      'tile.5t': 'ESG team challenge', 'tile.5d': 'Teams last longer',
      'tile.6t': 'AI safety watch', 'tile.6d': 'Blocks contact and money requests',
      'me.signed': 'Signed',
      'me.pledge': 'My pledge record', 'me.pledgeMore': 'Moved down from the front page',
      'me.empty': 'You haven’t made your first pledge yet', 'me.emptySub': 'You can make it now at the very top of the home screen.',
      'me.goPledge': 'Make my pledge', 'me.recorded': 'Pledged on', 'me.moved': 'This is no longer on the front page, and it is never deleted.',
      'me.undo': 'Demo: back to new-member state', 'me.undoNote': 'For checking only. This puts the first-pledge card back at the top.',
      'me.region': 'Area', 'me.comment': 'Welcome note',
      'foot.quote': '“A brighter world begins today,<br>right beside you.”',
      'foot.by': 'GACHI ON · a brighter world, made together',
      'foot.demo': 'All numbers and places are demo examples · no payments or donations',
      'sig.stats': 'volunteers|hours on the street|doorsteps',
      'sheet.sigTitle': 'Story of the month', 'sheet.storyTitle': 'From the field',
      'sheet.close': 'Close', 'sheet.seeStory': 'Start my pledge with this story',
      'story.meals': 'Wednesday service, same corner for three years|Meals|Bristol · 12 people · 3 h',
      'story.walk': 'Forty minutes walked in silence|Company|Leeds · elder walks · 8 people',
      'story.dog': 'A shelter dog’s first walk|Shelter|Manchester · weekends · 5 people',
      'story.book': 'An evening with one picture book|Children|Glasgow · community centre · 6 people',
      'story.clean': 'Twenty minutes before work|Clean-up|London · daily · 21 people',
      'story.team': 'People with hands together|Circles|14 countries · 214 teams this month',
      'vows.title': 'Our five promises', 'vows.sub': 'These five lines are not rules the app made. They are promises we make to each other.', 'vows.foot': 'A brighter world is not far away. It starts beside you today, with these five lines.',
      'gtab.note': 'Tools and listings in this tab are shown in Korean (pilot in Korea).',
      'pi.title': '🥒 This prototype was built with Pickle, my AI assistant', 'pi.sub': 'Start with the invite link and get a limit reset ticket.', 'pi.cta': 'Get a Pickle invite →',
      'toast.lang': 'Now in English', 'toast.fp': 'Pledge kept · +10 points',
      'toast.fpreset': 'The first-pledge card is back at the top'
    },

    ja: {
      'nav.home': '今日のそばに', 'nav.together': '一緒に', 'nav.map': '善意の地図', 'nav.meet': '奉仕の集い', 'nav.me': 'わたしの奉仕',
      'lang.label': '言語', 'lang.note': '言語に合わせて、ボランティア文化と団体も変わります',
      'demo': '体験用デモ · 決済機能のない0円アプリ · 寄付は団体の公式ページで',
      'hero.kicker': 'ガチオン · ボランティアと善行',
      'hero.t1': 'みんなでつくる、', 'hero.t2': '明るい世界',
      'hero.sub': '今日、誰かの一日が少し明るくなります。<br>大きなことでなくていい。そばにいるだけで。',
      'hero.cta1': '今日の善意を見つける', 'hero.cta2': '五つの約束',
      'hero.badge': '支払い0円 · 寄付金なし · 17拠点',
      'fp.kicker': '最初の誓い · 歓迎のひとこと',
      'fp.title': 'はじめての方へ。ひとことで始めましょう',
      'fp.sub': '五つの約束を心に置き、歓迎のあいさつをひとこと。書くとこのカードは<b>わたしの記録</b>に移り、最初の画面は今日の善意が開きます。',
      'fp.step1': '約束を確認', 'fp.step2': 'ひとこと', 'fp.step3': '記録に保存',
      'fp.vow1': '約束した時間に必ず立つ', 'fp.vow2': '上からではなく、隣に立つ', 'fp.vow3': '許された分だけ残す',
      'fp.vow4': '小さなことも最後まで', 'fp.vow5': '今日の気持ちを記録につなぐ',
      'fp.all': '五つの約束をすべて確認', 'fp.allon': '五つとも確認済み',
      'fp.placeholder': '例：大阪から初めまして。今週土曜日、高齢者の散歩から始めてみます。',
      'fp.hint': '約束5つ + 10文字以上', 'fp.cta': '誓って始める',
      'fp.openHint': '五つの約束をすべて確認すると、あいさつ欄が開きます',
      'fp.need': '五つの約束を確認し、あいさつを書いてください', 'fp.short': 'あいさつは10文字以上で',
      'fp.done': '誓いを残しました · わたしの記録に保存', 'fp.only': '新しい会員だけに、最初の画面の一番上に表示されます',
      'sig.kicker': '今月の代表的な善行', 'sig.cta': '物語をすべて読む',
      'sig.head': 'これが、ガチオンなんだ',
      'stories.title': '今週、隣人の変化', 'stories.more': '写真で見る現場',
      'today.title': '今日の善意', 'today.more': '記録まで残すとポイントに',
      'g.join': '誓って参加', 'g.record': '現場記録を残す', 'g.give': '公式の寄付ページ →', 'g.verified': '団体登録',
      'g.pts': '点', 'g.pledgeTitle': 'その場に立つという約束', 'g.pledgeLead': '五つの約束を確認すると参加できます。参加費0円。',
      'g.confirm': '行きます', 'g.joined': '約束しました · 現地で会いましょう', 'g.today': '今日', 'g.tomorrow': '明日',
      'g.hour': '時間', 'g.min': '分',
      'today.feednote': '募集は主催団体が書いた原文のまま表示されます。',
      'promise.1e': '⏱', 'promise.1t': '10分', 'promise.1s': '一日のすきま',
      'promise.2e': '🤝', 'promise.2t': '1人', 'promise.2s': 'ひとりにしない',
      'promise.3e': '💛', 'promise.3t': '寄付の案内', 'promise.3s': 'アプリの外の公式ページ',
      'country.title': '日本でのボランティア', 'country.inst': '社会福祉協議会 ボランティアセンター',
      'country.hours': '活動時間は提携団体の活動証明に使えます',
      'country.note': '自治体・社協の募集を毎朝まとめます。アプリ内での支払い・寄付はありません。',
      'country.unit': '時間', 'country.money': '0円',
      'tiles.title': 'ガチオンの中身', 'tiles.more': 'すべて0円',
      'tile.1t': '参加0円', 'tile.1d': '支払いも寄付もなし',
      'tile.2t': '誓い → 現場 → 記録', 'tile.2d': 'ひとつの誓いが記録に',
      'tile.3t': 'QR受付', 'tile.3d': '現場で10秒',
      'tile.4t': '活動台帳 · 金額0円', 'tile.4d': '人・時間・物資だけ',
      'tile.5t': '企業ESGチャレンジ', 'tile.5d': 'チームなら長く続く',
      'tile.6t': 'AIの見守り', 'tile.6d': '連絡先・金銭要求を自動遮断',
      'me.signed': '誓い済み',
      'me.pledge': 'わたしの誓いの記録', 'me.pledgeMore': '最初の画面から下がった記録',
      'me.empty': 'まだ最初の誓いを残していません', 'me.emptySub': '最初の画面の一番上で、今すぐ残せます。',
      'me.goPledge': 'ホームで誓う', 'me.recorded': '誓った日', 'me.moved': 'ホームの一番上からは下がりましたが、この記録は消えません。',
      'me.undo': 'デモ：新規状態に戻す', 'me.undoNote': '確認用です。戻すと最初の誓いカードがまた一番上に出ます。',
      'me.region': '地域', 'me.comment': '歓迎のひとこと',
      'foot.quote': '「明るい世界は、今日あなたのそばから始まります。」',
      'foot.by': 'GACHI ON · みんなで一緒につくる、明るい世界',
      'foot.demo': '数値と場所はすべて画面体験用の例です · 決済・寄付機能なし',
      'sig.stats': '一緒に立った人|路地を歩いた時間|届けた家',
      'sheet.sigTitle': '今月の代表的な善行', 'sheet.storyTitle': '現場の物語',
      'sheet.close': '閉じる', 'sheet.seeStory': 'この物語から誓う',
      'story.meals': '水曜の配食、三年目の同じ場所|配食|大阪・生野 · 12人 · 3時間',
      'story.walk': '無言で歩く40分|同行|神戸・東灘 · 高齢者の散歩 · 8人',
      'story.dog': '保護施設の初めての散歩|保護犬|埼玉・さいたま · 週末 · 5人',
      'story.book': '絵本一冊の夕べ|子どもたち|京都・左京 · 児童館 · 6人',
      'story.clean': '出勤前の路地20分|清掃|東京・杉並 · 毎日 · 21人',
      'story.team': '手を重ねる人たち|集い|全国 · 今月214チーム',
      'vows.title': '五つの約束', 'vows.sub': 'この五つの行はアプリが作った規則ではなく、私たちが互いに交わす約束です。', 'vows.foot': '明るい世界は遠くありません。今日あなたのそばで、この五つの行から始まります。',
      'gtab.note': 'このタブのツールと募集は韓国パイロットの原文（韓国語）で表示されます。',
      'pi.title': '🥒 このプロトタイプはAIアシスタントのPickleで作りました', 'pi.sub': '招待リンクから始めると、上限リセットチケットがもらえます。', 'pi.cta': 'Pickleの招待を受ける →',
      'toast.lang': '日本語で表示します', 'toast.fp': '誓いを残しました · +10点',
      'toast.fpreset': '最初の誓いカードを一番上に戻しました'
    },

    zh: {
      'nav.home': '今日身边', 'nav.together': '一起去', 'nav.map': '善行地图', 'nav.meet': '志愿小组', 'nav.me': '我的善行',
      'lang.label': '语言', 'lang.note': '切换语言时，志愿服务文化与机构也一起改变',
      'demo': '体验演示 · 无支付功能的零费用应用 · 捐款请到机构官方页面',
      'hero.kicker': 'GACHI ON · 志愿服务与善行',
      'hero.t1': '一起创造的', 'hero.t2': '明亮世界',
      'hero.sub': '今天，某个人的一天会亮一点。<br>不必宏大，站在身边就够了。',
      'hero.cta1': '看看今天身边', 'hero.cta2': '我们的五个约定',
      'hero.badge': '零支付 · 不经手捐款 · 17个站点',
      'fp.kicker': '第一次约定 · 欢迎留言',
      'fp.title': '第一次来？用一句话开始吧',
      'fp.sub': '把五个约定放在心上，留下一句欢迎的话。写完后这张卡片会收进<b>我的记录</b>，首页会打开今天的善行。',
      'fp.step1': '确认约定', 'fp.step2': '留言一句', 'fp.step3': '存入我的记录',
      'fp.vow1': '约定的时间一定到场', 'fp.vow2': '站在身边，不居高临下', 'fp.vow3': '只留下被允许的',
      'fp.vow4': '小事也做到底', 'fp.vow5': '把今天的心意记下来',
      'fp.all': '确认全部五个约定', 'fp.allon': '五个都已确认',
      'fp.placeholder': '例：来自成都，第一次问好。这周六想从陪老人散步开始。',
      'fp.hint': '确认5个约定 + 至少10个字', 'fp.cta': '立约并开始',
      'fp.openHint': '确认全部五个约定后，会打开留言框',
      'fp.need': '请确认五个约定并留下一句话', 'fp.short': '请写满10个字',
      'fp.done': '已留下约定 · 存入我的记录', 'fp.only': '只对新成员显示在首屏最前面',
      'sig.kicker': '本月代表善行', 'sig.cta': '读完整故事',
      'sig.head': '原来这就是 GACHI ON',
      'stories.title': '本周，邻里的变化', 'stories.more': '用照片看现场',
      'today.title': '今天的善行', 'today.more': '留下记录就能得分',
      'g.join': '立约参加', 'g.record': '留下现场记录', 'g.give': '官方捐赠页面 →', 'g.verified': '机构登记',
      'g.pts': '分', 'g.pledgeTitle': '到场的约定', 'g.pledgeLead': '确认五个约定即可参加。零费用。',
      'g.confirm': '我会到场', 'g.joined': '已立约 · 现场见', 'g.today': '今天', 'g.tomorrow': '明天',
      'g.hour': '小时', 'g.min': '分钟',
      'today.feednote': '招募信息按主办机构原文显示。',
      'promise.1e': '⏱', 'promise.1t': '10分钟', 'promise.1s': '一天的缝隙',
      'promise.2e': '🤝', 'promise.2t': '1个人', 'promise.2s': '不让谁孤单',
      'promise.3e': '💛', 'promise.3t': '捐赠说明', 'promise.3s': '应用外的官方页面',
      'country.title': '在你的城市做志愿', 'country.inst': '志愿中国 · 社区志愿服务中心',
      'country.hours': '服务时长按当地时间记录，可用于合作机构证明',
      'country.note': '每天整理社区与公益机构的招募。应用内不收款、不经手捐款。',
      'country.unit': '小时', 'country.money': '0元',
      'tiles.title': 'GACHI ON 里有什么', 'tiles.more': '全部零费用',
      'tile.1t': '零费用加入', 'tile.1d': '无支付、无捐款',
      'tile.2t': '约定 → 现场 → 记录', 'tile.2d': '一句约定成为记录',
      'tile.3t': '扫码签到', 'tile.3d': '现场十秒',
      'tile.4t': '活动台账 · 零金额', 'tile.4d': '只记人、时间、物资',
      'tile.5t': '企业 ESG 挑战', 'tile.5d': '团队走得更久',
      'tile.6t': 'AI 安全巡查', 'tile.6d': '自动拦截联系与要钱',
      'me.signed': '已立约',
      'me.pledge': '我的约定记录', 'me.pledgeMore': '从首页收下来的记录',
      'me.empty': '你还没有留下第一次约定', 'me.emptySub': '现在可以在首页最前面留下它。',
      'me.goPledge': '去首页立约', 'me.recorded': '立约日', 'me.moved': '它已从首页下来，但这份记录不会被删除。',
      'me.undo': '演示：恢复到新成员状态', 'me.undoNote': '仅供确认。恢复后第一次约定卡片会重新出现在最前面。',
      'me.region': '社区', 'me.comment': '欢迎留言',
      'foot.quote': '“明亮的世界，从今天你身边开始。”',
      'foot.by': 'GACHI ON · 一起创造的明亮世界',
      'foot.demo': '所有数字与地点均为演示示例 · 无支付、无捐款功能',
      'sig.stats': '一起的人|走过小巷的时间|送到门口的午餐',
      'sheet.sigTitle': '本月代表善行', 'sheet.storyTitle': '现场故事',
      'sheet.close': '关闭', 'sheet.seeStory': '从这个故事开始立约',
      'story.meals': '周三送餐，同一个地方三年|送餐|成都·玉林 · 12人 · 3小时',
      'story.walk': '沉默走过的40分钟|陪伴|杭州·西湖 · 陪老人散步 · 8人',
      'story.dog': '收容所的第一次散步|救助犬|南京·江宁 · 周末 · 5人',
      'story.book': '一本绘本的傍晚|孩子|广州·天河 · 儿童中心 · 6人',
      'story.clean': '上班前的小巷20分钟|捡拾|上海·静安 · 每天 · 21人',
      'story.team': '把手叠在一起的人|相聚|全国 · 本月214个团队',
      'vows.title': '我们的五个约定', 'vows.sub': '这五行不是应用制定的规则，而是我们彼此许下的约定。', 'vows.foot': '明亮的世界并不遥远。今天就在你身边，从这五行开始。',
      'gtab.note': '此标签页的工具与招募信息以韩国试点原文（韩语）显示。',
      'pi.title': '🥒 这个原型由我的 AI 助手 Pickle 制作', 'pi.sub': '通过邀请链接开始，可获得额度重置券。', 'pi.cta': '接受 Pickle 邀请 →',
      'toast.lang': '已切换为中文', 'toast.fp': '已留下约定 · +10分',
      'toast.fpreset': '第一次约定卡片已回到最前面'
    },

    es: {
      'nav.home': 'Hoy', 'nav.together': 'Juntos', 'nav.map': 'Mapa del bien', 'nav.meet': 'Encuentros', 'nav.me': 'Mis actos',
      'lang.label': 'Idioma', 'lang.note': 'La cultura del voluntariado y las entidades cambian con el idioma',
      'demo': 'Demo · app de coste cero sin pagos · las donaciones van a la web de cada entidad',
      'hero.kicker': 'Voluntariado y bien',
      'hero.t1': 'Un mundo más luminoso,', 'hero.t2': 'hecho juntos',
      'hero.sub': 'Hoy, el día de alguien se vuelve un poco más luminoso.<br>No hace falta algo grande: basta con estar al lado.',
      'hero.cta1': 'Ver el bien de hoy', 'hero.cta2': 'Nuestras cinco promesas',
      'hero.badge': 'Sin pagos · Sin donaciones · 17 sedes',
      'fp.kicker': 'Primer compromiso · saludo',
      'fp.title': '¿Primera vez? Empieza con una línea',
      'fp.sub': 'Ten las cinco promesas presentes y deja un saludo breve. Al hacerlo, esta tarjeta pasa a <b>Mi registro</b> y la portada se abre al bien de hoy.',
      'fp.step1': 'Ver promesas', 'fp.step2': 'Un saludo', 'fp.step3': 'Guardado en Mi registro',
      'fp.vow1': 'Estaré a la hora prometida', 'fp.vow2': 'Estaré al lado, no por encima', 'fp.vow3': 'Guardaré solo lo permitido',
      'fp.vow4': 'Terminaré también lo pequeño', 'fp.vow5': 'Llevaré el corazón de hoy a un registro',
      'fp.all': 'Confirmar las cinco promesas', 'fp.allon': 'Las cinco confirmadas',
      'fp.placeholder': 'Ej.: Hola desde Sevilla. Quiero empezar este sábado acompañando a una persona mayor a caminar.',
      'fp.hint': '5 promesas + al menos 10 caracteres', 'fp.cta': 'Firmar y empezar',
      'fp.openHint': 'Confirma las cinco promesas para abrir el saludo',
      'fp.need': 'Confirma las cinco promesas y deja un saludo', 'fp.short': 'Escribe al menos 10 caracteres',
      'fp.done': 'Compromiso guardado · en Mi registro', 'fp.only': 'Solo para nuevos miembros, al principio de la portada',
      'sig.kicker': 'Historia del mes', 'sig.cta': 'Leer la historia completa',
      'sig.head': 'Así es GACHI ON',
      'stories.title': 'Esta semana, el cambio al lado', 'stories.more': 'El campo en fotos',
      'today.title': 'El bien de hoy', 'today.more': 'Con registro, suma puntos',
      'g.join': 'Comprometerse', 'g.record': 'Dejar una nota de campo', 'g.give': 'Página oficial de donación →', 'g.verified': 'Entidad verificada',
      'g.pts': 'pts', 'g.pledgeTitle': 'La promesa de estar allí', 'g.pledgeLead': 'Confirma las cinco promesas para participar. Sin cuota ni pago.',
      'g.confirm': 'Estaré allí', 'g.joined': 'Compromiso hecho · nos vemos allí', 'g.today': 'hoy', 'g.tomorrow': 'mañana',
      'g.hour': 'h', 'g.min': 'min',
      'today.feednote': 'Los anuncios se muestran en el idioma en que los escribió la entidad.',
      'promise.1e': '⏱', 'promise.1t': '10 min', 'promise.1s': 'Un hueco del día',
      'promise.2e': '🤝', 'promise.2t': '1 persona', 'promise.2s': 'Nadie solo',
      'promise.3e': '💛', 'promise.3t': 'Donaciones', 'promise.3s': 'En la web de la entidad',
      'country.title': 'El voluntariado donde estás', 'country.inst': 'Plataforma de Voluntariado de España · Cruz Roja',
      'country.hours': 'Las horas se registran en tu zona horaria y las entidades colaboradoras pueden certificarlas',
      'country.note': 'Los anuncios vienen de entidades locales. La app no cobra ni gestiona donaciones.',
      'country.unit': 'horas', 'country.money': '0 €',
      'tiles.title': 'Qué hay dentro de GACHI ON', 'tiles.more': 'Todo gratis',
      'tile.1t': 'Entrada gratis', 'tile.1d': 'Sin pagos ni donaciones',
      'tile.2t': 'Compromiso → campo → registro', 'tile.2d': 'Un compromiso se vuelve registro',
      'tile.3t': 'Check-in QR', 'tile.3d': 'Diez segundos en el sitio',
      'tile.4t': 'Libro de actividad · 0 €', 'tile.4d': 'Personas, horas, materiales',
      'tile.5t': 'Reto ESG de equipo', 'tile.5d': 'En equipo dura más',
      'tile.6t': 'Vigilancia con IA', 'tile.6d': 'Bloquea contactos y dinero',
      'me.signed': 'Firmado',
      'me.pledge': 'Mi registro de compromiso', 'me.pledgeMore': 'Bajado de la portada',
      'me.empty': 'Aún no has dejado tu primer compromiso', 'me.emptySub': 'Puedes dejarlo ahora al principio de la portada.',
      'me.goPledge': 'Ir a comprometerme', 'me.recorded': 'Fecha', 'me.moved': 'Ya no está en la portada, y este registro no se borra.',
      'me.undo': 'Demo: volver al estado de nuevo miembro', 'me.undoNote': 'Solo para comprobar. La tarjeta vuelve al principio.',
      'me.region': 'Zona', 'me.comment': 'Saludo',
      'foot.quote': '«Un mundo más luminoso empieza hoy,<br>justo a tu lado.»',
      'foot.by': 'GACHI ON · un mundo más luminoso, hecho juntos',
      'foot.demo': 'Cifras y lugares son ejemplos de demo · sin pagos ni donaciones',
      'sig.stats': 'voluntarios|horas en la calle|puertas',
      'sheet.sigTitle': 'Historia del mes', 'sheet.storyTitle': 'Desde el campo',
      'sheet.close': 'Cerrar', 'sheet.seeStory': 'Empezar mi compromiso con esta historia',
      'story.meals': 'Servicio del miércoles, misma esquina tres años|Comidas|Sevilla · 12 personas · 3 h',
      'story.walk': 'Cuarenta minutos en silencio|Compañía|Valencia · paseos con mayores · 8 personas',
      'story.dog': 'El primer paseo de un perro del refugio|Refugio|Madrid · fines de semana · 5 personas',
      'story.book': 'Una tarde con un libro ilustrado|Infancia|Bilbao · centro comunitario · 6 personas',
      'story.clean': 'Veinte minutos antes del trabajo|Limpieza|Barcelona · a diario · 21 personas',
      'story.team': 'Personas con las manos juntas|Círculos|14 países · 214 equipos este mes',
      'vows.title': 'Nuestras cinco promesas', 'vows.sub': 'Estas cinco líneas no son reglas de la app: son promesas que nos hacemos.', 'vows.foot': 'Un mundo más luminoso no está lejos. Empieza hoy a tu lado, con estas cinco líneas.',
      'gtab.note': 'Las herramientas y anuncios de esta pestaña están en coreano (piloto en Corea).',
      'pi.title': '🥒 Este prototipo lo hice con Pickle, mi asistente de IA', 'pi.sub': 'Empieza con el enlace de invitación y recibe un ticket de reinicio.', 'pi.cta': 'Recibir invitación de Pickle →',
      'toast.lang': 'Ahora en español', 'toast.fp': 'Compromiso guardado · +10 puntos',
      'toast.fpreset': 'La tarjeta del primer compromiso vuelve al principio'
    }
  };

  /* 대표 선행 포스팅 — 언어마다 도시·기관·숫자가 자연스럽게 바뀝니다 */
  const SIG = {
    ko: {
      place: '대구 서구 비산동', title: '3년째 같은 계단을 오르는 사람',
      body: '비산동 언덕의 40집. 매주 수요일, 도시락 40개를 들고 같은 계단을 오릅니다. 문을 여는 사람은 매번 다르고, 기다리는 마음은 늘 같습니다. 3년 전 첫 배식에서 만난 할머니는 이제 이름을 먼저 부릅니다.',
      quote: '“고맙다는 말을 안 해도 알아요. 문 앞에 발소리가 들리면, 그게 답이에요.”',
      by: '대구 서구 · 수요 도시락 모임 · 현장 기록 137건', stats: ['12명', '3시간', '40집']
    },
    en: {
      place: 'Easton, Bristol', title: 'Three years of the same staircase',
      body: 'Forty homes on a hill in Easton. Every Wednesday, forty lunch boxes and the same stairs. The person who opens the door changes; the waiting never does. The woman I met on my first delivery now says my name before I knock.',
      quote: '“She doesn’t need to say thank you. I hear it in her footsteps at the door.”',
      by: 'Bristol · Wednesday lunch circle · 137 field notes', stats: ['12', '3 h', '40']
    },
    ja: {
      place: '大阪・生野', title: '三年目の、同じ階段',
      body: '丘の上の40軒。毎週水曜、弁当40個を抱えて同じ階段を上ります。ドアを開ける人は毎回違っても、待つ気持ちは同じ。三年前の最初の配食で出会ったおばあさんは、もう名前を先に呼んでくれます。',
      quote: '「ありがとうと言われなくても分かります。ドアの前の足音が、答えです。」',
      by: '大阪・生野 · 水曜配食の会 · 現場記録137件', stats: ['12人', '3時間', '40軒']
    },
    zh: {
      place: '成都·玉林', title: '三年，同一段楼梯',
      body: '山坡上的四十户人家。每个周三，提着四十份午餐，爬同一段楼梯。开门的人每次不同，等待的心意却一样。三年前第一次送餐时认识的那位奶奶，现在已经先叫出我的名字。',
      quote: '“不用说谢谢。门口响起脚步声，那就是回答。”',
      by: '成都·玉林 · 周三送餐小组 · 现场记录137条', stats: ['12人', '3小时', '40户']
    },
    es: {
      place: 'Triana, Sevilla', title: 'Tres años, la misma escalera',
      body: 'Cuarenta casas en una cuesta de Triana. Cada miércoles, cuarenta fiambreras y la misma escalera. Quien abre la puerta cambia; la espera nunca. La mujer que conocí en mi primer reparto ahora dice mi nombre antes de que llame.',
      quote: '«No hace falta que diga gracias. Lo oigo en sus pasos junto a la puerta.»',
      by: 'Sevilla · círculo de comidas de los miércoles · 137 notas de campo', stats: ['12', '3 h', '40']
    }
  };

  const STORY_KEYS = ['meals', 'walk', 'dog', 'book', 'clean', 'team'];
  const STORY_IMGS = {
    meals: 'img/story-meal.jpg', walk: 'img/story-walk.jpg', dog: 'img/story-dog.jpg',
    book: 'img/story-book.jpg', clean: 'img/story-clean.jpg', team: 'img/story-team.jpg'
  };

  let cur = 'ko';
  try {
    const saved = localStorage.getItem('gachi.lang');
    if (saved && D[saved]) cur = saved;
  } catch (e) {}

  function t(key, lang) {
    const L = lang || cur;
    const d = D[L] || D.ko;
    return Object.prototype.hasOwnProperty.call(d, key) ? d[key] : (D.ko[key] || '');
  }
  function parts(key, lang) { return String(t(key, lang)).split('|'); }
  function locale(lang) {
    const l = LANGS.filter(function (x) { return x.id === (lang || cur); })[0];
    return l ? l.locale : 'ko-KR';
  }
  function date(ts, lang) {
    try {
      return new Date(ts).toLocaleDateString(locale(lang), { year: 'numeric', month: 'long', day: 'numeric' });
    } catch (e) { return ''; }
  }
  function min(n) {
    const L = lang();
    if (L === 'ko') return n + '분';
    if (L === 'ja') return n + '分';
    if (L === 'zh') return n + '分钟';
    return n + ' min';
  }
  function lang() { return cur; }

  window.I18N = {
    langs: LANGS, t: t, parts: parts, date: date, min: min, lang: lang, locale: locale,
    sig: function (l) { return SIG[l || cur] || SIG.ko; },
    story: function (key, l) {
      const p = parts('story.' + key, l);
      return { img: STORY_IMGS[key], title: p[0], tag: p[1], meta: p[2] };
    },
    stories: function (l) { return STORY_KEYS.map(function (k) { const s = window.I18N.story(k, l); s.key = k; return s; }); },
    set: function (l) {
      if (!D[l]) return cur;
      cur = l;
      try { localStorage.setItem('gachi.lang', l); } catch (e) {}
      applyDocLang(l);
      return cur;
    }
  };

  function applyDocLang(l) {
    const code = l === 'zh' ? 'zh-CN' : l;
    try { document.documentElement.setAttribute('lang', code); } catch (e) {}
  }
  applyDocLang(cur);

  /* 정적 셸(탭·언어바)의 글자를 바꿉니다 */
  function paintChrome() {
    try {
      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        const k = el.getAttribute('data-i18n');
        const v = t(k);
        if (v) el.innerHTML = v;
      });
      document.querySelectorAll('.langbar [data-lang]').forEach(function (b) {
        b.classList.toggle('on', b.getAttribute('data-lang') === cur);
        b.setAttribute('aria-pressed', b.getAttribute('data-lang') === cur ? 'true' : 'false');
      });
      const note = document.querySelector('[data-i18n-note]');
      if (note) note.textContent = t('lang.note');
    } catch (e) {}
  }
  window.GACHI_PAINT_CHROME = paintChrome;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paintChrome);
  else paintChrome();
})();
