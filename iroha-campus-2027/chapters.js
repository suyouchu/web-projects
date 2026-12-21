
;
// Each row is the Chinese UI key, English, Korean and Japanese.
// Keep user content out of the catalog. {0}, {1} are literal text arguments.
const CampusText=(()=>{
const messages=new Map();
const rows=`
叮咚！我是值日生贝扣。上海的 IROHA 生日咖啡厅，1 月 29 日到 2 月 2 日开课！|Ding dong! Beikou here. IROHA’s birthday café in Shanghai opens Jan 29 to Feb 2!|딩동! 오늘의 당번 베이커우야. 상하이 이로하 생일 카페는 1월 29일부터 2월 2일까지 열려!|キンコン！日直のベイコウだよ。上海のいろは生誕カフェは1月29日から2月2日まで！
想来现场？先办学生证，我带你去教室。课表上的每一格，都是一场 90 分钟的聚会。|Coming in person? Get your ID and follow me to class. Each timetable slot is one 90-minute visit.|직접 올 거야? 학생증을 만들고 교실로 가자. 시간표 한 칸이 90분짜리 모임이야.|会場に来る？学生証を作って教室へ行こう。時間割のひと枠が90分の集まりだよ。
来不了上海也有你的座位。选「线上入班」就好。快拆信，我有个秘密想请你帮忙！|Can’t travel? Choose the online class. Open the letter! I need your help with a secret.|상하이에 못 와도 온라인 반에 자리가 있어. 편지를 열어 봐! 비밀 부탁이 있어.|上海に来られなくてもオンラインクラスがあるよ。手紙を開けて！内緒のお願いがあるんだ。
跟贝扣去预约|Book with Beikou|베이커우와 예약하기|ベイコウと予約へ
先看选课通知，再去教室选日期和时段。社团都含在这一场里。|Read the booking notice, then pick a date and time in class. All clubs are included.|수강 공지를 보고 교실에서 날짜와 시간을 골라. 동아리도 모두 포함돼.|お知らせを読んで教室で日時を選んでね。どの部活にも参加できるよ。
去教室预约|Book in class|교실에서 예약|教室で予約する
收下 O 章|Collect O|O 도장 받기|O のスタンプをもらう
来上海的第一步，打开课表，选一个有余席的时间。|Visiting Shanghai? Open the timetable and pick an available slot.|상하이에 온다면 시간표에서 자리가 있는 시간을 골라 봐.|上海に来るなら、時間割から空いている時間を選ぼう。
线下预约|Book a visit|현장 예약|来場予約
校务处退回了生日申请！快跟我拆信，看看缺了什么。|Our birthday plan came back! Let’s read the letter and see why.|생일 신청서가 반려됐어! 편지를 열고 이유를 보자.|誕生日の申請が戻ってきたよ！手紙を開けてみよう。
喜欢怎么打分呢？把你的故事借给我，补进申请书吧。|Can you grade affection? Let’s add your story to our application.|좋아하는 마음에 점수를 매길 수 있을까? 신청서에 네 이야기를 더해 줘.|好きな気持ちは何点？申請書に君の物語を書き足そう。
补交材料|Add a story|자료 보완|追記する
名字拼好啦！去屋顶，用五颗星给她点亮一扇窗吧。|The name is complete! Take the stars up to the roof and light a window.|이름 완성! 옥상으로 가서 별 다섯 개로 창문을 밝혀 보자.|名前がそろった！屋上で五つの星を窓の灯りにしよう。
一阵风吹乱了我的魔法。陪我去校门找第一枚字母吧。|The wind swept my spell away! Look for the first letter by the gate.|바람에 마법이 흩어졌어. 교문에서 첫 글자를 찾아보자.|風で魔法が飛んじゃった。校門に最初の文字を探しに行こう。
去校门找 I|Find I at the gate|교문에서 I 찾기|校門で I を探す
咦，你的课桌里有倒带声。拉开桌肚听听？|A tape rewinding inside your desk? Open the drawer and listen.|책상 속에서 되감기 소리가 나. 서랍을 열어 볼까?|机から巻き戻す音がする。引き出しを開けてみる？
还有一枚字母留在教学楼。陪我回去看看吧。|One letter is still in the school building. Let’s go back together.|학교 건물에 글자가 하나 더 있어. 같이 돌아가 보자.|校舎にまだ一文字残ってるよ。一緒に戻ろう。
听，广播室在征集生日歌。陪我去点一首吧！|They’re taking requests for the birthday playlist. Pick a song!|생일 노래를 신청받는대. 한 곡 골라 봐!|誕生日の曲を募集中だって。リクエストしよう！
最后一份礼物飞上了屋顶，跟着我的爪印走！|One present flew onto the roof. Follow my paw prints!|선물이 옥상으로 날아갔어. 내 발자국을 따라와!|プレゼントが屋上まで飛んだよ。足跡をたどって！
糟啦！我想把 IROHA 的名字变成烟花，却把五个字母吹散了。|Oops! I tried to turn IROHA’s name into fireworks. All five letters flew away!|앗! IROHA를 불꽃으로 만들려다 다섯 글자가 흩어졌어.|しまった！IROHAを花火にするはずが、五つの文字が飛んじゃった。
一起把它们找回来吧。五分钟后，记得回学园信箱查收生日申请的回音。|Help me find them! Check the school inbox in five minutes for the reply to our proposal.|함께 찾자! 5분 뒤 학교 우편함에서 생일 신청 답장을 확인해 줘.|一緒に探そう！5分後に学園のポストに返事が来るよ。
回执夹好啦！刚才我的魔法出了点小差错，能帮帮我吗？|Your pass is safe! A spell just went a little wrong. Can you help?|예약표를 챙겼어! 내 마법이 어긋났는데 도와줄래?|予約票はしまったよ！魔法を間違えちゃって。助けてくれる？
听贝扣的秘密|Hear Beikou’s secret|베이커우의 비밀 듣기|ベイコウの秘密を聞く
一起找彩蛋|Start the hunt|보물찾기 시작|宝探しへ
校园小卖部|School shop|학교 매점|購買部
校园币 × {0}|School coins × {0}|학교 코인 × {0}|学園コイン × {0}
校园币还不够，去集章吧。|Collect another stamp to earn coins.|도장을 더 모아 코인을 받아요.|スタンプを集めてコインを増やそう。
点灯档案|Light archive|불빛 기록|灯りの記録
这一年的灯光已珍藏。|These lights are part of our archive.|이 해의 불빛은 기록으로 남아 있어요.|この年の灯りは大切に保存されています。
集齐 204 盏灯，解锁生日灯光秀。|At 204 lights, a birthday light show begins.|204개의 불빛을 모으면 생일 조명 쇼가 열려요.|灯りが204個集まると、お誕生日の光のショーが始まります。
上一页|Previous|이전|前のページ
下一页|Next|다음|次のページ
成长档案|Memory album|성장 기록|成長記録
召唤樱花|Bloom|벚꽃 마법|桜を咲かせる
召唤飘雪|Snow|눈 마법|雪を降らせる
五枚字母章都集齐了，来领你的电子纪念品吧！|All five stamps are yours! Collect your digital gifts.|도장 다섯 개를 모았어요. 디지털 기념품을 받아요!|スタンプが5つ揃ったよ。デジタル記念品を受け取ってね！
点任意字母开始寻宝。五枚章可以按喜欢的顺序找。|Pick any letter. Collect the five stamps in any order.|원하는 글자를 골라 자유롭게 도장을 모아 봐요.|好きな文字から順番にスタンプを集めよう。
尚未提交，请重试。|Could not submit. Please try again.|전송하지 못했어요. 다시 시도해 주세요.|送信できませんでした。もう一度お試しください。
翻翻桌肚|Look in the desk|책상 서랍 열기|机の中を見る
交换日记|Diary exchange|교환 일기|交換日記
手绘地图|Campus map|학교 지도|学園マップ
个人纪念册|My scrapbook|내 기념 앨범|思い出手帳
电子纪念品|Digital gifts|디지털 기념품|デジタル記念品
同桌教室|Classmates|짝꿍 교실|クラスメート
线上入班|Online class|온라인 입학|オンライン入学
加入线上班级|Join online|온라인 반 참여|オンラインクラスに入る
不占现场名额。入班五分钟后，回学园信箱查收贝扣的来信。|No café seat needed. Check your school inbox five minutes after joining.|현장 예약이 필요 없어요. 참여 5분 뒤 학교 우편함을 확인하세요.|来場予約は不要です。参加した5分後に学園のポストを確認してね。
校务处来信|A letter from the school|교무실에서 온 편지|職員室からのお便り
活动申报通过后才可申请进阶礼。|Your event submission must be approved before you can apply for the special gift.|활동 신청이 승인되면 특별 선물을 신청할 수 있어요.|活動申請の承認後に特典を申し込めます。
仅在站内模拟送达。|In-app preview only.|웹사이트 안에서만 미리 봅니다.|サイト内でのプレビューです。
小票已收进本机手册。|Receipt saved to the scrapbook on this device.|이 기기의 수첩에 영수증을 저장했어요.|この端末の手帳にレシートを保存しました。
请保留食堂下载的小票。|Please keep your downloaded receipt.|식당에서 내려받은 영수증을 보관하세요.|食堂から保存したレシートを保管してください。
线上教室|Online campus|온라인 교실|オンライン教室
窗边食堂|Window Café|창가 식당|窓辺の食堂
生日小票|Birthday receipts|생일 영수증|誕生日レシート
生日广播室|Birthday Radio|생일 방송실|誕生日放送室
学园屋顶|School rooftop|학원 옥상|学園の屋上
生日烟花场|Birthday fireworks|생일 불꽃놀이|誕生日の花火
寻找生日礼物|Find the birthday gift|생일 선물 찾기|誕生日プレゼント探し
跟着雪地里的虎爪印，找到飞行券。|Follow the paw prints in the snow to find the flight ticket.|눈 위의 발자국을 따라 비행 티켓을 찾아요.|雪の足跡をたどってフライト券を探そう。
已获得屋顶 A 章！|Rooftop A stamp collected!|옥상 A 도장을 받았어요!|屋上の A スタンプを獲得！
全校祝福灯|School lights|축하의 불빛|お祝いの灯り
已点亮 {0} 扇窗|{0} windows lit|불이 켜진 창문 {0}개|灯りのついた窓 {0} 枚
审核通过后，匿名公开这条祝福。|Share this wish anonymously after approval.|검토 후 이 메시지를 익명으로 공개합니다.|審査後、このメッセージを匿名で公開します。
写给 IROHA 的祝福|A wish for IROHA|이로하에게 전하는 축하 메시지|IROHA へのお祝いメッセージ
提交审核|Send for review|검토 요청|審査に送る
祝福待审核|Wish awaiting review|축하 메시지 검토 중|メッセージ審査中
你的祝福已点亮一扇窗。|Your wish lit a window.|축하 메시지로 창문 하나가 밝아졌어요.|あなたのメッセージで窓に灯りがつきました。
联网办好学生证后就可以投稿。|Connect and get a student ID to submit a wish.|온라인으로 학생증을 발급받으면 메시지를 보낼 수 있어요.|オンラインで学生証を発行すると投稿できます。
暂时连不上祝福墙，仍可观看烟花。|The wish wall is offline. You can still watch the fireworks.|축하 게시판에 연결할 수 없어도 불꽃놀이는 볼 수 있어요.|今はメッセージを読み込めませんが、花火はご覧いただけます。
已获得广播室 H 章！|Radio H stamp collected!|방송실 H 도장을 받았어요!|放送室の H スタンプを獲得！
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
学生证照片与收进手册的小票只留在本机。成长档案投稿会上传到校务处。|ID photos and imported receipts stay on this device. Memory submissions go to the school office.|학생증 사진과 수첩에 담은 영수증은 이 기기에만 저장돼요. 성장 기록은 교무실에 전송돼요.|学生証の写真と手帳に入れたレシートは端末にのみ保存されます。成長記録は職員室に送られます。
到场须知|Visitor guide|방문 안내|来場案内
刷新云端记录|Sync records|기록 동기화|記録を同期
新生报到|Student check-in|신입생 등록|新入生受付
靠窗的座位给你留好啦！同桌，我该怎么叫你呀？|I saved you the window seat! What should I call you?|창가 자리는 네 거야! 짝꿍아, 뭐라고 불러 줄까?|窓ぎわの席、取っておいたよ！ なんて呼んだらいい？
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
退出前请保存转校码。证件照会移除，小票仍保存在本机，可在纪念册里删除。|Save your code. Signing out clears your ID photo. Local receipts can be removed from your book.|전학 코드를 저장하세요. 로그아웃하면 증명사진이 삭제됩니다. 이 기기의 영수증은 기념책에서 지울 수 있어요.|転校コードを保存してください。ログアウトで証明写真は消えます。端末のレシートは記念帳で削除できます。
退出当前学籍|Sign out|로그아웃|ログアウト
请输入完整的 32 位转校码。|Enter all 32 characters of the transfer code.|전학 코드 32자리를 모두 입력해 주세요.|転校コードを32文字すべて入力してください。
切换学籍会移除当前证件照。已保存原转校码吗？|Switch IDs and remove the current ID photo? Save your previous code first.|학적을 바꾸면 현재 증명사진이 삭제됩니다. 기존 전학 코드를 저장했나요?|学籍を切り替えると証明写真が消えます。今の転校コードを保存しましたか？
欢迎回来，{0}！|Welcome back, {0}!|{0}, 다시 만나서 반가워!|{0}、おかえり！
转校码已复制，请妥善保管。|Code copied. Keep it safe.|코드를 복사했어요. 안전하게 보관해 주세요.|コピーしました。大切に保管してください。
请长按上方转校码复制。|Press and hold the code above to copy it.|위 코드를 길게 눌러 복사해 주세요.|上のコードを長押ししてコピーしてください。
已保存转校码？退出会移除本机学生证和证件照，保留小票和云端记录。|Code saved? Signing out clears your local ID and portrait but keeps receipts and online records.|코드를 저장했나요? 이 기기의 학생증과 증명사진만 삭제되며 영수증과 온라인 기록은 유지돼요.|コードを保存しましたか？ 学生証と証明写真は端末から消えます。レシートとオンライン記録は残ります。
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
只有这场一起切蛋糕。草莓那块，我盯了好久啦！|We cut the cake together only at this session. I’ve got my eye on the strawberry slice!|다 같이 케이크 자르는 건 이때뿐이야. 딸기 조각은 내가 찜했어!|みんなでケーキを切るのはこの回だけ。いちごのとこ、ずっと狙ってたんだ！
15:00　签到，找同桌|15:00 · Check in and meet your classmates|15:00　출석 확인과 짝꿍 찾기|15:00　受付・席探し
凭当场回执领取物料，拍照、交换小卡。|Show your booking for this session to get your goodies, take photos and swap photocards.|해당 회차의 예약 내역을 보여 주고 굿즈를 받아요. 사진도 찍고 포토카드도 교환해요.|この回の予約控えを見せてグッズを受け取り、写真撮影やトレカ交換を楽しもう。
15:15　听前奏，猜舞台|15:15 · Guess the song and choreography|15:15　전주 듣고 무대 맞히기|15:15　イントロでステージ当て
抽一张动作卡，猜是哪一段编舞。15:30 随机舞蹈开始，听到熟悉的副歌可以上场，也可以坐在台下应援。|Draw a move card and guess the choreography. Random play dance begins at 15:30. Join in when you know the chorus or cheer from your seat.|동작 카드로 안무를 맞혀 보세요. 15시 30분부터 랜덤 플레이 댄스가 시작돼요. 좋아하는 후렴에 맞춰 춤추거나 자리에서 응원해도 좋아요.|動きのカードを引いて振り付けを当てよう。15:30からはランダムプレイダンス。好きなサビで踊っても、席から応援してもOK！
16:00　生日班会|16:00 · Class birthday party|16:00　생일 파티|16:00　お誕生日会
唱生日歌、许愿、一起切蛋糕，最后留一张全班合照。|Sing happy birthday, make a wish, cut the cake and take a class photo.|생일 축하 노래를 부르고 소원을 빌어요. 케이크를 자르고 반 단체 사진도 찍어요.|誕生日の歌を歌い、願いを込めてケーキ入刀。最後はクラス写真を撮ろう。
与普通场同时开放，先到先得，不抽签、不需要申请。当天只能选一场，其他场次没有切蛋糕环节。|Bookings open with regular sessions, first come, first served. No lottery or separate application. One session per day. Cake is only at this session.|일반 회차와 동시에 선착순으로 예약해요. 추첨이나 별도 신청은 없어요. 하루 한 회만 선택할 수 있고 케이크 커팅은 이 회차에만 있어요.|通常回と同時に先着順で受付。抽選や別途申請はありません。1日1回まで。ケーキ入刀はこの回限定です。
查看特别场余位|Check special session seats|특별 회차 잔여석 확인|特別回の空席を見る
一起学 IROHA 摆个姿势吧。数到三就定格，照片自己留好哦！|Let’s try an IROHA pose. Freeze on three and keep the photo!|이로하 포즈 해 볼까? 셋에 멈춰! 사진은 직접 간직해 줘.|イロハのポーズ、まねっこしよう。せーので止まって！ 写真は自分で取っておいてね。
今天想复刻哪个姿势？|Which pose will you try?|어떤 포즈를 따라 할까요?|どのポーズにする？
双手托脸|Chin in both hands|꽃받침|両手でほおづえ
脸颊比心|Cheek heart|볼 하트|ほっぺハート
对镜头眨眼|Wink at the camera|카메라에 윙크|カメラにウインク
把一首想推荐给 IROHA 的歌留在放送室。贝扣会把大家的推荐交给值日生整理成歌单。|Leave a song for IROHA. Baekko will ask the duty team to make a playlist of everyone’s picks.|이로하에게 추천하고 싶은 곡을 남겨 주세요. 백꼬가 당번 친구들에게 부탁해 플레이리스트를 만들 거예요.|IROHAにおすすめの曲を残してね。ベッコが日直のみんなに頼んでプレイリストにするよ。
歌曲名和歌手|Song and artist|곡명과 가수|曲名とアーティスト
我只有一颗星！写下最爱的舞台名或日期，改选会替换上一票。|One star! Write a performance name or date. Changing it replaces your vote.|별이 딱 하나야! 최애 무대 이름이나 날짜를 적어 줘. 바꾸면 이전 표는 사라져.|星はひとつ！ 好きなステージ名か日付を書いてね。選び直すと前の票は取り消されるよ。
★ 我最喜欢的舞台|★ My favorite stage|★ 나의 최애 무대|★ 私の推しステージ
幸运小黑板|Lucky board|행운의 칠판|幸運の黒板
今天我的幸运是遇见你。你的呢？|My lucky moment today was meeting you. Yours?|오늘 내 행운은 널 만난 거야. 너는?|今日のラッキーは、きみに会えたこと。きみは？
我的幸运小事|My lucky moment|나의 작은 행운|今日の小さな幸運
国语课 · 生日纸条|Language · Birthday note|국어 · 생일 쪽지|国語 · 誕生日の手紙
嘘，今天不打分。你想悄悄对 IROHA 说什么？|Psst, no grades today. What would you whisper to IROHA?|쉿, 오늘은 채점 안 해. 이로하한테 무슨 말을 속삭이고 싶어?|しーっ、今日は採点なし。イロハに何をこっそり伝えたい？
仅本人及校务处可见，提交后可修改。|Only you and the office can see this. You can edit it later.|본인과 교무실만 볼 수 있고 제출 후 수정할 수 있어요.|本人と職員室だけが閲覧できます。提出後も編集可能です。
更新记录|Save changes|수정 내용 저장|変更を保存
贴上一颗星|Give a star|별 붙이기|星を貼る
交给贝扣|Give to Baekko|백꼬에게 전달|ベッコに渡す
回到集章卡|Back to stamps|스탬프 카드로|スタンプカードに戻る
查看全部活动|All activities|전체 활동 보기|すべての活動を見る
请先填写内容。|Write something first.|내용을 입력해 주세요.|内容を入力してください。
收好啦，这回可不让它飞走！|Got it! This one won’t fly away.|잘 챙겼어! 이번엔 안 날아가게 꼭 잡을게!|預かったよ！ 今度は飛んでいかないようにね。
每天开放的活动室|Daily activities|매일 열리는 활동실|毎日の活動室
我把椅子拉好啦。每场都能玩，一个人也行，不用另约。|Saved you a seat! Come solo at any session. No extra booking.|의자 빼 놨어! 매 회차 혼자서도 할 수 있어. 따로 예약할 필요 없어.|椅子を引いておいたよ！ どの回もひとりで遊べて、追加予約はいらないよ。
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
答完就算过关！上回我一紧张，把自己的名字也写进选项里了……|Just turn it in to pass! I got so nervous I put my own name in the answers…|다 풀면 통과야! 난 긴장해서 보기에 내 이름까지 써 버렸어…|答えたら合格！ 緊張して、選択肢にぼくの名前まで書いちゃった……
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
夹回执的这一页，还是空的。|Your page for class passes is still blank.|예약증을 끼울 자리가 아직 비어 있어.|予約票を挟むページ、まだ空っぽだね。
已取消的预约（{0}）|Cancelled bookings ({0})|취소한 예약 ({0})|キャンセル済みの予約（{0}）
联网试约 · 仅用于测试。|Trial bookings · For testing only.|시범 예약 · 테스트 전용|予約テスト · 試用のみ
打开选课表|Open timetable|시간표 열기|時間割を開く
确定取消这节课？|Cancel this booking?|예약을 취소할까요?|この予約を取り消しますか？
保留预约|Keep booking|예약 유지|予約を残す
确认取消|Yes, cancel|취소 확정|取消を確定
值日生手册 · 进阶礼|Duty log · Bonus gift|당번 일지 · 특별 선물|日直日誌 · 特典
帮我按住这摞纸，风又来啦！在值日簿签名，就能申请纪念礼。|Hold these pages, it’s windy! Sign the duty log to apply for a keepsake.|바람 분다! 이 종이 좀 잡아 줘. 당번 일지에 서명하면 기념품을 신청할 수 있어.|風だ！ この紙、押さえてて。日直日誌にサインすると記念品を申し込めるよ。
通过啦！我高兴得尾巴都翘起来了。校务处也留了话哦。|Approved! My tail’s up! The office left a note too.|승인됐어! 꼬리가 쫑긋! 교무실 메모도 있어.|承認されたよ！ しっぽがぴんっ！ 職員室からのメモもあるよ。
值日簿退回来了。看看校务处的留言，改好后再交一次吧。|The log came back. Read the office note, make changes and try again.|당번 일지가 돌아왔어. 교무실 메시지를 읽고 고쳐서 다시 내 보자.|日誌が戻ってきたよ。職員室のコメントを読んで直してから、もう一度出そう。
值日簿交好啦。我陪你等，尾巴都坐麻了。|Log handed in! I’ll wait with you. Oops, I sat on my tail.|일지 냈어! 같이 기다릴게. 앗, 꼬리 깔고 앉았다.|日誌、出したよ！ 一緒に待とう。あっ、しっぽ踏んでた。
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
呼噜……啊，我在等信呢。才没有趴在信箱上睡着！|Zzz… Huh? I’m waiting for mail. I definitely wasn’t napping on the mailbox!|쿨쿨… 앗, 편지 기다리는 중이야. 우체통에 기대서 잔 거 아니야!|すやすや……はっ、手紙を待ってるんだよ。ポストの上で寝てないもん！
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
“一首歌唱完了，大家还舍不得走，这算几分呀？|“When the song ends and nobody wants to go, how many points is that worth?|“노래가 끝나도 다들 가기 아쉬워하면 그건 몇 점일까?|「曲が終わってもみんな帰りたくないのは、何点かな？
我算不出来。你愿意和我一起，把它写下来吗？”|I can’t count that high. Will you write it down with me?”|난 못 세겠어. 나랑 같이 적어 줄래?”|ぼくには数えきれないや。一緒に書き残してくれる？」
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
你的课本呢……啊，在我翅膀底下！|Your book… Oh! It’s under my wing!|네 책이… 아, 내 날개 밑에 있네!|きみの教科書……あっ、ぼくの羽の下だ！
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
设置|Settings|설정|設定
背景音乐|Music|배경 음악|BGM
校门天气|Gate weather|교문 날씨|校門の天気
开启|On|켜짐|オン
樱花|Blossoms|벚꽃|桜
飘雪|Snow|눈|雪
呜哇，快接住！我只念了句「飞快点」，你的入学信就变成纸飞机啦！|Quick, catch it! I said “make it fly” and your letter turned into a paper plane!|앗, 잡아 줘! 입학 통지서에 ‘빨리 날아가라’ 했더니 종이비행기가 돼 버렸어!|わっ、受け止めて！ 入学通知書に「早く飛んで」って言ったら、紙飛行機になっちゃった！
伸手接住|Catch it|손으로 받기|手でキャッチ
张开书包|Open my bag|가방 열기|かばんを開く
接得好稳……咦，怎么连我也接住啦？嘘，2 月 4 日，一起给 IROHA 一个惊喜吧！|Nice catch… Wait, you caught me too! Psst, let’s surprise IROHA on February 4!|잘 받았다… 어라, 나까지 받았네? 쉿, 2월 4일에 같이 이로하를 깜짝 놀래 주자!|ナイスキャッチ……あれ、ぼくまで？ しーっ、2月4日は一緒にいろはをびっくりさせようね！
扑通！信进了书包，我也进来啦。挪一挪铅笔盒，咱们悄悄商量一下 IROHA 的生日惊喜！|Plop! We both landed in your bag. Scoot that pencil case over. Let’s plan IROHA’s birthday surprise!|퐁당! 편지랑 나랑 가방에 쏙 들어왔어. 필통 좀 옮겨 줄래? 이로하 생일 작전 회의야!|すぽっ！ 手紙と一緒に入っちゃった。筆箱、ちょっと詰めてね。いろはのお誕生日の作戦会議だよ！
{0}，来上海见面就翻课表，想逛学园就摊开地图。|{0}, open the timetable for Shanghai bookings or the map to explore.|{0}, 상하이에서 만나려면 시간표를, 학교를 둘러보려면 지도를 펼쳐 봐.|{0}、上海の予約は時間割から。学園を歩くなら地図を広げてね。
学生手册|Handbook|학생 수첩|生徒手帳
集章卡|Stamp card|스탬프 카드|スタンプカード
去我的课桌|To my desk|내 책상으로|自分の机へ
回到课表|Back to timetable|시간표로|時間割に戻る
学园信箱 · 有新信|Inbox · New mail|새 편지 도착|新着あり
线上入班不占现场名额。|Joining online does not reserve a café seat.|온라인 참여 시 현장 좌석은 예약되지 않아요.|オンライン参加では会場の席は予約されません。
已加入线上班级|Joined online|온라인 반에 들어왔어요|オンラインクラスに入りました
返回地图|Back to map|지도로|地図に戻る
放课后|After class|방과 후|放課後
生日纸条 · 随堂小测|Notes & quiz|쪽지와 퀴즈|メモとクイズ
心动舞台|Best stage|최애 무대|推しステージ
为喜欢的舞台贴一颗星|Star a performance|무대에 별 붙이기|好きな舞台に星を
答对 {0} 道。答案是 ILLIT、Magnetic 和 2 月 4 日。|{0} correct. ILLIT, Magnetic and February 4.|{0}개 정답. 아일릿, Magnetic, 2월 4일.|正解は{0}問。ILLIT、Magnetic、2月4日だよ。
咦……真的全部找回来了？|Oh… you found them all?|어… 정말 다 찾았어?|あれ…全部見つけたの？
托住啦！咦，我的脸怎么比爪子大？|Got it! Why is my face bigger than my paws?|받쳤어! 어라, 내 얼굴이 발보다 크네?|支えたよ！ あれ、顔が手より大きい？
爱心有点歪，刚好贴着脸。|A wonky heart fits my cheek perfectly.|하트가 삐뚤어져서 볼에 딱 붙네.|ちょっと斜めのハート、ほっぺにぴったり。
一、二……糟了，两只眼都闭上啦！|One, two… oops, I closed both eyes!|하나, 둘… 앗, 두 눈 다 감았다!|いち、に…あっ、両目つぶっちゃった！
分我一小点好运就够啦！|Just a pinch of your luck for me!|나한테도 행운 한 꼬집만!|ラッキー、ひとつまみ分けて！
定格！这张我没眨眼吧？|Freeze! I didn’t blink, did I?|멈춰! 나 눈 안 감았지?|はいっ！ まばたきしなかったよね？
按紧了，星星不会掉下来啦。|Pressed it down tight. That star won’t fall!|꾹 눌렀어. 별 안 떨어질 거야.|ぎゅっと押したから、もう星は落ちないよ。
真有人选贝扣合唱团呀？我得练歌了！|You picked my choir? Time to practise!|백꼬 합창단을 골랐어? 노래 연습해야겠다!|ベッコ合唱団を選んだの？ 練習しなきゃ！
满分！借我抄……啊，借我鼓掌！|Perfect! Let me copy… I mean, clap!|만점! 베껴도… 아니, 박수 쳐도 돼?|満点！ 写させて…じゃなくて、拍手させて！
回执夹好啦！我用尾巴压着。|Pass tucked in! My tail’s holding it down.|예약증 끼워 뒀어! 꼬리로 누르고 있어.|予約票、挟んだよ！ しっぽで押さえてるよ。
  `.trim().split('\n');
for(const row of rows){
 const values=row.split('|');
 if(values.length!==4||messages.has(values[0]))throw Error('Invalid translation: '+values[0]);
 messages.set(values[0],values);
}
const codes=['zh','en','ko','ja'], labels=['中文','English','한국어','日本語'],short=['中文','EN','한국어','日本語'];
const storage='iroha:lab:language';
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


;
/* Illustrated map. Navigation and student access rules belong to the host. */
(() => {
  'use strict';
  const lexicon = {
    zh: ['学园地图', '关闭地图', '集章', '小卖部', '学园校门', '公告板', '一年 I 组', '广播室', '生日天台', '学园食堂', '同桌教室', '我的手册', '这回你带路，我跟着飞！', '报到处'],
    en: ['Campus map', 'Close map', 'Stamps', 'Kiosk', 'School gate', 'Noticeboard', 'Class 1-I', 'Radio room', 'Rooftop', 'Cafeteria', 'Classmates', 'My journal', 'You lead, I’ll fly along!', 'Check-in'],
    ko: ['학원 지도', '지도 닫기', '스탬프', '매점', '교문', '게시판', '1학년 I반', '방송실', '생일 옥상', '학생 식당', '짝꿍 교실', '내 수첩', '네가 앞장서 줘! 난 날아서 따라갈게!', '등록처'],
    ja: ['学園マップ', '地図を閉じる', 'スタンプ', '購買部', '校門', '掲示板', '1年 I組', '放送室', '誕生日の屋上', '学食', 'お隣の教室', 'マイ手帳', '道案内、お願い！ 飛んでついていくね！', '受付']
  };
  const destinations = ['shop','campus','track','room','roof','cafe','library'];

  // All coordinates are on the hand-drawn sheet. Each mobile landmark gets its own
  // position and a larger relative scale to keep the scene usable without zooming.
  const wide = {
    w:960,h:510, school:[480,229,1],
    radio:[302,164,1,270,50], room:[660,164,1,480,241], roof:[480,108,1,480,30],
    shop:[121,262,1,121,295], library:[831,258,1,831,295],
    board:[337,306,1,337,341], cafe:[663,353,1.04,667,390],
    campus:[480,425,1,480,468], track:[190,415,1.12,190,460], rose:[890,49,.89],
    paths:['M480 216Q478 331 481 531','M133 248Q291 225 479 260Q721 221 845 255',
      'M166 427Q304 405 356 348Q400 305 480 300','M474 357Q602 337 699 389T963 388'],
    groves:[[21,136,.95],[100,126,1.19],[186,157,.91],[782,150,1],[893,143,.77],[952,139,.86],
      [23,300,.91],[213,227,.87],[259,243,.72],[401,299,.64],[554,274,.68],[719,254,.85],
      [921,285,.92],[860,375,.65],[740,476,.93],[881,486,1.16],[373,452,.96],[260,494,.77],[26,492,.89]]
  };
  const tall = {
    w:520,h:700, school:[260,225,.92],
    radio:[98,166,.92,88,44], room:[424,166,.92,260,244], roof:[260,115,.92,260,34],
    shop:[103,345,.97,103,380], library:[413,345,.97,413,380],
    board:[114,487,.97,114,524], cafe:[409,515,1.02,409,554],
    campus:[258,626,.97,258,661], track:[85,620,.56,85,659],rose:[462,631,.81],
    paths:['M260 209Q245 308 260 382T257 720','M-8 331Q166 364 259 304Q406 356 529 328',
      'M93 608Q47 507 169 479Q239 461 262 424','M257 541Q346 494 392 533Q474 550 535 503'],
    groves:[[18,235,.78],[493,242,.85],[181,284,.77],[325,273,.68],[29,438,.66],[230,407,.58],
      [461,447,.72],[398,645,.76],[21,676,.7],[169,685,.68],[520,696,.77]]
  };
  const defs = `<defs>
    <linearGradient id="ig-sky" x2="0" y2="1"><stop stop-color="#c6e3f1"/><stop offset=".8" stop-color="#fff8df"/></linearGradient>
    <linearGradient id="ig-lawn" x2=".4" y2="1"><stop stop-color="#d4dfb0"/><stop offset=".7" stop-color="#ebedc3"/><stop offset="1" stop-color="#e6efcb"/></linearGradient>
    <linearGradient id="ig-window" x2=".35" y2="1"><stop stop-color="#446b8d"/><stop offset=".55" stop-color="#92bdd6"/><stop offset="1" stop-color="#e2f3ea"/></linearGradient>
    <pattern id="ig-stripes" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M2 0L0 10" stroke="#fffdfa" opacity=".35"/></pattern>
    <filter id="ig-paper" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".53" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <g id="ig-fir" stroke="#3d6860" stroke-width="1.45" stroke-linecap="round">
      <path d="M-2 0L0-23 3 0Z" fill="#96775c" stroke="#77593d"/>
      <path d="M0-66L-12-43-7-45-17-29-10-31-21-11Q-6-9 1-14Q11-10 21-12L10-31 16-29 7-45 12-43Z" fill="#76a892"/>
      <path d="M0-65L-8-44-4-45-14-30-9-32-18-14-4-16Z" fill="#add1a3" stroke="none"/>
      <path d="M-8-45L0-48 6-44M-9-31L-3-35M3-30L11-26" fill="none" stroke="#fffae9" stroke-width="2.5"/>
    </g>
    <g id="ig-shrub" stroke-width="1.4" stroke="#779569">
      <path fill="#a9c785" d="M-25-1Q-29-16-15-12Q-7-30 5-14Q21-20 20-10Q32-12 27-2Q-3 3-25-1Z"/>
      <path fill="none" d="M-21-7Q-14-13-10-10M2-12Q13-18 16-8M-13-4L-11-7M-5-5L-1-8" stroke="#f1e7b7" stroke-width="2"/>
      <path d="M6-7h.2M17-5h.2M11-10h.2" stroke="#cb6553" stroke-width="3.8"/>
    </g>
    <g id="ig-nude" fill="none" stroke="#836f57" stroke-linecap="round" stroke-width="1.6">
      <path stroke-width="4" d="M2 0Q1-16-4-32T-3-67"/>
      <path d="M0-16L16-36 23-57M14-34L30-42M17-41L14-51M-3-28L-16-45-22-55M-15-43L-30-49M-5-49L-14-63M-4-47L12-66M4-57L5-71"/>
    </g>
    <g id="ig-arch" stroke="#445670" stroke-width="1.6">
      <path d="M-19 0V-22A19 18 0 0 1 19-22V0Z" fill="url(#ig-window)"/>
      <path d="M-19-19H19M-14-7H14M-9-37V0M0-39V0M9-37V0" stroke-width="1.3"/>
      <path d="M-24 0V-22A24 23 0 0 1 24-22V0H19V-22A19 18 0 0 0-19-22V0Z" fill="#fff6d4"/>
    </g>
    <g id="ig-glass" fill="url(#ig-window)" stroke="#4f617c" stroke-width="1.55">
      <path d="M0 0H35V23H0Z"/><path d="M1 7H34M12 1V22M23 1V22" stroke="#fff4d8" stroke-width="1.8"/>
      <path d="M1 24H34" stroke="#9c7555" stroke-width="2"/>
    </g>
    <g id="ig-bow" stroke="#902c29" stroke-width="1.6">
      <path d="M0 0L-9 20-12 14-17 16-5 0 8 0 17 16 10 15 9 21Z" fill="#bc302e"/>
      <path d="M0-1Q-20-20-19-6T0 3Q18 16 19 2T0-1Z" fill="#e34532"/>
      <path d="M-12-4L-2 0 10-4" fill="none"/><circle r="5" fill="#f8d491"/>
    </g>
    <g id="ig-chimney" stroke="#824935" stroke-width="1.7">
      <path fill="#cb8260" d="M-7 0V-27H8V0Z"/><path d="M-10-31H11V-24H-10Z" fill="#edb893"/>
    </g>
  </defs>`;

  const use = (symbol,x,y,k=1) => `<use href="#ig-${symbol}" transform="translate(${x} ${y}) scale(${k})"/>`;
  const repeat = (count,fn) => Array.from({length:count},(_,i)=>fn(i)).join('');
  const scatter = (x,y,k,contents) => `<g transform="translate(${x} ${y}) scale(${k})">${contents}</g>`;
  const hit = (name,[x,y,k],contents) => `<g data-ig-hit="${name}" transform="translate(${x} ${y}) scale(${k})">${contents}</g>`;

  function ground(layout) {
    const {w,h,paths,groves,track:[x,y,k],rose:[cx,cy,cs]}=layout;
    return `<rect width="${w}" height="${h}" fill="url(#ig-lawn)"/>
      <rect width="${w}" height="152" fill="url(#ig-sky)"/>
      <path d="M-40 48Q-5 31 21 43Q49 24 100 42Q125 36 167 49M${w-212} 42Q${w-160} 37 ${w-143} 23Q${w-131} 8 ${w-86} 31Q${w-54} 18 ${w+30} 41" fill="#fffdf3" opacity=".86"/>
      <path d="M-2 108${repeat(Math.ceil((w+5)/247),i=>'q62 -54 100 -28 t66 -7 q50 8 81 35')}V180H-2Z" fill="#adc8c4"/>
      <path d="M-2 112${repeat(Math.ceil((w+5)/200),i=>'q45 7 75 -7 t53 -1 q23 -12 72 8')}V190H-2Z" fill="#b6ce9f"/>
      <path d="M-2 145Q${w/2} 85 ${w+2} 150V192H-2Z" fill="#d6e1b4"/>
      ${repeat(Math.round(w/21), i=>use('fir',i*22-7,140+15*Math.sin(i*2.2),.47+.12*Math.cos(i)))}
      <g fill="none" stroke-linecap="round">
       ${paths.map((p,i)=>`<path d="${p}" stroke="#d5be8f" stroke-width="${i?31:66}"/><path d="${p}" stroke="#ffefcb" stroke-width="${i?28:62}"/><path d="${p}" stroke="#fffaf0" stroke-width="3" stroke-dasharray="19 8 5 4"/>`).join('')}
      </g>
      ${repeat(Math.round(h*w/2500),i=>`<path d="M${(i*73.53)%w} ${158+(i*97.31)%(h-158)}l4 1 6-2" fill="none" stroke="#8da17f" stroke-width="1.4" opacity=".4"/>`)}
      ${scatter(x,y,k,`<g data-ig-hit="track" transform="rotate(-8)"><rect x="-120" y="-51" width="240" height="102" rx="51" stroke="#bf7853" fill="#e6a177" stroke-width="2"/>
        ${[6,13].map(v=>`<rect x="${v-120}" y="${v-51}" width="${240-2*v}" height="${102-2*v}" rx="${51-v}" fill="none" stroke="#fff9df" stroke-width="1.4"/>`).join('')}
        <rect x="-100" y="-31" width="200" height="62" rx="31" fill="#aec78e" stroke="#ffeed2" stroke-width="2"/>
        <path d="M-67-28H67V28H-67ZM-53-15H-67V15H-53ZM67 15H53V-15H67ZM0-28V28" fill="none" stroke="#fff8df" stroke-width="2"/>
        <circle r="12" fill="none" stroke="#fff8df" stroke-width="2"/></g>`)}
      ${groves.map(([x,y,k],i)=>scatter(x,y,k,`<ellipse cx="0" cy="-2" rx="38" ry="7" fill="#456245" opacity=".16"/>${use(i%3?'fir':'nude',i%2?16:-17,-5,.98)}${use(i%3?'nude':'fir',i%2?-18:17,-3,.85)}${use('shrub',0,3,.96)}`)).join('')}
      ${scatter(cx,cy,cs,`<g fill="none" stroke="#344866" stroke-width="1.3" opacity=".83"><circle r="23"/><circle r="19" stroke-dasharray="2 5"/><path d="M0-28V28M-28 0H28"/><path fill="#fff9ea" d="M0 25L-6 0 0-25 6 0Z"/><path d="M0-25L6 0-6 0Z" fill="#c53b34" stroke="#b42d2d"/></g><text y="-33" text-anchor="middle" fill="#263a59" font-family="Georgia,serif" font-size="17" font-weight="bold">N</text>`)}`;
  }
  function school(layout) {
    const {school:[x,y,k]}=layout;
    const wing = (left) => `<g data-ig-hit="room" transform="translate(${left?-230:48} 0)">
      <rect x="0" y="-102" width="182" height="102" fill="#f9ddb0"/>
      <path d="M1-93H181V-84H1Z" fill="#c38762" stroke="none"/>
      ${repeat(2,row=>repeat(4,col=>use('glass',10+43*col,-80+45*row,.95)))}
      <path d="M0-48H182M0-44H182M0-6H182" stroke-width="2" stroke="#ba835a"/>
      <path d="M-9-91L12-118H182V-91Z" transform="${left?'':'translate(182) scale(-1 1)'}" fill="#547a99"/>
      <path d="M-7-91L11-118H182V-91Z" transform="${left?'':'translate(182) scale(-1 1)'}" stroke="none" fill="url(#ig-stripes)"/>
      ${left?`<g transform="translate(45 -107)" fill="none">
       <path d="M-8 0L0-33 8 0ZM0-46V-31"/><circle cy="-40" r="4" fill="#d44739"/>
       <path d="M-10-48Q-19-40-10-32M-16-53Q-31-40-16-27M10-48Q19-40 10-32M16-53Q31-40 16-27" stroke="#b43334" stroke-width="2.5"/>
      </g>`:`<path d="M125-105V-154"/><path d="M126-153Q135-157 141-152T160-149L154-142 159-133Q149-128 141-135T126-137Z" fill="#d6523c" stroke="#97342b"/>`}
      <path d="M0-91H181" stroke-width="4"/>
      ${use('shrub',16,3)}${use('shrub',55,4,.83)}${use('shrub',163,4)}
    </g>`;
    return scatter(x,y,k,`<ellipse cy="5" rx="243" ry="13" fill="#a59461" stroke="none" opacity=".32"/>
      ${wing(true)}${wing(false)}
      <g data-ig-hit="roof">
       <path d="M-55 4V-118L0-153 55-118V4Z" fill="#fff0cd"/>
       <path d="M-57-114H57M-55-99H55M-55-50H55" stroke="#b48c61"/>
       <path d="M-63-113L0-161 63-113 57-108 0-150-57-108Z" fill="#476b8d"/>
       <circle cy="-118" r="20" fill="#e48d55"/><circle cy="-118" r="17" fill="#fffcf0"/>
       <path d="M-1-131V-118L8-113" fill="none" stroke-width="2.9"/>
       <path d="M-14-118h2M12-118h2M0-103v-2" stroke-width="2"/>
       ${use('glass',-39,-86,1.05)}${use('glass',2,-86,1.05)}
       ${use('arch',0,1)}
       <path d="M-54-97H-46V4H-54ZM46-97H54V4H46Z" fill="#f6d3a2" stroke="#ba845c" stroke-width="1.4"/>
       <path d="M-35 2H35V7H39V13H-39V7H-35Z" fill="#f3dfbf"/><path d="M-34 7H34" stroke-width="1"/>
       ${use('shrub',-57,6,.95)}${use('shrub',59,7,.95)}
      </g>`);
  }

  function landmarks(L) {
    return `<g stroke="#43526a" stroke-width="2.25">
      ${school(L)}
      ${hit('shop',L.shop,`<ellipse cy="1" rx="81" ry="10" fill="#849065" opacity=".41" stroke="none"/>
        <path d="M-65-61H65V0H-65Z" fill="#ffe6b7"/>
        <path d="M-65-61H65V-53H-65Z" fill="#cb9368" stroke="none"/>
        <path d="M-75-60L-48-91H48L75-60Z" fill="#ba5a40"/><path d="M-75-60L-48-91H48L75-60Z" fill="url(#ig-stripes)" stroke="none"/>
        ${use('glass',-48,-42,1.06)}
        <path d="M10 0V-32H48V0Z" fill="url(#ig-window)"/><path d="M28 0V-32M12-8H47"/>
        <path d="M5-31L12-49H46L53-31Z" fill="#df8263"/>
        ${use('shrub',-51,4)}${use('bow',29,-45,.82)}`)}
      ${hit('library',L.library,`<ellipse cy="1" rx="84" ry="10" fill="#849065" opacity=".41" stroke="none"/>
        <path d="M-72-71H72V0H-72Z" fill="#e4a273"/><path d="M-72-7H72M-72-34H72" stroke="#9d613f"/>
        ${repeat(3,i=>use('glass',-62+i*44,-62,1.02))}
        ${use('glass',-62,-29,.97)}${use('glass',27,-29,.97)}
        <path d="M-15 0V-27H15V0Z" fill="#5a85a3"/><path d="M0-27V0" stroke="#fbe7ba"/>
        <path d="M-82-69L-59-93H58L82-69Z" fill="#678e8d"/><path d="M-81-69L-59-93H58L82-69Z" fill="url(#ig-stripes)" stroke="none"/>
        ${use('chimney',42,-82,.72)}${use('shrub',54,3,.82)}${use('shrub',-61,2,.72)}`)}
      ${hit('room',L.board,`<ellipse cy="2" rx="62" ry="6" fill="#849065" opacity=".33" stroke="none"/>
        <path d="M-45-24H-38V0H-45ZM38-24H45V0H38Z" fill="#b97e4e"/>
        <path d="M-50-68H50V-17H-50Z" fill="#ecc18b"/><path d="M-45-63H45V-22H-45Z" fill="#346452"/>
        <path d="M-58-68L-47-78H47L58-68Z" fill="#c86849"/>
        <g stroke-width="1"><path d="M-36-51L-14-53-12-33-34-31Z" fill="#fff8d6"/>
         <path d="M-8-56L10-54 7-28-11-30Z" fill="#eab9ac"/><path d="M14-49L38-50 38-32 16-30Z" fill="#e5f4fc"/>
         <path d="M-24-53h1M1-56h1M27-50h1" stroke="#bf2b31" stroke-width="4"/>
        </g>${use('shrub',-48,3,.68)}`)}
      ${hit('cafe',L.cafe,`<ellipse cy="1" rx="91" ry="9" fill="#849065" opacity=".41" stroke="none"/>
        <path d="M-72-64H72V0H-72Z" fill="#ffe7c9"/>
        <path d="M-60-42H-20V-10H-60ZM20-42H60V-10H20ZM-12 0V-35H12V0Z" fill="url(#ig-window)"/>
        <path d="M-41-39V-10M41-39V-10M0-33V0" stroke="#fff5db"/>
        <path d="M-74-57L-64-85H64L74-57Z" fill="#c77258"/>
        ${repeat(11,i=>`<path d="M${-71+i*13}-60h13l${i-4}-19V-79" fill="none" stroke="#eaaf88" stroke-width="1.4"/>`)}
        ${repeat(11,i=>`<path d="M${-79+i*14.36}-40l${6.5-i*1.3}-18h13.06l${-5.2+i*1.3} 18q-7 11-14.36 0Z" fill="${i%2?'#fff7de':'#cc4c3e'}" stroke="#884d38" stroke-width="1.4"/>`)}
        <circle cy="-75" r="21" fill="#fff7de"/>
        <path d="M-12-79h18Q7-63-3-64Q-11-65-12-79ZM6-77q12-3 3 6h-4M-13-63H10M-6-89q-3 4 0 6M0-89q-3 4 0 6" fill="none" stroke="#a53730" stroke-width="2.4"/>
        ${use('shrub',63,4,.85)}${use('shrub',-58,4,.75)}`)}
      ${hit('campus',L.campus,`<ellipse cy="4" rx="100" ry="10" fill="#849065" opacity=".26" stroke="none"/>
        ${[1,-1].map(s=>`<g transform="scale(${s} 1)"><path d="M43-69L14-52V2L43-14Z" fill="#384c6633"/>
         ${repeat(5,i=>`<path d="M${17+6*i} ${-58-i*3}V${-1-3*i}" stroke="#253f63" stroke-width="2"/>`)}
         <path d="M43-84H70V0H43Z" fill="#f4cd9c"/><path d="M62-84H71V-1H62Z" fill="#c99d77" stroke="none"/>
         <path d="M42-50H69M42-36H69M42-22H69M42-8H69" stroke="#bf8958" stroke-width="1"/>
         <path d="M38-90H76V-81H38Z" fill="#ffe8c3"/><circle cx="57" cy="-99" r="10" fill="#ffedc5"/>
         ${use('shrub',83,3)}${use('bow',55,-67,1.12)}</g>`).join('')}
      `)}
    </g>`;
  }
  
  let active;
  function open({ lang='zh', student=false, marks='', go }={}) {
    if (active?.open) active.close();
    active?.remove();
    const language = Object.prototype.hasOwnProperty.call(lexicon, lang) ? lang : 'zh';
    const tr = lexicon[language];
    const signs={"zh":["校园小卖部","学园正门","操场","教学楼","生日天台","生日食堂","学园图书馆","自由行走","校园全景"],"en":["Kiosk","Gate","Track","School","Rooftop","Café","Library","Walk","Overview"],"ko":["매점","교문","운동장","교사","생일 옥상","학생 식당","도서관","자유 탐험","전경"],"ja":["購買部","校門","運動場","校舎","屋上","学食","図書館","散歩する","全景"]}[language];const labelFor=name=>signs[destinations.indexOf(name)];
    const found = new Set(Array.from('IROHA').filter(letter=>String(marks).includes(letter)));
    const dialog = document.createElement('dialog');
    active = dialog;
    dialog.id = 'iroha-guide';
    dialog.setAttribute('autofocus','');
    dialog.setAttribute('data-original','');
    dialog.lang = language;
    dialog.setAttribute('aria-labelledby','ig-heading');
    dialog.innerHTML = `<div class="ig-paper">
       <div class="ig-top">
         <div><small>IROHA DAY　·　2027</small><h2 id="ig-heading">${tr[0]}</h2></div>
         <div class="ig-marks" role="img" aria-label="${tr[2]} ${found.size}/5 ${[...found].join(' ')}">
            ${Array.from('IROHA',letter=>`<i class="${found.has(letter)?'ig-earned':''}">${letter}</i>`).join('')}
         </div>
         <button type="button" class="ig-close" aria-label="${tr[1]}">
           <svg viewBox="0 0 30 30" aria-hidden="true"><path d="M8 8L22 22M8 22L22 8" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>
         </button>
       </div>
       <div class="ig-sheet">
        <svg class="ig-view" aria-hidden="true" preserveAspectRatio="none"></svg>
        ${destinations.map(name=>`<button type="button" class="ig-place" data-ig-place="${name}"><span>${labelFor(name)}</span></button>`).join('')}
       </div>
       <div class="ig-route">
         <img src="roof/wave.webp" alt="" draggable="false"><button class="ig-walk" data-ig-place="walk">${signs[7]}</button><button data-ig-place="bird">${signs[8]}</button>
       </div>
     </div>`;

    const svg=dialog.querySelector('.ig-view');
    const labels=Array.from(dialog.querySelectorAll('.ig-place'));
    let sheet;
    function redraw() {
      const next = svg.parentNode.clientWidth < 610 ? tall : wide;
      if (next===sheet) return;
      sheet=next;
      const {w,h}=sheet;
      svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
      svg.style.aspectRatio=w+' / '+h;
      svg.innerHTML=defs+ground(sheet)+landmarks(sheet)+
        `<rect width="100%" height="100%" pointer-events="none" opacity=".15" filter="url(#ig-paper)" style="mix-blend-mode:multiply"/>`;
      if(found.size===5){
        const pane=svg.querySelector('[data-ig-hit="roof"] use[href="#ig-glass"]');
        pane?.insertAdjacentHTML('afterend','<g transform="translate(-39 -86) scale(1.05)" pointer-events="none"><rect x="1" y="1" width="33" height="21" fill="#ffdc73" stroke="none" style="filter:drop-shadow(0 0 6px #ffab33)"/><path d="M1 7H34M12 1V22M23 1V22" stroke="#fff8d8" stroke-width="2"/></g>')
      }
      for (const btn of labels) {
        const name=btn.dataset.igPlace;
        const [,,,x,y] = sheet[name];
        btn.style.left=100*x/w+'%';
        btn.style.top=100*y/h+'%';
      }
    }
    function choose(name) {
      if (![...destinations,'walk','bird'].includes(name) || !dialog.open) return;
      dialog.close();
      go?.(name);
    }
    dialog.addEventListener('click',event=>{
      const target=event.target;
      if (target.closest('.ig-close')) return dialog.close();
      if (target===dialog) {
        const box=dialog.getBoundingClientRect();
        if (event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom) dialog.close();
        return;
      }
      const button=target.closest('[data-ig-place]');
      const hit=target.closest('[data-ig-hit]');
      choose(button?.dataset.igPlace || hit?.getAttribute('data-ig-hit'));
    });
    let hover;
    svg.addEventListener('pointerover',event=>{
      const hit=event.target.closest('[data-ig-hit]')?.getAttribute('data-ig-hit');
      hover?.classList.remove('ig-hover');
      hover=labels.find(btn=>btn.dataset.igPlace===hit);
      hover?.classList.add('ig-hover');
    });
    svg.addEventListener('pointerleave',()=>hover?.classList.remove('ig-hover'));
    document.body.append(dialog);
    dialog.showModal();
    redraw();
    const observer = new ResizeObserver(redraw);
    observer.observe(svg.parentNode);
    dialog.addEventListener('close',()=>{
      observer.disconnect();
      dialog.remove();
      if (active===dialog) active=null;
    },{once:true});
  }
  // Use a separate SVG namespace so opening the real map never reuses miniature IDs.
  function thumbnail(){
    const art=(defs+ground(wide)+landmarks(wide)).replaceAll('ig-','thumb-').replace(/data-thumb-hit="[^"]+"/g,'');
    return `<svg viewBox="0 0 960 510" preserveAspectRatio="xMidYMid slice" focusable="false">${art}</svg>`
  }
  window.IrohaGuide={open,thumbnail};
})();


;
/* Personal journal. Mount independently of the school desk and the public class album. */
(() => {
  'use strict';
  const languages = ['zh','en','ko','ja'];
  const phrases = {
    remove:'移除本机小票|Remove local receipt|이 기기에서 영수증 삭제|端末からレシートを削除',
    confirmRemove:'从这台设备的纪念册移除照片和小票？食堂原件会保留。|Remove the photo and receipt from this device’s book? The café will keep the original.|이 기기의 기념책에서 사진과 영수증을 삭제할까요? 카페 원본은 유지돼요.|この端末の記念帳から写真とレシートを削除しますか？ 食堂の原本は残ります。',
    removeFailed:'小票还在，请重新打开手册后再试。|Receipt kept. Reopen the book and try again.|아직 삭제되지 않았어요. 수첩을 다시 열고 시도해 주세요.|まだ削除されていません。手帳を開き直してください。',
    book:'我的生咖手册|My birthday journal|나의 생카 수첩|わたしの生誕手帳',
    close:'合上手册|Close journal|수첩 닫기|手帳を閉じる',
    save:'导出整本|Print / PDF|인쇄 / PDF|印刷・PDF',
    printTip:'在打印窗口选择“另存为 PDF”，请妥善保管个人照片和留言。|Select Save as PDF in the print dialog. Keep your photos and notes private.|인쇄 창에서 PDF로 저장하세요. 사진과 메시지는 소중히 보관해 주세요.|印刷画面で PDF として保存してください。写真やメッセージの共有にはご注意ください。',
    fail:'请在系统浏览器打开后打印。|Open in your browser to print.|기본 브라우저에서 인쇄해 주세요.|端末のブラウザで印刷してください。',
    toc:'翻到哪一页|Go to a page|페이지 선택|ページを選ぶ',
    previous:'上一页|Previous page|이전 페이지|前のページ',
    next:'下一页|Next page|다음 페이지|次のページ',
    lang:'语言|Language|언어|言語',
    me:'学籍与集章|Profile & stamps|학적과 도장|学籍とスタンプ',
    school:'伊利特学园|ILLIT Academy|아일릿 학원|イリット学園',
    name:'姓名|Name|이름|氏名',guest:'新同学|New student|새 친구|新入生',
    subject:'学科|Course|학과|学科',club:'所属|Club|소속|所属',
    card:'办理学生证|Make a student ID|학생증 만들기|学生証を作る',
    draft:'草稿，等待联网确认|Draft, awaiting sync|동기화 대기 중|下書き・同期待ち',
    stamps:'校园集章|Campus stamps|교내 도장|学園スタンプ',
    spots:'校门 / 教室 / 公告板 / 广播室 / 屋顶|Gate / Class / Board / Radio / Roof|교문 / 교실 / 게시판 / 방송실 / 옥상|校門 / 教室 / 掲示板 / 放送室 / 屋上',
    explore:'继续探索|Explore campus|탐험하기|探索を続ける',
    booked:'我的课表|My classes|나의 시간표|時間割',
    regular:'普通场|Regular session|일반 회차|通常回',
    special:'生日特别场|Birthday special|생일 특별 회차|誕生日特別回',
    emptySchedule:'还没有预约。只在线上参加也能集章。|No bookings yet. You can collect stamps online, too.|아직 예약이 없어요. 온라인으로도 도장을 모을 수 있어요.|まだ予約はありません。オンラインでもスタンプを集められます。',
    table:'翻开选课表|View timetable|수강 신청|時間割を開く',
    wishes:'生日留言|Birthday notes|생일 메시지|誕生日の言葉',
    private:'我的生日纸条|My private note|나만의 생일 쪽지|私だけのメモ',
    wish:'点灯祝福|A wish in lights|불빛에 담은 소원|灯りに込めた願い',
    notePrompt:'这页我压好啦，生日纸条不会再飞走了。|I’ve weighed this page down. No runaway birthday notes!|이 페이지는 눌러 뒀어. 생일 쪽지가 날아가지 않게!|このページ、押さえたよ。お祝いのメモが飛ばないように！',
    note:'写生日纸条|Write a note|쪽지 쓰기|メモを書く',
    roof:'去屋顶|Visit the rooftop|옥상으로|屋上へ',
    clubs:'放课后|After school|방과 후|放課後',
    lucky:'今天的小幸运|A little luck|오늘의 행운|小さな幸せ',
    stage:'最喜欢的舞台|My favorite stage|최애 무대|お気に入りのステージ',
    photo:'摄影社的姿势|Photo club pose|사진부 포즈|写真部のポーズ',
    quiz:'随堂小测|Class quiz|쪽지 시험|小テスト',
    radio:'广播部点歌|Radio request|방송부 신청곡|放送部リクエスト',
    clubPrompt:'今天的小幸运，我给它留了一整页。|I saved a whole page for today’s little bit of luck.|오늘의 작은 행운을 위해 한 쪽을 비워 뒀어.|今日の小さな幸運に、一ページ空けておいたよ。',
    cafeTitle:'食堂小票|Café receipts|카페 영수증|カフェのレシート',
    cafePrompt:'抹茶还是薄巧？这里留给你的第一张小票。|Matcha or mint chocolate? This spot is for your first receipt.|말차 아니면 민트초코? 첫 영수증을 위한 자리예요.|抹茶とチョコミント、どっちにする？最初のレシートはここに。',
    cafe:'去食堂|Visit the café|카페 가기|食堂へ',
    mateTitle:'同桌纪念|Desk memories|짝꿍의 추억|おとなりの思い出',
    matePrompt:'合照的位置留好啦，我保证不抢镜。|Room for a photo of you two. I promise not to photobomb!|둘이 찍은 사진 자리야. 이번엔 안 끼어들게!|ふたりの写真の場所だよ。写り込まないって約束する！',
    mates:'去同桌教室|Meet classmates|짝꿍 교실로|教室へ',
    with:'同桌|Together with|짝꿍|おとなり',
    application:'我的申报页|My proposal|나의 신청서|私の申請書',
    appPrompt:'这里会收好你交给校务处的生日企划和回信。|Your proposal and the school’s reply will appear here.|생일 기획안과 교무실의 답장을 여기 모아둘게요.|提出した誕生日企画と学園の返事をここに残します。',
    apply:'查看申报通知|Check notice|신청 안내 보기|お知らせを見る',
    plan:'想一起做的事|The plan|함께 하고 싶은 일|一緒にしたいこと',
    result:'我们期待的结果|What we hope for|기대하는 결과|期待すること',
    gift:'进阶礼|Special gift|특별 선물|特典',
    schoolReply:'校务处回信|School reply|교무실 답장|学園からの返事',
    letter:'贝扣的信|A letter from Baekko|백꼬의 편지|ベッコの手紙',
    stickers:'我的贴纸册|My stickers|나의 스티커북|シール帳',
    dear:'给{0}同学|Dear {0},|{0}에게|{0}さんへ',
    dearGuest:'给亲爱的同学|Dear friend,|소중한 친구에게|大切なきみへ',
    breeze:'还记得校门口的纸飞机吗？|Remember that paper plane by the gate?|교문 앞 종이비행기 기억나?|校門の紙飛行機、覚えてる？',
    wing:'我把它摊平，写了这封信。折痕还在呢。|I unfolded it to write this letter. You can still see the creases.|그걸 펴서 이 편지를 썼어. 접힌 자국이 아직 남아 있어.|あれを広げて、この手紙を書いたんだ。まだ折り目が残ってるよ。',
    thanks:'谢谢你陪我给 IROHA 过生日。|Thanks for celebrating IROHA’s birthday with me.|함께 이로하의 생일을 축하해 줘서 고마워.|一緒にイロハの誕生日を祝ってくれてありがとう。',
    noGrade:'本次生日，不计入总分。|This birthday won’t count toward your grade.|이번 생일은 총점에 포함되지 않아.|今回の誕生日は、成績に入りません。',
    comeBack:'窗边 04 号，还是你的座位。|Seat 04 by the window is still yours.|창가 04번은 언제나 네 자리야.|窓ぎわの04番は、ずっときみの席だよ。',
    signed:'贝扣|Baekko|백꼬|ベッコ',
    awaiting:'IROHA 本人回信 · 留白|IROHA’s own reply · Left blank|이로하 본인의 답장 · 빈칸|イロハ本人からの返事・空欄',
    '已通过':'已通过|Approved|승인|承認済み','已退回':'已退回|Returned|반려|差し戻し',
    '待审核':'待审核|Under review|검토 중|審査中',
    '生日企划科':'生日企划科|Party Planning|생일기획과|誕生日企画科',
    '生日筹备委员会':'生日筹备委员会|Birthday Team|생일준비위원회|誕生日実行委員会',
    '双手托脸':'双手托脸|Chin in both hands|꽃받침|両手でほおづえ',
    '脸颊比心':'脸颊比心|Cheek heart|볼 하트|ほっぺハート',
    '对镜头眨眼':'对镜头眨眼|Wink at the camera|카메라에 윙크|カメラにウインク'
  };
  const el = (tag,cls,text) => {
    const element=document.createElement(tag);
    if(cls)element.className='ij-'+cls;
    if(text!=null)element.textContent=text;
    return element;
  };
  function safeText(value){
    if(typeof value!=='string' && typeof value!=='number')return '';
    return String(value).replace(/\b(?:[a-f0-9]{4}-?){8}\b/gi,'••••')
      .replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi,'•••@•••')
      .replace(/(?:\+?\d[\s()-]*){9,}\d/g,'••••').trim();
  }
  function photo(value){
    if(typeof value!=='string')return '';
    if(/^data:image\/(?:jpeg|png|webp|avif);base64,[a-z0-9+/]+=*$/i.test(value))return value;
    try{
      const url=new URL(value,document.baseURI);
      if(location.origin!=='null'&&url.origin===location.origin&&
        (url.protocol==='blob:'||(/^https?:$/.test(url.protocol)&&!url.search&&/\.(webp|png|jpe?g|avif)$/i.test(url.pathname))))return url.href;
    }catch{}
    return '';
  }
  function picture(url,cls){
    const img=el('img',cls);img.alt='';img.src=url;img.draggable=false;
    img.onerror=()=>img.remove();return img;
  }
  const art=n=>'art/beikou'+n+'.webp';
  function button(text,cls,onClick,label){
    const b=el('button',cls,text);b.type='button';b.onclick=onClick;
    if(label)b.setAttribute('aria-label',label);return b;
  }
  const pad=n=>String(n).padStart(2,'0');
  let current;
  function open({lang='zh',db={},marks,go,extras=[],removeReceipt}={}){
    if(current?.open)current.close();
    const student=db.student,works=db.works||{},entry=db.entry||works.entry,gift=db.gift||works.gift;
    const found=new Set(String(marks??works.hunt?.value??'').toUpperCase().replace(/[^IROHA]/g,''));
    const records=Array.isArray(extras)?extras.filter(x=>x&&typeof x==='object'):[];
    const dialog=el('dialog','book');current=dialog;
    dialog.setAttribute('data-original','');
    const narrow=matchMedia('(max-width:700px)');
    let language=Math.max(0,languages.indexOf(lang)),index=narrow.matches?0:1,pages=[];
    const t=k=>Object.hasOwn(phrases,k)?phrases[k].split('|')[language]:safeText(k);
    function line(title,copy){
      const row=el('div','line');
      row.append(el('b','label',title),el('span','value',copy));return row;
    }
    function page(key,english){
      const leaf=el('section','leaf'),num=pages.length+1,title=t(key);
      const heading=el('div','headline');
      heading.append(el('small','folio',pad(num)+'   /   '+english),el('h3','title',title));
      leaf.append(heading);pages.push({leaf,title});return leaf;
    }
    function empty(leaf,pose,key){
      const space=el('div','space');space.append(picture(art(pose),'mascot'),el('p','hint',t(key)));leaf.append(space);
    }
    function review(leaf,item){
      if(item.status)leaf.append(el('span','review',t(item.status)));
      if(item.reply)leaf.append(line(t('schoolReply'),safeText(item.reply)));
    }
    function contents(){
      pages=[];
      const profile=page('me','STUDENT BOOK'),identity=el('div','identity');
      const fields=el('div','fields');
      fields.append(el('b','name',safeText(student?.name)||t('guest')));
      if(student?.subject)fields.append(line(t('subject'),student.subject==='生日企划科'?t(student.subject):safeText(student.subject)));
      if(student?.club)fields.append(line(t('club'),student.club==='生日筹备委员会'?t(student.club):safeText(student.club)));
      if(db.pending)fields.append(el('span','review',t('draft')));
      identity.append(picture(photo(student?.photo)||art(4),'portrait'),fields);
      const stampLine=el('div','stampLine');
      stampLine.append(el('b','label',t('stamps')),el('span','total',found.size+' / 5'));
      const stamps=el('div','stamps');
      for(const [i,letter] of Array.from('IROHA').entries()){
        const mark=el('span','seal',letter);
        mark.classList.toggle('ij-earned',found.has(letter));
        stamps.append(mark);
      }
      profile.append(identity,stampLine,stamps);
      profile.append(el('small','imprint',t('school')+'   ·   2027.02.04'));
      const timetable=page('booked','TIMETABLE');
      const tickets=(Array.isArray(db.tickets)?db.tickets:[])
        .filter(x=>x&&!x.cancelled&&[0,1,2,3,4].includes(x.d)&&[0,1,2,3].includes(x.p))
        .sort((a,b)=>a.d-b.d||a.p-b.p);
      if(!tickets.length)empty(timetable,2,'emptySchedule');
      for(const {d,p} of tickets){
        const session=el('div','session'),special=d===2&&p===2;
        session.append(el('b','date',['01.29','01.30','01.31','02.01','02.02'][d]),el('span','period',['11:00 – 12:30','13:00 – 14:30','15:00 – 16:30','17:00 – 18:30'][p]),el('span','sessionName',t(special?'special':'regular')));
        if(special)session.classList.add('ij-special');
        timetable.append(session);
      }
      const notes=page('wishes','DEAR IROHA');
      const note=works.note?.value||db.note,wish=works.wish;
      if(note)notes.append(line(t('private'),safeText(note)));
      if(wish?.value){notes.append(line(t('wish'),safeText(wish.value)));review(notes,wish)}
      if(!note&&!wish?.value)empty(notes,3,'notePrompt');
      const clubs=page('clubs','AFTER SCHOOL');
      let count=0;
      for(const kind of ['quiz','photo','stage','radio','lucky']){
        const value=works[kind]?.value;
        if(value){clubs.append(line(t(kind),kind==='photo'?t(value):safeText(value)));count++}
      }
      if(!count)empty(clubs,1,'clubPrompt');
      for(const kind of ['cafe','mate']){
        const peerPage=kind==='mate';
        const items=records.filter(x=>peerPage?x.kind==='mates'||x.peer:x.kind!=='mates');
        if(!items.length){
          const leaf=page(kind+'Title',peerPage?'CLASSMATES':'CAFÉ');
          empty(leaf,peerPage?7:1,kind+'Prompt');
        }
        for(const item of items){
          const leaf=page(kind+'Title',peerPage?'CLASSMATES':'CAFÉ');
          const print=photo(item.image);
          if(print)leaf.append(picture(print,'snapshot'));
          const slip=el('div','slip');
          if(item.title)slip.append(el('b','slipTitle',safeText(item.title)));
          if(item.date){
            const date=typeof item.date==='number'&&Number.isFinite(item.date)?new Date(item.date).toLocaleDateString(languages[language]):safeText(item.date);
            slip.append(el('small','when',date));
          }
          if(item.peer)slip.append(line(t('with'),safeText(item.peer)));
          if(item.text)slip.append(el('p','value',safeText(item.text)));
          leaf.append(slip);
          if(item.uid&&removeReceipt)leaf.append(button(t('remove'),'link',async()=>{
            if(!confirm(t('confirmRemove')))return;
            try{
              if(!await removeReceipt(item))throw Error();
              const i=records.indexOf(item);
              if(i>=0)records.splice(i,1);
              if(dialog.open)render();
            }catch{alert(t('removeFailed'))}
          }));
        }
      }
      const project=page('application','NO. 0204');
      if(entry){
        if(entry.plan)project.append(line(t('plan'),safeText(entry.plan)));
        if(entry.result)project.append(line(t('result'),safeText(entry.result)));
        review(project,entry);
      }
      if(gift){project.append(line(t('gift'),safeText(gift.comment||gift.name)));review(project,gift)}
      if(!entry&&!gift)empty(project,4,'appPrompt');
      const store=window.IrohaStore;
      const owned=Array.isArray(db.wallet?.owned)?db.wallet.owned:[];
      const stickers=store?.catalog(languages[language]).filter(item=>owned.includes(item.id));
      if(stickers?.length){
        const collector=page('stickers','STICKERS'),grid=el('div','stickerGrid');
        collector.classList.add('ij-collection');
        for(const item of stickers){
          const slot=el('div','stickerSlot');
          const save=store.download(item,languages[language]);
          save.className='ij-saveSticker';
          slot.append(picture(item.url,'sticker'),el('b','stickerName',item.name),save);
          grid.append(slot);
        }
        collector.append(grid);
      }
      const letter=page('letter','02.04'),paper=el('div','stationery');
      letter.classList.add('ij-letter');
      const nickname=safeText(student?.name);
      paper.append(el('b','dear',nickname?t('dear').replace('{0}',()=>nickname):t('dearGuest')));
      for(const key of ['breeze','wing','thanks','noGrade','comeBack']){
        paper.append(el('p',key==='noGrade'?'noGrade':'message',t(key)));
      }
      const sign=el('div','autograph');
      sign.append(el('span','signature',t('signed')),picture('roof/love.webp','heart'));
      const reserved=el('div','reserved');
      reserved.append(el('small','awaiting',t('awaiting')));
      letter.append(paper,sign,reserved);
    }
    let tools,spread,controls,toc,prev,next,position,cleanPrint;
    function turn(n){
      index=Math.max(narrow.matches?0:1,Math.min(n,pages.length-1));
      spread.replaceChildren();
      if(!narrow.matches)spread.append(pages[0].leaf);
      spread.append(pages[index].leaf);
      spread.scrollTop=0;
      toc.value=String(index);
      prev.disabled=index<=(narrow.matches?0:1);
      next.disabled=index===pages.length-1;
      position.textContent=pad(index+1)+' / '+pad(pages.length);
      controls.setAttribute('aria-label',t('toc'));
    }
    function render(){
      dialog.lang=languages[language];dialog.setAttribute('aria-label',t('book'));
      contents();
      const picker=el('select','lang');
      picker.setAttribute('aria-label',t('lang'));
      ['中文','EN','한국어','日本語'].forEach((s,i)=>picker.add(new Option(s,languages[i])));
      picker.value=languages[language];
      picker.onchange=()=>{language=languages.indexOf(picker.value);render();dialog.querySelector('.ij-lang').focus()};
      tools=el('div','tools');spread=el('div','spread');controls=el('div','controls');
      let touch;
      spread.addEventListener('touchstart',e=>{
        touch=e.touches.length===1&&!e.target.closest('button')?e.touches[0]:null;
      },{passive:true});
      spread.addEventListener('touchend',e=>{
        if(!touch||!e.changedTouches.length)return;
        const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
        if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*2)turn(index+(dx<0?1:-1));
        touch=null;
      },{passive:true});
      const save=button(t('save'),'save',printBook);
      save.title=t('printTip');
      tools.append(el('h2','bookname',t('book')),picker,save,button('×','close',()=>dialog.close(),t('close')));
      toc=el('select','toc');toc.setAttribute('aria-label',t('toc'));
      for(const [i,{title}] of pages.entries()){
        if(i===0&&!narrow.matches)continue;
        toc.add(new Option(title,String(i)));
      }
      toc.onchange=()=>turn(Number(toc.value));
      prev=button('←','prev',()=>turn(index-1),t('previous'));
      next=button('→','next',()=>turn(index+1),t('next'));
      position=el('span','position');position.setAttribute('aria-live','polite');
      controls.append(prev,toc,position,next);
      dialog.replaceChildren(tools,spread,controls);
      turn(index);
    }
    function printBook(){
      if(!window.print){window.alert(t('fail'));return}
      if(!window.confirm(t('printTip')))return;
      cleanPrint?.();
      const stack=el('div','print');stack.lang=languages[language];stack.setAttribute('data-original','');
      const title=document.title;
      for(const {leaf} of pages){
        const clone=leaf.cloneNode(true);
        clone.querySelectorAll('button').forEach(x=>x.remove());
        stack.append(clone);
      }
      document.body.append(stack);document.body.classList.add('ij-printing');
      document.title='IROHA DAY 2027';
      const done=()=>{
        stack.remove();document.body.classList.remove('ij-printing');
        document.title=title;window.removeEventListener('afterprint',done);
        dialog.removeEventListener('close',done);
        cleanPrint=null;
      };
      cleanPrint=done;
      window.addEventListener('afterprint',done);
      dialog.addEventListener('close',done);
      try{window.print()}catch{done();window.alert(t('fail'))}
    }
    dialog.onkeydown=e=>{
      if(e.target.tagName==='SELECT')return;
      if(e.key==='ArrowRight')turn(index+1);
      if(e.key==='ArrowLeft')turn(index-1);
    };
    dialog.onclose=()=>{
      narrow.removeEventListener('change',render);
      dialog.remove();if(current===dialog)current=null;
    };
    render();document.body.append(dialog);
    narrow.addEventListener('change',render);
    dialog.showModal();
  }
  window.IrohaJournal={open};
})();


