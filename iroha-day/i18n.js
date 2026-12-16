// Each row is the Chinese UI key, English, Korean and Japanese.
// Keep user content out of the catalog. {0}, {1} are literal text arguments.
const CampusText=(()=>{
const messages=new Map();
const rows=`
语言|Language|언어|言語
校务处回执|Office receipt|교무실 접수증|職員室の受付控え
伊利特学园 · IROHA DAY 2027|ILLIT Academy · IROHA DAY 2027|아일릿 학원 · IROHA DAY 2027|イリット学園 · IROHA DAY 2027
伊利特学园 · 正在打开校门…|ILLIT Academy · Opening the gates…|아일릿 학원 · 교문을 여는 중…|イリット学園 · 開門中…
加载时间有点长。请在手机浏览器中打开，或换一个入口试试。|Taking a while? Try your phone’s browser or another entrance.|로딩이 길어지면 휴대폰 브라우저나 다른 입구를 이용해 주세요.|読み込みが遅い場合は、スマホのブラウザか別の入口をお試しください。
学生直连入口|Direct entrance|학생 바로가기|学生用入口
GitHub 入口|GitHub entrance|GitHub 입구|GitHub 入口
学园工具栏|Campus tools|학원 도구 모음|学園ツールバー
关闭|Close|닫기|閉じる
跳过序章|Skip|건너뛰기|スキップ
学园信箱|Inbox|학원 우편함|学園ポスト
学园手册|School guide|학원 안내서|学園ガイド
播放音乐|Play music|음악 재생|音楽を再生
ILLIT《Magnetic》· 校园纯音乐版|ILLIT · Magnetic (Instrumental)|아일릿 · Magnetic (연주 버전)|ILLIT · Magnetic（インスト）
播放 {0}|Play {0}|{0} 재생|{0} を再生
暂停 {0}|Pause {0}|{0} 일시 정지|{0} を一時停止
音乐暂时无法播放，请稍后再试。|Music is unavailable. Please try again later.|지금은 음악을 재생할 수 없어요. 잠시 후 다시 시도해 주세요.|音楽を再生できません。しばらくしてからお試しください。
贝扣|Baekko|백꼬|ベッコ
贝扣捧花眨眼|Baekko winking with flowers|꽃을 들고 윙크하는 백꼬|花を抱えてウインクするベッコ
贝扣提篮寻宝|Baekko on a treasure hunt|바구니를 들고 보물을 찾는 백꼬|かごを持って宝探しをするベッコ
贝扣抱着爱心|Baekko hugging a heart|하트를 안은 백꼬|ハートを抱くベッコ
贝扣挥爪欢迎|Baekko waving hello|손을 흔드는 백꼬|手を振るベッコ
贝扣紧张冒汗|Nervous Baekko|긴장한 백꼬|緊張するベッコ
贝扣举爪欢呼|Baekko cheering|환호하는 백꼬|大喜びのベッコ
贝扣抱枕小憩|Baekko taking a nap|낮잠 자는 백꼬|お昼寝中のベッコ
我是贝扣，听见上课铃了吗？|I’m Baekko! Hear the school bell?|난 백꼬야! 수업 종소리 들려?|ぼくはベッコ！ チャイム、聞こえた？
伊利特学园里，连发呆都要记学分。|At ILLIT Academy, even daydreaming earns credits.|아일릿 학원에선 멍하니 있어도 학점을 받아.|イリット学園では、ぼーっとしてても単位がもらえるんだ。
可今年冬天，大家想偷偷办一场生日会。|This winter, we’re planning a surprise party.|이번 겨울엔 다 같이 깜짝 생일 파티를 준비 중이야.|この冬、みんなでこっそり誕生日会を計画中。
寿星是你未来的同班同学，|It’s for your new classmate,|주인공은 너랑 같은 반이 될|主役は、これから同じクラスになる
。|.|야!|だよ！
把一整天送给她，能得几分呢？|How many points is a whole day for her worth?|하루를 선물하면 몇 점을 받을까?|一日まるごとプレゼントしたら、何点かな？
先别急着回答。看，校门口有一封给你的信。|Wait, there’s a letter for you at the gate!|잠깐, 교문 앞에 너한테 온 편지가 있어!|あ、待って。校門に君宛ての手紙が届いてるよ！
拆开来信|Open letter|편지 열기|手紙を開く
继续|Next|다음|次へ
新同学|New student|새 친구|新入生
新生待注册|Pending|등록 전|登録前
伊利特学园入学通知书，2027年1月29日至2月2日，上海。|ILLIT Academy admission letter. Shanghai, Jan 29 – Feb 2, 2027.|아일릿 학원 입학 통지서. 2027년 1월 29일~2월 2일, 상하이.|イリット学園入学通知書。2027年1月29日〜2月2日、上海。
欢迎加入 IROHA 生日班！|Welcome to IROHA’s birthday class!|이로하 생일반에 온 걸 환영해!|IROHA バースデークラスへようこそ！
上海 · 2027.01.29 — 02.02|Shanghai · Jan 29 – Feb 2, 2027|상하이 · 2027.01.29 – 02.02|上海 · 2027.01.29 – 02.02
轻触屏幕，走进校门|Tap to enter the school|화면을 눌러 입학하기|タップして校門をくぐる
本次生日，不计入总分|This birthday won’t be graded|이번 생일은 성적에 반영되지 않아요|この誕生日は、成績に入りません
重温序章|Replay intro|처음 이야기 다시 보기|プロローグを再生
入学通知书|Admission letter|입학 통지서|入学通知書
我的学生证|My student ID|내 학생증|私の学生証
办理学生证|Get student ID|학생증 발급|学生証を作る
我的转校码|My transfer code|내 전학 코드|転校コードを確認
转校码登录|Use transfer code|전학 코드로 로그인|転校コードでログイン
走进校园|Explore campus|캠퍼스 둘러보기|校内を歩く
教学楼公告板|Noticeboard|본관 게시판|校舎の掲示板
去教室选课|Book a session|수업 예약|教室で予約する
我的课桌|My desk|내 책상|私の机
值日生纪念礼|Duty team gift|당번 기념 선물|日直の記念品
生日纸条|Birthday note|생일 쪽지|誕生日メッセージ
幸运探索集章|Stamp hunt|행운의 스탬프 투어|ラッキースタンプラリー
常驻社团|Daily clubs|상시 동아리|毎日の部活動
IROHA DAY · 联网试约。已提交的内容同步至校务处，照片仅在本机保存。|IROHA DAY · Trial bookings. Submissions sync with the school office. Photos stay on this device.|IROHA DAY · 시범 예약입니다. 제출 내용은 교무실에 동기화되며 사진은 이 기기에만 저장됩니다.|IROHA DAY · 予約テスト中。提出内容は職員室と同期され、写真はこの端末にのみ保存されます。
到场须知|Visitor guide|방문 안내|来場案内
刷新云端记录|Sync records|기록 동기화|記録を同期
新生报到|Student check-in|신입생 등록|新入生受付
把名字写在学生证上，今天起我们就是同学啦。|Write your name on your ID. We’re classmates now!|학생증에 이름을 써 줘. 오늘부터 우린 같은 반이야!|学生証に名前を書いてね。今日からクラスメイトだよ！
学科|Department|학과|学科
生日企划科|Party Planning|생일기획과|誕生日企画科
姓名或昵称|Name or nickname|이름 또는 닉네임|名前・ニックネーム
想让同桌怎么称呼你？|What should we call you?|뭐라고 불러 줄까?|何て呼べばいい？
所属|Group|소속|所属
生日筹备委员会|Birthday Team|생일준비위원회|誕生日実行委員会
学生证预览|Student ID preview|학생증 미리보기|学生証プレビュー
上传大头照|Upload photo|사진 올리기|顔写真を選ぶ
使用贝扣|Use Baekko|백꼬로 설정|ベッコにする
缩放|Zoom|확대|拡大
头像大小|Photo size|사진 크기|写真のサイズ
拖动照片调整位置|Drag to move the photo|사진을 끌어 위치를 조절해 주세요|ドラッグして位置を調整
昵称和学籍同步至校务处，照片仅留本机。断线时暂存新生草稿，联网后自动重试。请用测试资料。|Use test details. Your name and ID sync with the office. Photos stay on this device. Offline drafts sync when you reconnect.|테스트 정보를 입력해 주세요. 이름과 학적은 교무실에 동기화되고 사진은 기기에만 저장돼요. 오프라인에서는 임시 저장 후 연결되면 다시 시도해요.|テスト用の情報を入力してください。名前と学籍は職員室と同期し、写真は端末にのみ保存します。オフライン時は下書きを保存し、再接続後に自動で再試行します。
领取学生证|Get my ID|학생증 받기|学生証を受け取る
查看转校码|View transfer code|전학 코드 확인|転校コードを見る
已有学生证？用转校码登录|Already have an ID? Use your transfer code|학생증이 있나요? 전학 코드로 로그인|学生証をお持ちの方は転校コードでログイン
正在准备学生证…|Preparing your ID…|학생증 준비 중…|学生証を準備中…
正在读取照片…|Loading photo…|사진 불러오는 중…|写真を読み込み中…
学生证正在准备，请稍后再试|Your ID is almost ready. Try again in a moment.|학생증을 준비 중이에요. 잠시 후 다시 시도해 주세요.|学生証を準備中です。もう一度お試しください。
正在连接校务处…|Contacting the school office…|교무실 연결 중…|職員室に接続中…
请选择 16 MB 以内的 JPG、PNG 或 WebP 图片。|Choose a JPG, PNG or WebP up to 16 MB.|16MB 이하의 JPG, PNG 또는 WebP 사진을 선택해 주세요.|16 MB 以下の JPG、PNG、WebP 画像を選んでください。
学生证底图未能加载，请刷新页面再试。|The ID template didn’t load. Reload the page.|학생증 양식을 불러오지 못했어요. 새로고침해 주세요.|学生証の台紙を読み込めませんでした。再読み込みしてください。
学生证图片加载失败，请刷新后重试。|Couldn’t load the ID image. Please reload.|학생증 이미지를 불러올 수 없어요. 새로고침해 주세요.|学生証の画像を読み込めませんでした。再読み込みしてください。
修改|Edit|수정|編集
转校码|Transfer code|전학 코드|転校コード
下载学生证|Download ID|학생증 저장|学生証を保存
回到课桌|Back to desk|책상으로|机に戻る
进入校园|Enter campus|입장하기|校内へ
保存学生证|Save your ID|학생증 저장하기|学生証を保存
可保存的电子学生证|Digital student ID|전자 학생증|電子学生証
若浏览器未自动下载，请长按上方图片保存到相册。|If the download doesn’t start, press and hold the image to save it.|자동으로 다운로드되지 않으면 이미지를 길게 눌러 저장해 주세요.|ダウンロードが始まらない場合は、画像を長押しして保存してください。
学生证等待同步|ID pending sync|학생증 동기화 대기 중|学生証の同期待ち
办证资料还在本机，连上校务处后就能领取转校码。|Your draft is on this device. Reconnect to get your transfer code.|신청서가 이 기기에 저장돼 있어요. 교무실에 연결되면 전학 코드를 받을 수 있어요.|申請内容はこの端末にあります。職員室につながると転校コードを受け取れます。
转校手续|Transfer your ID|전학 수속|転校手続き
我是贝扣。用转校码就能在另一台设备上找回学生证、预约和申报记录。照片只留在原设备。|Baekko here! Use your transfer code to retrieve your ID, bookings and submissions on another device. Your photo stays on the original device.|백꼬야! 전학 코드로 다른 기기에서도 학생증, 예약, 신청 내역을 찾을 수 있어. 사진은 원래 기기에만 남아.|ベッコだよ！ 転校コードで別の端末でも学生証・予約・申請記録を呼び出せるよ。写真は元の端末にだけ残るよ。
查看我的转校码|Show my transfer code|내 전학 코드 보기|転校コードを表示
复制转校码|Copy code|코드 복사|コードをコピー
持码者可以查看和修改个人记录，请勿截图公开。|Anyone with this code can view and edit your records. Keep it private.|코드가 있으면 누구나 내 기록을 보고 수정할 수 있어요. 공개하지 마세요.|このコードがあれば誰でも記録の閲覧・変更ができます。公開しないでください。
在此输入已有的转校码|Enter your transfer code|기존 전학 코드 입력|お持ちの転校コード
粘贴转校码|Paste code|코드 붙여넣기|コードを貼り付け
找回学籍|Restore my ID|학적 불러오기|学籍を復元
退出前请先保存转校码，退出后会清除本机照片。|Save your code before signing out. Your local photo will be removed.|로그아웃하기 전에 코드를 저장하세요. 이 기기의 사진은 삭제됩니다.|ログアウト前にコードを保存してください。端末の写真は削除されます。
退出当前学籍|Sign out|로그아웃|ログアウト
请输入完整的 32 位转校码。|Enter all 32 characters of the transfer code.|전학 코드 32자리를 모두 입력해 주세요.|転校コードを32文字すべて入力してください。
将切换学籍并清除当前设备上的照片，请先保管好原转校码。|Switch IDs and clear the photo on this device? Save your old code first.|학적을 바꾸면 이 기기의 사진이 삭제됩니다. 기존 코드를 저장하셨나요?|学籍を切り替えると、この端末の写真が消えます。元の転校コードを保存しましたか？
欢迎回来，{0}！|Welcome back, {0}!|{0}, 다시 만나서 반가워!|{0}、おかえり！
转校码已复制，请妥善保管。|Code copied. Keep it safe.|코드를 복사했어요. 안전하게 보관해 주세요.|コピーしました。大切に保管してください。
请长按上方转校码复制。|Press and hold the code above to copy it.|위 코드를 길게 눌러 복사해 주세요.|上のコードを長押ししてコピーしてください。
已保存转校码？本机学籍与照片将移除，云端记录仍保留。|Saved your code? Signing out removes the local ID and photo. Online records stay safe.|코드를 저장하셨나요? 이 기기의 학적과 사진만 삭제되며 온라인 기록은 유지됩니다.|コードは保存しましたか？ 端末の学籍と写真は削除されますが、オンラインの記録は残ります。
走近公告板|See notices|게시판 보기|掲示板を見る
学园公告板|Noticeboard|학원 게시판|学園掲示板
欢迎入学，{0}！这五天你坐二楼窗边。|Welcome, {0}! Your seat is by the window upstairs.|{0}, 입학을 축하해! 닷새 동안 네 자리는 2층 창가야.|{0}、入学おめでとう！ 5日間、君の席は2階の窓際だよ。
找找字母磁铁下的海报，社团每天都开放。|Look under the letter magnets. Clubs meet every day.|알파벳 자석 아래 포스터를 봐. 동아리는 매일 열려!|文字のマグネットの下を見てね。部活は毎日あるよ。
入学须知|Your school day|입학 안내|入学案内
只来一天也能集齐五枚章。一个人来，贝扣就做你的同桌！|You can collect all five stamps in one day. Coming alone? I’ll sit with you!|하루만 와도 도장 다섯 개를 모을 수 있어. 혼자라면 백꼬가 짝꿍이 되어 줄게!|1日でスタンプを5つ集められるよ。ひとりなら、ベッコが隣に座るね！
每天都有的必修课|Daily classes|매일 열리는 필수 수업|毎日の必修授業
朝会领学生物料，国语课写生日纸条，综合测验答三道小题。放课后可以拍照、交换物料、找字母磁铁。按自己的节奏来。|Pick up your welcome pack at roll call, write a birthday note in language class and try three quiz questions. After class, take photos, trade goodies and find letter magnets at your own pace.|조회 때 웰컴 키트를 받고 국어 시간에 생일 쪽지를 써요. 퀴즈 세 문제를 풀고 방과 후에는 자유롭게 사진을 찍고 굿즈를 교환하며 알파벳 자석을 찾아보세요.|朝の会でグッズを受け取り、国語で誕生日メッセージを書いて、クイズ3問に挑戦。放課後は自分のペースで撮影やグッズ交換、文字のマグネット探しを楽しんでね。
选修与社团|Electives & clubs|선택 수업과 동아리|選択授業と部活
美术角有一张一直等着大家补完的生日拼贴，想贴就贴。摄影社、广播部、舞台研究社全天开放，不必另约。|Add a piece to the birthday collage if you like. The Photo, Radio and Stage clubs are open all day. No extra booking needed.|미술 코너에서는 원할 때 생일 콜라주를 완성해요. 사진부, 방송부, 무대연구부는 별도 예약 없이 종일 열려요.|美術コーナーの誕生日コラージュは自由参加。写真部、放送部、ステージ研究部は終日開放。別途予約は不要です。
怎样选场？|Choosing a session|회차 선택 방법|予約のしかた
上海 · 1 月 29 日至 2 月 2 日，每场 90 分钟、50 席。每人、每个联系方式每天限约一场。周日 15:00 单独标为生日特别场，其他场次均为普通场。|Shanghai, Jan 29 – Feb 2. Each 90-minute session has 50 seats. One session per person and per contact per day. Only Sunday at 15:00 is the birthday special. All times are Shanghai time.|상하이 1월 29일~2월 2일. 회차당 90분, 정원 50명입니다. 1인당, 연락처당 하루 한 회만 예약 가능해요. 일요일 15시만 생일 특별 회차예요. 시간은 상하이 기준입니다.|上海、1月29日〜2月2日。各回90分、定員50名。お一人・連絡先ごとに1日1回まで。日曜15時のみ誕生日特別回です。時間は上海時間です。
当前为联网试约，名额和时间供演示，请使用测试资料。到店安排以正式公告为准。|Trial bookings only. Use test details. Times and seats are for demonstration. Check the official announcement before visiting.|시범 예약입니다. 테스트 정보를 사용해 주세요. 시간과 정원은 예시이며 실제 일정은 공식 공지를 확인해 주세요.|現在は予約テスト中です。日時と定員は仮のものです。テスト用の情報をご使用のうえ、来場時は正式なお知らせをご確認ください。
先办学生证|Get your ID first|학생증 먼저 받기|まずは学生証を作る
教务处|School office|교무실|教務室
选课通知|Bookings|수강 신청|受講案内
每天开放预约|Choose your day|매일 예약 가능|毎日予約受付
写真部|Photo studio|사진실|写真部
摄影社|Photo Club|사진부|写真部
拍一张同款姿势|Strike a pose|포즈 따라 하기|ポーズをまねよう
贝扣的委托|From Baekko|백꼬의 부탁|ベッコのお願い
幸运探索|Lucky Hunt|행운 탐험|幸運探し
找回五枚字母磁铁|Find 5 letters|자석 5개 찾기|文字を5つ探そう
放送室|Studio|방송실|放送室
广播部|Radio Club|방송부|放送部
给 IROHA 点一首歌|A song for IROHA|이로하에게 한 곡|IROHAに一曲
舞台研究社|Stage Club|무대연구부|ステージ研究部
星光投票|Star Vote|별 투표|スター投票
选出你的心动舞台|Pick a stage|최애 무대 고르기|推しステージを選ぶ
生日特别场|Birthday Special|생일 특별 회차|誕生日特別回
切蛋糕 · 随机舞蹈|Cake & dance|케이크와 랜덤 댄스|ケーキとダンス
回到楼下|Back outside|아래층으로|校舎の前へ
去教室坐下|Take a seat|교실로 가기|教室で席に着く
1 月 31 日（周日）15:00 – 16:30|Sun, Jan 31 · 15:00 – 16:30|1월 31일(일) 15:00 – 16:30|1月31日（日）15:00 – 16:30
这是唯一一场和大家一起切蛋糕的班会。|This is the only session where we cut the cake together.|다 같이 케이크를 자르는 유일한 회차예요.|みんなでケーキを切るのはこの回だけです。
15:00　签到，找同桌|15:00 · Check in and meet your classmates|15:00　출석 확인과 짝꿍 찾기|15:00　受付・席探し
凭当场回执领取物料，拍照、交换小卡。|Show your booking for this session to get your goodies, take photos and swap photocards.|해당 회차의 예약 내역을 보여 주고 굿즈를 받아요. 사진도 찍고 포토카드도 교환해요.|この回の予約控えを見せてグッズを受け取り、写真撮影やトレカ交換を楽しもう。
15:15　听前奏，猜舞台|15:15 · Guess the song and choreography|15:15　전주 듣고 무대 맞히기|15:15　イントロでステージ当て
抽一张动作卡，猜是哪一段编舞。15:30 随机舞蹈开始，听到熟悉的副歌可以上场，也可以坐在台下应援。|Draw a move card and guess the choreography. Random play dance begins at 15:30. Join in when you know the chorus or cheer from your seat.|동작 카드로 안무를 맞혀 보세요. 15시 30분부터 랜덤 플레이 댄스가 시작돼요. 좋아하는 후렴에 맞춰 춤추거나 자리에서 응원해도 좋아요.|動きのカードを引いて振り付けを当てよう。15:30からはランダムプレイダンス。好きなサビで踊っても、席から応援してもOK！
16:00　生日班会|16:00 · Class birthday party|16:00　생일 파티|16:00　お誕生日会
唱生日歌、许愿、一起切蛋糕，最后留一张全班合照。|Sing happy birthday, make a wish, cut the cake and take a class photo.|생일 축하 노래를 부르고 소원을 빌어요. 케이크를 자르고 반 단체 사진도 찍어요.|誕生日の歌を歌い、願いを込めてケーキ入刀。最後はクラス写真を撮ろう。
与普通场同时开放，先到先得，不抽签、不需要申请。当天只能选一场，其他场次没有切蛋糕环节。|Bookings open with regular sessions, first come, first served. No lottery or separate application. One session per day. Cake is only at this session.|일반 회차와 동시에 선착순으로 예약해요. 추첨이나 별도 신청은 없어요. 하루 한 회만 선택할 수 있고 케이크 커팅은 이 회차에만 있어요.|通常回と同時に先着順で受付。抽選や別途申請はありません。1日1回まで。ケーキ入刀はこの回限定です。
查看特别场余位|Check special session seats|특별 회차 잔여석 확인|特別回の空席を見る
把 IROHA 的经典姿势拍成一张同桌照。去摄影角挑一张参考图，选个动作自己拍，或者和朋友一起复刻。照片由你自己保存。|Pick an IROHA pose at the photo corner. Try it solo or with a classmate. Keep the photo on your own device.|포토존에서 이로하의 시그니처 포즈를 골라 혼자 또는 친구와 함께 따라 해 봐요. 사진은 직접 보관해 주세요.|撮影コーナーでIROHAの定番ポーズを選んで、ひとりでも友達とでも再現してみよう。写真は自分で保存してね。
今天想复刻哪个姿势？|Which pose will you try?|어떤 포즈를 따라 할까요?|どのポーズにする？
双手托脸|Chin in both hands|꽃받침|両手でほおづえ
脸颊比心|Cheek heart|볼 하트|ほっぺハート
对镜头眨眼|Wink at the camera|카메라에 윙크|カメラにウインク
把一首想推荐给 IROHA 的歌留在放送室。贝扣会把大家的推荐交给值日生整理成歌单。|Leave a song for IROHA. Baekko will ask the duty team to make a playlist of everyone’s picks.|이로하에게 추천하고 싶은 곡을 남겨 주세요. 백꼬가 당번 친구들에게 부탁해 플레이리스트를 만들 거예요.|IROHAにおすすめの曲を残してね。ベッコが日直のみんなに頼んでプレイリストにするよ。
歌曲名和歌手|Song and artist|곡명과 가수|曲名とアーティスト
从你最喜欢的 IROHA 舞台中选一个，写下舞台名或日期，把唯一的一颗星贴给它。改选会替代上一票。|Give your one star to a favorite IROHA performance. Enter its name or date. Changing your pick replaces your vote.|가장 좋아하는 이로하 무대의 이름이나 날짜를 적고 별 한 개를 주세요. 다시 투표하면 이전 선택이 바뀌어요.|大好きなIROHAのステージに星をひとつ。公演名や日付を書いてね。選び直すと前の投票が上書きされます。
★ 我最喜欢的舞台|★ My favorite stage|★ 나의 최애 무대|★ 私の推しステージ
幸运小黑板|Lucky board|행운의 칠판|幸運の黒板
今天哪件小事，让你忍不住觉得自己特别幸运？写下它，也可以抄到现场黑板上。|What made you feel lucky today? Write it here and on the chalkboard at the venue if you like.|오늘 운이 좋다고 느낀 순간을 적어 보세요. 현장 칠판에도 남겨도 좋아요.|今日ラッキーだと思った小さな出来事を書いてみよう。会場の黒板にも書いていいよ。
我的幸运小事|My lucky moment|나의 작은 행운|今日の小さな幸運
国语课 · 生日纸条|Language · Birthday note|국어 · 생일 쪽지|国語 · 誕生日の手紙
如果这张纸条不用打分，你想对 IROHA 说些什么？|If no one were grading this note, what would you tell IROHA?|점수를 매기지 않는다면 이로하에게 어떤 말을 하고 싶나요?|点数がつかない手紙なら、IROHAに何を伝えたい？
仅本人及校务处可见，提交后可修改。|Only you and the office can see this. You can edit it later.|본인과 교무실만 볼 수 있고 제출 후 수정할 수 있어요.|本人と職員室だけが閲覧できます。提出後も編集可能です。
更新记录|Save changes|수정 내용 저장|変更を保存
贴上一颗星|Give a star|별 붙이기|星を貼る
交给贝扣|Give to Baekko|백꼬에게 전달|ベッコに渡す
回到集章卡|Back to stamps|스탬프 카드로|スタンプカードに戻る
查看全部活动|All activities|전체 활동 보기|すべての活動を見る
请先填写内容。|Write something first.|내용을 입력해 주세요.|内容を入力してください。
贝扣收好啦！|Baekko’s got it!|백꼬가 잘 받았어!|ベッコが受け取ったよ！
每天开放的活动室|Daily activities|매일 열리는 활동실|毎日の活動室
一个人也能完成。来任何一场都能参加，不需要额外预约。|Join solo at any session. No extra booking needed.|어느 회차든 혼자 참여할 수 있어요. 따로 예약할 필요 없어요.|どの回でもひとりで楽しめます。追加予約は不要です。
必修课|Required classes|필수 수업|必修授業
朝会领取物料，之后按喜欢的顺序体验。|Collect your welcome pack at roll call, then explore in any order.|조회 때 웰컴 키트를 받고 원하는 순서로 체험해요.|朝の会でグッズを受け取ったら、あとは好きな順番で。
综合测验 · IROHA 小测|IROHA quiz|이로하 퀴즈|IROHA 小テスト
摄影社 · 同款姿势|Photo · Pick a pose|사진부 · 포즈 따라 하기|写真部 · ポーズ再現
广播部 · 推荐歌曲|Radio · Song request|방송부 · 추천곡|放送部 · おすすめ曲
舞台研究社 · 心动舞台|Stage · Cast a vote|무대연구부 · 최애 무대|ステージ研究部 · 投票
幸运黑板 · 今日小事|Lucky board · Today|행운 칠판 · 오늘의 행운|幸運の黒板 · 今日の話
去看看|Explore|보러 가기|見に行く
选修课 · 美术角|Elective · Art corner|선택 수업 · 미술 코너|選択授業 · 美術コーナー
在现场取一张喜欢的拼贴素材，贴进大家共创的生日画里。自由参加，跳过也不影响集章。|Choose a cutout at the venue for our birthday collage. It’s optional and won’t affect your stamps.|현장에서 마음에 드는 조각을 골라 생일 콜라주에 붙여요. 참여는 자유이며 스탬프와 무관해요.|会場で好きな素材を選び、誕生日のコラージュに貼ってね。自由参加で、スタンプには影響しません。
打开幸运探索集章卡|Open stamp card|행운 스탬프 카드 열기|スタンプカードを開く
IROHA 是哪一个组合的成员？|Which group is IROHA in?|이로하가 속한 그룹은?|IROHAが所属するグループは？
贝扣合唱团|Baekko Choir|백꼬 합창단|ベッコ合唱団
学园里播放的是哪首歌的纯音乐版？|Which instrumental plays at school?|학원에서 나오는 연주곡의 원곡은?|学園で流れるインストの曲名は？
IROHA 的生日是？|When is IROHA’s birthday?|이로하의 생일은?|IROHAの誕生日は？
2 月 4 日|Feb 4|2월 4일|2月4日
1 月 31 日|Jan 31|1월 31일|1月31日
IROHA 随堂小测|IROHA pop quiz|이로하 쪽지 시험|IROHA 抜き打ちテスト
答错也没关系。把答案交给贝扣，就算完成这堂课。|It’s fine to miss a question. Hand it to Baekko to finish class.|틀려도 괜찮아. 백꼬에게 제출하면 수업 끝이야!|間違えても大丈夫。ベッコに提出したら授業はおしまい！
交卷|Hand in|제출하기|提出する
测验完成|Quiz complete|퀴즈 완료|テスト終了
一共答对 {0} 道。答案是 ILLIT、Magnetic 和 2 月 4 日。去课桌旁盖 R 章吧！|Score {0}/3. The answers are ILLIT, Magnetic and Feb 4. Get your R stamp by the desk!|3문제 중 {0}개 정답! 답은 아일릿, Magnetic, 2월 4일이야. 책상 옆에서 R 도장을 받아!|3問中{0}問正解！ 答えはILLIT、Magnetic、2月4日。机のそばでRのスタンプを押そう！
查看集章卡|See stamp card|스탬프 카드 보기|スタンプカードを見る
学园校门|School gate|교문|校門
抽出今日幸运签和幸运座位号，寻找入口的贝扣，和校门拍张照。|Draw your fortune and lucky seat number. Find Baekko at the entrance and take a photo by the gate.|행운 쪽지와 좌석 번호를 뽑고 입구의 백꼬를 찾아 교문 앞에서 사진을 찍어요.|おみくじとラッキー座席番号を引き、入口でベッコを探して校門と一緒に写真を撮ろう。
教室课桌|Classroom desk|교실 책상|教室の机
做完 IROHA 小测，在课桌边寻找那只紧张得冒汗的贝扣。|Finish the IROHA quiz, then look for a nervous Baekko by the desk.|이로하 퀴즈를 풀고 책상 옆에서 긴장해 땀 흘리는 백꼬를 찾아요.|IROHAクイズが終わったら、机のそばで緊張して汗をかくベッコを探そう。
去答题|Take quiz|퀴즈 풀기|クイズへ
找到藏着幸运物的通知纸，写下一件今天的小幸运。|Find the poster hiding a lucky charm. Write down a lucky moment from today.|행운의 물건이 숨은 공지를 찾아 오늘의 작은 행운을 적어요.|ラッキーアイテムが隠れたお知らせを探して、今日の幸運をひとつ書こう。
写幸运小事|Write a lucky moment|행운 적기|幸運を書く
生日展示区|Birthday display|생일 전시 구역|誕生日展示エリア
投递一张生日纸条，找到抱着爱心的贝扣。|Leave a birthday note and find Baekko hugging a heart.|생일 쪽지를 남기고 하트를 안은 백꼬를 찾아요.|誕生日の手紙を出して、ハートを抱いたベッコを探そう。
写生日纸条|Write a note|생일 쪽지 쓰기|手紙を書く
学园摄影角|Photo corner|포토존|撮影コーナー
跟着参考图复刻 IROHA 的拍照姿势，留下你的校园纪念照。|Copy an IROHA pose from the examples for a school souvenir photo.|참고 사진 속 이로하의 포즈로 기념사진을 찍어요.|お手本のIROHAのポーズをまねて、記念写真を撮ろう。
挑一个姿势|Pick a pose|포즈 고르기|ポーズを選ぶ
今天会遇到一个同样喜欢这首歌的人。|Today you’ll meet someone who loves this song too.|오늘은 이 노래를 좋아하는 친구를 만날 거야.|今日は同じ曲が好きな子に出会えるよ。
下一张照片，记得把自己也放进去。|Make sure you’re in the next photo too.|다음 사진엔 너도 꼭 함께 찍어!|次の写真には君も写ってね。
抬头看看，或许有一朵像贝扣的云。|Look up. Is that a cloud shaped like Baekko?|하늘을 봐. 백꼬를 닮은 구름이 있을지도 몰라.|見上げてみて。ベッコに似た雲があるかも。
把喜欢的事说出口，会得到一份小惊喜。|Say what you love out loud. A little surprise awaits.|좋아하는 걸 말하면 작은 선물이 기다릴 거야.|好きなことを口にすると、小さなサプライズがあるよ。
你来这里，就是贝扣今天的好运。|You being here is Baekko’s lucky break today.|네가 와 준 게 오늘 백꼬의 행운이야.|君が来てくれたことが、今日のベッコの幸運だよ。
贝扣的幸运探索|Baekko’s Lucky Hunt|백꼬의 행운 탐험|ベッコのラッキー探し
五枚字母磁铁都找到了！带上盖好章的纸卡，去领贝扣贴纸吧。|You found all five letters! Take your stamped paper card to collect a Baekko sticker.|자석 다섯 개를 모두 찾았어요! 도장을 모은 종이 카드로 백꼬 스티커를 받아요.|文字が5つそろったよ！ 紙のスタンプカードを持ってベッコのシールをもらおう。
贝扣的花篮里少了五枚字母磁铁。跟着卡片上的线索，去校园找找看吧。|Five letter magnets fell out of Baekko’s basket. Follow the clues around campus to find them.|백꼬의 꽃바구니에서 알파벳 자석 다섯 개가 사라졌어요. 카드의 힌트를 따라 찾아보세요.|ベッコの花かごから文字のマグネットが5つ消えたよ。カードのヒントを頼りに探してね。
今日幸运签　·　座位 {0}|Today’s fortune · Seat {0}|오늘의 행운 · 좌석 {0}|今日のおみくじ · 座席 {0}
纪念号码，不指定实际座位|Souvenir number only. Seating is open.|기념 번호이며 실제 좌석과 무관해요.|記念番号です。実際の座席指定ではありません。
{0} 章 · 已找到|Stamp {0} · Found|{0} 도장 · 발견|{0} スタンプ · 発見済み
{0} 章 · 看线索|Stamp {0} · Clue|{0} 도장 · 힌트|{0} スタンプ · ヒント
已找到 {0} / 5　·　一天可以全部集齐|Found {0}/5 · Collect all five in a day|{0}/5개 발견 · 하루에 모두 모을 수 있어요|{0}/5個発見 · 1日で全部集められます
已打卡|Done|완료|記録済み
查看线索|See clue|힌트 보기|ヒントを見る
放课后 · 领小贴纸|After class · Sticker pickup|방과 후 · 스티커 받기|放課後 · シール交換
集齐五枚现场印章，凭纸质集章卡兑换贝扣限定贴纸。在小红书或微博带 #IROHA生日学园# 发布打卡内容，向工作人员出示可再领一枚贴纸。|Show your paper card with five venue stamps for a limited Baekko sticker. For an extra sticker, show staff a Xiaohongshu or Weibo post tagged #IROHA生日学园#.|현장 도장 다섯 개를 모은 종이 카드로 백꼬 한정 스티커를 받아요. 샤오홍슈나 웨이보에 #IROHA生日学园# 태그로 인증하고 스태프에게 보여 주면 한 장 더 드려요.|会場のスタンプ5つを集めた紙のカードでベッコ限定シールと交換。小紅書かWeiboで #IROHA生日学园# を付けた投稿をスタッフに見せると、もう1枚もらえます。
电子卡记录探索进度，兑换以现场盖章和工作人员核验为准。发布时记得遮住个人信息。|The digital card tracks progress. Staff will check your paper stamps for rewards. Hide personal details before posting.|전자 카드는 진행 기록용이에요. 교환 시 직원이 종이 카드의 도장을 확인해요. 게시 전 개인 정보는 가려 주세요.|電子カードは進捗の記録用です。交換にはスタッフによる紙のスタンプの確認が必要です。投稿時は個人情報を隠してね。
找到现场字母磁铁，完成任务后在纸卡盖章，再来这里记录。|Find the magnet at the venue, complete the task and stamp your paper card. Then mark it here.|현장 자석을 찾고 미션을 완료해 종이 카드에 도장을 찍은 뒤 여기에 기록해요.|会場でマグネットを探し、課題を終えたら紙のカードにスタンプを押して、ここに記録しよう。
已打卡 · 返回集章卡|Done · Back to card|완료 · 카드로 돌아가기|記録済み · カードに戻る
记录 {0} 章|Log stamp {0}|{0} 도장 기록|{0} を記録
坐下，展开选课表|Open timetable|시간표 펼치기|時間割を開く
01.29 周五|01.29 Fri|01.29 금|01.29 金
01.30 周六|01.30 Sat|01.30 토|01.30 土
01.31 周日|01.31 Sun|01.31 일|01.31 日
02.01 周一|02.01 Mon|02.01 월|02.01 月
02.02 周二|02.02 Tue|02.02 화|02.02 火
普通场|Regular session|일반 회차|通常回
待联网|Offline|오프라인|未接続
同步中|Syncing|동기화 중|同期中
已预约|Booked|예약됨|予約済
余 {0} 席|{0} left|{0}석 남음|残り{0}席
已约满|Full|마감|満席
切蛋糕|Cake|케이크|ケーキ
上海时间 · 联网试约，不作入场凭证|Shanghai time · Trial bookings only. Not valid for entry.|상하이 시간 · 시범 예약이며 입장권으로 사용할 수 없습니다.|上海時間 · 予約テスト中。入場券としては使えません。
未能同步 · 点此重试|Sync failed · Tap to retry|동기화 실패 · 다시 시도|同期失敗 · タップして再試行
時間割表|Timetable|시간표|時間割表
班级|Class|학급|クラス
姓名|Name|이름|氏名
朝会|Roll call|조회|朝の会
午休|Lunch break|점심시간|昼休み
班会|Homeroom|종례|帰りの会
值日|Class duty|당번|当番
时限|Time|시간|時限
每场 50 席　·　每日限一场　·　先到先得|50 seats · One per day · First come, first served|회차당 50석 · 하루 한 회 · 선착순|各回50席 · 1日1回 · 先着順
放课后　／　每天开放|After class · Open daily|방과 후 · 매일 운영|放課後 · 毎日開催
贝扣的幸运探索　·　集齐 I R O H A|Baekko’s Lucky Hunt · Collect I R O H A|백꼬의 행운 탐험 · I R O H A 모으기|ベッコの幸運探し · I R O H A を集めよう
常驻课程　·　摄影社／广播部／舞台研究社|Daily clubs · Photo, Radio & Stage|상시 동아리 · 사진부 / 방송부 / 무대연구부|毎日の部活 · 写真部／放送部／ステージ研究部
1 月 31 日 15:00　·　生日特别场说明|Jan 31, 15:00 · Birthday Special details|1월 31일 15:00 · 생일 특별 회차 안내|1月31日 15:00 · 誕生日特別回のご案内
值日生手册　·　申请进阶礼|Duty log · Apply for a bonus gift|당번 일지 · 특별 선물 신청|日直日誌 · 特典を申し込む
公告板|Board|게시판|掲示板
已取消|Cancelled|취소됨|取消済
本人 1 位|1 guest|본인 1명|本人1名
取消预约|Cancel booking|예약 취소|予約をキャンセル
当天已有预约|Already booked that day|이미 예약한 날짜예요|この日は予約済みです
同一天限约一次，取消后原名额会立即释放。|One booking per day. Cancelling releases your seat immediately.|하루에 한 번만 예약할 수 있어요. 취소하면 좌석이 즉시 풀립니다.|1日1回までです。キャンセルするとすぐに席が開放されます。
这场没有余位了，其他场次也可以参加幸运探索与常驻社团。|This session is full. The stamp hunt and clubs run at every session.|이 회차는 마감됐어요. 다른 회차에서도 행운 탐험과 동아리를 즐길 수 있어요.|この回は満席です。他の回でも幸運探しや部活に参加できます。
查看课表|See timetable|시간표 보기|時間割を見る
确认选课|Review session|선택한 회차 확인|予約内容の確認
含猜歌、自由随舞、唱生日歌和一起切蛋糕。无需额外申请。|Guess the song, join the dance, sing happy birthday and cut the cake together. No separate sign-up.|노래 맞히기, 랜덤 댄스, 생일 축하 노래와 케이크 커팅이 포함돼요. 별도 신청은 필요 없어요.|曲当て、自由参加のダンス、誕生日の歌、ケーキ入刀を楽しめます。別途申請は不要です。
普通场自由体验课程、社团与集章，不含切蛋糕或集体活动。|Explore classes, clubs and the stamp hunt at your own pace. Regular sessions have no cake cutting or group activities.|수업, 동아리, 스탬프 투어를 자유롭게 즐겨요. 일반 회차에는 케이크 커팅과 단체 활동이 없어요.|授業、部活、スタンプラリーを自由に楽しめます。通常回にはケーキ入刀や団体活動はありません。
联系方式|Contact|연락처|連絡先
邮箱|Email|이메일|メール
手机号|Mobile|휴대폰|携帯番号
试约信息同步至校务处，授权审核员可查看联系方式。来信仅在学园信箱模拟送达。|Trial bookings sync with the school office. Authorized reviewers can see your contact details. Messages appear only in the school inbox.|예약 내역은 교무실과 동기화되며 승인된 담당자가 연락처를 볼 수 있어요. 알림은 학원 우편함에서만 모의 발송돼요.|予約内容は職員室と同期され、担当者が連絡先を確認できます。通知は学園ポスト内のみの模擬配信です。
联网试约，请使用虚拟信息。暂不发真实邮件或短信，也不作为正式入场凭证。|Use test details only. No emails or texts will be sent. This trial booking is not an admission pass.|테스트 정보를 사용해 주세요. 실제 이메일과 문자는 발송되지 않으며 입장권으로 쓸 수 없어요.|架空の情報をご使用ください。実際のメールやSMSは送信されません。入場券としては使えません。
确认预约|Confirm booking|예약 확정|予約を確定
11 位演示手机号|11-digit test number (China)|중국 테스트 번호 11자리|テスト用の中国携帯番号（11桁）
请填写 11 位手机号。|Enter an 11-digit Chinese mobile number.|중국 휴대폰 번호 11자리를 입력해 주세요.|中国の携帯番号を11桁で入力してください。
选课成功|Booking confirmed|예약 완료|予約完了
回执已经夹进课本。下课后，记得来学园信箱看看。|Your pass is tucked in your textbook. Check your inbox after class!|교과서에 예약증을 끼워 뒀어. 수업 끝나고 우편함도 확인해 봐!|予約控えを教科書に挟んだよ。放課後に学園ポストを見てね。
联网试约 · 请保存转校码以便换设备。|Trial booking · Save your transfer code to switch devices.|시범 예약 · 다른 기기에서 사용하려면 전학 코드를 저장하세요.|予約テスト中 · 端末変更に備えて転校コードを保存してください。
回到我的课桌|Back to my desk|내 책상으로|自分の机に戻る
选课预约|Book|수업 예약|授業予約
我的预约|My bookings|내 예약|予約一覧
进阶礼|Bonus gift|특별 선물|特典
探索集章|Stamps|스탬프|スタンプ
学生证|Student ID|학생증|学生証
常驻活动|Activities|상시 활동|常設活動
课本还没有夹进回执。去选一节课，和 IROHA 做同学吧。|Your textbook has no passes yet. Book a class with IROHA!|아직 예약증이 없어요. 수업을 예약하고 이로하와 같은 반이 되어 봐요!|まだ予約控えがありません。授業を選んでIROHAのクラスメイトになろう！
已取消的预约（{0}）|Cancelled bookings ({0})|취소한 예약 ({0})|キャンセル済みの予約（{0}）
联网试约 · 仅用于测试。|Trial bookings · For testing only.|시범 예약 · 테스트 전용|予約テスト · 試用のみ
打开选课表|Open timetable|시간표 열기|時間割を開く
确定取消这节课？|Cancel this booking?|예약을 취소할까요?|この予約を取り消しますか？
保留预约|Keep booking|예약 유지|予約を残す
确认取消|Yes, cancel|취소 확정|取消を確定
值日生手册 · 进阶礼|Duty log · Bonus gift|당번 일지 · 특별 선물|日直日誌 · 特典
放课后，和我一起把大家的心意装订成册吧。来值日簿签个名，就可以申请纪念礼。|Help me bind everyone’s wishes into a book after class. Sign the duty log to apply for a gift.|방과 후에 다 같이 축하의 마음을 책으로 엮어 보자. 당번 일지에 서명하면 선물을 신청할 수 있어.|放課後、みんなの思いを一冊にまとめよう。日直日誌にサインすると記念品を申し込めるよ。
申请通过啦！记得看看校务处的留言。|Approved! Check the note from the school office.|승인됐어! 교무실 메시지를 확인해 봐.|承認されたよ！ 職員室からのメッセージを見てね。
值日簿退回来了。看看校务处的留言，改好后再交一次吧。|The log came back. Read the office note, make changes and try again.|당번 일지가 돌아왔어. 교무실 메시지를 읽고 고쳐서 다시 내 보자.|日誌が戻ってきたよ。職員室のコメントを読んで直してから、もう一度出そう。
值日簿已经交上去啦，贝扣陪你等回信。|Log submitted. Baekko will wait with you for a reply.|일지를 제출했어. 백꼬랑 같이 답장을 기다리자.|日誌を提出したよ。ベッコと一緒に返事を待とう。
校务处单独审核，礼物和具体领取条件待公布。申请结果不影响任何场次的预约。|The office reviews gifts separately. Gift details and pickup rules will be announced later. Your bookings are unaffected.|교무실에서 별도 심사해요. 선물과 수령 조건은 추후 공지되며 결과는 예약에 영향을 주지 않아요.|職員室で個別に審査します。特典と受取条件は後日発表。審査結果は予約に影響しません。
已通过|Approved|승인됨|承認済み
待审核|Pending|심사 중|審査中
已退回|Returned|반려됨|差し戻し
已收录|Recorded|기록됨|記録済み
已签名|Signed|서명 완료|署名済み
值日生签名|Your signature|당번 서명|日直の署名
值日记录（选填）|Duty notes (optional)|당번 기록 (선택)|日直メモ（任意）
我想负责装订生日班刊。|I’d like to bind the birthday book.|생일 학급지 제본을 맡고 싶어요.|誕生日の学級誌を製本したいです。
重新申请|Apply again|다시 신청|再申請
签名并申请进阶礼|Sign and apply|서명하고 선물 신청|署名して特典を申し込む
刷新审核结果|Check status|심사 결과 확인|審査結果を更新
校务处有一封新邮件，请查收|New email from the school office|교무실에서 이메일이 왔어요|職員室からメールが届きました
校务处有一封新短信，请查收|New text from the school office|교무실에서 문자가 왔어요|職員室からSMSが届きました
信箱里静悄悄的，贝扣正抱着枕头打盹。|The inbox is quiet. Baekko’s taking a nap.|우편함이 조용하네. 백꼬는 베개를 안고 졸고 있어.|ポストは静か。ベッコは枕を抱いてうとうと。
回信还在路上。先去社团逛逛，稍后再回来看看吧。|Your reply is on the way. Visit the clubs and check back soon.|답장이 오는 중이에요. 동아리를 둘러보고 다시 와 주세요.|返事はもうすぐ。部活をのぞいてから戻ってきてね。
先去教室选一节课，校务处就知道该把回信送到哪里了。|Book a class first so the office knows where to send your reply.|먼저 수업을 예약하면 교무실에서 답장을 보낼 곳을 알 수 있어요.|授業を予約すると、職員室が返事の送り先を確認できるよ。
去公告板|See notices|게시판으로|掲示板へ
去选课|Book a session|수업 예약|授業を予約
模拟短信 · 收件人 {0} · {1}|Simulated SMS · To {0} · {1}|모의 문자 · 받는 사람 {0} · {1}|模擬SMS · 宛先 {0} · {1}
模拟邮件 · 收件人 {0} · {1}|Simulated email · To {0} · {1}|모의 이메일 · 받는 사람 {0} · {1}|模擬メール · 宛先 {0} · {1}
伊利特学园校务处|ILLIT Academy Office|아일릿 학원 교무실|イリット学園職員室
关于第 0204 号申请的回函|Reply to application 0204|제0204호 신청 답신|申請第0204号への回答
【伊利特学园】生日班会申请已退回。请返回学园信箱查看退件理由，与同班同学一起补交材料。|[ILLIT Academy] The birthday party proposal was returned. Check the school inbox for details and resubmit with your classmates.|[아일릿 학원] 생일 파티 신청이 반려됐습니다. 우편함에서 사유를 확인하고 반 친구들과 함께 자료를 보완해 주세요.|【イリット学園】誕生日会の申請が差し戻されました。学園ポストで理由を確認し、クラスのみんなで追加資料を提出してください。
{0}，你好。|Hello, {0}.|{0} 님, 안녕하세요.|{0}さん、こんにちは。
我们收到了筹备委员会的生日班会申请。很遗憾，申请表上有一项无法认定。请全班同学回到学园，查阅随信附上的退件通知书。|We received the committee’s proposal for a birthday party. One item needs clarification. Please return to school with your classmates and read the attached notice.|준비위원회의 생일 파티 신청을 받았습니다. 확인이 필요한 항목이 하나 있습니다. 반 친구들과 학원에 돌아와 첨부된 반려 안내문을 읽어 주세요.|実行委員会の誕生日会申請を受け取りました。確認できない項目がひとつあります。クラス全員で学園に戻り、同封の差し戻し通知を確認してください。
查看退件通知|Read return notice|반려 안내 보기|差し戻し通知を見る
站内模拟送达，未实际发送短信。|Simulated delivery only. No text was sent.|모의 발송이며 실제 문자는 보내지 않았습니다.|模擬配信です。実際のSMSは送信されていません。
站内模拟送达，未实际发送邮件。|Simulated delivery only. No email was sent.|모의 발송이며 실제 이메일은 보내지 않았습니다.|模擬配信です。実際のメールは送信されていません。
生日会申请退件通知|Party proposal returned|생일 파티 신청 반려 안내|誕生日会申請の差し戻し
致 IROHA 生日筹备委员会|To the IROHA Birthday Committee|이로하 생일 준비위원회 귀중|IROHA 誕生日実行委員会 御中
退 件|Returned|반 려|差し戻し
申请事项　为 IROHA 举办生日班会|Proposal · A class birthday party for IROHA|신청 내용　이로하 생일 파티 개최|申請内容　IROHAの誕生日会の開催
退件理由　“预期成绩”一栏留空，无法核算学分。请补充活动成果后再次申报。|Reason · The expected grade is blank, so we can’t award credits. Please describe the outcome and resubmit.|반려 사유　예상 성적란이 비어 있어 학점을 계산할 수 없습니다. 활동 성과를 적어 다시 제출해 주세요.|理由　「予想成績」が空欄のため単位を計算できません。活動の成果を追記して再申請してください。
贝扣在纸背上写了两行字|Baekko wrote two lines on the back|백꼬가 뒷면에 두 줄을 적었어요|裏にベッコのメモが2行
“如果一首歌唱完，大家还想留下来，再唱一遍呢？|“What if we finish a song and everyone stays to sing it again?|“노래가 끝났는데 다들 남아서 한 번 더 부르고 싶다면?|「歌い終わっても、みんなが残ってもう一度歌いたいと思ったら？
我们就把这些没法打分的事，一件一件写给他们看吧。”|Let’s tell them about all the things no grade can measure.”|그렇게 점수를 매길 수 없는 일들을 하나씩 적어 보자.”|そんな点数をつけられないことを、ひとつずつ書いてみようよ」
查看我的申报页|View my page|내 신청서 보기|自分のページを見る
一起补交申报材料|Add your page|함께 자료 보완하기|みんなで追記する
查看班级申报册|View class book|학급 신청 모음집 보기|クラスの申請集を見る
不计分的活动申报表|A proposal without grades|점수 없는 활동 신청서|点数のない活動申請書
每人写一件想为 IROHA 做的事，和一个无法用分数衡量的结果。这份材料只用于生日班刊，不影响特别场抢票。|Write one thing you’d like to do for IROHA and one outcome a grade can’t measure. This is for the birthday book only. It won’t affect special session bookings.|이로하를 위해 하고 싶은 일 하나와 점수로 표현할 수 없는 결과를 적어 주세요. 생일 학급지에만 사용하며 특별 회차 예약에는 영향이 없어요.|IROHAのためにしたいことをひとつ、点数で表せない結果をひとつ書いてね。誕生日の学級誌用で、特別回の予約には影響しません。
想和大家一起做的事|What we could do together|다 같이 하고 싶은 일|みんなでしたいこと
把全班的祝福折成纸飞机|Fold our wishes into paper planes|반 친구들의 축하를 종이비행기로 접기|みんなのお祝いの言葉を紙飛行機にする
我们期待的结果|What we hope will happen|기대하는 결과|期待する結果
等她拆到最后一架，还能听见大家的笑声。|She can still hear us laughing as she unfolds the last one.|마지막 하나를 펼칠 때도 우리 웃음소리가 들리면 좋겠어요.|最後の一機を開いたときも、みんなの笑い声が聞こえる。
审核通过后，同意在班级申报册展示昵称与本页内容|After approval, show my nickname and this page in the class book.|승인 후 학급 신청 모음집에 닉네임과 이 페이지 내용 공개에 동의합니다.|承認後、ニックネームとこの内容をクラスの申請集に掲載することに同意します。
署名 {0} · 默认只交给校务处审核。请勿填写私人联系方式。|By {0} · Only the office sees this by default. Leave out personal contact details.|작성자 {0} · 기본적으로 교무실만 확인해요. 개인 연락처는 적지 마세요.|署名 {0} · 初期設定では職員室のみが確認します。連絡先は書かないでください。
更新我的一页|Update my page|내 페이지 갱신|自分のページを更新
提交我的一页|Submit my page|내 페이지 제출|自分のページを提出
班级申报册|Class book|학급 신청 모음집|クラスの申請集
贝扣正在收齐大家的材料…|Baekko is gathering everyone’s pages…|백꼬가 모두의 자료를 모으고 있어요…|ベッコがみんなの資料を集めています…
本次生日，不计入总分。|This birthday won’t be graded.|이번 생일은 성적에 반영되지 않아요.|この誕生日は、成績に入りません。
第 0204 号申请 · 已收到 {0} 页|Application 0204 · {0} pages received|제0204호 · {0}쪽 접수|申請第0204号 · {0}ページ受領
我的一页|My page|내 페이지|私のページ
修改我的一页|Edit my page|내 페이지 수정|自分のページを編集
同学们的答卷|Classmates’ pages|친구들의 답안|みんなの答え
只展示已同意公开、经校务处审核的最新 100 页。|Only the 100 latest approved pages with consent are shown.|공개에 동의하고 승인된 최신 100페이지만 표시해요.|公開に同意し、承認された最新100ページのみ表示します。
刷新申报册|Refresh book|모음집 새로고침|申請集を更新
暂时无法同步|Couldn’t sync|동기화 실패|同期できません
重试|Retry|다시 시도|再試行
打开 GitHub 入口|Open GitHub entrance|GitHub 입구 열기|GitHub 入口を開く
打开学生直连入口|Open direct entrance|학생 바로가기 열기|学生用入口を開く
此浏览器无法保存草稿，请不要关闭页面。|This browser can’t save drafts. Keep this page open.|임시 저장이 안 돼요. 페이지를 닫지 마세요.|下書きが保存できません。画面を閉じないでください。
请保管好转校码，本浏览器无法保存登录。|Save your code. This browser can’t keep you signed in.|로그인이 유지되지 않아요. 전학 코드를 보관해 주세요.|ログインを保持できません。転校コードを保管してください。
学生证草稿已保存在本机。|ID draft saved on this device.|학생증 초안을 이 기기에 저장했습니다.|学生証の下書きを端末に保存しました。
草稿仅保留在当前页面。|Draft saved on this page only.|이 페이지에만 임시 저장됩니다.|この画面にのみ下書きが残ります。
可先逛校园，恢复连接后会自动办理。|Explore while we reconnect. We’ll retry automatically.|둘러보는 동안 연결되면 자동으로 신청합니다.|校内を見て回れます。再接続後に自動で申請します。
预约和提交需联网确认。|Bookings and submissions need an online confirmation.|예약과 제출에는 온라인 확인이 필요합니다.|予約と提出にはオンラインでの確認が必要です。
重新连接|Reconnect|다시 연결|再接続
检测连接|Test connection|연결 확인|接続テスト
已办证的同学换入口时，请用转校码找回学籍。|Use your transfer code if you change entrances.|입구를 바꾸면 전학 코드로 학적을 찾으세요.|入口を変える場合は転校コードで復元してください。
暂时无法同步，请重试。|Sync failed. Try again.|동기화 실패. 다시 시도해 주세요.|同期できません。再試行してください。
当前设备已离线。|You’re offline.|오프라인 상태입니다.|オフラインです。
未能收到校务处回执。|No reply from the office.|교무실 응답이 없습니다.|職員室からの応答がありません。
请重新输入转校码。|Enter the code again.|전학 코드를 다시 입력해 주세요.|転校コードを再入力してください。
已连上校务处，学生证办理成功。|Back online. Your ID is ready!|연결됐어요. 학생증 발급 완료!|再接続しました。学生証ができました！
已同步最新记录。|Records synced.|기록을 동기화했어요.|記録を同期しました。
进阶礼有新结果，请查看值日生手册。|Gift update! See the duty log.|선물 심사 결과를 당번 일지에서 확인하세요.|特典の審査結果を日直日誌で確認してください。
申报材料有新结果，请查看学园信箱。|Proposal update! Check your inbox.|신청 결과를 우편함에서 확인하세요.|申請の結果を学園ポストで確認してください。
学生证尚未同步，本次操作未提交。请重新连接后再试。|ID not synced. Nothing was submitted. Reconnect and try again.|학생증 동기화 전이라 제출되지 않았어요. 연결 후 다시 시도해 주세요.|学生証が未同期のため送信されていません。再接続後にお試しください。
待联网确认|Pending sync|연결 대기 중|同期待ち
修改尚未确认，请重新连接后再提交。|Changes unconfirmed. Reconnect and submit again.|수정이 확인되지 않았어요. 다시 연결해 제출해 주세요.|変更が未確認です。再接続して提出してください。
预约结果未知，请先查看「我的预约」。|Booking unconfirmed. Check My bookings first.|예약 여부를 내 예약에서 먼저 확인하세요.|予約一覧で結果を確認してください。
未收到确认，请重连后核对。|Reconnect to check the result.|재연결 후 결과를 확인하세요.|再接続して結果を確認してください。
正在连接校务处。|Contacting the school office.|교무실에 연결 중입니다.|職員室に接続中です。
贝扣正在翻找你的课本…|Baekko is looking for your textbook…|백꼬가 교과서를 찾고 있어요…|ベッコが教科書を探しています…
尚未连上校务处，请在手册中刷新云端记录。|Offline. Use Sync records in the school guide.|오프라인 상태예요. 학원 안내서에서 동기화해 주세요.|未接続です。学園ガイドから記録を同期してください。
请检查填写的内容。|Check your answers.|입력 내용을 확인해 주세요.|入力内容をご確認ください。
来源不受支持。|Use the official student entrance.|공식 학생 입구를 이용해 주세요.|公式の学生用入口をご利用ください。
教务系统未连接。|School office offline.|교무실 연결이 끊어졌어요.|職員室がオフラインです。
请输入完整的转校码。|Enter the complete transfer code.|전학 코드 전체를 입력하세요.|転校コードをすべて入力してください。
转校码未找到，请重新核对。|Transfer code not found. Check it and try again.|전학 코드를 찾을 수 없어요. 다시 확인해 주세요.|転校コードが見つかりません。ご確認ください。
校务处来信尚未送达。|The letter hasn’t arrived yet.|아직 편지가 오지 않았어요.|手紙はまだ届いていません。
请核对邮箱或手机号。|Check your email or mobile number.|이메일 또는 휴대폰 번호를 확인해 주세요.|メールアドレスか携帯番号をご確認ください。
场次已满，或本人、该联系方式当天已有预约。请刷新课表。|Full session, or you or this contact already booked that day. Refresh the timetable.|마감됐거나 본인 또는 같은 연락처로 이미 예약한 날짜예요. 시간표를 새로고침하세요.|満席、または本人か同じ連絡先でその日に予約済みです。時間割を更新してください。
未找到此活动。|Activity not found.|활동을 찾을 수 없어요.|活動が見つかりません。
这份申请已受理，请刷新查看进度。|Already submitted. Refresh to check progress.|이미 접수됐어요. 새로고침해 주세요.|受付済みです。更新してご確認ください。
请求格式无效。|Invalid request.|잘못된 요청입니다.|無効なリクエストです。
校务处暂时忙碌，请稍后刷新。|The office is busy. Refresh in a moment.|교무실이 바빠요. 잠시 후 새로고침해 주세요.|職員室が混み合っています。しばらくしてから更新してください。
请填写此项。|Please complete this field.|이 항목을 입력해 주세요.|この項目を入力してください。
请选择一项。|Choose an option.|하나를 선택해 주세요.|ひとつ選んでください。
请填写有效邮箱。|Enter a valid email address.|올바른 이메일 주소를 입력해 주세요.|有効なメールアドレスを入力してください。
请从学园学生页操作。|Use the student page.|학생 페이지를 이용해 주세요.|学生ページから操作してください。
提交内容过长。|Submission too long.|내용이 너무 길어요.|文字数が多すぎます。
请检查表单。|Check the form.|양식을 확인해 주세요.|フォームをご確認ください。
此入口只办理学生事务。|This entrance is for students only.|학생 전용 입구입니다.|学生専用の入口です。
  `.trim().split('\n');
for(const row of rows){
 const values=row.split('|');
 if(values.length!==4||messages.has(values[0]))throw Error('Invalid translation: '+values[0]);
 messages.set(values[0],values);
}
const codes=['zh','en','ko','ja'], labels=['中文','English','한국어','日本語'],short=['中文','EN','한국어','日本語'];
const storage='iroha:student:language';
let locale=0;
try{locale=Math.max(0,codes.indexOf(localStorage.getItem(storage)))}catch{}
function t(key,...args){
 const value=messages.get(key)?.[locale]??key;
 return args.length?value.replace(/\{(\d+)\}/g,(_,i)=>args[i]??''):value;
}
function select(){
 return '<label class="langPick"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><b aria-hidden="true"></b><select class="language" aria-label="语言">'+codes.map((code,i)=>'<option value="'+code+'" lang="'+code+'">'+labels[i]+'</option>').join('')+'</select></label>';
}
// Keep the original copy on each text node, never rebuild a form on a language change.
const originals=new WeakMap();
function binding(node,prop,read,write){
 const value=read();
 if(!value)return;
 let map=originals.get(node);
 const old=map?.[prop];
 const original=old?.last===value?old.original:value;
 const key=original.trim();
 if(!messages.has(key))return;
 const next=original.replace(key,()=>t(key));
 if(!map){map={};originals.set(node,map)}
 map[prop]={original,last:next};
 if(next!==value)write(next);
}
function refresh(root){
 if(!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 for(let node; (node=walker.nextNode());){
  if(!node.data.trim()||node.parentElement.closest('textarea,select,script,style,code,[data-original],[data-copy],.signed,.object i,[data-slot],#syncState'))continue;
  binding(node,'text',()=>node.data,value=>node.data=value);
 }
 for(const el of root.querySelectorAll('[data-copy]')){
  const [key,...args]=JSON.parse(el.dataset.copy);
  const text=t(key,...args);
  const value=el.parentElement.classList.contains('head')?text.replace(' ','\n'):text;
  if(el.textContent!==value)el.textContent=value;
 }
 for(const el of root.querySelectorAll('[aria-label],[title],[placeholder],[alt]')){
  if(el.hasAttribute('data-slot')||el.hasAttribute('data-stamp'))continue;
  for(const attr of ['aria-label','title','placeholder','alt'])if(el.hasAttribute(attr))
   binding(el,attr,()=>el.getAttribute(attr),value=>el.setAttribute(attr,value));
 }
 for(const el of root.querySelectorAll('[data-stamp]')){
  el.setAttribute('aria-label',t(el.classList.contains('stamped')?'{0} 章 · 已找到':'{0} 章 · 看线索',el.dataset.stamp))
 }
 for(const el of root.querySelectorAll('[data-auto]'))el.value=t(el.dataset.auto);
 for(const el of root.querySelectorAll('.language')){
  el.value=codes[locale];el.previousElementSibling.textContent=short[locale];
 }
 for(const el of root.querySelectorAll('.timetable')){
  el.dataset.label=t('時間割表');el.querySelector('.head b').dataset.label=t('时限');
 }
}
function activate(language){
 const i=codes.indexOf(language);
 if(i!==-1){locale=i;try{localStorage.setItem(storage,language)}catch{}}
 document.documentElement.lang=['zh-CN','en','ko','ja'][locale];
 document.title=t('伊利特学园 · IROHA DAY 2027');
 refresh(document.body);
}
document.addEventListener('input',e=>{
 if(e.target.matches('input,textarea')){
  e.target.removeAttribute('data-auto');e.target.setCustomValidity('');
 }
});
document.addEventListener('invalid',e=>{
 const el=e.target;
 if(!el.matches('input,textarea'))return;
 el.setCustomValidity('');
 if(el.validity.valueMissing)el.setCustomValidity(t(el.type==='radio'?'请选择一项。':'请填写此项。'));
 else if(el.type==='email'&&el.validity.typeMismatch)el.setCustomValidity(t('请填写有效邮箱。'));
},true);
document.addEventListener('change',e=>{
 if(e.target.matches('input[type=radio]'))for(const r of e.target.form.querySelectorAll('input[type=radio]'))r.setCustomValidity('');
});
return {t,select,refresh,activate,language:()=>codes[locale]};
})();