;
/* The catalogue names and paths are shared with the personal journal.
   Prices are for display. Only the campus API can approve an exchange. */
(()=>{
 'use strict';
 const langs=['zh','en','ko','ja'];
 const phrases={
  title:'校园小卖部|Campus store|학교 매점|学園の売店',
  matcha:'抹茶拿铁|Matcha latte|말차 라테|抹茶ラテ',
  mint:'薄巧特调|Mint chocolate|민트초코 스페셜|チョコミント',
  cake:'生日蛋糕|Birthday cake|생일 케이크|バースデーケーキ',
  plush:'贝扣玩偶|Baekko plush|백꼬 인형|ベッコのぬいぐるみ',
  coins:'校园币|Campus coins|학교 코인|学園コイン',
  have:'已收藏|Collected|소장 중|入手済み',
  save:'保存贴纸|Save sticker|저장하기|シール保存',
  swap:'兑换贴纸|Redeem|교환하기|交換する',
  short:'还差 {n} 枚|Need {n} more|{n}개 부족|あと{n}枚',
  ask:'如何获得校园币？|How do I earn coins?|코인 모으는 법|コインの集め方',
  rules:'办学生证得 1 枚。每收集一个新字母章得 2 枚。首次完成国语课、测验、摄影、舞台、幸运黑板各得 1 枚。|Earn 1 coin for your student ID and 2 for each new letter stamp. Earn 1 each for your first note, quiz, photo activity, stage pick and lucky board entry.|학생증 발급 시 1개, 새 글자 도장마다 2개를 받아요. 국어, 퀴즈, 사진, 무대, 행운 칠판은 처음 완료할 때 각각 1개씩 받아요.|学生証の発行で1枚、新しい文字スタンプごとに2枚。国語、クイズ、写真、ステージ、幸運の黒板は初回に各1枚です。',
  about:'电子贴纸兑换后永久收藏，可反复下载。|Keep your digital stickers forever. Download them anytime.|교환한 디지털 스티커는 영구 소장하고 언제든 저장할 수 있어요.|交換したデジタルシールはずっと手元に。何度でも保存できます。',
  limit:'校园币不能充值，没有现金价值。|No top-ups. Coins have no cash value.|충전할 수 없으며 현금 가치가 없어요.|チャージ不可。金銭的な価値はありません。',
  done:'{n}贴纸收好啦！差点粘在我爪子上。|{n} saved! It nearly stuck to my paw.|{n} 스티커 챙겼어! 내 발에 붙을 뻔했어.|{n}シール、しまったよ！ 肉球にくっつきそうだった。',
  pending:'正在兑换…|Redeeming…|교환 중…|交換中…',
  error:'兑换未确认，请重新打开小卖部查看。|Exchange not confirmed. Reopen the store to check.|교환이 확인되지 않았어요. 매점을 다시 열어 확인해 주세요.|交換を確認できません。売店を開き直して確認してください。',
  close:'关闭|Close|닫기|閉じる',language:'语言|Language|언어|言語',
  hunt:'去集章|Find stamps|도장 찾기|スタンプ探し',
  clubs:'做任务|Activities|활동하기|活動へ',
  journal:'翻开手册|My journal|수첩 열기|手帳を開く'
 };
 const ids=['matcha','mint','cake','plush'],cost=[2,2,3,4];
 const label=(lang,key)=>phrases[key].split('|')[Math.max(0,langs.indexOf(lang))];
 const catalog=lang=>ids.map((id,i)=>({id,name:label(lang,id),cost:cost[i],url:'art/store/'+id+'.webp'}));
 function el(tag,cls,text){
  const n=document.createElement(tag);n.className='ikiosk-'+cls;
  if(text!==undefined)n.textContent=text;return n;
 }
 function button(cls,text,fn){
  const b=el('button',cls,text);b.type='button';b.onclick=fn;return b;
 }
 function download(item,lang){
  const link=el('a','save',label(lang,'save')+' ↓');
  link.setAttribute('aria-label',label(lang,'save')+' · '+item.name);
  link.href=item.url;link.download='IROHA-'+item.id+'.webp';return link;
 }
 let current;
 function open({lang='zh',wallet,redeem,go,host=document.body,onLang}={}){
  if(current?.open)current.close();
  const dialog=el('dialog','shop'),head=el('div','head'),top=el('div','top'),how=el('details','rules');
  const body=el('div','paper'),stock=el('div','catalog'),message=el('div','message'),foot=el('div','foot');
  current=dialog;dialog.setAttribute('data-original','');dialog.setAttribute('aria-labelledby','ikiosk-title');
  message.setAttribute('role','status');
  let pending='',state='',lastItem='';
  const t=k=>label(lang,k);
  const owned=id=>Array.isArray(wallet?.owned)&&wallet.owned.includes(id);
  const balance=()=>Number.isSafeInteger(wallet?.coins)&&wallet.coins>=0?wallet.coins:0;
  async function exchange(item){
   if(pending||owned(item.id)||balance()<item.cost)return;
   const keyboard=!!stock.querySelector('.ikiosk-exchange:focus-visible');
   pending=item.id;state='pending';lastItem=item.id;
   update();
   try{
    const next=await redeem(item.id);
    if(!Array.isArray(next?.owned)||!next.owned.includes(item.id)||!Number.isSafeInteger(next.coins)||next.coins<0)throw Error('wallet');
    wallet=next;state='done';
   }catch{state='error'}
   finally{
    pending='';
    if(dialog.open){
     const moveFocus=keyboard&&(document.activeElement===document.body||document.activeElement===dialog||!!stock.querySelector(':focus'));
     update();
     if(moveFocus)stock.querySelector('[data-sticker="'+item.id+'"] .ikiosk-buy>*')?.focus({preventScroll:true});
    }
   }
  }
  function update(){
   const items=catalog(lang);
   top.querySelector('.ikiosk-amount').textContent=String(balance());
   message.hidden=!state;
   message.textContent=state?t(state).replace('{n}',items.find(x=>x.id===lastItem)?.name||''):'';
   for(const item of items){
    const sheet=stock.querySelector('[data-sticker="'+item.id+'"]');
    const buy=sheet.querySelector('.ikiosk-buy'),seal=sheet.querySelector('.ikiosk-seal');
    const got=owned(item.id),shortage=item.cost-balance();
    sheet.classList.toggle('ikiosk-owned',got);
    seal.textContent=got?'✓':String(item.cost);
    seal.setAttribute('aria-label',got?t('have'):t('coins')+' × '+item.cost);
    if(got){
     if(!buy.querySelector('a'))buy.replaceChildren(download(item,lang));
    }else{
     let b=buy.querySelector('button');
     if(!b){b=button('exchange','',()=>exchange(item));buy.replaceChildren(b)}
     const text=pending===item.id?t('pending'):shortage>0?t('short').replace('{n}',shortage):t('swap');
     b.textContent=text;b.disabled=!!pending||shortage>0||typeof redeem!=='function';
     b.setAttribute('aria-label',text+' · '+item.name+' · '+t('coins')+' × '+item.cost);
    }
   }
   for(const b of foot.children)b.disabled=!!pending;
  }
  function draw(){
   dialog.lang=lang;
   const name=el('h2','name',t('title'));name.id='ikiosk-title';
   const picker=el('select','lang');picker.setAttribute('aria-label',t('language'));
   ['中文','EN','한국어','日本語'].forEach((s,i)=>picker.add(new Option(s,langs[i])));
   picker.value=lang;picker.onchange=()=>{lang=picker.value;onLang?.(lang);draw();head.querySelector('select').focus()};
   const close=button('close','×',()=>dialog.close());close.setAttribute('aria-label',t('close'));
   head.replaceChildren(name,picker,close);
   const pocket=el('div','pocket');
   pocket.append(el('span','currency',t('coins')),el('b','amount'));
   top.replaceChildren(el('small','folio','IROHA DAY   /   02.04'),pocket);
   stock.replaceChildren();
   for(const item of catalog(lang)){
    const sheet=el('section','product'),picture=el('img','art'),seal=el('span','seal');
    picture.src=item.url;picture.alt='';sheet.dataset.sticker=item.id;
    seal.setAttribute('role','img');
    sheet.append(picture,seal,el('h3','productName',item.name),el('div','buy'));
    stock.append(sheet);
   }
   how.replaceChildren(el('summary','summary',t('ask')),el('p','terms',t('rules')),el('p','terms',t('limit')));
   body.replaceChildren(top,stock,el('p','about',t('about')),how);
   update();
  }
  dialog.append(head,body,message);
  draw();
  dialog.onclose=()=>{dialog.remove();if(current===dialog)current=null};
  host.append(dialog);dialog.showModal();return dialog;
 }
 window.IrohaStore={open,catalog,download};
})();


;
/* Load just after store.js, or append here to the same bundle.
   The campus visit host owns map return and browser history. */
;(() => {
 'use strict';
 const locales=['zh','en','ko','ja'];
 const lines={
  name:['校园小卖部','Campus store','학교 매점','学園の売店'],
  back:['返回地图','Back to map','지도로 돌아가기','マップに戻る'],
  language:['语言','Language','언어','言語'],
  tiger:['贝扣','Baekko','백꼬','ベッコ'],
  look:['看看货架','Browse the shelves','진열대 구경하기','棚をのぞく'],
  wait:['兑换中…','Redeeming…','교환 중…','交換中…'],
  hello:['糟啦，星星贴纸又黏在我爪子上了！','Oops! The star sticker’s stuck to my paw again!','앗, 별 스티커가 또 내 발바닥에 붙었어!','あっ、星のシールがまた肉球にくっついちゃった！'],
  help:['帮忙揭下','Peel it off','떼어 주기','はがしてあげる'],
  thanks:['贴在名牌上刚刚好。嘿嘿，我是星级小店长啦！','It fits my name tag! Hehe, I’m a star shopkeeper now!','명찰에 딱 맞네. 헤헤, 나 이제 스타 점장님이야!','名札にぴったり。えへへ、星つき店長だよ！']
 };
 const rules=`
 #kiosk51{display:flex;flex-direction:column;min-height:100%;background:#fffbf1;color:#193253;font:16px/1.55 var(--serif,serif)}
 #kiosk51 *{box-sizing:border-box}
 #kiosk51 button,#kiosk51 select{min-height:44px;cursor:pointer;color:inherit;font:inherit}
 #kiosk51 button:focus-visible,#kiosk51 select:focus-visible{outline:3px solid #dd8637;outline-offset:2px}
 #kiosk51 .ksTop,#kiosk51 .ksTalk{display:flex;align-items:center;gap:clamp(7px,2vw,16px);padding:11px max(14px,3vw,env(safe-area-inset-right)) 11px max(14px,3vw,env(safe-area-inset-left))}
 #kiosk51 .ksTop{padding-top:max(10px,env(safe-area-inset-top));border-bottom:3px double #bf5849}
 #kiosk51 .ksTop>div,#kiosk51 .ksTalk>div{flex:1;min-width:0}
 #kiosk51 .ksBack{display:grid;place-items:center;flex:none;width:44px;border-radius:50%}
 #kiosk51 .ksTop small{display:block;color:#a1332e;font:bold 11px Georgia,serif;letter-spacing:.14em}
 #kiosk51 h2{margin:3px 0 0;font:bold clamp(18px,3vw,25px)/1.28 var(--serif,serif);letter-spacing:.04em}
 #kiosk51 select{padding:4px 7px;background:#fffcf6;border:1px solid #cfb594;border-radius:7px}
 #kiosk51 .ksWindow{position:relative;flex:1 1 auto;min-height:200px;overflow:hidden;background:#d9b692}
 #kiosk51 .ksWindow img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 46%;pointer-events:none}
 #kiosk51 .ksCounter{position:absolute;inset:63% 5% 2% 48%;display:grid;place-items:center}
 #kiosk51 .ksCounter span{display:inline-flex;align-items:center;gap:.55em;min-height:48px;padding:8px 22px;color:#fffaf1;background:#a63730;border:3px solid #fff5e6;border-radius:40px;font-weight:bold;letter-spacing:.04em;box-shadow:0 3px 0 #6526175e,0 4px 14px #3d201f50}
 #kiosk51 .ksCounter:focus-visible{outline:none}
 #kiosk51 .ksCounter:focus-visible span{outline:3px solid #253b5a;outline-offset:3px}
 #kiosk51 .ksCounter:disabled{opacity:.88;cursor:progress}
 #kiosk51 .ksTalk{padding-bottom:max(12px,env(safe-area-inset-bottom));border-top:3px double #bf5849}
 #kiosk51 .ksTalk b{display:inline-flex;align-items:center;gap:6px;color:#a1332e}
 #kiosk51 .ksTalk p{margin:1px 0 0;overflow-wrap:anywhere}
 #kiosk51 .ksHelp{flex:none;color:#9e322d;border:1px solid #c29269;border-radius:6px;padding:5px 13px;background:#fffaf1;font-weight:bold}
 #kiosk51 .ksBadge{display:none}
 #kiosk51.ksStar .ksBadge{display:inline-block;color:#a4611c;fill:#ffcf66;width:1.17em;height:1.17em}
 @media (prefers-reduced-motion:no-preference){
  #kiosk51.ksStar .ksBadge{animation:kiosk51-pin .36s ease-out}
  #kiosk51 .ksCounter span{transition:transform .18s}
  #kiosk51 .ksCounter:not(:disabled):hover span{transform:translateY(-2px)}
 }
 @keyframes kiosk51-pin{from{transform:rotate(-28deg) scale(.55)}65%{transform:rotate(9deg) scale(1.23)}}
 @media(max-width:540px){
  #kiosk51{font-size:15px}
  #kiosk51 .ksTop,#kiosk51 .ksTalk{padding-left:max(10px,env(safe-area-inset-left));padding-right:max(10px,env(safe-area-inset-right))}
  #kiosk51 .ksTop small{font-size:10px}
  #kiosk51 .ksHelp{padding-inline:9px}
  #kiosk51 .ksCounter{inset:74% 4% 2%}
 }
 @media(max-height:480px){
  #kiosk51{font-size:14px}
  #kiosk51 .ksTop{padding-top:max(3px,env(safe-area-inset-top));padding-bottom:3px}
  #kiosk51 .ksTop small{display:none}
  #kiosk51 .ksTalk{padding-top:4px;padding-bottom:max(4px,env(safe-area-inset-bottom))}
  #kiosk51 .ksWindow{min-height:150px}
  #kiosk51 .ksWindow img{object-position:50% 39%}
 }`;
 function scene({host,lang='zh',onLang,onClose,getWallet,redeem}){
  const root=document.createElement('section'),style=document.createElement('style');
  root.id='kiosk51';
  root.setAttribute('data-original','');
  root.setAttribute('aria-labelledby','ksTitle');
  style.textContent=rules;
  root.innerHTML=`
   <div class="ksTop">
    <button type="button" class="ksBack"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg></button>
    <div><small>IROHA DAY　·　2027</small><h2 id="ksTitle"></h2></div>
    <select><option value="zh">中文</option><option value="en">EN</option><option value="ko">한국어</option><option value="ja">日本語</option></select>
   </div>
   <div class="ksWindow">
    <img src="art/shop-day.webp" alt="" fetchpriority="high" draggable="false">
    <button type="button" class="ksCounter" aria-haspopup="dialog"><span>
     <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8V4h16v4m0 4v8H4v-8M4 8h16l2 3a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0zM9 20v-5h6v5"/></svg><b></b>
    </span></button>
   </div>
   <div class="ksTalk">
    <div><b><span></span><svg class="ksBadge" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/></svg></b><p aria-live="polite"></p></div>
    <button type="button" class="ksHelp"></button>
   </div>`;
  const q=s=>root.querySelector(s),picker=q('select'),back=q('.ksBack'),help=q('.ksHelp'),counter=q('.ksCounter');
  let helped=false,pending=false,closed=false,catalog=null;
  const t=key=>lines[key][Math.max(0,locales.indexOf(lang))];
  function draw(){
   root.lang=lang;
   picker.value=lang;
   picker.setAttribute('aria-label',t('language'));
   back.setAttribute('aria-label',t('back'));
   back.title=t('back');
   q('h2').textContent=t('name');
   q('.ksTalk span').textContent=t('tiger');
   q('.ksTalk p').textContent=t(helped?'thanks':'hello');
   q('.ksCounter b').textContent=t(pending?'wait':'look');
   help.textContent=t('help');
   help.hidden=helped;
   counter.disabled=pending;
   root.classList.toggle('ksStar',helped);
  }
  function change(value){
   if(closed||!locales.includes(value))return;
   lang=value;draw();onLang?.(lang)
  }
  picker.onchange=()=>change(picker.value);
  back.onclick=()=>onClose();
  root.onkeydown=e=>{
   if(e.key==='Escape'&&!catalog?.open){e.preventDefault();e.stopPropagation();onClose()}
  };
  help.onclick=()=>{
   helped=true;draw();counter.focus({preventScroll:true})
  };
  async function exchange(id){
   pending=true;draw();
   try{return await redeem(id)}
   finally{pending=false;if(!closed)draw()}
  }
  counter.onclick=()=>{
   if(closed||catalog?.open||pending)return;
   catalog=window.IrohaStore.open({host,lang,onLang:change,wallet:getWallet(),redeem:exchange});
   catalog.addEventListener('close',()=>{
    catalog=null;
    if(!closed)(pending?back:counter).focus({preventScroll:true})
   },{once:true});
  };
  draw();root.prepend(style);host.append(root);back.focus({preventScroll:true});
  return ()=>{closed=true;if(catalog?.open)catalog.close();root.remove()};
 }
 window.IrohaStore.scene=scene;
})();




;
(() => {
  'use strict'
  const languages = ['zh','en','ko','ja']
  const labels = ['中文','English','한국어','日本語']
  const lexicon = {
    title:['放课后的同桌','After-school friends','방과 후 짝꿍','放課後の隣の席'],
    classroom:['教室','Classroom','교실','教室'],
    mine:['我的课桌','My desk','내 책상','自分の机'],
    diary:['交换日记','Diary swap','교환 일기','交換日記'],
    close:['关闭','Close','닫기','閉じる'],
    language:['语言','Language','언어','言語'],
    load:["等一下，我的尾巴占了半张椅子……","Just a sec, my tail’s taking up half the chair…","잠깐, 내 꼬리가 의자 반을 차지했네…","待って、しっぽが椅子を半分占領してる……"],
    sync:['刷新','Refresh','새로고침','更新'],
    offline:['没能连上教室，请重试。','Could not reach the classroom. Try again.','교실에 연결할 수 없어요. 다시 시도해 주세요.','教室に接続できません。もう一度お試しください。'],
    intro:["课桌上藏着小心思。你想先看哪一张？","Every desk has a little secret. Which one catches your eye?","책상마다 작은 비밀이 있어. 어디부터 볼까?","机ごとに小さな秘密。どれが気になる？"],
    room:['第 {0} 班','Class {0}','{0}반','{0} 組'],
    home:['回本班','My class','우리 반','自分の組へ'],
    me:['我','Me','나','自分'],
    seat:['{0} 号桌','Desk {0}','{0}번 책상','{0} 番の机'],
    prev:['上一班','Previous class','이전 반','前の組'],
    next:['下一班','Next class','다음 반','次の組'],
    deskPrev:['上一桌','Previous desk','이전 책상','前の机'],
    deskNext:['下一桌','Next desk','다음 책상','次の机'],
    empty:['等一位同学','Available','빈자리','空席'],
    greet:['每天可以给每张课桌送一次贝扣表情。','Send one greeting per desk each day.','책상마다 하루에 한 번 인사할 수 있어요.','それぞれの机に一日一回、挨拶を送れます。'],
    sent:['今天已经送过啦！','Your greeting was delivered!','오늘 인사를 보냈어요!','今日の挨拶を届けました！'],
    heartSent:["比心送到啦！两只爪子刚好够用。","Heart sent! Two paws were just enough.","하트 도착! 두 발로 딱 맞았어.","ハート届けたよ！ 両手でぴったり。"],
    cheerSent:["加油送到啦！小声点？好……加、油！","Cheer sent! Quieter? Okay… you’ve got this!","응원 전달! 작게 하라고? 그럼… 파이팅!","応援、届いたよ！ 小声で？ ふぁいとっ！"],
    waveSent:["招呼打好啦，尾巴也跟着挥了挥。","Wave delivered. My tail waved too!","인사했어! 꼬리도 같이 흔들었지.","ごあいさつ完了！ しっぽも振ったよ。"],
    received:['收到的问候','Greetings received','받은 인사','届いた挨拶'],
    hug:['比心','Love','하트','ハート'],
    cheer:['加油','Cheer','응원','応援'],
    hello:['挥爪','Wave','손인사','手を振る'],
    wood:['桌垫','Mat','매트','マット'],
    tiger:['贝扣','Baekko','백꼬','ベッコ'],
    decor:['小物','Charm','소품','小物'],
    side:['换边','Swap sides','위치 바꾸기','左右入替'],
    save:['保存布置','Save desk','꾸미기 저장','配置を保存'],
    saved:["课桌保存好啦！同学们也能看见你的布置了。","Desk saved! Your classmates can see it now.","저장했어! 친구들도 네 책상을 볼 수 있어.","保存したよ！ みんなにも机が見えるよ。"],
    discard:['撤回留言','Remove message','메모 삭제','メモを取り下げる'],
    sure:['确认撤回','Confirm removal','삭제 확인','削除する'],
    cancel:['取消','Cancel','취소','やめる'],
    wall:['写给 IROHA 的课桌留言','Leave a note for IROHA','이로하에게 남기는 메모','イロハへの机のメモ'],
    diaryText:["今天有哪一小段，想讲给同桌听？","What little moment would you share with a classmate?","오늘의 어떤 순간을 짝꿍한테 들려줄래?","今日のどんなひとこまを、お隣さんに話したい？"],
    response:['回一封信','Reply once','답장 한 번 쓰기','一度だけ返信する'],
    review:['匿名送审','Submit for review','익명 심사 요청','匿名で審査に送る'],
    notePrivacy:['审核通过后，留言会匿名展示在课桌上。请勿填写联系方式。','Approved notes are visible anonymously on your desk. Omit contact details.','심사 통과 후 내 책상에 익명으로 공개돼요. 연락처는 적지 마세요.','審査後、机に匿名で公開されます。連絡先は書かないでください。'],
    swapPrivacy:['审核后只会交给配对同学，回复也需审核。请勿填写联系方式。','Only your match sees approved entries and replies. Please omit contact details.','심사 후 매칭 상대만 일기와 답장을 볼 수 있어요. 연락처는 적지 마세요.','審査後、相手だけが日記・返信を読めます。連絡先は書かないでください。'],
    rule:['每天一篇，审核后随机交换，可以回复一次。北京时间零点换日。','One entry per day. Random swaps after review, one reply each. Resets at midnight in Shanghai.','매일 한 편, 심사 후 무작위로 교환해요. 답장은 한 번만 가능하며 상하이 자정 기준이에요.','一日一篇、審査後にランダム交換。返信は一度だけ。上海時間の午前0時に更新。'],
    local:['同语言','Same language','같은 언어','同じ言語'],
    global:['全球','Global','전 세계','世界中'],
    writing:['书写语言','Writing in','작성 언어','記入言語'],
    wait:["你的日记我抱稳啦，还在等今天的同桌。","I’m holding your diary safe while we wait for today’s partner.","일기는 내가 꼭 안고 있어. 오늘의 짝꿍을 기다리는 중이야.","日記はしっかり抱えてるよ。今日のお相手を待ってるんだ。"],
    pending:['等待审核','In review','심사 중','審査中'],
    pass:['审核通过','Approved','승인 완료','承認済み'],
    back:['退回修改','Needs editing','수정 요청','要修正'],
    today:['今天','Today','오늘','今日'],
    notebook:['翻阅日记','Your diary','일기 보기','日記を開く'],
    friend:['同桌的日记','Your classmate’s entry','짝꿍의 일기','相手の日記'],
    outgoing:['我写的日记','My entry','내 일기','自分の日記'],
    inbox:['收到的回信','Reply received','받은 답장','届いた返信'],
    outbox:['我的回信','My reply','내 답장','自分の返信'],
    retry:['请改好后再提交。','Edit and resubmit.','수정 후 다시 보내 주세요.','修正してから再送してください。'],
    translate:['翻译','Translate','번역','翻訳'],
    translating:['正在加载设备翻译…','Loading device translator…','기기 번역 준비 중…','端末の翻訳を準備中…'],
    unsupported:['设备翻译不可用，请选中文字使用系统翻译。','Device translation unavailable. Select the text to use your system translator.','기기 번역을 사용할 수 없어요. 글을 선택하고 시스템 번역을 사용하세요.','端末翻訳を利用できません。文章を選択してシステム翻訳をお試しください。'],
    correct:['请检查内容，勿填联系方式或网址。','Check your text. Remove contact details or links.','연락처나 링크 없이 내용을 확인해 주세요.','連絡先やURLを入れず、内容を確認してください。'],
    conflict:['内容已变动，请刷新后查看。','This has changed. Please refresh.','내용이 변경됐어요. 새로고침해 주세요.','内容が変わりました。更新してください。']
  }
  const lines={
    exit:'返回|Back|돌아가기|戻る',download:'保存图片|Save image|이미지 저장|画像を保存',idea:'灵感布置|Surprise me|랜덤 배치|おまかせ',
    revert:'撤销|Undo|실행 취소|元に戻す',reset:'重置|Reset|초기화|リセット',clear:'清空|Clear|비우기|全部外す',
    tips:'拖动小物，也可以选中后用方向键移动。|Drag items or select one and use arrow keys.|드래그하거나 선택 후 방향키로 이동하세요.|ドラッグ、または選択して矢印キーで移動。',
    keyboard:'课桌布置，方向键移动，+ 和 − 缩放|Desk. Arrows to move, + or − to resize.|방향키로 이동, +와 −로 크기 조절|矢印で移動、+ と − で拡大縮小',
    locked:'在校园小卖部兑换后使用|Redeem in the campus store first|매점에서 교환해 주세요|売店で交換してください',
    failed:'图片暂时无法下载|Cannot save this image here.|사진을 저장할 수 없어요.|画像を保存できません。',
    choose:'选中物件|Selected item|선택한 물건|選択中の小物',none:'选择小物|Select item|소품 선택|小物を選択',
    lower:'后移一层|Send backward|뒤로|一つ後ろへ',raise:'前移一层|Bring forward|앞으로|一つ前へ',
    turnL:'左转|Rotate left|왼쪽 회전|左回転',turnR:'右转|Rotate right|오른쪽 회전|右回転',bigger:'放大|Larger|확대|拡大',smaller:'缩小|Smaller|축소|縮小',erase:'移除|Remove|삭제|削除',
    limit:'最多摆放 28 件小物。|Up to 28 items.|최대 28개까지 놓을 수 있어요.|小物は28個までです。',
    pens:'文具|Stationery|문구|文具',snacks:'茶点|Café|간식|おやつ',stickers:'贴纸|Stickers|스티커|シール',
    matNames:'原木,草莓格,水蓝格,抹茶格,奶油波点,夜空,樱粉,方格纸|Oak,Strawberry,Sky,Matcha,Cream dots,Midnight,Blossom,Paper|나무,딸기,하늘,말차,물방울,밤하늘,벚꽃,모눈종이|木目,苺,水色,抹茶,水玉,夜空,桜,方眼紙',
    items:'挥手,抱心,背影,樱花,花篮,加油,抱枕,信纸,铅笔,橡皮,便签,信封,日记本,拍立得,苏打,曲奇,奶油杯,星星,爱心,音符,蝴蝶结,小花,相机,抹茶,薄巧,蛋糕,玩偶|Wave,Love,Flight,Bloom,Basket,Cheer,Pillow,Letter,Pencil,Eraser,Memo,Mail,Diary,Photo,Soda,Cookie,Cream,Star,Heart,Note,Bow,Flower,Camera,Matcha,Mint,Cake,Plush|인사,하트,날기,꽃,바구니,응원,쿠션,편지지,연필,지우개,메모,봉투,일기장,사진,소다,쿠키,크림,별,하트,음표,리본,꽃,카메라,말차,민초,케이크,인형|挨拶,ハート,飛行,桜,かご,応援,枕,便箋,鉛筆,消しゴム,メモ,封筒,日記,写真,ソーダ,クッキー,クリーム,星,ハート,音符,リボン,花,カメラ,抹茶,ミント,ケーキ,ぬいぐるみ'
  }
  for(const key of Object.keys(lines))lexicon[key]=lines[key].split('|')
  const supplies=['matcha','mint','cake','plush']
  const catalog={pens:[7,8,9,10,11,12,13,22],tiger:[0,1,2,3,4,5,6,26],snacks:[14,15,16,23,24,25],stickers:[17,18,19,20,21]}
  const mats=['#edc495','#edaeaf','#9ac1da','#aec7a3','#f3debc','#344c73','#f6cdd2','#fcfcf1']
  const imgs={0:'roof/wave.webp',1:'roof/love.webp',2:'roof/fly.webp',3:'art/beikou1.webp',4:'art/beikou2.webp',5:'art/beikou6.webp',6:'art/beikou7.webp',13:'art/desk.webp'}
  supplies.forEach((id,i)=>imgs[i+23]='art/store/'+id+'.webp')
  const dims=[[260,260],[260,260],[260,260],[242,242],[242,242],[242,242],[242,242],[285,344],[40,322],[102,67],[172,164],[237,157],[247,290],[270,239],[150,248],[150,150],[170,196],[116,114],[122,112],[108,115],[169,110],[116,116],[201,135],[142,246],[152,246],[220,220],[247,270]]
  const W=1200,H=800
  const clamp=(n,a,b)=>Math.round(Math.max(a,Math.min(b,n)))
  function legacy(s){
    if(s.design?.v===1)return JSON.parse(JSON.stringify(s.design))
    const a=s.side?680:320,b=1000-a
    const items=[[7,b,495,116,s.side?-8:8],[[4,4,1,0,3,5,6][s.tiger-1]??0,a,525,138,s.side?7:-7]]
    if(s.decor)items.push([s.decor+16,b+40,552,86,4])
    return {v:1,mat:s.wood,items}
  }
  function mat(g,n){
    const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
    rect(0,0,W,H,mats[n])
    if(n===0){
      for(let i=0;i<300;i++)rect((i*337%1360)-160,i*83%800,70+(i*127%330),i%3+1,'#b0753519')
      for(let y=0;y<H;y+=200)rect(0,y,W,3,'#9b662739')
    }else if(n<4||n===7){
      const stride=n===7?40:112,w=n===7?2:56,c=n===7?'#aabed979':'#ffffff48'
      for(let i=0;i<W;i+=stride){rect(i,0,w,H,c);rect(0,i,W,w,c)}
    }else{
      for(let j=0;j<10;j++)for(let i=0;i<15;i++){
        const x=i*88+(j%2?0:44),y=j*86+42
        g.fillStyle=n===5?'#ffdfa1':'#fffbebbf';g.font='26px Georgia';g.textAlign='center'
        if(n===4){g.beginPath();g.arc(x,y,11,0,Math.PI*2);g.fill()}
        else g.fillText(n===5?'✦':'❀',x,y)
      }
    }
    g.lineWidth=3;g.strokeStyle='#fff9';g.setLineDash([10,10]);g.strokeRect(15,15,W-30,H-30);g.setLineDash([])
  }
  function matter(g,id,images){
    const [w,h]=dims[id],ink='#283d5d',red='#ca423d',paper='#fffcf0'
    const box=(x,y,a,b,c,r=0)=>{g.fillStyle=c;g.beginPath();if(g.roundRect)g.roundRect(x,y,a,b,r);else g.rect(x,y,a,b);g.fill()}
    const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fill()}
    const type=(s,x,y,size,c)=>{g.textAlign='center';g.fillStyle=c;g.font='bold '+size+'px Georgia,serif';g.fillText(s,x,y)}
    const path=(s,c)=>{g.fillStyle=c;g.fill(new Path2D(s))}
    const img=images[id]
    if(img?.naturalWidth&&id!==13){const ratio=Math.min(w/img.naturalWidth,h/img.naturalHeight),a=img.naturalWidth*ratio,b=img.naturalHeight*ratio;g.drawImage(img,(w-a)/2,(h-b)/2,a,b);return}
    switch(id){
    case 7:
      box(0,0,w,h,paper);box(0,0,w,9,red);type('Dear IROHA,',113,62,29,ink)
      for(let y=88;y<h-14;y+=36)box(18,y,w-36,2,'#8fb5d2')
      type('♡',232,311,42,red);break
    case 8:
      box(1,0,38,274,'#f1b653',5);box(1,0,38,34,'#ea8071',6);box(1,28,38,25,'#bdc4cd');box(7,54,6,220,'#ffe6a2')
      path('M1 274H39L20 322Z','#f9e4bc');path('M14 307H26L20 322Z',ink);break
    case 9:box(0,0,w,h,paper,9);box(19,0,65,h,ink);box(19,44,65,8,'#80a9d2');type('IRO',51,32,21,paper);break
    case 10:box(0,0,w,h,'#fff3a5');box(0,0,w,24,'#f7df81');type('02.04',86,88,37,ink);type('♡',85,139,40,red);break
    case 11:box(0,0,w,h,paper,6);path('M0 0L119 114 237 0Z','#efd0b0');path('M0 0L119 103 237 0Z','#fdf3e2');type('♥',119,117,48,red);break
    case 12:box(0,0,w,h,ink,11);box(21,0,5,h,'#e5bc80');box(48,52,174,89,paper,4);type('IROHA',135,93,35,red);type('DIARY',135,122,18,ink);box(198,0,12,h,red);break
    case 13:box(0,0,w,h,paper);if(img?.naturalWidth)g.drawImage(img,13,13,244,166);type('IROHA DAY',135,216,25,red);break
    case 14:box(102,0,10,140,red);box(8,59,134,187,paper,20);box(15,79,120,157,'#7dc9e0',13);for(let i=0;i<11;i++)dot(30+(i*67%90),102+i*12,5,'#fffc');dot(49,53,25,'#ecb441');dot(49,53,19,'#fff1a6');type('♡',75,180,56,paper);break
    case 15:dot(75,75,75,'#bd6c31');dot(75,72,72,'#f1b770');for(let i=0;i<11;i++)dot(75+Math.sin(i*2.4)*Math.sqrt(i)*18,72+Math.cos(i*2.4)*Math.sqrt(i)*18,8,'#804128');break
    case 16:box(10,94,150,102,'#e68489',23);for(const [x,y] of [[40,78],[125,78],[84,54]])dot(x,y,40,paper);dot(88,22,19,red);type('IROHA',85,157,29,paper);break
    case 17:case 18:case 19:type(['★','♥','♫'][id-17],w/2,h*.87,h*1.02,[ '#dd8d20',red,ink][id-17]);break
    case 20:path('M84 49Q0 -31 9 32Q-10 99 84 62Q159 104 163 48Q178 -26 84 49M79 54L32 99L57 95L72 110L86 60L105 109L119 96L143 99L91 51','#d92835');dot(85,54,17,'#ac171f');break
    case 21:for(let k=0;k<5;k++)dot(58+33*Math.sin(k*1.257),58-33*Math.cos(k*1.257),24,'#ff8d9d');dot(58,58,19,'#ffe595');break
    case 22:box(62,0,74,33,ink,7);box(0,15,201,120,ink,14);box(0,28,201,27,'#b9d4dc');dot(100,74,53,paper);dot(100,74,44,ink);dot(100,74,31,'#51719b');dot(91,62,11,paper);dot(172,66,8,red);break
    }
  }
  function escape(text){
    return String(text ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
  }
  function open({lang='zh',api,host,onClose,onLang,wallet}){
    const root = document.createElement('section')
    const t=(key,v)=>lexicon[key][Math.max(0,languages.indexOf(lang))].replace('{0}',v)
    const q=s=>root.querySelector(s)
    root.id='mates204'
    root.tabIndex=-1
    root.setAttribute('data-original','')
    root.setAttribute('aria-labelledby','m204-heading')
    const old=document.getElementById(root.id)
    if(old) old.disposeMates?.()
    let closed=false, selected=-1,category='pens',drag,dirty=false
    const history=[],images={}
    function dispose(){
      if(closed)return
      closed=true;drag=null;drafts.clear()
      for(const img of Object.values(images))img.onload=null
      root.remove()
    }
    root.disposeMates=dispose
    let state, busy=false, view='room', focusSeat=0, date='', layout=null, removing=false
    let flash='', error='', mode='local'
    const drafts=new Map()
    const languageOptions=current=>languages.map((value,i)=>`<option value="${value}" ${current===value?'selected':''}>${labels[i]}</option>`).join('')
    function button(action,text,css='',extras=''){
      return `<button type="button" data-m="${action}" class="${css}" ${extras}>${text}</button>`
    }
    const hero=n=>`<img src="art/beikou${n}.webp" alt="" draggable="false">`
    const desk=d=>`<canvas aria-hidden="true" width="300" height="200" data-thumb="${d.seat}"></canvas>`
    const num=i=>String((i-1)%12+1).padStart(2,'0')
    const itemNames=()=>t('items').split(',')
    const allowed=id=>id<23||wallet?.owned?.includes(supplies[id-23])
    const own=()=>view==='visit'&&focusSeat===state?.mine
    const current=()=>state?.seats.find(x=>x.seat===focusSeat)
    function compose(canvas,d,pick=-1){
      if(!canvas||!d)return
      const g=canvas.getContext('2d')
      g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);mat(g,d.mat)
      for(const [i,[id,x,y,size,angle]] of d.items.entries()){
        const [w,h]=dims[id]
        g.save();g.translate(x*W/1000,y*H/1000);g.rotate(angle*Math.PI/180);g.scale(size/100,size/100);g.translate(-w/2,-h/2)
        g.shadowColor='#6d3d2540';g.shadowBlur=canvas.width/125;g.shadowOffsetY=canvas.height/160
        matter(g,id,images)
        if(i===pick){
          g.shadowColor='transparent'
          g.lineWidth=7*100/size;g.strokeStyle='#fffde9';g.strokeRect(-10,-10,w+20,h+20)
          g.lineWidth=4*100/size;g.strokeStyle='#b62839';g.setLineDash([17,10]);g.strokeRect(-10,-10,w+20,h+20)
        }
        g.restore()
      }
    }
    function paint(){
      if(closed||!state)return
      if(view==='visit'&&current())compose(q('.m204-desk'),own()?layout:legacy(current()),own()?selected:-1)
      for(const thumb of root.querySelectorAll('[data-thumb]')){
        const s=state.seats.find(x=>x.seat===+thumb.dataset.thumb)
        if(s)compose(thumb,legacy(s))
      }
      for(const c of root.querySelectorAll('canvas[data-cloth]')){
        const g=c.getContext('2d');g.setTransform(c.width/W,0,0,c.height/H,0,0);mat(g,+c.dataset.cloth)
      }
      for(const c of root.querySelectorAll('canvas[data-id]')){
        const id=+c.dataset.id,g=c.getContext('2d'),[w,h]=dims[id],scale=Math.min(130/w,115/h)
        g.resetTransform();g.clearRect(0,0,150,130);g.translate((150-w*scale)/2,(130-h*scale)/2);g.scale(scale,scale)
        matter(g,id,images)
      }
    }
    async function download(){
      try{
        const d=own()?layout:legacy(current())
        await Promise.all(d.items.map(([id])=>images[id]?.decode()))
        const c=document.createElement('canvas');c.width=1920;c.height=1280;compose(c,d)
        const a=document.createElement('a');a.download='IROHA-desk.png';a.href=c.toDataURL('image/png')
        if(!closed)a.click()
      }catch{if(!closed){error=t('failed');showMessage();root.scrollTop=0}}
    }
    function kit(){
      const area=q('.m204-kit')
      if(!area||!layout)return
      const item=layout.items[selected],names=itemNames(),matNames=t('matNames').split(',')
      const options=layout.items.map(([id],idx)=>`<option value="${idx}" ${idx===selected?'selected':''}>${idx+1} · ${names[id]}</option>`).join('')
      const ways=[['smaller','−'],['bigger','＋'],['turnL','↶'],['turnR','↷'],['lower','↧'],['raise','↥'],['erase','×']]
      const controls=ways.map(([k,label])=>{
        const off=!item||(k==='lower'&&!selected)||(k==='raise'&&selected===layout.items.length-1)||(k==='bigger'&&item[3]===190)||(k==='smaller'&&item[3]===45)
        return button(k,label,'',`aria-label="${t(k)}" title="${t(k)}" ${off?'disabled':''}`)
      }).join('')
      const tabs=['wood',...Object.keys(catalog)].map(k=>button('cat',t(k),'',`aria-pressed="${k===category}" data-cat="${k}"`)).join('')
      const swatches=mats.map((c,i)=>button('mat',`<canvas aria-hidden="true" width="150" height="100" data-cloth="${i}" style="background:${c}"></canvas><small>${i===layout.mat?'✓ ':''}${matNames[i]}</small>`,'',`aria-pressed="${i===layout.mat}" title="${matNames[i]}" aria-label="${matNames[i]}" data-mat="${i}"`)).join('')
      const gallery=category==='wood'?swatches:catalog[category].map(id=>{
        const locked=!allowed(id)
        return button('add',`<canvas aria-hidden="true" data-id="${id}" width="150" height="130"></canvas><small>${locked?'◇ ':''}${names[id]}</small>`,'',`data-add="${id}" ${locked?'disabled':''} title="${locked?t('locked'):names[id]}"`)
      }).join('')
      area.innerHTML=`<div class="m204-stack"><select name="layer" aria-label="${t('choose')}" ${options?'':'disabled'}>${options||'<option>'+t('none')+'</option>'}</select><b>${item?item[3]+'%　'+item[4]+'°':'—'}</b></div>
       <div class="m204-tools">${controls}</div>
       <div class="m204-cats">${tabs}</div><div class="m204-tray">${gallery}</div>
       ${catalog[category]?.some(id=>!allowed(id))?`<small>◇　${t('locked')}</small>`:''}
       <div class="m204-actions">${button('revert',t('revert'),'',history.length?'':'disabled')}${['idea','clear','reset'].map(x=>button(x,t(x))).join('')}${button('save',(dirty?'• ':'')+t('save'),'m204-solid')}</div>`
    }
    function snapshot(){
      history.push([JSON.stringify(layout),selected]);if(history.length>40)history.shift()
    }
    function changed(){
      dirty=true;flash=error='';showMessage();kit();paint()
    }
    const fit=item=>{item[1]=clamp(item[1],30,970);item[2]=clamp(item[2],45,955)}
    function editAction(m,btn){
      if(!own()||!layout)return false
      const target=layout.items[selected]
      if(m==='save'){
        const s=current()
        load({op:'seat',wood:s.wood,decor:s.decor,tiger:s.tiger,side:s.side,design:layout,room:state.room},()=>{
          flash=t('saved');dirty=false;layout=null
        })
        return true
      }
      if(m==='cat'){category=btn.dataset.cat;kit();paint()}
      else if(m==='revert'){
        if(!history.length)return true
        const [value,idx]=history.pop();selected=idx;layout=JSON.parse(value);changed()
      }else if(['mat','add','idea','clear','reset','smaller','bigger','turnL','turnR','lower','raise','erase'].includes(m)){
        if(m==='add'&&layout.items.length>=28){flash=t('limit');showMessage();root.scrollTop=0;return true}
        snapshot()
        if(m==='mat')layout.mat=+btn.dataset.mat
        else if(m==='add'){
          selected=layout.items.length;layout.items.push([+btn.dataset.add,420+(selected*49%180),420+(selected*91%180),100,0])
        }else if(m==='idea'){
          const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)]
          layout={v:1,mat:rnd(8),items:[
           [pick([12,7,10,13]),520,430,123,rnd(21)-10],[pick([0,1,2,6,26].filter(allowed)),210,535,137,rnd(20)-10],
           [pick([14,16,23,24].filter(allowed)),820,255,104,6],[8,687,550,93,13],[pick([15,22,25].filter(allowed)),840,733,98,-8],
           [11,441,772,82,8],[pick([17,18,19,20,21]),370,189,81,-10]
          ]};selected=1
        }else if(m==='clear'){layout.items=[];selected=-1}
        else if(m==='reset'){layout=legacy({wood:0,tiger:4,decor:1,side:0});selected=2}
        else if(target){
          if(m==='erase'){layout.items.splice(selected,1);selected=Math.min(selected,layout.items.length-1)}
          if(m==='smaller'||m==='bigger')target[3]=clamp(target[3]+(m==='bigger'?10:-10),45,190)
          if(m==='turnL'||m==='turnR')target[4]=(target[4]+540+(m==='turnR'?15:-15))%360-180
          if(m==='lower'||m==='raise'){
            layout.items.splice(selected,1);selected+=m==='lower'?-1:1;layout.items.splice(selected,0,target)
          }
        }
        changed()
      }else return false
      const name=['cat','add','mat'].find(k=>k in btn.dataset)
      const follow=q(name?`[data-${name}="${btn.dataset[name]}"]`:`[data-m="${m}"]`)
      if(follow&&!follow.disabled)follow.focus({preventScroll:true})
      else q('.m204-desk')?.focus({preventScroll:true})
      return true
    }
    function point(e){
      const box=e.target.getBoundingClientRect()
      return [(e.clientX-box.left)/box.width*1000,(e.clientY-box.top)/box.height*1000]
    }
    root.addEventListener('pointerdown',e=>{
      if(!own()||busy||drag||e.button!==0||!e.target.matches('.m204-desk'))return
      const [x,y]=point(e)
      for(let i=layout.items.length-1;i>=0;i--){
        const [id,a,b,s,r]=layout.items[i],angle=r*Math.PI/180,dx=(x-a)*W/1000,dy=(y-b)*H/1000
        const [w,h]=dims[id]
        if(Math.abs(dx*Math.cos(angle)+dy*Math.sin(angle))>Math.max(w*s/200+6,36)||
           Math.abs(dy*Math.cos(angle)-dx*Math.sin(angle))>Math.max(h*s/200+6,36))continue
        selected=i;drag={id:e.pointerId,x:x-a,y:y-b,moved:false}
        e.target.setPointerCapture(e.pointerId);break
      }
      e.target.focus({preventScroll:true});kit();paint()
    })
    root.addEventListener('pointermove',e=>{
      if(!drag||drag.id!==e.pointerId||busy)return
      if(!drag.moved){snapshot();drag.moved=true}
      const [x,y]=point(e),item=layout.items[selected]
      item[1]=x-drag.x;item[2]=y-drag.y;fit(item);compose(e.target,layout,selected)
    })
    for(const event of ['pointercancel','lostpointercapture','pointerup'])root.addEventListener(event,e=>{
      if(!drag||drag.id!==e.pointerId)return
      const moved=drag.moved;drag=null;if(moved)changed()
    })
    root.addEventListener('keydown',e=>{
      if(e.key==='Escape'){e.preventDefault();q('.m204-close')?.click();return}
      if(!own()||busy||!e.target.matches('.m204-desk'))return
      const item=layout.items[selected]
      if(e.key==='Enter'&&layout.items.length){selected=(selected+1)%layout.items.length;kit();paint();return}
      if(!item)return
      const cmd={'+':'bigger','=':'bigger','-':'smaller','[':'turnL',']':'turnR',Delete:'erase',Backspace:'erase'}[e.key]
      if(cmd){e.preventDefault();q('[data-m="'+cmd+'"]')?.click();q('.m204-desk').focus({preventScroll:true});return}
      const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowRight:[1,0],ArrowLeft:[-1,0]}[e.key]
      if(!dir)return
      e.preventDefault();if(!e.repeat)snapshot()
      item[1]+=dir[0]*(e.shiftKey?50:10);item[2]+=dir[1]*(e.shiftKey?50:10);fit(item);changed()
    })
    function room(){
      const {mine,room,rooms,seats}=state
      const home=Math.ceil(mine/12)
      const top=`<div class="m204-pager">
        ${button('prev','‹','',`aria-label="${t('prev')}" ${room<=1?'disabled':''}`)}
        <strong>${t('room',room)} <small> · ${room} / ${rooms}</small></strong>
        ${button('next','›','',`aria-label="${t('next')}" ${room>=rooms?'disabled':''}`)}
      </div>`
      const places=Array.from({length:12},(_,idx)=>{
        const no=(room-1)*12+idx+1, d=seats.find(s=>s.seat===no)
        if(!d)return `<span class="m204-empty" aria-label="${t('empty')}"></span>`
        return button('visit',`${desk(d)}<strong>${no===mine?t('me')+' · ':''}${num(no)}</strong>`,
          no===mine?'m204-me':'',`data-seat="${no}" aria-label="${t('seat',num(no))} ${no===mine?t('me'):''}"`)
      }).join('')
      return `${top}<div class="m204-room"><div class="m204-board">Happy IROHA Day　☆　02.04</div><div class="m204-grid">${places}</div></div>
        <div class="m204-row"><small>${t('intro')}</small>${home!==room?button('home',t('home')):''}</div>`
    }
    function note(kind,text,parent){
      const key=parent||kind, draft=drafts.get(key)
      const title=t(kind==='reply'?'response':kind==='desk'?'wall':'diaryText')
      return `<form data-kind="${kind}" data-parent="${escape(parent)}">
        <label>${title}<textarea name="text" required rows="${kind==='diary'?4:2}" maxlength="${kind==='desk'?72:kind==='reply'?140:280}">${escape(draft?.text??text)}</textarea></label>
        <div class="m204-row">${kind==='diary'?
          `<div class="m204-match">${['local','global'].map(x=>button(x,t(x),'',`aria-pressed="${mode===x}"`)).join('')}</div>`:''}
          <label class="m204-lang">${t('writing')} <select name="lang">${languageOptions(draft?.lang||lang)}</select></label></div>
        <small>${t(kind==='desk'?'notePrivacy':'swapPrivacy')}</small>
        <button class="m204-solid" type="submit">${t('review')}</button>
      </form>`
    }
    function block(title,text,from,status,reason){
      return `<div class="m204-paper">
        <div class="m204-row"><strong>${title}</strong><small>${status?t(status):labels[languages.indexOf(from)]||''}</small></div>
        <p lang="${from||lang}">${escape(text)}</p>
        ${status==='back'?`<small class="m204-error">${escape(reason)} · ${t('retry')}</small>`:''}
        ${from&&from!==lang?button('translate',t('translate')):''}<small class="m204-trans" aria-live="polite"></small>
      </div>`
    }
    function visit(){
      const {mine,seats,wall}=state
      const s=seats.find(d=>d.seat===focusSeat)
      if(!s)return room()
      const edit=mine===s.seat
      if(edit&&!layout){layout=legacy(s);selected=layout.items.length-1}
      const index=seats.indexOf(s)
      const greeting=['hug','cheer','hello'].map((k,i)=>
        button('react',`${hero([3,6,4][i])}<span>${t(k)}<br><b>${[s.hearts,s.stars,s.bows][i]}</b></span>`,
          '',`data-token="${i}" aria-pressed="${s.sent===i}" ${edit||s.sent!=null?'disabled':''}`)
      ).join('')
      const wallView=edit?`${wall?block(t('wall'),wall.text,null,wall.state,wall.reason):''}
        ${wall?(removing?`<div class="m204-row">${button('undo',t('cancel'))}${button('delete',t('sure'),'m204-solid')}</div>`:button('remove',t('discard'))):''}
        ${!wall||wall.state==='back'?note('desk',wall?.text):''}`:
        s.text?block(t('wall'),s.text,s.lang):''
      return `<div class="m204-pager">${button('older','‹','',`aria-label="${t('deskPrev')}" ${index<1?'disabled':''}`)}
        <strong>${t('room',state.room)} · ${t('seat',num(s.seat))}</strong>
        ${button('newer','›','',`aria-label="${t('deskNext')}" ${index===seats.length-1?'disabled':''}`)}</div>
        <div class="m204-work${edit?' edit':''}">
        <div class="m204-stage"><canvas class="m204-desk" width="1500" height="1000" ${edit?'tabindex="0"':''} aria-label="${t('keyboard')}"></canvas>
        <div class="m204-row">${edit?`<small>${t('tips')}</small>`:''}${button('download','↓ '+t('download'))}</div></div>
        ${edit?`<div class="m204-kit"></div>`:''}</div>
        <small>${edit?t('received'):s.sent!=null?t(['heartSent','cheerSent','waveSent'][s.sent]||'sent'):t('greet')}</small>
        <div class="m204-greetings">${greeting}</div>${wallView}`
    }
    function diary(){
      const {diaries,day}=state
      const days=[...new Set([day,...diaries.map(x=>x.day)])]
      if(!days.includes(date))date=day
      const entry=diaries.find(x=>x.day===date)
      const dayLabel=d=>d===day?t('today')+' · '+d:d
      const nav=`<div class="m204-date">${hero(3)}<label>${t('notebook')} <select name="date">${days.map(d=>`<option value="${d}" ${d===date?'selected':''}>${dayLabel(d)}</option>`).join('')}</select></label></div>`
      return `${nav}<small>${t('rule')}</small>
       ${entry?.otherId?block(t('friend'),entry.otherText,entry.otherLang):''}
       ${entry?.received?block(t('inbox'),entry.received,entry.receivedLang):''}
       ${entry?.sentState?block(t('outbox'),entry.sentText,null,entry.sentState,entry.sentReason):''}
       ${entry?.otherId&&(!entry.sentState||entry.sentState==='back')?note('reply',entry.sentText,entry.otherId):''}
       ${entry?block(t('outgoing')+' · '+t(entry.mode),entry.text,null,entry.state,entry.reason):''}
       ${entry?.state==='pass'&&!entry.otherId?`<p>${t('wait')}</p>`:''}
       ${day===date&&(!entry||entry.state==='back')?note('diary',entry?.text):''}`
    }
    function rememberDraft(){
      const form=q('form')
      if(form)drafts.set(form.dataset.parent||form.dataset.kind,{text:form.elements.text.value,lang:form.elements.lang.value})
    }
    function render(keep=false){
      const offset=keep?root.scrollTop:0
      root.lang=lang
      drag=null
      root.innerHTML=`<div class="m204-top">${button('close','←','m204-close',`aria-label="${t('exit')}"`)}<div><small>IROHA　·　02.04</small><h2 id="m204-heading">${t('title')}</h2></div>
         <select name="locale" aria-label="${t('language')}">${languageOptions(lang)}</select>
         </div>
         ${state?`<div class="m204-tabs">${['room','mine','diary'].map((k,i)=>button(k,t(i?k:'classroom'),'',
            `aria-pressed="${k==='room'?view==='room'||(view==='visit'&&focusSeat!==state.mine):k==='mine'?view==='visit'&&focusSeat===state.mine:view==='diary'}"`)).join('')}</div>`:''}
         <div class="m204-body">
           <div class="m204-result" role="status"></div>
           ${state?view==='room'?room():view==='visit'?visit():diary():''}
           <div class="m204-bottom"><small>${state?state.day+' · UTC+8':''}</small>${button('sync','↻ '+t('sync'))}</div>
         </div>`
      showMessage()
      kit();paint()
      root.scrollTop=offset
    }
    function showMessage(){
      const a=q('.m204-result')
      a.classList.toggle('m204-error',!!error)
      a.textContent=error||flash
    }
    async function load(payload={},after){
      if(busy)return
      rememberDraft()
      busy=true
      error=''
      flash=t('load')
      showMessage()
      root.setAttribute('aria-busy','true')
      const disabled=[...root.querySelectorAll('button:not(:disabled):not(.m204-close),textarea,select')]
      for(const x of disabled)x.disabled=true
      try{
        const result=await api({action:'mates',op:'state',...payload})
        if(closed)return
        if(result?.error)throw Object.assign(new Error(result.error),{status:result.status})
        if(!result?.mine||!Array.isArray(result.seats))throw new Error()
        state=result
        flash=''
        after?.()
        render()
      }catch(e){
        const problem=e?.message||''
        const changed=e?.status===409||/投递过|打过招呼|已更新/.test(problem)
        const invalid=e?.status===400||/检查文字|联系方式|匹配范围/.test(problem)
        error=t(changed?'conflict':invalid?'correct':'offline')
        showMessage()
        root.scrollTop=0
      }finally{
        busy=false
        root.removeAttribute('aria-busy')
        for(const x of disabled)x.disabled=false
      }
    }
    async function translate(btn){
      const section=btn.closest('.m204-paper'),source=section.querySelector('p'),out=section.querySelector('.m204-trans')
      let engine
      btn.disabled=true
      try{
        out.textContent=t('translating')
        if(!window.Translator)throw new Error()
        engine=await window.Translator.create({sourceLanguage:source.lang,targetLanguage:lang})
        out.textContent=await engine.translate(source.textContent)
        btn.hidden=true
      }catch{out.textContent=t('unsupported')}
      finally{engine?.destroy?.();btn.disabled=false}
    }
    function navigate(next,n=0){
      removing=false;focusSeat=n;view=next;render()
    }
    root.addEventListener('submit',e=>{
      e.preventDefault()
      if(busy)return
      const form=e.target
      const {kind,parent}=form.dataset
      const text=form.elements.text.value.trim()
      if(!text){form.elements.text.focus();return}
      load({op:'write',kind,parent,mode,text,lang:form.elements.lang.value,room:state.room},()=>drafts.delete(parent||kind))
    })
    root.addEventListener('change',e=>{
      if(busy)return
      rememberDraft()
      if(e.target.name==='locale'){lang=e.target.value;onLang?.(lang);render(true)}
      if(e.target.name==='layer'){selected=+e.target.value;kit();paint();q('[name=layer]')?.focus({preventScroll:true})}
      if(e.target.name==='date'){date=e.target.value;render()}
    })
    root.addEventListener('click',e=>{
      const btn=e.target.closest('[data-m]')
      if(!btn||btn.disabled)return
      const m=btn.dataset.m
      if(m==='close'){dispose();onClose?.();return}
      if(busy)return
      rememberDraft()
      error=flash=''
      if(m==='download')return download()
      if(editAction(m,btn))return
      if(m==='translate')return translate(btn)
      if(m==='sync')return load({room:state?.room},()=>{
        if(!dirty){layout=null;history.length=0}
        if(focusSeat&&!state.seats.some(s=>s.seat===focusSeat))view='room'
      })
      if(m==='room'||m==='diary')return navigate(m)
      if(m==='home'||m==='mine'){
        const next=m==='home'?()=>navigate('room'):()=>navigate('visit',state.mine)
        if(Math.ceil(state.mine/12)!==state.room)return load({},next)
        return next()
      }
      if(m==='prev'||m==='next')return load({room:state.room+(m==='prev'?-1:1)})
      if(m==='visit')return navigate('visit',+btn.dataset.seat)
      if(m==='older'||m==='newer'){
        const index=state.seats.findIndex(d=>d.seat===focusSeat)
        const next=state.seats[index+(m==='older'?-1:1)]
        if(next)navigate('visit',next.seat)
        return
      }
      if(m==='react')return load({op:'react',token:+btn.dataset.token,seat:focusSeat,room:state.room})
      if(m==='local'||m==='global')mode=m
      if(m==='remove'||m==='undo')removing=m==='remove'
      if(m==='delete')return load({op:'remove'},()=>{removing=false;drafts.delete('desk')})
      render(true)
      q('[data-m="'+m+'"]')?.focus({preventScroll:true})
    })
    ;(host||document.body).append(root)
    for(const [n,url] of Object.entries(imgs)){
      const img=images[n]=new Image()
      img.onload=paint;img.src=url
    }
    render()
    root.focus({preventScroll:true})
    load()
    return dispose
  }
  window.IrohaMates={open}
})()


;
/* Birthday keepsakes are composed on-device. The gallery never receives account tokens. */
(()=>{
 'use strict';
 const keys=['zh','en','ko','ja'];
 const copy={
  title:'电子纪念品|Digital keepsakes|디지털 기념품|デジタル記念品',
  close:'关闭|Close|닫기|閉じる',
  language:'语言|Language|언어|言語',
  lock:'集齐 I R O H A，就能拆开贝扣的礼物。|Collect all five IROHA stamps to open your gift.|IROHA 도장을 다 모으면 선물을 열 수 있어요.|IROHA のスタンプを集めるとプレゼントが開くよ。',
  go:'去集章|Find stamps|도장 찾기|スタンプを探す',
  wall:'手机壁纸|Wallpaper|배경화면|壁紙',
  hi:'挥手贴纸|Hello sticker|인사 스티커|お迎えシール',
  hug:'抱心贴纸|Heart sticker|하트 스티커|ハートシール',
  mail:'纪念明信片|Postcard|엽서|記念はがき',
  thanks:'谢谢你陪我给 IROHA 过生日。|Thank you for celebrating IROHA’s birthday with me.|이로하의 생일을 함께 축하해 줘서 고마워요.|イロハの誕生日を一緒に祝ってくれて、ありがとう。',
  again:'窗边那张课桌，我替你留着呢。|I’m saving you the window seat.|창가 자리는 네 걸로 비워 뒀어.|窓ぎわの席、取ってあるよ。',
  tiger:'贝扣|Baekko|백꼬|ベッコ',
  you:'亲爱的同学|Dear classmate|소중한 친구에게|大切なきみへ',
  save:'保存图片|Save image|이미지 저장|画像を保存',
  tip:'也可以长按图片保存|Or touch and hold the image|이미지를 길게 눌러 저장할 수 있어요|画像の長押しでも保存できます',
  missing:'图片还没准备好，请重试。|Images unavailable. Please retry.|이미지를 불러오지 못했어요. 다시 시도해 주세요.|画像が読み込めません。もう一度お試しください。',
  wait:'正在装进信封…|Preparing your gift…|선물을 준비 중이에요…|準備中…',
  retry:'重试|Retry|다시 시도|再試行',
  privacy:'仅自己收藏，明信片上有昵称和学号。|For personal use. Includes your name and school ID.|이름과 학번이 있으니 개인 소장해 주세요.|名前と学籍番号が入るので、大切に保管してね。',
  blocked:'请在网页中打开以保存合成图片。|Open the web version to save this image.|웹 버전에서 이미지를 저장해 주세요.|画像の保存にはウェブ版を開いてください。'
 };
 function node(tag,cls,text){
  const n=document.createElement(tag);n.className='ik-'+cls;
  if(text!=null)n.textContent=text;
  return n;
 }
 function button(title,cls,act){
  const b=node('button',cls,title);b.type='button';b.onclick=act;return b;
 }
 const paper='#fff9eb',red='#b83032',ink='#182f51';
 const serif='Georgia,"Songti SC","SimSun","Yu Mincho",serif';
 function surface(w,h){
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  return canvas.getContext('2d');
 }
 function text(g,words,x,y,size,color=ink,width=1500,align='left'){
  g.textAlign=align;g.font='bold '+size+'px '+serif;g.fillStyle=color;
  g.fillText(words,x,y,width);
 }
 function rule(g,x,y,x2,y2,color,w=2){
  g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.strokeStyle=color;g.lineWidth=w;g.stroke();
 }
 // A winter postcard on the same stationery as the school forms. The portrait
 // is the printed tiger from the blank ID, never a student's uploaded photo.
 async function wallpaper(scene,card){
  const g=surface(1440,3120);
  g.scale(4/3,4/3);
  g.fillStyle='#fffbef';g.fillRect(0,0,1080,2340);
  let state=204;
  const noise=()=>((state=state*16807%2147483647)/2147483647);
  g.fillStyle='#a8785121';
  for(let i=0;i<88000;i++)g.fillRect(noise()*1080,noise()*2340,noise()*2,noise()*1.9);
  // Fine blue rules and a red margin taken from a Japanese school notebook.
  for(let y=24;y<2340;y+=43)rule(g,0,y,1080,y,'#6b98be39',1.5);
  rule(g,94,0,94,2340,'#c95b5238',2);
  rule(g,100,0,100,2340,'#c95b5226',1);
  const vermilion='#b33730',blue='#183965';
  if(!Array.from(document.fonts).some(face=>face.family==='CampusPen')){
   try{
    const ff=new FontFace('CampusPen','url("cafe/caveat.woff2")');
    await ff.load();document.fonts.add(ff)
   }catch{}
  }
  g.save();g.translate(540,1220);g.rotate(-.042);
  g.shadowColor='#67462635';g.shadowBlur=36;g.shadowOffsetY=16;
  g.fillStyle='#fffdf6';g.fillRect(-468,-491,936,982);
  g.shadowBlur=g.shadowOffsetY=0;
  g.lineWidth=1;g.strokeStyle='#85644550';g.strokeRect(-468,-491,936,982);
  // Two-colour air-mail edge.
  for(const y of [-478,462]){
   for(let i=0;i<30;i++){
    g.fillStyle=i%2?blue:vermilion;const x=-453+i*30;
    g.beginPath();g.moveTo(x,y+16);g.lineTo(x+16,y+16);g.lineTo(x+25,y);g.lineTo(x+9,y);g.closePath();g.fill()
   }
  }
  g.textAlign='left';g.fillStyle=vermilion;g.font='700 83px CampusPen,cursive';
  g.fillText('Happy',-408,-366);
  g.fillStyle=blue;g.font='bold 104px Georgia,serif';g.fillText('IROHA DAY',-410,-264,775);
  const dx=408;
  text(g,'02.04',dx,-367,61,vermilion,184,'right');
  const photoW=852,photoH=photoW*scene.naturalHeight/scene.naturalWidth;
  g.drawImage(scene,-426,-223,photoW,photoH);
  g.strokeStyle='#17376444';g.strokeRect(-426,-223,photoW,photoH);
  g.font='600 56px CampusPen,cursive';g.fillStyle=blue;g.textAlign='left';
  g.fillText('From our classroom,',-394,347,458);
  g.fillStyle=vermilion;g.fillText('with love.',-259,403,275);
  // Perforated stamp and circular school postmark.
  g.save();g.translate(292,280);g.rotate(.154);
  const edge=new Path2D();edge.rect(-111,-126,222,252);
  for(let i=-5;i<=5;i++)for(const side of [-1,1]){
   edge.moveTo(111*side+6,i*22);edge.arc(111*side,i*22,6,0,Math.PI*2)
  }
  for(let i=-4;i<=4;i++)for(const side of [-1,1]){
   edge.moveTo(i*22+6,126*side);edge.arc(i*22,126*side,6,0,Math.PI*2)
  }
  g.shadowColor='#412a1760';g.shadowOffsetY=4;g.shadowBlur=11;g.fillStyle='#fff9e9';
  g.save();g.beginPath();g.rect(-111,-126,222,252);g.clip();g.fill(edge,'evenodd');g.restore();
  g.shadowBlur=g.shadowOffsetY=0;
  g.fillStyle=vermilion;g.fillRect(-98,-113,196,226);
  g.drawImage(card,966,316,527,548,-93,-108,186,191);
  text(g,'I R O H A     •     0 2 0 4',0,105,15,'#fff9ed',172,'center');g.restore();
  g.save();g.translate(161,348);g.rotate(-.14);g.globalAlpha=.83;
  for(const r of [64,71]){g.beginPath();g.lineWidth=r===71?3:1.25;g.strokeStyle=blue;g.arc(0,0,r,0,Math.PI*2);g.stroke()}
  text(g,'SHANGHAI',0,-25,15,blue,99,'center');
  rule(g,-56,-16,56,-16,blue,1.7);rule(g,-56,16,56,16,blue,1.7);
  text(g,'04 FEB 2027',0,7,18,blue,110,'center');text(g,'✦',0,48,25,blue,40,'center');g.restore();
  g.restore();
  return g.canvas;
 }
 function postcard(desk,wave,t,name,studentID){
  const g=surface(1680,1080);g.fillStyle=paper;g.fillRect(0,0,1680,1080);
  for(let i=0;i<1680;i+=105){
   for(const [x,col] of [[0,red],[52,ink]]){
    g.fillStyle=col;
    for(const y of [7,1073]){
     g.save();g.translate(i+x+25,y);g.transform(1,0,-.7,1,0,0);g.fillRect(-17,-7,34,14);g.restore();
    }
   }
  }
  g.drawImage(desk,0,145,desk.naturalWidth,510,47,46,1586,485);
  g.save();g.translate(1340,355);g.rotate(.07);g.drawImage(wave,-251,-251,502,502);g.restore();
  g.fillStyle=ink;g.fillRect(46,501,687,58);
  text(g,'I R O H A   D A Y     /     2 0 2 7 . 0 2 . 0 4',73,540,31,paper,626);
  text(g,name?'Dear  '+name:t('you'),85,685,65,red,1040);
  text(g,t('thanks'),85,784,42,ink,1012);text(g,t('again'),85,850,42,ink,1012);
  text(g,'—  '+t('tiger'),85,952,39,ink);
  g.setLineDash([8,9]);rule(g,1155,632,1155,990,'#b8a285',2);g.setLineDash([]);
  text(g,'P O S T C A R D',1399,702,39,ink,390,'center');
  for(let i=0;i<5;i++){
   g.save();g.translate(1234+i*82,789);g.rotate(i%2?.07:-.14);
   for(const radius of [31,36]){g.beginPath();g.arc(0,0,radius,0,Math.PI*2);g.strokeStyle=red;g.lineWidth=2;g.stroke()}
   text(g,'IROHA'[i],0,15,44,red,52,'center');g.restore();
  }
  text(g,studentID?'No. '+studentID:'ILLIT ACADEMY',1399,938,34,ink,385,'center');
  rule(g,1210,961,1592,961,ink);return g.canvas;
 }
 const assets=new Map();
 function load(key){
  if(!assets.has(key))assets.set(key,new Promise((ok,fail)=>{
   const img=new Image();
   img.onload=()=>ok(img);img.onerror=()=>{assets.delete(key);fail(Error('image'))};
   img.src=(key==='desk'||key==='register'?'art/':'roof/')+key+'.webp';
  }));
  return assets.get(key);
 }
 function PNG(canvas){
  return new Promise((ok,fail)=>canvas.toBlob(blob=>blob?ok(blob):fail(Error('png')),'image/png'));
 }
 let current;
 function open({lang='zh',marks='',db={},go}={}){
  if(current?.open)current.close();
  const found=new Set(String(marks).toUpperCase().replace(/[^IROHA]/g,''));
  const earned=found.size===5;
  const nickname=String(db.student?.name||'').trim().slice(0,24);
  const name=/@|\d(?:[\s()+-]*\d){7}|^[a-f0-9-]{16,}$/i.test(nickname)?'':nickname;
  const sid=db.student&&!db.pending&&/^27-[a-f0-9]{8}$/i.test(db.id)?db.id:'';
  let l=Math.max(0,keys.indexOf(lang)),selected=0,url='',rev=0;
  const dialog=node('dialog','gift');current=dialog;dialog.setAttribute('data-original','');
  const t=k=>copy[k].split('|')[l];
  const choices=['wall','hi','hug','mail'],files=['wallpaper','hello','heart','postcard'];
  const bar=node('div','bar'),tabs=node('div','tabs'),stage=node('div','stage'),bottom=node('div','foot');
  const clear=()=>{rev++;if(url)URL.revokeObjectURL(url);url=''};
  async function show(i){
   selected=i;clear();
   const version=rev;
   for(const [j,b] of [...tabs.children].entries())b.setAttribute('aria-pressed',j===i?'true':'false');
   stage.className='ik-stage ik-'+choices[i];stage.textContent=t('wait');bottom.replaceChildren();
   try{
    const images=await Promise.all([['flight','register'],['wave'],['love'],['desk','wave']][i].map(load));
    if(version!==rev)return;
    let canvas;
    if(i===0)canvas=await wallpaper(...images);
    else if(i===3)canvas=postcard(...images,t,name,sid);
    else {
      const g=surface(620,620);g.drawImage(images[0],0,0,620,620);canvas=g.canvas;
    }
    let src,ext='png';
    try{
     const blob=await PNG(canvas);
     if(version!==rev)return;
     url=URL.createObjectURL(blob);src=url;
    }catch{
     if(version!==rev)return;
     if(i===0||i===3){
      stage.replaceChildren(canvas);
      bottom.textContent=t('blocked');return;
     }
     src=images[0].src;ext='webp';
    }
    if(version!==rev)return;
    const image=node('img','preview');image.alt=t(choices[i]);image.src=src;
    stage.replaceChildren(image);
    const save=node('a','save',t('save')+' ↓');
    save.href=src;save.download='IROHA-'+files[i]+'.'+ext;
    const sub=node('div','caption');
    sub.append(node('span','tip',t('tip')));
    if(i===3&&name)sub.append(node('small','private',t('privacy')));
    bottom.append(sub,save);
   }catch{
    if(version===rev){stage.textContent=t('missing');bottom.append(button(t('retry'),'retry',()=>show(i)))}
   }
  }
  function render(){
   dialog.lang=keys[l];dialog.setAttribute('aria-label',t('title'));
   const picker=node('select','lang');
   picker.setAttribute('aria-label',t('language'));
   ['中文','EN','한국어','日本語'].forEach((x,j)=>picker.add(new Option(x,keys[j])));
   picker.value=keys[l];picker.onchange=()=>{l=keys.indexOf(picker.value);render();bar.querySelector('select').focus()};
   const close=button('×','close',()=>dialog.close());close.setAttribute('aria-label',t('close'));
   bar.replaceChildren(node('h2','title',t('title')),picker,close);
   tabs.replaceChildren(...choices.map((key,i)=>button(t(key),'switch',()=>show(i))));
   tabs.hidden=!earned;
   if(earned){show(selected);return}
   const img=node('img','waiting');img.alt='';img.src='roof/love.webp';
   const row=node('div','row');
   for(const x of 'IROHA')row.append(node('span',found.has(x)?'yes':'no',x));
   stage.className='ik-stage ik-lock';stage.replaceChildren(img,row,node('p','msg',t('lock')));
   bottom.replaceChildren(button(t('go')+' →','retry',()=>{dialog.close();go?.('hunt')}));
  }
  stage.setAttribute('aria-live','polite');
  dialog.append(bar,tabs,stage,bottom);dialog.onclose=()=>{clear();dialog.remove();if(current===dialog)current=null};
  document.body.append(dialog);render();
  const title=bar.querySelector('h2');title.tabIndex=-1;title.autofocus=true;
  dialog.showModal();title.focus({preventScroll:true});
 }
 window.IrohaKeepsake={open};
})();


;
/* Two self-contained, replayable online stamp scenes. */
(() => {
  'use strict';
  const words = {
    zh: ["校门口","教学楼公告板","关闭","贝扣","樱花","飘雪","藏在铁门后的贝扣","小声点呀，尾巴。咱俩说好一起躲的……","阿、阿嚏！说好变一朵花的，怎么开了一整树？","我把雪变回来啦！咦，谁在摇我的尾巴？","是尾巴告的密吧？这枚 I 章归你啦！","有张海报的纸角翘起来了……","听，广播里少了一声「哦」。翻翻广播部的海报吧！","原来 O 藏在点歌单背后！","收下 {0} 章","入学典礼","摄影社","舞台研究社","广播部","生日派对","点歌单"],
    en: ["School gate","Noticeboard","Close","Baekko","Blossoms","Snow","Baekko hiding behind the gate","Shh, tail! We agreed to hide together…","Achoo! I asked for one blossom. I got a whole tree!","The snow’s back! Hey, who’s wagging my tail?","My tail gave me away, huh? The I stamp is yours!","One poster has a corner curling up…","The radio lost its “Oh!” Try lifting the radio poster.","There’s the O, behind the song requests!","Collect {0}","Welcome","Photo club","Stage club","Radio club","Birthday party","Song requests"],
    ko: ["교문","교내 게시판","닫기","백꼬","벚꽃","눈","철문 뒤에 숨은 백꼬","쉿, 꼬리야! 같이 숨기로 했잖아…","에취! 한 송이만 피우려다 온 나무에 꽃이 폈어!","눈을 다시 불렀어! 어라, 누가 내 꼬리를 흔들지?","꼬리가 일렀지? I 도장은 네 거야!","모서리가 들뜬 포스터가 하나 있어요…","방송에서 ‘오’가 사라졌어요. 방송부 포스터를 들춰 봐요!","신청곡 카드 뒤에 O가 숨어 있었어요!","{0} 도장 받기","입학식","사진부","무대 연구부","방송부","생일 파티","신청곡"],
    ja: ["校門","校内掲示板","閉じる","ベッコ","桜","雪","門の陰に隠れたベッコ","しーっ、しっぽ！ 一緒に隠れようって言ったでしょ……","くしゅん！ 一輪だけのつもりが、満開になっちゃった！","雪に戻したよ！ あれっ、しっぽを振ってるのはだあれ？","しっぽでバレちゃった？ I のスタンプ、あげるね！","端がめくれたポスターが一枚あるよ。","放送から「お」が消えちゃった。放送部のポスターをめくってみて！","リクエスト用紙の裏に O がいたよ！","{0} をもらう","入学式","写真部","ステージ研究部","放送部","お誕生日会","リクエスト"]
  };
  const languages=['zh','en','ko','ja'];
  const nav={
    zh:['返回','语言'],en:['Back','Language'],
    ko:['뒤로','언어'],ja:['戻る','言語']
  };
  const prints = [
    `<path d="M12 21H94V64H12Z" fill="#fefdfa"/><path d="M12 21L53 49 94 21M12 64L41 41M94 64L65 41" fill="#f5e6cd"/><path d="M52 51C20 28 48 20 52 35C58 20 84 28 52 51" fill="#d74743"/>`,
    `<rect x="11" y="16" width="82" height="47" rx="6" fill="#274965"/><path d="M12 25H92V48H12Z" fill="#fffcf3"/><path d="M23 16V11H36V16M57 16L61 8H76L81 16" fill="#47688c"/><circle cx="53" cy="40" r="21" fill="#f0dfb8"/><circle cx="53" cy="40" r="15" fill="#5a99bd"/><circle cx="47" cy="34" r="4" fill="white" stroke="none"/><circle cx="23" cy="35" r="4" fill="#d44741"/>`,
    `<path d="M17 13L43 50H66L90 13" fill="#f4bc8d" stroke="none"/><path d="M52 11L61 29 81 32 66 46 69 66 52 57 34 66 38 46 23 32 43 29Z" fill="#ffda75"/><path d="M12 40L3 42M84 49L94 54M82 26L98 21M20 53L11 58M31 18L26 10" stroke="#bb3e35" stroke-width="3"/>`,
    `<rect x="8" y="10" width="90" height="55" rx="5" fill="#df6962"/><rect x="15" y="16" width="76" height="35" rx="3" fill="#fff6e1"/><path d="M20 22H85M22 64L29 54H76L83 64" fill="#ffb79d"/><rect x="26" y="29" width="53" height="16" rx="8" fill="#253957"/><circle cx="35" cy="37" r="6" fill="#f9dfac"/><circle cx="70" cy="37" r="6" fill="#f9dfac"/>`,
    `<path d="M15 33Q51 20 91 33V60Q51 74 15 60Z" fill="#f1a786"/><path d="M15 34Q52 45 91 34V46Q83 54 79 47Q70 55 63 50Q53 63 44 50Q35 56 30 49Q23 55 15 47Z" fill="#fffefa"/><path d="M15 34Q51 16 91 34Q51 49 15 34Z" fill="#fff9d8"/><path d="M53 32V18M36 34V20M70 34V20" stroke="#bd3f40" stroke-width="4"/><path d="M53 13V7M36 15V9M70 15V9" stroke="#dc8831" stroke-width="5"/>`
  ];
  function notices(t) {
    return `<div class="ix-board">
      <span class="ix-secret"><b>O</b><small>${t[20]}</small></span>
      ${prints.map((drawing,i)=>`<button class="ix-page ix-page${i}" type="button" data-ix="${i}">
        <i aria-hidden="true">${'IROHA'[i]}</i>
        <strong>${t[15+i]}</strong>
        <svg viewBox="0 0 106 76" aria-hidden="true">${drawing}</svg>
        <small aria-hidden="true">${['WELCOME','PHOTO','STAGE','FM 02.04','02 / 04'][i]}</small>
       </button>`).join('')}
     </div>`;
  }
  function gate(t) {
    const flakes=Array.from({length:36},(_,i)=>`<i style="left:${(i*37)%100}%;--ix-phase:-${(i*.71)%6}s;animation-delay:var(--ix-phase);animation-duration:${4+i%5}s;scale:${.52+(i%5)*.15}"></i>`).join('');
    return `<div class="ix-gate" data-sky="snow">
      <div class="ix-view">
        <div class="ix-landscape"></div>
        <button type="button" class="ix-hidden" aria-label="${t[6]}"><img alt="" draggable="false" src="roof/fly.webp"></button>
        <div class="ix-landscape ix-pillar"></div>
      </div>
      <div class="ix-flurry" aria-hidden="true">${flakes}</div>
      <img alt="${t[3]}" class="ix-wave" draggable="false" src="roof/wave.webp" hidden>
      <div class="ix-magic">
       <button type="button" data-ix-sky="bloom" aria-pressed="false">${t[4]}</button>
       <button type="button" data-ix-sky="snow" aria-pressed="true">${t[5]}</button>
      </div>
    </div>`;
  }
  let active;
  function open({host=document.body,lang='zh',letter='I',onFound,onClose,onLang,onWeather}={}) {
    if(letter!=='I' && letter!=='O')return ()=>{};
    active?.();
    let locale=languages.includes(lang)?lang:'zh';
    let t=words[locale];
    const isGate=letter==='I';
    const box=document.createElement('section');
    box.id='iroha-explore';
    if(isGate)box.classList.add('ix-school-gate');
    box.lang=locale;
    box.setAttribute('aria-labelledby','ix-title');
    box.setAttribute('data-original','');
    box.innerHTML=`<div class="ix-card">
       <div class="ix-top">
         <button type="button" class="ix-exit" aria-label="${nav[locale][0]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg></button>
         <div><small>IROHA DAY　·　2027</small><h2 id="ix-title">${t[isGate?0:1]}</h2></div>
         <select class="ix-language" aria-label="${nav[locale][1]}"><option value="zh">中文</option><option value="en">EN</option><option value="ko">한국어</option><option value="ja">日本語</option></select>
       </div>
       ${isGate?gate(t):notices(t)}
       <div class="ix-end"><div aria-live="polite"><b>${t[3]}</b><p>${t[isGate?7:11]}</p></div>
         <button type="button" class="ix-take" hidden><i aria-hidden="true">${letter}</i><span>${t[14].replace('{0}',letter)}</span></button>
       </div>
      </div>`;
    const q=s=>box.querySelector(s),line=q('.ix-end p'),take=q('.ix-take');
    let found=false,closed=false,lineIndex=isGate?7:11;
    function updateLine(index){
      lineIndex=index;
      line.textContent=t[index];
    }
    function cleanup(){
      if(closed)return false;
      closed=true;
      box.remove();
      if(active===dispose)active=null;
      return true;
    }
    const dispose=()=>{cleanup()};
    function leave(){
      if(cleanup())onClose?.();
    }
    function reveal(){
      if(found)return;
      found=true;
      box.classList.add('ix-found');
      if(isGate){
        q('.ix-hidden').hidden=true;
        q('.ix-wave').hidden=false;
      }else{
        box.querySelectorAll('.ix-page').forEach(n=>{n.disabled=true});
      }
      updateLine(isGate?10:13);
      take.hidden=false;
      take.focus();
    }
    if(isGate){
      const sky=q('.ix-gate');
      const initial=document.body.dataset.magic==='bloom'?'bloom':'snow';
      sky.dataset.sky=initial;
      q('.ix-hidden').onclick=reveal;
      const buttons=box.querySelectorAll('[data-ix-sky]');
      buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.ixSky===initial));
      buttons.forEach(button=>button.onclick=()=>{
        sky.dataset.sky=button.dataset.ixSky;onWeather?.(sky.dataset.sky==='bloom');
        buttons.forEach(n=>n.setAttribute('aria-pressed',n===button));
        if(!found)updateLine(sky.dataset.sky==='snow'?9:8);
      });
    }else{
      box.querySelectorAll('[data-ix]').forEach(button=>button.onclick=()=>{
        if(found)return;
        if(button.dataset.ix==='3')return reveal();
        updateLine(12);
        box.classList.add('ix-hint');
      });
    }
    let collected=false;
    const saved=()=>['已收录','Saved','저장 완료','保存済み'][languages.indexOf(locale)];
    take.onclick=async()=>{
      if(!found||closed||take.disabled)return;
      take.disabled=true;
      collected=await onFound?.(letter);
      if(closed)return;
      take.disabled=!!collected;
      if(collected)take.querySelector('span').textContent=saved();
    };
    const exit=q('.ix-exit'),language=q('.ix-language');
    exit.onclick=leave;
    language.value=locale;
    language.onchange=()=>{
      locale=language.value;
      t=words[locale];
      box.lang=locale;
      language.setAttribute('aria-label',nav[locale][1]);
      exit.setAttribute('aria-label',nav[locale][0]);
      q('#ix-title').textContent=t[isGate?0:1];
      q('.ix-end b').textContent=t[3];
      take.querySelector('span').textContent=collected?saved():t[14].replace('{0}',letter);
      updateLine(lineIndex);
      if(isGate){
        q('.ix-hidden').setAttribute('aria-label',t[6]);
        q('.ix-wave').alt=t[3];
        q('[data-ix-sky=bloom]').textContent=t[4];
        q('[data-ix-sky=snow]').textContent=t[5];
      }else{
        q('.ix-secret small').textContent=t[20];
        box.querySelectorAll('[data-ix]').forEach(button=>{
          button.querySelector('strong').textContent=t[15+Number(button.dataset.ix)];
        });
      }
      onLang?.(locale);
    };
    box.addEventListener('keydown',event=>{
      if(event.key!=='Escape')return;
      event.preventDefault();
      event.stopPropagation();
      leave();
    });
    host.append(box);
    active=dispose;
    exit.focus({preventScroll:true});
    return dispose;
  }
  window.IrohaExplore={open};
})();


;
// A desk keepsake. This module owns only the R hunt, never the schedule.
(() => {
  'use strict'
  const languages=['zh','en','ko','ja']
  const text={
    title:['一年 I 组','Class 1-I','1학년 I반','1年 I 組'],
    close:['返回','Back','뒤로','戻る'],
    language:['语言','Language','언어','言語'],
    name:['贝扣','Baekko','백꼬','ベッコ'],
    room:["窗边 04 号！我用尾巴掸过灰啦。","Seat 04! I dusted it with my tail.","창가 04번! 꼬리로 먼지 다 털었어.","窓ぎわの04番！ しっぽでお掃除したよ。"],
    cushion:['看看讲台上的贝扣抱枕','Look at the cushion','교탁 위의 쿠션 보기','教卓のクッションを見る'],
    hint:["咦，你摸的是抱枕呀。我才没那么扁！","That’s my cushion! I’m not that flat!","그건 쿠션이야! 난 그렇게 납작하지 않아!","それ、クッションだよ！ ぼく、そんなにぺたんこじゃないもん。"],
    enter:['翻翻桌肚','Open drawer','서랍 열기','引き出しを開ける'],
    back:['回到座位','Back to desk','자리로','席に戻る'],
    drawer:['课桌抽屉','Desk drawer','책상 서랍','机の引き出し'],
    pic:['翻开贝扣的照片手记','Open the photo book','사진첩 열기','写真帳を開く'],
    tape:['挪动磁带','Move tape','테이프 옮기기','テープを動かす'],
    found:['翻开书签','Read bookmark','책갈피 읽기','しおりを読む'],
    before:["嘘……你也听见磁带里有人笑吗？","Shh… did you hear a giggle on that tape?","쉿… 테이프에서 웃음소리 들렸어?","しーっ……テープから笑い声、聞こえた？"],
    after:["呀！我的书签被压成小饼干了。","Oh! My bookmark’s flat as a cookie.","앗! 내 책갈피가 과자처럼 납작해졌어.","あっ、しおりがクッキーみたいにぺたんこ！"],
    photo:['写在拍立得背面','Behind the photo','사진 뒷면에','写真の裏に'],
    sentence:["「最喜欢的那一秒，可以再来一次吗？」","“Can we have our favorite second all over again?”","“제일 좋아하는 그 1초, 한 번만 더 볼까?”","「いちばん好きなあの一秒、もう一回いい？」"],
    underline:["「倒带」旁边，印着一只小虎爪。","A little paw print sits beside “Rewind.”","‘되감기’ 옆에 작은 발자국이 찍혀 있다.","「巻き戻し」の横に、小さな肉球のあと。"],
    investigate:["爪印？那、那是我按倒带键时蹭的。","That paw print? I slipped pressing rewind.","발자국? 되감기 누르다가 그만…","肉球？ 巻き戻しを押したときについ……。"],
    return:['回桌肚','Back','서랍으로','引き出しへ'],
    findTape:['去看磁带','Find the tape','테이프 보기','テープを見る'],
    encore:['再放一遍，好吗？','One more time?','한 번 더 틀어 줄래?','もう一度、いい？'],
    first:["我只想倒回副歌，咔哒——竟然倒回了校门口！","I meant to rewind to the chorus. Click! We were back at the gate!","후렴까지만 되감으려 했는데, 딸깍! 교문까지 돌아갔어!","サビまで戻すつもりが、カチッ。校門まで戻っちゃった！"],
    second:["那架纸飞机又朝你飞过去啦。","There goes that paper plane, straight to you again.","그 종이비행기가 또 너한테 날아가네.","あの紙飛行機が、またきみのほうに飛んでいくよ。"],
    replay:["R 是 Replay。你想重播 IROHA 的哪一秒呀？","R for replay. Which IROHA moment would you replay?","R은 Replay! 이로하의 어떤 순간을 다시 보고 싶어?","RはReplay。いろはのどの瞬間をもう一度見たい？"],
    collect:['收下 R 章','Collect R','R 도장 받기','Rを受け取る'],
    saved:['已收录','Saved','저장 완료','保存済み'],
  purr:["再揉一下……唔，我也想打盹了。","One more pat… Now I’m sleepy too.","한 번 더 쓰담… 나도 졸려.","もう一回なでて……ぼくまで眠くなってきた。"],
  kept:["咔哒。这一秒，夹在书签里啦。","Click! This moment’s tucked in your bookmark.","딸깍! 이 순간을 책갈피에 끼워 뒀어.","カチッ。この一秒、しおりに挟んだよ。"]
  }
  let active
  function open({host=document.body,lang='zh',onFound,onClose,onLang}={}){
    active?.()
    if(!languages.includes(lang))lang='zh'
    const dialog=document.createElement('section')
    dialog.id='replay204'
    dialog.setAttribute('data-original','')
    dialog.setAttribute('aria-labelledby','r204-title')
    dialog.innerHTML=`
      <div class="r204-top">
        <button class="round r204-close" type="button"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg></button>
        <div class="r204-sceneName"><h2 id="r204-title"></h2><small>IROHA DAY　2027</small></div>
        <select class="r204-language"><option value="zh">中文</option><option value="en">EN</option><option value="ko">한국어</option><option value="ja">日本語</option></select>
      </div>
      <div class="r204-field">
        <div class="r204-art">
          <button type="button" class="r204-pillow"><span aria-hidden="true">✦</span></button>
          <button type="button" class="r204-corner"></button>
        </div>
        <div class="locker" role="group" hidden>
          <div class="drawerWell">
            <span class="drawerPencil" aria-hidden="true"></span>
            <span class="drawerTape" aria-hidden="true"></span>
            <button class="album" type="button">
              <span class="drawerPhoto"><img class="drawerPic" src="art/beikou3.webp" alt="" draggable="false"></span>
              <span class="drawerLabel">放課後</span>
            </button>
            <button class="cassette" type="button">
              <span class="cassetteLabel">
                <span class="cassetteTitle"><b>REPLAY</b><small>02.04</small></span>
                <span class="cassetteWindow"><i></i><i></i></span>
              </span>
              <span class="cassetteBase"></span>
            </button>
            <button class="rTab" type="button"><span>R</span></button>
          </div>
        </div>
        <div class="r204-shade" hidden>
          <article class="r204-photo" hidden>
            <small>放課後　 /　 02.04</small><h3></h3><p></p><div></div>
          </article>
          <article class="r204-page" hidden>
            <span class="r204-mark" aria-hidden="true">R</span><small>SIDE R　 /　 02.04</small><h3></h3>
            <img src="art/beikou3.webp" alt="" draggable="false"><p></p><p></p>
          </article>
        </div>
      </div>
      <div class="r204-footer">
        <div class="r204-words" aria-live="polite"><b></b><span></span></div>
        <div class="r204-controls"><button class="r204-back" type="button"></button><button type="button" class="r204-next"></button></div>
      </div>`
    const q=s=>dialog.querySelector(s)
    const room=q('.r204-art'),drawer=q('.locker'),tape=q('.cassette'),tab=q('.rTab')
    const prev=q('.r204-back'),next=q('.r204-next'),photo=q('.r204-photo'),page=q('.r204-page')
    const words=q('.r204-words span')
    const closeButton=q('.r204-close')
    let scene='drawer',moved=false,pats=0,done=false,closed=false
    function cleanup(){
      if(closed)return false
      closed=true
      dialog.remove()
      if(active===dispose)active=null
      return true
    }
    const dispose=()=>{cleanup()}
    function leave(){
      if(cleanup())onClose?.()
    }
    const t=k=>text[k][Math.max(languages.indexOf(lang),0)]
    const label=(s,k)=>q(s).setAttribute('aria-label',t(k))
    function translate(){
      dialog.lang=lang
      q('select').value=lang
      q('h2').textContent=t('title')
      q('.r204-words b').textContent=t('name')
      for(const [s,k] of Object.entries({
        'select':'language','.r204-close':'close','.r204-pillow':'cushion','.r204-corner':'enter',
        '.locker':'drawer','.album':'pic','.cassette':'tape','.rTab':'found'
      }))label(s,k)
      q('.r204-page h3').textContent=t('encore')
      q('.r204-page p').textContent=t('first')
      q('.r204-page p+p').textContent=t('second')
      q('.r204-photo h3').textContent=t('photo')
      q('.r204-photo p').textContent=t('sentence')
      q('.r204-photo div').textContent=t('underline')
    }
    function show(where){
      scene=where;document.getElementById('campus3d').dispatchEvent(new CustomEvent('rewind',{detail:moved}))
      room.inert=where!=='room'
      room.hidden=where==='drawer'
      drawer.hidden=where!=='drawer'
      drawer.classList.toggle('rewound',moved)
      tape.setAttribute('aria-pressed',String(moved))
      tab.disabled=!moved
      photo.hidden=where!=='photo'
      page.hidden=where!=='bookmark'
      q('.r204-shade').hidden=page.hidden&&photo.hidden
      q('.r204-field').classList.toggle('r204-read',!page.hidden||!photo.hidden)
      if(!dialog.contains(document.activeElement)||document.activeElement.closest('[hidden], [inert]'))next.focus({preventScroll:true})
      const [line,action,back]={
        room:[pats>1?'purr':pats?'hint':'room','enter'],
        drawer:[moved?'after':'before',moved?'found':'tape','back'],
        photo:[moved?'after':'investigate',moved?'found':'findTape','return'],
        bookmark:[done?'kept':'replay',done?'saved':'collect','return']
      }[where]
      words.textContent=t(line)
      next.textContent=t(action)
      next.disabled=done&&where==='bookmark'
      prev.hidden=!back
      if(back)prev.textContent='‹ '+t(back)
      dialog.scrollTop=0
    }
    function toggleTape(){
      moved=!moved
      show('drawer')
    }
    function backward(){
      if(scene==='room')leave()
      else if(scene==='drawer')leave();else show('drawer')
    }
    next.onclick=async()=>{
      if(scene==='room')return show('drawer')
      if(scene==='drawer')return moved?show('bookmark'):toggleTape()
      if(scene==='photo')return show(moved?'bookmark':'drawer')
      if(scene==='bookmark'&&!done){
        next.disabled=true
        done=!!(await onFound?.('R'))
        if(!closed&&scene==='bookmark')show(scene)
      }
    }
    q('select').onchange=e=>{lang=e.target.value;translate();show(scene);onLang?.(lang)}
    closeButton.onclick=leave
    prev.onclick=backward
    q('.r204-pillow').onclick=()=>{pats=pats===1?2:1;show('room')}
    q('.r204-corner').onclick=()=>show('drawer')
    q('.album').onclick=()=>show('photo')
    tab.onclick=()=>{if(moved)show('bookmark')}
    let startY=null, drag=false
    tape.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return
      startY=e.clientY
      drag=false
      tape.setPointerCapture(e.pointerId)
    }
    tape.onpointermove=e=>{
      if(startY==null||!e.isPrimary)return
      const distance=e.clientY-startY
      const shift=Math.min(0,Math.max(-73,(moved?-73:0)+distance/tape.offsetHeight*100))
      if(Math.abs(distance)<6&&!drag)return
      drag=true
      tape.style.transition='none'
      tape.style.transform='translateY('+shift+'%) rotate('+(7+shift*13/73)+'deg)'
    }
    function endDrag(e){
      if(startY==null||!e.isPrimary)return
      if(drag&&e.type==='pointerup'){
        if(e.clientY-startY<-12)moved=true
        if(e.clientY-startY>12)moved=false
      }
      startY=null
      tape.style.removeProperty('transition')
      tape.style.removeProperty('transform')
      show('drawer')
    }
    tape.onpointerup=tape.onpointercancel=endDrag
    tape.onclick=e=>{if(!drag||!e.detail)toggleTape();drag=false}
    dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();backward()}})
    host.append(dialog)
    active=dispose
    translate()
    closeButton.focus({preventScroll:true})
    show(scene)
    return dispose
  }
  window.IrohaReplay={open}
})()


;
/* Growth album: all account and review operations are delegated to the campus client. */
(()=>{
 'use strict';
 const langs=['zh','en','ko','ja'];
 const words={
  title:'成长纪念册|Memory album|성장 앨범|思い出アルバム',
  mine:'我的记录|My pages|내 기록|自分の記録',
  pages:'同学作品|Class album|친구들의 작품|みんなの作品',
  write:'＋ 新的一页|＋ New page|＋ 새 페이지|＋ ページを追加',
  lang:'语言|Language|언어|言語',close:'关闭|Close|닫기|閉じる',
  wish:'祝福|Wish|축하 메시지|お祝い',
  story:'故事|Story|이야기|物語',
  photo:'照片|Photo|사진|写真',drawing:'绘画|Drawing|그림|イラスト',
  kind:'记录形式|Format|기록 형식|種類',
  text:'写给 IROHA 的一页|A page for IROHA|이로하에게 보내는 한 페이지|イロハへ贈る一ページ',
  caption:'如果那天的你也在，会对 IROHA 说什么？|If the you from that day were here, what would you tell IROHA?|그날의 네가 여기 있다면 이로하에게 뭐라고 할까?|あの日のきみなら、いろはになんて言う？',
  pick:'选择图片|Choose image|이미지 선택|画像を選ぶ',
  clear:'移除图片|Remove image|이미지 삭제|画像を外す',
  required:'此类记录需要一张图片|An image is required for this format.|이 형식에는 이미지가 필요해요.|この種類には画像が必要です。',
  empty:'请写下你的故事或祝福。|Write a story or wish first.|이야기나 축하 메시지를 적어 주세요.|物語やお祝いの言葉を入力してください。',
  optional:'可以只写文字|Text alone is fine.|글만 남겨도 돼요.|文章だけでも大丈夫です。',
  prepare:'正在整理图片…|Preparing your image…|이미지 준비 중…|画像を準備中…',
  bad:'图片读取失败，请换用 JPG、PNG 或 WebP。|Could not read image. Try JPG, PNG or WebP.|이미지를 읽지 못했어요. JPG, PNG, WebP를 사용해 주세요.|読み込めません。JPG、PNG、WebP をお試しください。',
  safety:'请使用有权分享的作品，避开联系方式、住址和他人的个人信息。|Only submit work you can share. Omit personal details and contact information.|공유 권한이 있는 작품만 올리고 연락처와 개인정보는 제외해 주세요.|共有できる作品のみ投稿し、連絡先や個人情報は含めないでください。',
  access:'默认仅本人和审核员可见。以下两项均可不选。|Only you and reviewers can see your submission by default. Both choices are optional.|기본적으로 본인과 검토자만 볼 수 있어요. 두 항목은 모두 선택 사항이에요.|初期設定では本人と審査担当のみが閲覧できます。どちらの許可も任意です。',
  share:'同意审核通过后，匿名展示在同学作品中。|Show my page anonymously in the class album after approval.|승인 후 친구들의 작품에 익명으로 공개하는 데 동의해요.|審査後にみんなの作品で匿名公開することに同意します。',
  print:'若作品入选，允许印入送给 IROHA 的实体纪念册。|If selected, allow printing in the physical album for IROHA.|선정되면 이로하에게 선물할 실물 앨범에 인쇄하는 데 동의해요.|選ばれた場合、イロハに贈る冊子への印刷を許可します。',
  submit:'提交审核|Send for review|검토 요청|審査に出す',loading:'正在翻页…|Loading…|불러오는 중…|読み込み中…',
  saving:'正在提交…|Sending…|제출 중…|送信中…',
  sent:'新的一页已交给审核员。|Your page is with the reviewers.|검토자에게 전달했어요.|審査に提出しました。',
  error:'暂时无法完成，请刷新记录后重试。|Could not finish. Refresh the album and retry.|기록을 새로고침하고 다시 시도해 주세요.|更新してからもう一度お試しください。',
  first:'还记得吗？第一次觉得「好喜欢 IROHA」的那一刻。|Remember the moment you first thought, “I love IROHA”?|처음 ‘이로하가 참 좋다’고 느낀 순간, 기억나?|初めて「いろはが好き」って思った瞬間、覚えてる？',
  none:'还没有审核通过的公开作品。|No approved public pages yet.|아직 공개된 작품이 없어요.|まだ公開作品がありません。',
  remove:'删除|Delete|삭제|削除',
  confirm:'删除这条记录及其图片？删除后无法恢复。|Permanently delete this page and its image?|기록과 이미지를 삭제할까요? 되돌릴 수 없어요.|記録と画像を削除しますか？元に戻せません。',
  refresh:'刷新|Refresh|새로고침|更新',again:'重新加载图片|Retry image|이미지 재시도|画像を再読込',
  reply:'审核留言|Reviewer note|검토 의견|審査コメント',
  private:'未授权公开|Not public|비공개|非公開',
  public:'已授权公开|Sharing allowed|공개 동의|公開許可',
  paper:'已授权印制|Print allowed|인쇄 동의|印刷許可',
  noPaper:'未授权印制|No printing|인쇄 미동의|印刷不可',
  prev:'上一页|Previous|이전|前へ',next:'下一页|Next|다음|次へ',
  '待审核':'待审核|Pending|검토 중|審査中','已通过':'已通过|Approved|승인|承認済み','已退回':'已退回|Returned|반려|差し戻し',
 };
 const types=['story','photo','drawing','wish'];
 const el=(tag,cls,text)=>{
  const n=document.createElement(tag);n.className='iam-'+cls;if(text!=null)n.textContent=text;return n;
 };
 function button(name,cls,go){
  const b=el('button',cls,name);b.type='button';b.onclick=go;return b;
 }
 async function compress(file){
  const input=URL.createObjectURL(file),src=new Image();
  try{
   src.src=input;await src.decode();
   const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:false});
   const size=Math.max(src.naturalWidth,src.naturalHeight);
   if(!size)throw Error();
   for(let edge=Math.min(size,1600);edge>0;edge=Math.floor(edge*.75)){
    canvas.width=Math.max(1,Math.round(src.naturalWidth*edge/size));
    canvas.height=Math.max(1,Math.round(src.naturalHeight*edge/size));
    ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(src,0,0,canvas.width,canvas.height);
    for(const quality of [.9,.74,.58]){
     const blob=await new Promise(ok=>canvas.toBlob(ok,'image/jpeg',quality));
     if(blob&&blob.type==='image/jpeg'&&blob.size<=1200000)return blob;
    }
   }
   throw Error();
  }finally{URL.revokeObjectURL(input)}
 }
 let current;
 function open({lang='zh',request}){
  if(current?.open)current.close();
  const d=el('dialog','album');d.setAttribute('data-original','');current=d;
  let locale=Math.max(0,langs.indexOf(lang)),tab='mine',rows=null,loading=false,busy=false,failed=false;
  const t=key=>words[key].split('|')[locale];
  const urls=new Set(),steps={mine:0,pages:0},batch=4;
  let revision=0,fetchNo=0,crop=0,preparing=false,invalid=false,notice='';
  const fresh=()=>({kind:'story',text:'',image:null,share:false,print:false});
  let draft=fresh();
  function release(){
   revision++;
   for(const url of urls)URL.revokeObjectURL(url);
   urls.clear();
  }
  function picture(blob){
   const img=el('img','preview');img.alt=t('photo');img.src=URL.createObjectURL(blob);
   urls.add(img.src);return img;
  }
  function message(key){
   notice=key;const msg=d.querySelector('.iam-notice');
   if(msg){msg.textContent=key?t(key):'';msg.hidden=!key}
  }
  async function getRows(){
   if(loading||busy||!d.open)return;
   const turn=++fetchNo;
   loading=true;failed=false;render();
   try{
    const data=await request('list');
    if(turn!==fetchNo||!d.open)return;
    if(!Array.isArray(data?.mine)||!Array.isArray(data.pages))throw Error();
    rows={mine:data.mine,pages:data.pages.filter(x=>x?.status==='已通过'&&x.share===true)};
    for(const k of ['mine','pages'])rows[k]=rows[k].filter(x=>x&&types.includes(x.kind)).sort((a,b)=>b.created-a.created);
   }catch{if(turn===fetchNo){failed=true;rows=null}}
   finally{if(turn===fetchNo){loading=false;if(d.open&&tab!=='write')render()}}
  }
  async function mutate(method,body){
   if(busy||!d.open)return;
   if(method==='delete'&&!window.confirm(t('confirm')))return;
   busy=true;notice='saving';render();
   try{
    const result=await request(method,body);
    if(!result?.ok)throw Error();
    if(method==='add'){draft=fresh();tab='mine';steps.mine=0;notice='sent'}
    else notice='';
   }catch{
    busy=false;notice='error';if(d.open)render();return;
   }
   busy=false;loading=false;await getRows();
  }
  async function image(row,holder){
   const turn=revision;
   holder.textContent=t('loading');
   const retry=()=>holder.replaceChildren(button(t('again'),'quiet',()=>image(row,holder)));
   try{
    const blob=await request('image',{id:row.id});
    if(turn!==revision||!d.open)return;
    if(!(blob instanceof Blob)||!blob.size)throw Error();
    const img=picture(blob);
    img.onerror=retry;
    holder.replaceChildren(img);
   }catch{if(turn===revision&&d.open)retry()}
  }
  function gallery(root){
   if(loading){root.append(el('p','center',t('loading')));return}
   if(failed||!rows){root.append(el('p','center',t('error')));return}
   const mine=tab==='mine',items=rows[tab];
   if(!items.length){
    const blank=el('div','empty'),mascot=el('img','tiger');
    mascot.alt='';mascot.src='art/beikou3.webp';blank.append(mascot,el('p','hint',t(mine?'first':'none')));
    if(mine)blank.append(button(t('write'),'primary',()=>choose('write')));
    root.append(blank);return;
   }
   const grid=el('div','grid'),total=Math.ceil(items.length/batch);
   let i=steps[tab]=Math.min(steps[tab],total-1);
   for(const row of items.slice(i*batch,(i+1)*batch)){
    const page=el('article','entry'),head=el('div','line'),when=new Date(row.created);
    head.append(el('b','label',t(row.kind)));
    if(Number.isFinite(when.valueOf()))head.append(el('time','date',when.toLocaleDateString(langs[locale])));
    if(mine&&['待审核','已通过','已退回'].includes(row.status))head.append(el('b','status',t(row.status)));
    page.append(head);
    if(row.image){
     const holder=el('div','photo');page.append(holder);image(row,holder);
    }
    if(row.text)page.append(el('p','story',row.text));
    if(mine){
     if(row.reply)page.append(el('p','reply',t('reply')+' · '+String(row.reply)));
     const foot=el('div','line');
     foot.append(el('small','flags',t(row.share?'public':'private')+' · '+t(row.print?'paper':'noPaper')),
      button(t('remove'),'delete',()=>mutate('delete',{id:row.id})));
     page.append(foot);
    }
    grid.append(page);
   }
   root.append(grid);
   if(total>1){
    const pager=el('div','pager');
    const change=j=>{steps[tab]=j;render()};
    const prev=button(t('prev'),'quiet',()=>change(i-1)),next=button(t('next'),'quiet',()=>change(i+1));
    prev.disabled=i===0;next.disabled=i===total-1;
    pager.append(prev,el('span','date',(i+1)+' / '+total),next);root.append(pager);
   }
  }
  function choose(k){if(!busy){tab=k;notice='';render()}}
  function upload(file){
   const key=++crop;draft.image=null;preparing=!!file;invalid=false;notice='';render();
   if(!file)return;
   compress(file).then(blob=>{if(key===crop)draft.image=blob}).catch(()=>{if(key===crop)invalid=true})
    .finally(()=>{if(d.open&&key===crop){preparing=false;render()}})
  }
  function editor(root){
   const form=el('form','form'),body=el('div','editor'),side=el('div','upload'),left=el('div','writing');
   const type=el('select','format');type.setAttribute('aria-label',t('kind'));
   for(const k of types)type.add(new Option(t(k),k));
   type.value=draft.kind;
   const heading=el('div','line');heading.append(el('b','label',t('text')),type);
   const field=el('textarea','textarea');field.maxLength=500;field.setAttribute('aria-label',t('text'));
   field.placeholder=t('caption');field.value=draft.text;
   const counter=el('small','count',draft.text.length+' / 500');
   field.oninput=()=>{draft.text=field.value;counter.textContent=draft.text.length+' / 500'};
   left.append(heading,field,counter,el('p','help',t('safety')));
   const hint=el('small','help');
   function sync(){hint.textContent=t(['photo','drawing'].includes(draft.kind)?'required':'optional')}
   type.onchange=()=>{draft.kind=type.value;sync();message('')};sync();
   const picker=el('input','picker');picker.type='file';picker.hidden=true;picker.accept='image/jpeg,image/png,image/webp,image/avif';
   picker.onchange=()=>{if(picker.files?.[0])upload(picker.files[0])};
   if(draft.image)side.append(picture(draft.image));
   if(preparing||invalid)side.append(el('span','problem',t(preparing?'prepare':'bad')));
   const actions=el('div','actions');
   actions.append(button(t('pick'),'quiet',()=>picker.click()),picker);
   if(draft.image||preparing||invalid)actions.append(button(t('clear'),'delete',()=>upload(null)));
   side.append(actions,hint);body.append(left,side);
   form.append(body,el('p','access',t('access')));
   for(const k of ['share','print']){
    const label=el('label','consent'),check=el('input','check');
    check.type='checkbox';check.name=k;check.checked=draft[k];
    check.onchange=()=>draft[k]=check.checked;
    label.append(check,el('span','option',t(k)));form.append(label);
   }
   const submit=el('button','primary',t('submit'));submit.type='submit';submit.disabled=busy||preparing||invalid;form.append(submit);
   form.onsubmit=e=>{
    e.preventDefault();if(preparing||invalid||busy)return;
    if(!draft.image&&['photo','drawing'].includes(draft.kind)){message('required');return}
    const text=draft.text.trim();
    if(!text&&!draft.image){message('empty');field.focus();return}
    mutate('add',{...draft,text});
   };
   root.append(form);
  }
  function render(){
   release();
   d.lang=langs[locale];d.setAttribute('aria-label',t('title'));
   const bar=el('div','bar'),tabs=el('div','tabs'),content=el('div','body'),noticeBox=el('p','notice');
   noticeBox.setAttribute('role','status');
   const picker=el('select','lang');picker.setAttribute('aria-label',t('lang'));
   ['中文','EN','한국어','日本語'].forEach((x,i)=>picker.add(new Option(x,langs[i])));
   picker.value=langs[locale];picker.onchange=()=>{locale=langs.indexOf(picker.value);render()};
   const close=button('×','close',()=>d.close());close.setAttribute('aria-label',t('close'));
   bar.append(el('h2','title',t('title')),picker,close);
   for(const k of ['mine','pages','write']){
    const b=button(t(k),'tab',()=>choose(k));b.setAttribute('aria-pressed',String(tab===k));tabs.append(b);
   }
   if(tab!=='write'){
    const reload=button(t('refresh'),'refresh',()=>{notice='';getRows()});reload.disabled=loading;tabs.append(reload);
   }
   if(tab==='write')editor(content);else gallery(content);
   d.replaceChildren(bar,tabs,noticeBox,content);message(notice);
   if(busy)for(const x of d.querySelectorAll('button,input,select,textarea'))if(x!==close)x.disabled=true;
  }
  d.onclose=()=>{release();crop++;fetchNo++;draft=fresh();d.remove();if(current===d)current=null};
  document.body.append(d);d.showModal();getRows();
 }
 window.IrohaMemories={open};
})();


;
(() => {
 'use strict';
 const bindings=new WeakMap();
 function reset(root){
  bindings.get(root)?.reset();
 }
 function bind(root){
  const button=root?.querySelector('.journeyTurn');
  if(!button)return ()=>{};
  const existing=bindings.get(root);
  if(existing)return existing.dispose;
  let timer=0;
  let waves=false;
  function clearGreeting(){
   clearTimeout(timer);
   delete button.dataset.greet;
  }
  function resetPose(){
   clearGreeting();
   waves=false;
  }
  function greet(){
   clearGreeting();
   waves=!waves;
   button.dataset.greet=waves?'wave':'love';
   timer=setTimeout(clearGreeting,1500);
  }
  function dispose(){
   resetPose();
   button.removeEventListener('click',greet);
   bindings.delete(root);
  }
  button.addEventListener('click',greet);
  bindings.set(root,{reset:resetPose,dispose});
  return dispose;
 }
 window.IrohaJourney={bind,reset};
})();


;
// The same analytic trajectories are used for the live show, late arrivals and stills.
function winterFestival(ctx){
 const tau=2*Math.PI,clamp=x=>Math.max(0,Math.min(1,x)),colors=['#ffb23f','#ff487b','#6dd9ff','#ba83ff','#ff8149','#ffdf89'];
 const tile=(color)=>{
  const c=document.createElement('canvas');c.width=c.height=64;
  const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
  r.addColorStop(0,'#fffdee');r.addColorStop(.1,'#fff2ce');r.addColorStop(.19,color+'df');
  r.addColorStop(.4,color+'45');r.addColorStop(1,color+'00');g.fillStyle=r;g.fillRect(0,0,64,64);return c
 };
 const sprites=colors.map(tile);
 let width=0,height=0,u=1,ratio=1,letters=[],gap=0;
 function seed(x){return (Math.sin(912.42*x+1)*42573.457%1+1)%1}
 function glow(x,y,r,i,a=1){
  if(a<=0||r<=0)return;
  ctx.globalAlpha=clamp(a);ctx.drawImage(sprites[i],x-r,y-r,r*2,r*2)
 }
 function star(x,y,r,i,a){
  glow(x,y,r,i,a);
  ctx.fillStyle='#fffbea';ctx.beginPath();
  for(let j=0;j<8;j++){
   const angle=tau*j/8,d=j%2?r*.07:r*.88;
   ctx.lineTo(x+Math.cos(angle)*d*.72,y+Math.sin(angle)*d)
  }ctx.fill()
 }
 function layout(w,h){
  if(w===width&&h===height)return;
  width=w;height=h;u=Math.min(w,h);ratio=w/h;
  // A hidden stencil is only sampled for positions, never drawn to the stage.
  const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true});
  c.width=w;c.height=h;
  const rows=ratio<1.15?['HAPPY','IROHA','DAY']:['HAPPY IROHA DAY'];
  const size=rows.length>1?Math.min(w*.188,h*.124):Math.min(w*.089,h*.145);
  g.font='900 '+size+'px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';
  const space=size*.04;
  rows.forEach((row,l)=>{
   const lengths=[...row].map(s=>g.measureText(s).width+space);
   let x=(w-lengths.reduce((a,b)=>a+b,0))/2;
   const y=h*(rows.length===1?.342:.32)+(l-(rows.length-1)/2)*size*1.022;
   [...row].forEach((s,j)=>{g.fillText(s,x+lengths[j]/2,y);x+=lengths[j]})
  });
  const mask=g.getImageData(0,0,w,h).data;letters=[];gap=Math.max(1.72,Math.min(4.7,size*.054));
  let k=0;
  for(let a=0;a<h*.71;a+=gap*.92)for(let b=0;b<w;b+=gap){
   const x=b+.75*gap*seed(++k),y=a+.72*gap*seed(k+7);
   if(mask[4*(Math.floor(y)*w+Math.floor(x))+3]>85)
    letters.push([x,y,seed(k+2),seed(k+3),seed(k+4)])
  }
 }
 function chrysanthemum(x,y,r,t,color,shape,idx){
  if(t<-.87||t>2.75)return;
  const h=height,w=width;
  if(t<0){
   const p=1+t/.87;
   for(let k=0;k<34;k++){
    const m=p-k*.009;if(m<=0)break;
    glow(x+(1-m)*Math.sin(idx*9)*u*.13+Math.sin(k+idx)*k*.055,y+(h*.697-y)*(1-m)**1.45,Math.max(1,u/165)*(k===0?3:1),5,(1-k/34)**2)
   }return
  }
  const life=clamp(1.45-.63*t),span=r*(1-Math.exp(-2.7*t)),drop=u*.025*t*t;
  glow(x,y,r*.87,color,.19*life);glow(x,y,r*.57,5,Math.exp(-9*t));
  const n=ratio<1?78:122;
  for(let j=0;j<n;j++){
   const q=seed(idx*131+j),a=(j+.31*q)*tau/n,heart=shape===1;
   const len=heart?.94+q*.06:j%4===0?.46+q*.23:.78+q*.29;
   let dx=heart?Math.sin(a)**3:Math.cos(a),dy=heart?-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16:Math.sin(a);
   const type=j%4===0?5:color;
   const fall=drop*(shape===2?1.6:.58)*(.7+q*.45);
   const px=x+dx*span*len,py=y+dy*span*len+fall;
   const alpha=life*(.64+q*.4)*clamp((2.05+q*.65-t)*1.36);
   const tail=shape===2?.72:.46,weight=clamp(1-t*.34);
   const tailTime=Math.max(0,t-tail),s=r*(1-Math.exp(-2.7*tailTime))*len;
   ctx.strokeStyle=colors[type];ctx.globalAlpha=.76*alpha;ctx.lineWidth=Math.max(.46,u*.00155)*weight;
   ctx.beginPath();ctx.moveTo(x+dx*s,y+dy*s+fall*(tailTime/t||0)**2);
   ctx.quadraticCurveTo(px,py-fall*Math.min(1,tail*2/Math.max(.01,t)),px,py);ctx.stroke();
   if(j%3===0&&!heart){
    const inner=span*(.18+q*.21);
    ctx.strokeStyle=colors[type];ctx.globalAlpha=.53*alpha;ctx.lineWidth=Math.max(.65,u*.00145);
    ctx.beginPath();ctx.moveTo(x+dx*inner,y+dy*inner);
    ctx.quadraticCurveTo(x+dx*(inner+span*len)*.56,y+dy*(inner+span*len)*.55,px,py);ctx.stroke();
   }
   const flicker=.78+.22*Math.cos(j*23+t*11);
   glow(px,py,Math.max(2.4,u*(.005+q*.006)),type,alpha*flicker);
   if(j%7===0)star(px,py,Math.max(3,u*.0105),type,alpha*flicker);
   if(j%2)continue;
   for(let k=1;k<=6;k++){
    const a2=t-k*.093;if(a2<0)break;
    const d=r*(1-Math.exp(-2.7*a2))*len;
    ctx.globalAlpha=alpha*(1-k/7)*(.4+.6*seed(j*k));ctx.fillStyle=k%2?'#ffeaba':colors[type];
    ctx.fillRect(x+dx*d,y+dy*d+fall*(a2/t)**2,1.4,1.5)
   }
  }
 }
 function fan(t,fade){
  const bases=[.15,.85];
  for(const base of bases)for(let j=-3;j<=3;j++){
   const p=(t*.69+Math.abs(j)*.089)%1,range=u*(.22-.025*Math.abs(j));
   for(let k=0;k<26;k++){
    const a=p-k*.012;if(a<0)break;
    const x=base*width+range*j*.245*a,y=height*.684-range*(1.95*a-.97*a*a);
    glow(x,y,Math.max(1.55,u*(k===0?.011:.004)),j%2?0:5,(1-k/27)*(1-p*p)*fade)
   }
  }
 }
 function textSparks(time){
  for(const [x,y,q,p,r] of letters){
   const step=clamp((time-.25*q-.38*x/width)/1.05);
   if(!step)continue;
   const left=(1-step)**3,dy=(.64*height-y)*left,dx=(Math.round(x/width*5)*width/5-x)*left;
   const xx=x+dx+Math.cos(p*tau)*u*.26*left*step,yy=y+dy-u*.5*left*step;
   const light=.74+.25*Math.cos(time*(4+r*5)+q*tau);
   glow(xx,yy,gap*(1.05+.58*p),r<.25?4:5,light);
   if(p>.974)star(xx,yy,gap*(1.2+2*light),0,.87*light);
   if(r<.064&&step===1){
    const phase=(time*.53+p)%1;
    glow(xx+Math.sin(q*66)*phase*9,yy+phase*phase*u*.095,gap,0,.85*(1-phase))
   }
  }
 }
 function draw(w,h,t,ending){
  layout(w,h);
  ctx.save();ctx.clearRect(0,0,w,h);
  const sky=ctx.createLinearGradient(0,0,0,h*.71);
  sky.addColorStop(0,'#030927b8');sky.addColorStop(.54,'#130d4280');sky.addColorStop(1,'#23064000');
  ctx.fillStyle=sky;ctx.fillRect(0,0,w,h*.71);
  ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  for(let i=1;i<116;i++){
   const x=seed(i)*w,y=seed(i*2)*h*.63;
   glow(x,y,1+seed(i*3)*2.5,i%6,.56+Math.cos(t*2+i*11)*.3)
  }
  fan(t,.92);
  const final=t-ending;
  if(final<1.4){
   const beat=.61,latest=Math.floor((t+.87)/beat);
   for(let j=Math.max(0,latest-6);j<=latest;j++){
    const age=t-j*beat;if(j*beat>ending-1.6)continue;
    const k=j%8,both=k===0||k===3||k===6;
    const x=both?.16+seed(j)*.11:.23+.54*seed(j),y=.15+.23*seed(j+10);
    const radius=(both?.154:.218)*u*(1+seed(j)*.34);
    chrysanthemum(x*w,y*h,radius,age,(j*5)%6,k===2?1:k%2?2:0,j);
    if(both)chrysanthemum((1-x)*w,(.45-y*.7)*h,radius,age-.13,(j+2)%6,0,j+32)
   }
  }
  if(final>-.95){
   const slim=ratio<1.15;
   const sides=slim?[[.13,.119,.173],[.89,.112,.18],[.112,.491,.16],[.88,.512,.157],[.50,.077,.089],[.5,.565,.082]]:
   [[.122,.145,.19],[.882,.136,.19],[.257,.501,.173],[.75,.505,.179],[.5,.132,.126],[.5,.51,.119]];
   sides.forEach(([x,y,r],i)=>{
    const age=final-[.93,1.19,1.21,.91,.68,.59][i];
    const cycle=Math.floor((age+.87)/2.92);
    if(cycle<0)return;
    chrysanthemum(x*w,y*h,u*r,age-cycle*2.92,[1,0,0,2,4,1][i],i>=4?1:i===1?2:0,i+50+cycle)
   });
   if(!slim)for(const [j,x,y,col,rad] of [[1,.31,.094,2,.085],[2,.67,.13,3,.113],[3,.049,.471,3,.108],[4,.946,.5,0,.124]]){
    const age=final-.6-j*.09;
    if(age>-.85)chrysanthemum(w*x,h*y,u*rad,(age+.85)%2.51-.85,col,0,98+j)
   }
   textSparks(final)
  }
  ctx.restore()
 }
 return {draw,at(w,h,x,y){layout(w,h);ctx.save();ctx.globalCompositeOperation='lighter';chrysanthemum(w*x,h*y,u*.19,.72,1,0,4);ctx.restore()}}
}


;
function initWinter(root,options){
 const $=s=>root.querySelector(s),field=$('.playfield'),night=$('.night'),pilot=$('.pilot'),msg=$('.dialogue span'),prev=$('.prev'),next=$('.next'),stamp=$('.stamp'),banner=$('.banner'),wish=$('.wish input'),share=$('.consent input'),rockets=$('.rockets'),dust=$('.dust');
 const langCodes=['zh','en','ko','ja'];let low=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const prefersStill=low;
 const dict={
  archive:['点灯档案','Light archive','점등 기록','点灯記録'],
  together:['预演灯光和烟花','Preview lights & fireworks','조명과 불꽃 미리보기','灯りと花火のプレビュー'],
  full:['看，三层窗灯拼出了 HAPPY BIRTHDAY IROHA！','The three floors spell HAPPY BIRTHDAY IROHA!','세 층의 창문에 HAPPY BIRTHDAY IROHA가 보여!','三階分の窓に HAPPY BIRTHDAY IROHA が浮かんだよ！'],
  rehearsing:['每一盏窗灯，都是一位同学的祝福。','One wish in every window.','창마다 한 명의 마음이 담겨 있어.','窓ひとつに、ひとりのお祝い。'],
  rehearse:['试亮教学楼','Test lights','점등 미리보기','点灯テスト'],
  preview:['试亮中 · 不计入全校','Preview only · Not saved','테스트 · 집계 제외','プレビュー・集計外'],
  reality:['恢复实况','Exit preview','실제 현황','実際の灯りに戻す'],
  animate:['播放动态烟花','Play fireworks','불꽃놀이 재생','花火を再生'],
  freeze:['静态烟花','Still fireworks','정지 화면','静止画に戻す'],
  greet:['跟贝扣挥挥手','Wave to Baekko','백꼬에게 손 흔들기','ベッコに手を振る'],
  rooftop:['学园屋顶','School rooftop','학교 옥상','学校の屋上'],
  night:['生日烟花场','Birthday fireworks','생일 불꽃놀이','誕生日の花火'],
  intro:["我给礼物施了隐身咒。糟糕，忘了留一角……","I made the present invisible. Oops. Even the ribbon…","선물에 투명 마법을 걸었어. 앗, 리본까지…","プレゼントに透明魔法をかけたら、リボンまで消えちゃった……。"],
  snow:['让贝扣下雪','Make it snow','눈 내리기','雪を降らせる'],
  trace:["咦，礼物藏好了，我的脚印怎么还在？","The gift disappeared. Why didn’t my paw prints?","선물은 숨겼는데 내 발자국은 왜 그대로지?","隠したのに、足あとだけ残ってる！"],
  open:['打开礼盒','Open the gift','선물 열기','箱を開ける'],
  pass:['生日限定飞行券','Birthday flight pass','생일 한정 비행권','誕生日限定フライト券'],
  dest:['目的地　·　二月的春天','To　Spring in February','목적지　2월의 봄','行き先　二月の春'],
  who:['飞行员　·　贝扣','Pilot　Baekko','조종사　백꼬','パイロット　ベッコ'],
  pre:["给 IROHA 的飞行券！副驾驶，你怕痒吗？","A flight for IROHA! Copilot, are you ticklish?","이로하의 비행권이야! 부기장님, 간지럼 타?","いろはのフライト券だよ！ 副操縦士さん、くすぐったがり？"],
  fly:['和贝扣试飞','Take off','출발하기','飛んでみる'],
  flying:["抓稳啦！翅膀蹭到你就拍拍我。","Hold tight! Tap me if my wings tickle.","꼭 잡아! 날개가 간지러우면 톡톡 해 줘.","つかまって！ 羽がくすぐったかったらトントンしてね。"],
  skip:['跳过试飞','Skip flight','건너뛰기','スキップ'],
  done:["平安降落！副驾驶的 A 章，盖好啦。","Landed! Here’s your A stamp, copilot.","착륙 성공! 부기장님 A 도장 꾹!","着陸成功！ 副操縦士さんにAスタンプ、ぽん！"],
  tip:["我把 A 章夹在飞行券里啦。","I tucked the A stamp in the flight pass.","비행권 사이에 A 도장을 끼워 뒀어.","フライト券にAスタンプを挟んだよ。"],
  light:["你写给 IROHA 的那句话，会亮成一扇窗哦。","Your words for IROHA can light a window.","이로하에게 쓴 한마디가 창문 하나를 밝혀.","いろはへの一言で、窓がひとつ灯るよ。"],
  local:['写给 IROHA　·　仅在本页点灯','To IROHA · Only on this screen','이로하에게 · 이 화면에서만','いろはへ ・ この画面のみ'],
  label:['给 IROHA 的祝福','Your wish for IROHA','이로하에게 보내는 축하','いろはへのメッセージ'],
  consent:['同意审核通过后匿名公开这句祝福','Share anonymously after review','검토 후 익명 공개에 동의해요','審査後の匿名公開に同意します'],
  fail:['没送到，祝福还在。请重试，或取消勾选在本页点灯。','Couldn’t submit. Retry or uncheck to light your window here.','보내지 못했어. 다시 시도하거나 체크를 해제해 줘.','届かなかったよ。もう一度試すか、チェックを外してね。'],
  just:['直接看烟花','Just watch','바로 보기','花火を見る'],
  begin:["三、二……啊，尾巴先开始倒数了！","Three, two… My tail started early!","셋, 둘… 앗, 꼬리가 먼저 셌어!","さん、に……あっ、しっぽが先に数えちゃった！"],
  end:["IROHA，生日快乐！这一声，咱俩喊得好齐。","Happy birthday, IROHA! We said it in sync.","이로하, 생일 축하해! 우리 목소리 딱 맞았어.","いろは、お誕生日おめでとう！ 声、ぴったりそろったね。"],
  free:['自己放烟花','Make fireworks','내 불꽃 만들기','花火で遊ぶ'],
  draw:['手绘烟花','Draw','그리기','手描き'],
  spark:['许愿仙女棒','Sparkler','스파클러','手持ち花火'],
  box:['随机烟花箱','Surprise','랜덤 상자','おまかせ'],
  sketch:["你来画，松手那一秒，魔法归我！","You draw. When you let go, I’ll add the magic!","네가 그려 줘. 손을 떼면 마법은 내 차례!","きみが描いて、手を離したらぼくの出番！"],
  sparkle:["划一下，愿望只说给星星听。","Trace the sky. Only the stars need to hear your wish.","하늘을 쓱 그어 봐. 소원은 별한테만 살짝.","空をなぞって、お願いは星にだけそっとね。"],
  random:["点一下试试，我也猜不到会开出哪朵。","Tap the sky. Even I don’t know what’ll bloom!","톡 눌러 봐. 나도 어떤 꽃이 필지 몰라!","空をタップ。どんな花が咲くか、ぼくも知らないよ。"],
  replay:['再看一次','Replay','다시 보기','もう一度'],
  back:['回到屋顶','Rooftop','옥상으로','屋上へ'],
  leave:['返回学园','Back to school','학교로','学園へ'],
  pilot:['贝扣','Baekko','백꼬','ベッコ'],language:['语言','Language','언어','言語'],
  counted:['盏祝福灯','wishes lit','개의 축하 불빛','件のお祝い'],
  approved:['你的祝福已通过审核，已计入全校灯数。','Your approved wish is counted in the school lights.','승인된 내 축하가 학교 불빛 수에 포함됐어요.','あなたのお祝いは承認され、学園の灯りに加わりました。'],
  review:['你的祝福待审核，通过后计入全校。','Your wish is in review. It counts after approval.','내 축하는 검토 중이에요. 승인 후 집계돼요.','あなたのお祝いは審査中です。承認後に集計されます。'],
  revise:['祝福已退回，可以修改后重新提交。','Your wish was returned. Edit it and try again.','축하가 반려됐어요. 수정한 뒤 다시 보내 주세요.','お祝いが差し戻されました。修正して再送できます。'],
  here:['已在本页点灯，未提交到全校。','Lit here only. Nothing was sent to the school.','이 화면에서만 불을 켰어요. 학교에 제출하지 않았어요.','この画面だけで点灯しました。学園には送信していません。'],
  school:['全校','School','전교','全校'],
  timetable:['2 月 4 日 · 北京时间每整点开场 · 平日可预览','Feb 4 · Hourly (UTC+8) · Preview anytime','2월 4일 · 매시 정각 (UTC+8) · 언제든 미리 보기','2月4日 · 毎正時（UTC+8）· いつでもプレビュー'],
  until:['下一场（北京时间）','Next show (UTC+8)','다음 공연 (UTC+8)','次の回（UTC+8）'],
  live:['同场烟花 · 北京时间','Live show · UTC+8','함께 보기 · UTC+8','同時上映 · UTC+8'],
  join:['加入同场','Join live','참여하기','途中参加'],
  ended:['今日场次已结束 · 随时可重看','Today’s shows are over · Replay anytime','오늘 공연 종료 · 언제든 다시 보기','本日の公演は終了しました · いつでも再生できます'],
  returning:['回到点灯','Back to wishes','축하로 돌아가기','点灯に戻る'],
  watching:['这一刻，一起为 IROHA 放烟花吧！','Let’s celebrate IROHA together!','함께 이로하의 생일을 축하하자!','一緒にいろはのお誕生日を祝おう！'],
  onsite:['在本页点灯','Light here','여기서 켜기','ここで点灯'],
  publish:['提交祝福','Send wish','축하 보내기','お祝いを送る'],
  air:['给 IROHA 放烟花','Fireworks for IROHA','이로하를 위한 불꽃놀이','いろはへの花火'],
  waveHi:["收到！翅膀往旁边挪了半厘米。","Got it! Wing moved half an inch.","알겠어! 날개를 딱 요만큼 옮겼어.","了解！ 羽をほんのちょっとずらしたよ。"],
  wingLove:["还痒？那我用爪爪给你比个心。","Still ticklish? Here’s a paw heart!","아직 간지러워? 그럼 발하트!","まだくすぐったい？ 肉球でハート！"],
  lit:["亮啦！连我爪尖都映得暖呼呼的。","Look! Even my paws are glowing.","불이 켜졌어! 내 발끝까지 따뜻해.","灯った！ 肉球までぽかぽかだよ。"],
  drew:["看，刚才那一笔在发光！","Look, your line is glowing!","네가 그린 선이 반짝여!","今の線、光ってるよ！"],
  secret:["我捂住耳朵啦，没偷听。","Paws over my ears. I didn’t listen!","귀 막았어. 진짜 안 들었어!","耳ふさいだよ。聞いてないもん。"],
  surprise:["哇！这一朵差点把我吓成炸毛球。","Whoa! That one fluffed up all my fur.","우와! 깜짝 놀라서 털이 다 섰어.","わっ、びっくりして毛がふわっふわ！"]
 };
 let lang=langCodes.includes(options.lang)?options.lang:'zh',part=options.show?4:0,earned=!!options.earned,mode='draw',seen=false,approval='',total=0,allowed=false,waiting=false,timer,ajaxTimer,frame,born=0,points=[],beams=[],trails=[],drag=null;
 const t=k=>dict[k][langCodes.indexOf(lang)],rand=Math.random,pi=Math.PI,save=()=>options.onSave?.({part,lang,earned,mode});
 const ctx=rockets.getContext('2d'),fx=dust.getContext('2d');
 const schedule=$('.schedule'),session=$('.session'),join=$('.join'),lanterns=$('.lanterns'),status=$('.lightStatus');
 const locked=()=>approval==='待审核'||approval==='已通过';
 let clockOffset=0,watching=null,clockTimer,localLit=false,knownTotal=false,lastStatusAt=0,lastRead=0,serverClock=0;
 const festival=winterFestival(ctx),rehearse=$('.rehearse'),motion=$('.animate');
 const disposeFlight=window.IrohaJourney.bind(root);
 const ac=new AbortController();
 let reaction='';
 function react(key){reaction=key;msg.textContent=t(key)}
 $('.journeyTurn').addEventListener('click',e=>{
  if(part===3)react(e.currentTarget.dataset.greet==='wave'?'waveHi':'wingLove')
 },{signal:ac.signal});
 let preview=null,previewTimer;
 function stopTest(){clearTimeout(previewTimer);preview=null}
 rehearse.onclick=()=>{
  if(preview!==null){stopTest();if(part===5)step(4);else labels();return}
  const levels=low?[204]:[1,16,43,87,132,169,204];
  function light(){preview=levels.shift();labels();if(levels.length)previewTimer=setTimeout(light,540)}
  light()
 };
 motion.onclick=()=>{low=!low;render()};
 let failed=false,resumeDraft=false,greeting='';
 const hour=3600000,run=60000,pad=n=>String(n).padStart(2,'0');
 const nowMs=()=>Date.now()+clockOffset;
 function slot(){
  const now=nowMs(),local=new Date(now+8*hour),elapsed=local.getTime()%hour;
  const birthday=local.getUTCMonth()===1&&local.getUTCDate()===4;
  const h=local.getUTCHours(),live=birthday&&elapsed<run;
  return {now,live,h,birthday,elapsed,started:now-elapsed}
 }
 function clock(){
  clearTimeout(clockTimer);
  schedule.hidden=part<4;
  if(part<4||!root.isConnected)return;
  const s=slot();
  if(watching!==null&&s.now>=watching+run){
   watching=null;seen=true;born=performance.now()-15600;$('.countdown').hidden=true;
   labels();return
  }
  const inShow=watching!==null;
  const seconds=Math.ceil((hour-s.elapsed)/1000);
  const time=pad(Math.floor(seconds/60))+':'+pad(seconds%60);
  const info=preview!==null?t('preview')+' · '+preview+' / 204':s.live?t('live')+' '+pad(s.h)+':00  ·  '+Math.floor(s.elapsed/1000)+' / 60 s'
   :!s.birthday?t('timetable'):s.h===23?t('ended'):t('until')+' '+pad(s.h+1)+':00  ·  '+time;
  rehearse.hidden=part!==4&&preview===null;rehearse.disabled=waiting;
  rehearse.setAttribute('aria-pressed',String(preview!==null));rehearse.textContent=t(preview===null?'rehearse':'reality');
  motion.hidden=!prefersStill||part!==5;motion.textContent=t(low?'animate':'freeze');
  if(session.textContent!==info)session.textContent=info;
  join.hidden=!s.live||inShow||preview!==null;
  join.textContent=t('join');join.disabled=waiting;
  clockTimer=setTimeout(clock,s.birthday?1000-s.elapsed%1000:Math.min(60000,hour-s.elapsed));
  if(!document.hidden&&!waiting&&Date.now()-lastRead>=60000)readLights()
 }
 join.onclick=()=>{
  const s=slot();
  if(!s.live||waiting)return clock();
  if(part===4&&!locked())resumeDraft=true;
  watching=s.started;step(5)
 };
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden&&part>=4){clock();readLights()}
 },{signal:ac.signal});
 function readLights(force=false){
  if(!options.getLights||(!force&&Date.now()-lastRead<15000))return;
  lastRead=Date.now();options.getLights()
 }
 function personal(){
  const state=approval==='已通过'?'approved':approval==='待审核'?'review':localLit?'here':approval==='已退回'?'revise':'';
  status.hidden=part<4||!state;
  status.textContent=state?t(state):'';
  $('.dialogue b').textContent=t('pilot')+(part>=4&&knownTotal?'　·　'+t('school')+' '+total+' '+t('counted'):'');
  $('.souvenir').hidden=true;
  const illuminated=preview??Math.min(204,(knownTotal?total:0)+(localLit?1:0));
  night.classList.toggle('lit',illuminated>=204);
  if(part>=4)paintWindows(illuminated);
  showLamps()
 }
 function showLamps(){
  const display=(part===4||part===5)&&(preview===null?knownTotal&&total>=204:preview>=204);
  lanterns.hidden=!display;
  field.classList.toggle('milestone',display);
  if(!display||lanterns.childElementCount)return;
  // Each row follows the windows on one floor. Never draw letters in the sky.
  const font={B:[30,17,17,30,17,17,30],T:[31,4,4,4,4,4,4],H:[17,17,17,31,17,17,17],A:[14,17,17,31,17,17,17],P:[30,17,17,30,16,16,16],Y:[17,17,10,4,4,4,4],I:[31,4,4,4,4,4,31],R:[30,17,17,30,20,18,17],O:[14,17,17,17,17,17,14],D:[30,17,17,17,17,17,30],'♥':[10,31,31,31,14,4,0],'★':[4,4,31,14,14,17,0]};
  const centers=[177.5,332,492,653,836,1020,1180.5,1340,1494];
  const words=[' ★HAPPY★ ','BIRTHDAY♥',' ♥IROHA♥ '];
  let groups='';
  words.forEach((row,floor)=>{
   const base=[721,777,832][floor];
   [...row].forEach((letter,col)=>{
    if(letter===' ')return;
    const x=centers[col],y=base+(col===4?(floor===2?6:-3):0);
    const sign=letter==='♥'||letter==='★',fill=sign?(letter==='♥'?'#ff869c':'#ffcf4f'):'#ffef9e';
    let dots='';
    font[letter].forEach((bits,b)=>{
     for(let i=0;i<5;i++)if(bits&(16>>i)){
      const dx=x+(i-2)*7.3,dy=y+16.8+(b-3)*4.68;
      dots+='<path fill="'+fill+'" d="M'+(dx-3.53)+' '+(dy-2.17)+'h7.06v4.34h-7.06z"/>';
     }
    });
    groups+='<g style="animation-delay:'+((col*.074+floor*.29).toFixed(2))+'s">'+dots+'</g>'
   })
  });
  lanterns.innerHTML='<svg viewBox="0 0 1672 941" preserveAspectRatio="none" aria-hidden="true">'+groups+'</svg>'
 }
 const palette=['#ffb7bb','#fff39f','#b1fafa','#fec3f9','#ffd781','#fffdd8'];
 const poses=['wave.webp','love.webp','fly.webp'];
 const archive=document.createElement('button');
 archive.type='button';archive.className='archive';archive.hidden=true;archive.onclick=()=>options.onArchive?.();
 schedule.append(archive);
 $('.return').hidden=!options.onClose;
 $('.return').onclick=()=>options.onClose?.();
 $('select').onchange=e=>{lang=e.target.value;labels();options.onLang?.(lang);save()};
 for(const [i,[x,y,a]] of [[31,95,40],[38,86,59],[45,88,61],[51,80,50],[57,82,64],[62,76,33],[68,74,56]].entries()){
  const el=document.createElementNS('http://www.w3.org/2000/svg','svg');
  el.setAttribute('viewBox','0 0 30 27');el.style.cssText='left:'+x+'%;top:'+y+'%;rotate:'+a+'deg;animation-delay:'+i*.15+'s';
  el.innerHTML='<g fill="currentColor"><ellipse cx="4" cy="10" rx="3" ry="4"/><ellipse cx="11" cy="5" rx="3.3" ry="4.6"/><ellipse cx="19" cy="5" rx="3.3" ry="4.6"/><ellipse cx="26" cy="10" rx="3" ry="4"/><path d="M4 21Q4 18 12 12Q15 9 18 12Q26 18 26 21Q25 27 19 25Q15 23 11 25Q5 27 4 21Z"/></g>';
  $('.traces').append(el)
 }
 // Windowpanes are anchored to the illustration. Matching background-size:
 // cover keeps the light mask in register even on tall phone screens.
 function paintWindows(count){
  if(night.dataset.count===String(count))return;
  night.dataset.count=String(count);
  if(!night.firstElementChild){
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
   svg.setAttribute('viewBox','0 0 1672 941');
   svg.setAttribute('preserveAspectRatio','none');
   svg.setAttribute('aria-hidden','true');
   const bays=[[112,243,6],[262,402,8],[422,562,8],[583,723,9],[778,895,6],[950,1090,9],[1110,1251,8],[1270,1410,8],[1429,1559,6]];
   const panes=[];
   for(const y of [721,777,832])for(const [left,right,n] of bays){
    const middle=left===778,door=middle&&y===832;
    const x=door?758:left,width=((door?914:right)-x)/n;
    for(let k=0;k<n;k++){
     const pane=document.createElementNS(svg.namespaceURI,'rect');
     pane.setAttribute('x',x+k*width-.2);
     pane.setAttribute('y',middle&&!door?y-3:y);
     pane.setAttribute('width',width+.4);
     pane.setAttribute('height',door?46:34);
     panes.push(pane);
    }
   }
   // A permutation of the 204 panes, starting in the centre.
   for(let i=0;i<204;i++)svg.append(panes[(i*79+102)%204]);
   night.append(svg);
  }
  Array.from(night.firstElementChild.children).forEach((pane,i)=>pane.classList.toggle('on',i<count));
  night.style.setProperty('--dusk',String(.49*(1-count/204)));
 }
 function labels(){
  root.lang=lang==='zh'?'zh-CN':lang;
  $('select').value=lang;$('select').setAttribute('aria-label',t('language'));
  $('.return').setAttribute('aria-label',t('leave'));$('.parcel').setAttribute('aria-label',t('open'));
  stamp.setAttribute('aria-label',earned?t('done'):t('tip'));stamp.classList.toggle('collected',earned);
  $('h2').textContent=t(part<4?'rooftop':'night');
  personal();
  $('.pass h3').textContent=t('pass');$('.dest').textContent=t('dest');$('.driver').textContent=t('who');
  $('.souvenir span').textContent=t('done');pilot.alt=t('pilot');
  $('.wish span').textContent=t(allowed&&share.checked?'label':'local');$('.consent span').textContent=t('consent');
  archive.hidden=part!==4||!options.onArchive;archive.textContent=t('archive');
  const editable=part===4&&!locked()&&!localLit&&preview===null;
  $('.wish').hidden=!editable;$('.consent').hidden=!editable||!allowed;
  $('.toys').hidden=part!==6;rockets.setAttribute('aria-label',t('air'));
  for(const btn of root.querySelectorAll('[data-tool]')){
    btn.textContent=t(btn.dataset.tool);btn.setAttribute('aria-pressed',btn.dataset.tool===mode)
  }
  const hint=mode==='draw'?'sketch':mode==='spark'?'sparkle':'random';
  msg.textContent=t(reaction||['intro','trace','pre','flying',locked()||localLit?'lit':failed?'fail':'light',watching!==null?'watching':seen?'end':'begin',hint][part]);
  if(part===4&&approval==='已通过'&&greeting)msg.textContent='“'+greeting+'”';
  const action=['snow','open','fly','skip',locked()||localLit?'just':allowed&&share.checked?'publish':'onsite','free','replay'][part];
  prev.hidden=part>0&&part<4;
  prev.textContent=t(part===0?'night':editable?'just':part>=5&&resumeDraft?'returning':'back');
  next.textContent=waiting?'…':t(action);
  next.disabled=prev.disabled=wish.disabled=share.disabled=waiting;
  if(preview!==null){
   status.hidden=true;$('.souvenir').hidden=true;
   msg.textContent=t(preview===204?'full':'rehearsing');
   prev.hidden=part===4;
   if(part===4)next.textContent=t('together')
  }
  if(part===5)rockets.setAttribute('aria-label',t('air')+' · HAPPY IROHA DAY');
  $('.journeyTurn').setAttribute('aria-label',t('greet'));
  clock()
 }
 share.onchange=labels;
 wish.oninput=()=>{if(failed){failed=false;labels()}};
 function render(){
  reaction='';
  if(part!==5)stopTest();clearTimeout(timer);cancelAnimationFrame(frame);beams=[];trails=[];points=[];drag=null;seen=false;
  field.dataset.part=String(part);
  $('.panorama').hidden=part>3;$('.skyjourney').hidden=part!==3;
  night.hidden=part<4;
  $('.traces').hidden=$('.parcel').hidden=part!==1;
  $('.pass').hidden=part!==2;pilot.hidden=part>=4;
  if(part===3){
    window.IrohaJourney.reset(root);
    $('.skyjourney').dataset.season=document.body.dataset.magic||'snow'
  }
  if(part===2||part===3)for(const img of root.querySelectorAll('img[data-src]'))if(!img.hasAttribute('src'))img.src=(options.assetBase||'')+img.dataset.src;
  pilot.src=(options.assetBase||'')+poses[part===2?1:part===3?2:0];
  banner.hidden=part!==6;$('.countdown').hidden=true;
  dust.hidden=part>=4;rockets.hidden=part<5;
  labels();born=performance.now();
  if(part===3)options.onFlight(land,low);
  if(part===4)readLights();
  if(part===5&&low){seen=true;labels()}
  resize();draw(born)
 }
 function step(p){if(p!==5)watching=null;if(p<=4)resumeDraft=false;part=p;render();save()}
 function land(){earned=true;step(0);react('done')}
 function send(){
  if(preview!==null){clearTimeout(previewTimer);preview=204;return step(5)}
  if(locked()||localLit)return step(5);
  if(!wish.value.trim()){wish.value='';wish.reportValidity();return}
  if(!allowed||!share.checked){localLit=true;labels();return}
  waiting=true;failed=false;labels();
  ajaxTimer=setTimeout(()=>sent(false),18000);
  options.onWish(wish.value.trim())
 }
 function sent(ok){
  if(!waiting)return;
  waiting=false;clearTimeout(ajaxTimer);
  if(ok||locked()){
   if(!locked())approval='待审核';
   localLit=false;labels();readLights(true)
  }else{failed=true;labels();readLights(true)}
 }
 function lights(info){
  if(!info||typeof info!=='object')return;
  if(Number.isSafeInteger(info.now)&&info.now>0){
   if(info.now<serverClock)return;
   const cycle=at=>Math.max(2027,new Date(at+28800000).getUTCFullYear());
   if(serverClock&&cycle(serverClock)!==cycle(info.now)){
    approval='';lastStatusAt=0;localLit=false
   }
   serverClock=info.now;clockOffset=info.now-Date.now()
  }
  if(info.offline)knownTotal=false;
  else if(Number.isSafeInteger(info.total)&&info.total>=0){
   total=info.total;knownTotal=true
  }
  if(Array.isArray(info.messages)){
   const approved=info.messages.filter(x=>typeof x==='string'&&x.trim()).slice(0,100);
   greeting=approved.length?approved[Math.floor(rand()*approved.length)].slice(0,64):''
  }
  if(typeof info.canSend==='boolean'&&!info.offline)allowed=info.canSend&&!!options.onWish;
  const update=Number(info.updated)||0;
  const state=info.status;
  if(['已通过','待审核','已退回'].includes(state)&&(!update||update>=lastStatusAt)){
   // Do not undo a confirmed submission when an older request finishes later.
   if(state==='已通过'||(approval!=='已通过'&&(state!=='已退回'||approval!=='待审核'||update>lastStatusAt||!lastStatusAt))){
    approval=state;lastStatusAt=update||lastStatusAt;
    if(locked())localLit=false
   }
  }
  if(waiting&&locked())return sent(true);
  if(part>=4)labels()
 }
 next.onclick=()=>{if(waiting)return;if(part===3)return land();if(part===4)return send();step(part===6?5:part+1)};
 prev.onclick=()=>{
  if(preview!==null)return step(4);
  if(part===4&&!locked()&&!localLit){
   resumeDraft=!!wish.value.trim();step(5)
  }else step(part===0||resumeDraft?4:0)
 };
 $('.parcel').onclick=()=>step(2);
 stamp.onclick=()=>{msg.textContent=t(earned?'done':'tip')};
 const changeTool=k=>{reaction='';mode=k;labels();save()};
 for(const b of root.querySelectorAll('[data-tool]'))b.onclick=()=>{
  changeTool(b.dataset.tool);
  if(mode==='box')burst(.18+rand()*.64,.17+rand()*.3,Math.floor(rand()*4),true)
 };
 let W=1,H=1;
 function resize(){
  const rect=field.getBoundingClientRect(),scale=Math.min(2,devicePixelRatio||1);
  W=Math.max(1,Math.round(rect.width));H=Math.max(1,Math.round(rect.height));
  const ratio=W/H;
  field.classList.toggle('portrait',ratio<1.32);
  night.style.height=Math.min(H,W*.85)+'px';
  night.style.width=Math.max(W,Math.min(H,W*.85)*1.22)+'px';
  lanterns.style.width=night.style.width;lanterns.style.height=night.style.height;
  for(const canvas of [rockets,dust]){
   canvas.width=W*scale;canvas.height=H*scale;canvas.getContext('2d').setTransform(scale,0,0,scale,0,0)
  }
 }
 const ro=new ResizeObserver(()=>{resize();if(low)still()});ro.observe(field);
 function weather(now){
  const sec=(now-born)/1000;
  fx.clearRect(0,0,W,H);
  if(part===2)return;
  const pink=part===0||part===3&&sec>4.2;
  if(part===3&&!pink)return;
  const n=part===0?10:part===1?76:115;
  for(let i=0;i<n;i++){
   const y=((i*.618034+sec*(.05+i%8*.011))%1)*H;
   const x=((i*.423+sec*(pink?.102:.019))%1)*W+Math.sin(sec+i)*9;
   fx.save();fx.translate(x,y);fx.rotate(sec*1.34+i);
   if(pink){
    const a=1+i%3;
    fx.scale(a,a);fx.fillStyle=i%2?'#ffc4dce8':'#fff0f5ee';
    fx.beginPath();fx.moveTo(0,-2);fx.bezierCurveTo(3,-1,1,2,0,2);fx.bezierCurveTo(-2,1,-2,-2,0,-2);fx.fill()
   }else{fx.fillStyle='#fffef5df';fx.beginPath();fx.arc(0,0,.6+i%4*.5,0,pi*2);fx.fill()}
   fx.restore()
  }
 }
 function dot(x,y,vx,vy,color,duration,size,gravity=61){
  beams.push({x,y,vx,vy,color,age:0,duration,size,gravity});
  if(beams.length>1300)beams.splice(0,200)
 }
 function burst(x,y,shape=0,manual=false){
  const count=low?50:105,base=Math.min(W,H)*.29,k=Math.floor(rand()*6);
  for(let i=0;i<count;i++){
   const a=pi*2*i/count,d=base*(.91+.17*rand());
   let vx=Math.cos(a)*d,vy=Math.sin(a)*d;
   if(shape===1){vx=d*Math.sin(a)**3;vy=-d*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16}
   if(shape===2){const m=.72+.27*Math.cos(5*a);vx*=m;vy*=m}
   if(shape===3){const m=i%2?.52:1;vx*=m;vy*=m}
   if(low&&manual){vx*=.05;vy*=.05}
   dot(x*W,y*H,vx,vy-12,shape===1?'#ff9dbd':palette[(i%7?k:k+1)%6],1.5+rand()*.75,.9+rand()*.95,32)
  }
  if(low&&manual){still();beams=[];staticBurst(x,y)}
 }
 function staticBurst(x,y){festival.at(W,H,x,y)}
 function still(){
  if(part<4)weather(born+1);
  if(part===5)festival.draw(W,H,14.72,13);
  if(part===6)ctx.clearRect(0,0,W,H)
 }
 function show(now,dt){
  if(part===5){
   const live=watching!==null;
   const sec=live?Math.max(0,(nowMs()-watching)/1000):(now-born)/1000;
   const ending=live?52:12.5;
   const timer=$('.countdown');timer.hidden=sec>=3;
   if(sec<3)timer.textContent=String(3-Math.floor(sec));
   if(sec>ending+1.2&&!seen){seen=true;labels()}
   festival.draw(W,H,sec,ending);return
  }
  ctx.clearRect(0,0,W,H);
  ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  for(const p of beams){
   p.age+=dt;
   const ox=p.x,oy=p.y;
   p.vx*=Math.exp(-1.08*dt);p.vy=p.vy*Math.exp(-1.08*dt)+p.gravity*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
   ctx.globalAlpha=Math.max(0,1-p.age/p.duration);ctx.strokeStyle=p.color;ctx.lineWidth=p.size;
   ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(p.x+p.vx*.026,p.y+p.vy*.026);ctx.stroke()
  }
  beams=beams.filter(p=>p.age<p.duration);
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  if(points.length)path(points);
  for(const tr of trails){ctx.globalAlpha=Math.max(0,1-(now-tr.time)/1700);path(tr.line)}
  trails=trails.filter(t=>now-t.time<1700);ctx.globalAlpha=1
 }
 function path(line){
  ctx.save();ctx.lineWidth=2.5;ctx.strokeStyle='#fff2ab';ctx.shadowColor='#ffcd6d';ctx.shadowBlur=8;
  ctx.beginPath();for(const [x,y] of line)ctx.lineTo(x,y);ctx.stroke();ctx.restore()
 }
 function draw(now){
  if(low)return still();
  const dt=Math.min(.04,Math.max(.001,(now-(draw.time||now))/1000));draw.time=now;
  if(part<4)weather(now);if(part>=5)show(now,dt);
  if(part!==4&&part!==2&&part!==3)frame=requestAnimationFrame(draw)
 }
 function pick(e){
  const box=rockets.getBoundingClientRect();
  return [e.clientX-box.left,e.clientY-box.top]
 }
 function stroke(e){
  const [x,y]=pick(e);
  if(mode==='draw'){
   if(points.length<900)points.push([x,y]);
   if(low){still();path(points)}
  }else if(mode==='spark'){
   for(let i=0;i<10;i++)dot(x,y,rand()*130-65,rand()*110-70,'#ffdb81',.35+rand()*.33,1.8,127);
   if(low)staticBurst(x/W,y/H)
  }
 }
 rockets.onpointerdown=e=>{
  if(part!==6||drag!==null)return;
  const [x,y]=pick(e);
  banner.hidden=true;
  if(mode==='box'){react('surprise');return burst(x/W,y/H,Math.floor(rand()*4),true);}
  drag=e.pointerId;rockets.setPointerCapture(drag);points=[];stroke(e)
 };
 rockets.onpointermove=e=>{if(e.pointerId===drag)stroke(e)};
 rockets.onlostpointercapture=rockets.onpointercancel=rockets.onpointerup=e=>{
  if(e.pointerId!==drag)return;drag=null;
  if(e.type==='pointerup')react(mode==='draw'?'drew':'secret');
  if(mode==='draw'&&points.length){
   const line=points;points=[];
   if(line.length<3){burst(line[0][0]/W,line[0][1]/H,1,true);return}
   if(low)return;
   trails.push({line,time:performance.now()});
   for(let i=0;i<line.length;i+=Math.ceil(line.length/125)){
    const [x,y]=line[i];dot(x,y,rand()*33-17,rand()*36-23,'#fff6a8',1+rand(),2.2,39)
   }
  }
 };
 function restore(z){
  if(!z||!Number.isInteger(z.part)||z.part<0||z.part>6)return;
  if(langCodes.includes(z.lang))lang=z.lang;
  earned=z.earned===true;part=z.part;watching=null;
  if(['draw','spark','box'].includes(z.mode))mode=z.mode;
  render()
 }
 render();
 return {lights,sent,restore,destroy(){stopTest();disposeFlight();ro.disconnect();ac.abort();clearTimeout(timer);clearTimeout(clockTimer);clearTimeout(ajaxTimer);cancelAnimationFrame(frame)}}
}

