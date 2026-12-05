/* stats.cc 简体中文汉化层 (by ZCode) */
(() => {
  try {
    if (window.__statsccZhInjected) return;
    window.__statsccZhInjected = true;

    const MAP = {"Yacht":"游艇","Kanal":"运河","Tower":"塔楼","Fort Truth":"真理之堡","Shinden":"神殿","<Unknown>":"未知","Air Cute One":"萌军一号","Calypso Casino":"卡利普索赌场","Emerald Plains":"翡翠原","Border":"边境","Nighthaven Labs":"永夜安港实验室","Kafe Dostoyevsky":"陀思妥耶夫斯基咖啡馆","Consulate":"领事馆","Stadium 2020":"竞技场 2020","Dustbowl":"沙尘碗","Chalet":"木屋","Arctic Workshop":"北极工坊","Lair":"虎穴狼巢","Stadium Alpha":"A号竞技场","Stadium Bravo":"B号竞技场","Villa":"庄园","Presidential Plane":"总统专机","Bank":"银行","Outback":"荒漠服务站","Doktor's Castle":"怪医古堡","Coastline":"海岸线","Skyscraper":"摩天大楼","District":"街区","House":"芝加哥豪宅","Favela":"贫民窟","Bartlett U.":"巴特雷特大学","Close Quarter":"近距离战斗","M.U.T.E. Comm Tower":"M.U.T.E. 通讯塔","Doktor's Lab":"怪医实验室","Fortress":"要塞","Magus Tower":"法师塔","Oregon":"俄勒冈","Glacial Facility":"冰川设施","Club House":"俱乐部会所","Theme Park":"主题乐园","No Rank":"无段位","Copper":"紫铜","Bronze":"黄铜","Silver":"白银","Gold":"黄金","Platinum":"白金","Emerald":"翡翠","Diamond":"钻石","Champion":"冠军","Champions":"冠军","Ranked Solo/Duo":"单人/双人排位","Dual Front":"双线作战","Ranked":"排位","Map Run":"地图跑图","Custom":"自定义","Training":"训练","Event":"活动","Quick Match":"快速对战","Arcade":"街机","Siege Cup":"围攻杯","Legend Division":"传奇组","Unranked":"非排位","Permafrost":"永冻","PVE_Casual_Party_Game":"PVE 休闲组队","PVE_Casual_Game":"PVE 休闲","PVE_COOP_Matchmaking_Bots_Game":"PVE 合作匹配（机器人）","Bomb":"炸弹","3 vs 3 Secure Area":"3v3 据点","Hack & Extract":"入侵与撤离","Versus Ai":"对抗 AI","Versus AI":"对抗 AI","Golden Gun":"黄金枪","TDM":"团队死斗","Hide and Seek":"捉迷藏","Rengoku":"炼狱","Target Drill":"靶场训练","Free for All":"自由混战","Bop the Teddy":"敲泰迪","Invalid Gamemode Name":"无效游戏模式","Secure Area":"据点","m.u.t.e. Protocol: Flesh and Metal":"M.U.T.E. 协议：肉与铁","Clear House":"清空房屋","Knife Confirmed":"确认击杀（匕首）","Landmark Drill":"地标训练","Weapon Roulette":"武器轮盘","Hostage":"人质","Drone Race Mania":"无人机竞速狂热","Asia-Pacific":"亚太","Oceania":"大洋洲","Europe, Middle East and Africa":"欧洲、中东和非洲","Latin America":"拉丁美洲","North America":"北美","Attacker":"进攻方","Defender":"防守方","Core":"核心","Roamer":"游走","Undefined":"未定义","Anchor":"固守","Flank":"侧翼","Breach":"破墙","Anti-Gadget":"反装备","Support":"支援","Trapper":"陷阱","Intel":"情报","Map Control":"地图控制","Crowd Control":"群体控制","Front-Line":"前线","Low":"低","Medium":"中","High":"高","Finished":"正常结束","Invalid":"无效","Cancelled":"已取消","No Enemies":"无敌方","QuitGame":"退出游戏","Warmup Kill Limit Reached":"热身击杀数达到上限","FFA Kill Limit Reached":"自由混战击杀数达到上限","Bomb Deactivated":"炸弹已拆除","Defenders Surrendered":"防守方投降","Defuser Deactivated":"拆弹器已失效","Bomb Exploded":"炸弹已爆炸","All Teams Dead":"全员阵亡","Time Expired":"时间耗尽","Fury Defeat":"Fury 失败","Attackers Reached Objective":"进攻方到达目标","Match Cancelled":"比赛取消","Defenders Eliminated":"防守方被消灭","Defenders Reached Objective":"防守方到达目标","Objective Captured":"目标被占领","Hostage Extracted":"人质被救出","Attackers Killed Hostage":"进攻方击杀人质","Defenders Killed Hostage":"防守方击杀人质","Attackers Eliminated":"进攻方被消灭","Objective Protected":"目标受到保护","Fury Victory":"Fury 胜利","Attackers Surrendered":"进攻方投降","FFA Everyone Surrendered":"自由混战全员投降","Unknown":"未知","Warmup Time Limit Reached":"热身时间耗尽","DDOS":"DDoS","Toxic Behavior":"恶意行为","Boosted":"被带分","Cheating":"作弊","ToS Breach":"违反服务条款","BattlEye":"BattlEye","Botting":"脚本挂机","1v1 Clutch":"1v1 残局","1v2 Clutch":"1v2 残局","1v3 Clutch":"1v3 残局","1v4 Clutch":"1v4 残局","1v5 Clutch":"1v5 残局","1v1 Lost":"1v1 失败","1v2 Lost":"1v2 失败","Victim":"被击杀","3K":"三杀","4K":"四杀","5K":"五杀","2K":"双杀","TK":"队友击杀","Untouchable":"不可触碰","Home":"首页","Leaderboards":"排行榜","Leaderboard":"排行榜","Live Match":"实时对局","Operators":"干员","Maps":"地图","All matches":"全部对局","Flagged":"已标记","Game bans":"游戏封禁","Reputation flags":"信誉标记","Rollbacks":"回滚","Overview":"概览","Profile":"档案","Profiles":"档案","Settings":"设置","Search":"搜索","Search settings":"搜索设置","Search a profile":"搜索档案","Search by name...":"按名称搜索...","Search by anything":"搜索任何内容","Search by map...":"按地图搜索...","Search labels":"搜索标签","Search a PC profile":"搜索 PC 档案","Settings sections":"设置分类","Close settings":"关闭设置","Dismiss banner":"关闭横幅","Learn More":"了解更多","Terms":"条款","Login":"登录","Log in":"登录","Log out":"退出登录","Sign in":"登录","Sign in to stats.cc":"登录 stats.cc","My Account":"我的账户","Linked Accounts":"关联账户","General":"常规","Appearance":"外观","Hotkeys":"快捷键","My Profiles":"我的档案","Overlay":"覆盖层","Damage Report":"伤害报告","Damage report":"伤害报告","Defuser":"拆弹器","Discord Activity":"Discord 动态","Advanced":"高级","Updates":"更新","Troubleshooting":"故障排查","Theme":"主题","Display":"显示","Privacy":"隐私","Main window":"主窗口","Main Window":"主窗口","What's New":"更新内容","Getting Started":"新手引导","Getting started":"新手引导","Restart app":"重启应用","Reset app data & restart":"重置应用数据并重启","Release channel":"更新通道","Release Channel":"更新通道","Start On System Startup":"开机自启","Start Minimized":"启动时最小化","Open Overlay on Game Launch":"游戏启动时打开覆盖层","Streamer Mode":"主播模式","Report Crashes":"报告崩溃","Auto":"自动","On":"开启","Off":"关闭","Always":"总是","Never":"从不","On hover":"悬停时","Default":"默认","Apply":"应用","Cancel":"取消","Save":"保存","Close":"关闭","Back":"返回","Next":"下一个","Previous":"上一个","First Page":"第一页","Last Page":"最后一页","Next Page":"下一页","Previous Page":"上一页","More":"更多","Show":"显示","Hide":"隐藏","Hidden":"隐藏","Copied!":"已复制！","Copy":"复制","Change":"更改","Delete":"删除","Edit":"编辑","Add":"添加","Remove":"移除","Reset":"重置","Confirm":"确认","Complete!":"完成！","Complete":"完成","Select":"选择","Clear":"清除","Filter":"筛选","Sort":"排序","All":"全部","None":"无","Size":"大小","Small":"小","Large":"大","Position":"位置","Mode":"模式","Category":"分类","Description":"描述","Message":"消息","Details":"详情","Date":"日期","Time":"时间","Duration":"时长","Level":"等级","Name":"名称","Username":"用户名","Password":"密码","Email":"邮箱","Platform":"平台","Platforms":"平台","Data Center":"数据中心","Data center":"数据中心","Region":"地区","Game Mode":"游戏模式","Playlist":"对局类型","Current Playlist":"当前对局类型","Default Playlist":"默认对局类型","Default Tab":"默认标签页","Season":"赛季","Current Rank":"当前段位","Win Rate":"胜率","KD Ratio":"KD 比","Damage Per Round":"每回合伤害","Rank Progress":"段位进度","KD Trend":"KD 趋势","Most Played Operators":"最常使用干员","Top Maps":"最常打地图","Recent Matches":"最近对局","Recent matches":"最近对局","Matches Played":"已打对局","Wins":"胜场","Losses":"负场","Abandons":"中途退出","Kills":"击杀","Deaths":"死亡","Assists":"助攻","Damage":"伤害","Headshot":"爆头","Scoreboard":"计分板","Competitive Scoreboard":"竞技计分板","Uppercase Player Names":"玩家名称大写","Show Rank":"显示段位","Show Match Score":"显示对局比分","Show Map":"显示地图","Show in Queue":"排队时显示","Auto Show on Match Start":"对局开始时自动显示","Show Hotkeys Between Rounds":"回合间显示快捷键","Enable Scoreboard":"启用计分板","Toggle Scoreboard":"切换计分板","Enable Competitive Scoreboard":"启用竞技计分板","Switch to Competitive Scoreboard":"切换到竞技计分板","Show by Default":"默认显示","Show Toggle Switch":"显示切换开关","Show Comp Mode:":"显示竞技模式：","Toggle Damage Report":"切换伤害报告","Auto Show on Round End":"回合结束时自动显示","Auto Hide on Round Start":"回合开始时自动隐藏","Hide on Death":"死亡时隐藏","Drop Timeout Seconds":"掉落超时（秒）","Toggle Defuser":"切换拆弹器","Toggle Main Window":"切换主窗口","Swap to Live Match Tab on Match Start":"对局开始时切换到实时对局标签","Adjust the scale of all the overlay windows.":"调整所有覆盖层窗口的缩放。","Open the overlay when you launch Rainbow Six Siege.":"启动《彩虹六号：围攻》时打开覆盖层。","Hide your sensitive information, like your email, from the overlay.":"在覆盖层中隐藏敏感信息（如邮箱）。","Open the app when your computer starts up.":"电脑启动时打开应用。","On startup, minimize the app to the system tray.":"启动时最小化到系统托盘。","Reopen the tutorial to set up your hotkeys and find our community.":"重新打开教程，设置快捷键并了解我们的社区。","Show what changed in a popup after each update.":"每次更新后弹窗显示更新内容。","The main overlay to view your stats and search for players.":"用于查看数据与搜索玩家的主覆盖层。","Enable the stats.cc scoreboard to show the stats of players in your lobby.":"启用 stats.cc 计分板，显示大厅内玩家的数据。","Useful to see names with similar letters.":"便于区分字母相近的名字。","Swap to the live match tab when a match begins.":"对局开始时切换到实时对局标签页。","The tab the scoreboard opens on at the start of each match":"每场对局开始时计分板打开的标签页","The playlist the scoreboard shows stats for at the start of each match":"每场对局开始时计分板显示数据的对局类型","A scoreboard that shows competitive stats like KOST, KPR, DPR and SRV.":"显示 KOST、KPR、DPR、SRV 等竞技数据的计分板。","Swap the open scoreboard to the competitive scoreboard and back.":"在竞技计分板与普通计分板之间切换。","Show the competitive scoreboard by default instead of the normal scoreboard.":"默认显示竞技计分板而不是普通计分板。","Show a toggle to switch between the competitive and normal scoreboard.":"显示竞技/普通计分板切换开关。","Post-round damage report, showing your outgoing and incoming damage.":"回合结束后显示伤害报告，包含造成与承受的伤害。","Show a warning if the defuser remains dropped for longer than this duration.":"拆弹器掉落超过该时长时显示警告。","The amount of time to wait before showing the defuser drop warning.":"显示拆弹器掉落警告前的等待时间。","The size of the defuser drop warning.":"拆弹器掉落警告的大小。","Hide the defuser warning when you're dead.":"死亡时隐藏拆弹器警告。","How the app starts and behaves.":"应用的启动与行为方式。","A preset gradient, or one of your own, for every window of the app.":"为所有窗口选择预设或自定义渐变。","Every shortcut in one place. Click a shortcut to record a new one.":"所有快捷键集中在这里。点击快捷键可重新录制。","Choose which accounts the switcher lists, and manage their Siege settings.":"选择账户切换器显示的账户，并管理它们的《围攻》设置。","A replacement for the in-game scoreboard.":"替代游戏内计分板。","A report after each round of the damage you dealt and took.":"每回合结束后显示你造成和承受的伤害。","A warning when the defuser stays dropped.":"拆弹器持续掉落时的警告。","What your Discord profile shows while you play.":"游玩时你的 Discord 档案显示的内容。","What changed in each update of the app.":"应用每次更新都有哪些变化。","Updates, release channel and troubleshooting.":"更新、更新通道与故障排查。","Your stats.cc account and premium subscription.":"你的 stats.cc 账户与高级版订阅。","Your stats, your match and player search":"你的数据、对局与玩家搜索","Everyone's rank and stats, live in the match":"对局中所有人的段位与数据（实时）","Who you hit and who hit you, after each round":"每回合结束后，你命中谁、谁命中你","Turn it back on in Settings, What's New":"可在 设置 → 更新内容 中重新开启","E.g. the app opened straight to this screen after an update":"例如：更新后应用直接打开了此界面","Zoom out":"缩小","Zoom in":"放大","Zoom":"缩放","Vanity name":"个性短链","Vanity URL":"个性短链","Show the avatar frame":"显示头像边框","Stop syncing":"停止同步","Delete profile":"删除档案","NEW":"新","Expand Nav Options":"展开导航选项","No labels yet.":"还没有标签。","No labels yet. Create one to tag players.":"还没有标签。创建一个来标记玩家。","No operators played this season":"本赛季未使用干员","Match ID:":"对局 ID：","Label name":"标签名称","Create (Enter)":"创建（Enter）","Cancel (Esc)":"取消（Esc）","How do they play? Where do they hold, what do they run, who do they queue with?":"他们怎么玩？守在哪里、用什么装备、和谁组队？","Back to notes":"返回笔记","New label name":"新标签名称","Create label":"创建标签","Cancel new label":"取消新标签","Admin Rights Mismatch":"管理员权限不匹配","Unsupported Game Version":"不支持的游戏版本","Connecting to the Game":"正在连接游戏","stats.cc is connecting to Siege. This can take a minute or so.":"stats.cc 正在连接《围攻》，可能需要一分钟左右。","Failed to Connect to the Game":"连接游戏失败","No Match Detected":"未检测到对局","Waiting for the Game":"等待游戏","Setting a password":"设置密码","Failed to set the password. Try again":"设置密码失败，请重试","Set a new password":"设置新密码","New password":"新密码","Event Logger - stats.cc":"事件日志 - stats.cc","Failed to register. Check the details and try again":"注册失败，请检查信息后重试","Failed to create the account. Try again":"创建账户失败，请重试","We couldn't send a new code. Try again":"无法发送新验证码，请重试","Display name":"显示名称","Sign-up code":"注册码","Failed to log that session out. Try again":"注销该会话失败，请重试","Wasn't you?":"不是你？","We couldn't send the code. Try again":"无法发送验证码，请重试","That didn't work. Try again":"操作失败，请重试","Your passkey didn't work. Try again":"通行密钥验证失败，请重试","Back to login":"返回登录","Failed to log in":"登录失败","Failed to log in with a passkey":"通行密钥登录失败","Use another account":"使用其他账户","Passkey":"通行密钥","Your device's screen lock":"设备的屏幕锁","Authenticator app":"验证器应用","Enter the code from your app":"输入验证器应用中的验证码","Get a code by email":"通过邮箱获取验证码","Enter your password":"输入密码","Use one of your saved backup codes":"使用已保存的备用代码","Backup code":"备用代码","Verify your email":"验证你的邮箱","Verifying...":"验证中...","We sent a new link to ":"我们已发送新链接至 ","Reset your password":"重置密码","Confirm your new email":"确认你的新邮箱","Confirming...":"确认中...","Failed to change your email":"更改邮箱失败","Failed to send the link. Try again":"发送链接失败，请重试","Failed to send a new link":"发送新链接失败","Failed to verify your email":"验证邮箱失败","Logging in to the desktop app...":"正在登录桌面应用...","A player in this match was banned for cheating":"本局有玩家因作弊被封禁","No ranked session":"无排位场次","No ranked data":"无排位数据","Profile unavailable":"档案不可用","Error loading match":"加载对局失败","Potential party":"疑似组队","Try again.":"重试。","Try again":"重试","Sign-up":"注册","Register":"注册","Forgot password?":"忘记密码？","Welcome to stats.cc":"欢迎使用 stats.cc","Join the community":"加入社区","Chat with players and the team":"与玩家和团队交流","Updates and announcements":"更新与公告","Something went wrong":"出错了","Thanks! We received the error and your logs.":"谢谢！我们已收到错误信息和日志。","Sending failed. Copy the details and send them to us on Discord instead.":"发送失败。请复制详细信息并在 Discord 上发给我们。","Copy the details below and send them to us on Discord so we can look into it.":"复制下面的详细信息，在 Discord 上发给我们，以便排查。","Open your overlays with a hotkey":"用快捷键打开覆盖层","Your hotkeys, between rounds":"回合间的快捷键","You're all set":"全部设置完成","Suggest features, report bugs and hear about updates first.":"提出功能建议、报告 bug，第一时间了解更新。","Discord":"Discord","Supports stats.cc with Premium.":"通过高级版支持 stats.cc。","Early Supporter":"早期支持者","One of the first to support stats.cc with Premium.":"最早通过高级版支持 stats.cc 的用户之一。","Overlay User":"覆盖层用户","Uses the stats.cc in-game overlay.":"使用 stats.cc 游戏内覆盖层。","Tester":"测试员","Tests new features before they ship.":"在功能上线前参与测试。","Bug Hunter":"Bug 猎人","Reported a bug that got fixed.":"报告过已被修复的 bug。","Staff":"员工","Part of the stats.cc team.":"stats.cc 团队的一员。","Developer":"开发者","Builds stats.cc.":"构建 stats.cc。","Verified":"已认证","A notable player, such as a pro or a creator.":"知名玩家，如职业选手或创作者。","Show What's New":"显示更新内容","Enable Discord Presence":"启用 Discord 动态","Hard Reload All Windows":"强制重新加载所有窗口","If any of your windows are in a bugged state.":"当任意窗口出现异常状态时使用。","Unblock Input":"解除输入锁定","Zip & Save Logs":"打包并保存日志","Whenever you have an issue, sending us your logs can help us fix it faster.":"遇到问题时，发送日志能帮助我们更快修复。","Ads":"广告","Shows or hides ads whatever the account and profile hold. Dev channel only.":"显示或隐藏广告，与账户和档案无关。仅开发通道。","Simulate Fatal Error":"模拟致命错误","No ads":"无广告","On the website and the overlay":"网站与覆盖层均无广告","Profile customization":"档案自定义","Avatar, banner and bio":"头像、横幅与简介","Your own short link, stats.cc/siege/@name":"专属短链接 stats.cc/siege/@name","Social links":"社交链接","Show your Twitch, YouTube, X and TikTok on your profiles":"在档案中展示你的 Twitch、YouTube、X 和 TikTok","Profile & app themes":"档案与应用主题","Your own colors on your profiles and across the app":"档案与应用的自定义配色","Discord role":"Discord 身份组","Your own Premium role, with a priority support channel":"专属高级版身份组，附优先支持频道","Profile badges":"档案徽章","An evolving Premium badge, your own badge order and a scoreboard pin":"可成长的高级版徽章、自定义徽章排序和计分板置顶","Linked profiles":"已关联档案","Linked Profiles":"已关联档案","Premium":"高级版","Run the Discord desktop app":"运行 Discord 桌面版","Share your activity":"共享你的活动","Still hidden in one server?":"在某个服务器中仍然隐藏？","Startup":"启动","Help":"帮助","Rainbow Six":"彩虹六号","Avatar":"头像","Banner":"横幅","Rotate left":"向左旋转","Rotate right":"向右旋转","Flip horizontally":"水平翻转","Flip vertically":"垂直翻转","Write something …":"写点什么…","Bold":"粗体","Italic":"斜体","Underline":"下划线","Strikethrough":"删除线","Align left":"左对齐","Align center":"居中","Align right":"右对齐","Write something about yourself":"介绍一下你自己","Remove Premium":"移除高级版","Unlink Connection":"解除关联","Playstation":"PlayStation","Xbox":"Xbox","Clear selected profile":"清除所选档案","Send Friend Request":"发送好友请求","Link Ubisoft Account":"关联育碧账户","Ubisoft accounts":"育碧账户","Social accounts":"社交账户","You need a stats.cc account to link your Ubisoft account.":"你需要 stats.cc 账户才能关联育碧账户。","Mouse":"鼠标","Horizontal sensitivity":"水平灵敏度","Vertical sensitivity":"垂直灵敏度","Sensitivity multiplier":"灵敏度倍率","Scales both sensitivities. The game sets 0.02 and has no option for it.":"同时缩放水平与垂直灵敏度。游戏内固定为 0.02，无法调整。","Raw input":"原始输入","Aim down sights":"瞄准射击","ADS sensitivity":"开镜灵敏度","ADS multiplier":"开镜倍率","Scales every ADS sensitivity. The game sets 0.02 and has no option for it.":"缩放所有开镜灵敏度。游戏内固定为 0.02，无法调整。","Sensitivity per scope":"按倍镜设置灵敏度","Use the sensitivities below for each magnification instead of the one above.":"按倍镜分别使用下方灵敏度，而不是上面的统一值。","Toggles":"开关","Toggle aim":"切换瞄准","Toggle lean":"切换侧身","Toggle crouch":"切换蹲下","Toggle prone":"切换趴下","Toggle sprint":"切换冲刺","Toggle walk":"切换走步","Field of view":"视场角","The vertical field of view, in degrees.":"垂直视场角（度）。","FPS limit":"FPS 上限","Anything under 30 turns the limit off.":"低于 30 即关闭限制。","Server":"服务器","Where matchmaking looks for a server first.":"匹配时优先寻找的服务器。","When one profile's settings change, the others follow once Siege closes.":"某个档案的设置更改后，其余档案将在《围攻》关闭后同步。","Keep the profile, but leave it out of the account switcher":"保留档案，但不显示在账户切换器中","Start from":"复制自","The profile whose settings it copies.":"作为设置复制来源的档案。","When one profile's settings change, the other follows once Siege closes.":"某个档案的设置更改后，另一个将在《围攻》关闭后同步。","Profiles on this PC":"此 PC 上的档案","New account on this PC?":"此 PC 上的新账户？","Settings folder":"设置文件夹","Round Breakdown":"回合明细","Round":"回合","Round in progress, wait for it to end":"回合进行中，请等待结束","No Killfeed Data.":"无击杀信息数据。","Earlier rounds":"较早回合","Later rounds":"较晚回合","Max":"最高","Final":"最终","View match":"查看对局","Total Profiles":"档案总数","Stats":"数据","Matches":"对局","Trends":"趋势","Sessions":"场次","Encounters":"遭遇","Bans":"封禁","Notes":"笔记","Tags":"标签","Played":"已游玩","Current":"当前","Username History":"用户名历史","Changed":"更改时间","Reputation Bans":"信誉封禁","Max Position":"最高排名","Max RP":"最高 RP","Legend Division Position":"传奇组排名","Ranked queue":"排位队列","Regions Played":"游玩地区","Ranked Sessions Chart":"排位场次图表","Full Screen Ranked Sessions Chart":"全屏排位场次图表","This chart graphs a profile's recent sessions and their rank after each session.":"此图表展示档案最近的场次及其每次场次结束后的段位。","You can hover over individual points to see a session's details.":"悬停在单个数据点上可查看场次详情。","You can zoom by dragging over a range, and pan by holding control and dragging.":"拖动可框选缩放，按住 Ctrl 拖动可平移。","WL Streak":"连胜/连败","RP Change":"RP 变化","Record":"战绩","One rank update":"一次段位更新","Likely":"可能","Played With":"一起玩过","Played Against":"对阵过","All Players":"所有玩家","All Regions":"所有地区","Leaderboard Type":"排行榜类型","Leaderboard Stat":"排行榜数据","Leaderboard not found":"未找到排行榜","No Data":"无数据","No data":"无数据","Searching…":"搜索中…","No PC profiles found":"未找到 PC 档案","No updates yet.":"暂无更新。","No socials can be linked yet. Check back soon.":"暂无可关联的社交平台，请稍后再来。","It also stops syncing.":"同时停止同步。","Friend request confirmed.":"好友请求已确认。","That code didn't work. Try again":"验证码无效，请重试","Last used":"上次使用","In game":"游戏内","Force Search":"强制搜索","Show/Hide:":"显示/隐藏：","Everything":"全部","ROUND TIMELINE":"回合时间线","PREP":"准备阶段","Prep":"准备阶段","HEALTH OVER TIME":"生命值变化","Hover a mark for the hit or kill, and where it happened":"悬停在标记上查看命中或击杀以及发生位置","Hover the chart for each hit, when and where it landed":"悬停图表查看每次命中的时间与位置","Hover a fight for the breakdown":"悬停战斗查看明细","Hover a player for their round, AVG is across the match":"悬停玩家查看其回合数据，AVG 为全场平均","Hover a gadget to find its hits on the timeline":"悬停装备以在时间线上查看其命中","KILLED":"击杀","KILLED YOU":"击杀你","YOU":"你","DEALT TO":"造成伤害","TAKEN FROM":"承受伤害","No damage dealt":"未造成伤害","No damage taken":"未承受伤害","YOUR TEAM":"你的队伍","ENEMY TEAM":"敌方队伍","ENEMY GADGETS":"敌方装备","YOUR TEAM'S GADGETS":"你的队伍装备","KILLS":"击杀","GADGETS":"装备","Gunfire":"枪械","Suppressive fire":"压制火力","Explosive":"爆炸物","Frag grenade":"破片手雷","Thermal explosion":"热爆炸","Impact explosion":"撞击爆炸","Toxic explosion":"毒气爆炸","Area denial":"区域封锁","Wall breach":"破墙","Projectile":"投掷物","Pneumatic launcher":"气动发射器","Parasite spike":"寄生虫刺","Fire (Capitão, Tachanka)":"火焰（Capitão、Tachanka）","Gas pipe fire":"燃气管道火焰","Blowtorch (Maverick)":"焊枪（Maverick）","Toxic gas (Smoke)":"毒气（Smoke）","Toxic":"毒性","Electrified (Bandit, Kaid)":"电击（Bandit、Kaid）","EMP":"电磁脉冲","Taser shield (Clash)":"电击盾（Clash）","Laser (Twitch, Maestro, Zero, Denari)":"激光（Twitch、Maestro、Zero、Denari）","Flash":"闪光","Concussion":"震荡","Paralysis":"麻痹","Melee":"近战","Gadget melee":"装备近战","Finisher":"终结技","Shield bash":"盾击","Breach kick":"破门踢","Body contact":"身体接触","Interrogation (Caveira)":"审讯（Caveira）","Barbed wire":"铁丝网","Blade mine":"刀片地雷","Fall damage":"坠落伤害","Debris":"碎片","Reinforcement":"加固","Destruction":"破坏","Self-destruct":"自毁","Reverse friendly fire":"反弹友伤","Bleed out":"失血","Regeneration":"再生","Cleanup":"清理","Dealt":"造成","Taken":"承受","Team share":"队伍分摊","Opening Kills":"首杀","Opening Deaths":"首死","Closing Kills":"终局击杀","Trades":"互换击杀","Team Kills":"团队击杀","Killed By Team":"被队友击杀","HS Only Rounds":"仅爆头回合","Suicides":"自杀","Map":"地图","Side":"阵营","K/D/A":"击杀/死亡/助攻","KD":"KD","WR":"胜率","WR%":"胜率%","KPM":"KPM","RP":"RP","MMR":"MMR","HS%":"爆头率","HSR":"爆头率","SRV":"SRV","KOST":"KOST","KPR":"KPR","DPR":"DPR","K/D":"K/D","STATS.CC Scoreboard":"STATS.CC 计分板","Scoreboard - stats.cc":"计分板 - stats.cc","In-Game Overlay - stats.cc":"游戏内覆盖层 - stats.cc","stats.cc - Login":"stats.cc - 登录","Index - stats.cc":"主页 - stats.cc","Updating... - stats.cc":"更新中... - stats.cc","Filter flags…":"筛选标记…","No matches found":"未找到对局","No results":"无结果","Loading...":"加载中...","Loading":"加载中","loading":"加载中","error":"错误","Error":"错误","Success":"成功","Yes":"是","No":"否","OK":"确定","Okay":"好的","Today":"今天","Yesterday":"昨天","This week":"本周","This month":"本月","This year":"今年","seconds":"秒","minutes":"分钟","hours":"小时","days":"天","5 seconds":"5 秒","10 seconds":"10 秒","15 seconds":"15 秒","20 seconds":"20 秒","30 seconds":"30 秒","PC":"PC","Console":"主机","Total":"总计","Average":"平均","Avg":"平均","Best":"最佳","Worst":"最差","Get Premium":"开通高级版","Go Premium":"开通高级版","Go Premium for no ads, profile customization, linked profiles & more!":"开通高级版，享受无广告、档案自定义、档案关联等更多功能！","Support the small team behind stats.cc and unlock more.":"支持 stats.cc 的小团队，解锁更多功能。","Sign in to link your Ubisoft accounts and manage Premium.":"登录以关联育碧账户并管理高级版。","Disable Ads":"移除广告","Clean experience on site and overlay":"网站与覆盖层清爽无广告","Show your other accounts on any of your profiles":"在你的任意档案中展示其他账户","Welcome back,":"欢迎回来，","Here's your recent gameplay activity":"这是你最近的对局记录","View More":"查看更多","My Profile":"我的档案","Submit a Bug or Feedback":"提交 Bug 或反馈","Report a Bug":"报告 Bug","DEFENDERS":"防守方","ATTACKERS":"进攻方","last season":"上赛季","Last season":"上赛季","SOON":"即将推出","Soon":"即将推出","STABLE":"稳定版","Stable":"稳定版","ACCOUNT":"账户","APP":"应用","3V3":"3v3","3v3":"3v3"};
    const LOWER = Object.create(null);
    for (const k in MAP) {
      const l = k.toLowerCase();
      if (LOWER[l] === undefined) LOWER[l] = MAP[k];
    }
    const TIER = {"Copper":"紫铜","Bronze":"黄铜","Silver":"白银","Gold":"黄金","Platinum":"白金","Emerald":"翡翠","Diamond":"钻石","Champions":"冠军","Champion":"冠军"};
    const RULES = [["(\\d[\\d,]*)\\s+matches?","i","$1 场对局"],["(\\d[\\d,]*)\\s+kills?","i","$1 击杀"],["(\\d[\\d,]*)\\s+deaths?","i","$1 死亡"],["(\\d[\\d,]*)\\s+assists?","i","$1 助攻"],["^Level\\s+(\\d+)$","i","等级 $1"],["^(\\d+)\\s*(s|sec|secs|seconds?)\\s+ago$","i","$1 秒前"],["^(\\d+)\\s*(m|min|mins|minutes?)\\s+ago$","i","$1 分钟前"],["^(\\d+)\\s*(h|hr|hrs|hours?)\\s+ago$","i","$1 小时前"],["^(\\d+)\\s*(d|days?)\\s+ago$","i","$1 天前"],["^(\\d+)\\s+days?\\s+left$","i","剩余 $1 天"],["^Played with (.+)$","i","与 $1 组队"],["^Played against (.+)$","i","对阵 $1"],["^(\\d+)\\s+of\\s+(\\d+)$","i","$1 / $2"],["^(\\d+)\\s+Rounds?$","i","$1 回合"],["^(.+\\S)\\s+last season$","i","$1 上赛季"]].map(([src, flags, repl]) => [new RegExp(src, flags), repl]);

    const RANK_RE = /^(Copper|Bronze|Silver|Gold|Platinum|Emerald|Diamond|Champions?)\s+(IV|V|III|II|I)$/;
    const SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1, PRE: 1, IFRAME: 1 };
    // 注意：翻译属性（title/placeholder/aria-label/alt）会让该客户端黑屏，故只翻译文本节点
    const ATTRS = [];

    function convert(s) {
      if (!s) return s;
      const trimmed = s.trim();
      if (!trimmed) return s;
      let v = MAP[trimmed];
      if (v === undefined) v = LOWER[trimmed.toLowerCase()];
      if (v === undefined) {
        const m = trimmed.match(RANK_RE);
        if (m) v = TIER[m[1]] + ' ' + m[2];
      }
      if (v === undefined) {
        for (let i = 0; i < RULES.length; i++) {
          const re = RULES[i][0];
          if (re.test(trimmed)) { v = trimmed.replace(re, RULES[i][1]); break; }
        }
      }
      if (v === undefined) return s;
      const lead = s.slice(0, s.length - s.trimStart().length);
      const trail = s.slice(s.trimEnd().length);
      return lead + v + trail;
    }

    function doText(node) {
      const p = node.parentElement;
      if (p && SKIP_TAGS[p.tagName]) return;
      const cur = node.nodeValue;
      const next = convert(cur);
      if (next !== cur) node.nodeValue = next;
    }

    function doAttrs(el) {
      if (!el || el.nodeType !== 1) return;
      for (let i = 0; i < ATTRS.length; i++) {
        const a = ATTRS[i];
        const v = el.getAttribute && el.getAttribute(a);
        if (v) { const nv = convert(v); if (nv !== v) el.setAttribute(a, nv); }
      }
    }

    // 属性只做一次性翻译（不监听属性变化，避免该客户端黑屏）
    function translateAttrsOnce(root) {
      try {
        var scope = root && root.nodeType === 1 ? root : document;
        var els = scope.querySelectorAll('[placeholder],[title],[alt],[aria-label]');
        for (var i = 0; i < els.length; i++) {
          var el = els[i];
          for (var j = 0; j < 4; j++) {
            var a = ['placeholder', 'title', 'alt', 'aria-label'][j];
            var v = el.getAttribute(a);
            if (v) { var nv = convert(v); if (nv !== v) el.setAttribute(a, nv); }
          }
        }
      } catch (_) {}
    }

    function walk(root) {
      if (!root) return;
      const t = root.nodeType;
      if (t === 3) { doText(root); return; }
      if (t !== 1) return;
      if (SKIP_TAGS[root.tagName]) return;
      doAttrs(root);
      const w = document.createTreeWalker(root, 1 | 4, null); // ELEMENT | TEXT
      let n;
      while ((n = w.nextNode())) {
        if (n.nodeType === 3) doText(n);
        else if (n.nodeType === 1 && !SKIP_TAGS[n.tagName]) doAttrs(n);
      }
    }

    let scheduled = false;
    function fullScan() {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        walk(document.body || document.documentElement);
        translateAttrsOnce();
        try {
          if (document.title) {
            const nt = convert(document.title);
            if (nt !== document.title) document.title = nt;
          }
        } catch (_) {}
      });
    }

    const obs = new MutationObserver((muts) => {
      for (let i = 0; i < muts.length; i++) {
        const m = muts[i];
        if (m.type === 'characterData') doText(m.target);
        else if (m.type === 'attributes') doAttrs(m.target);
        else if (m.addedNodes && m.addedNodes.length) {
          for (let j = 0; j < m.addedNodes.length; j++) {
            walk(m.addedNodes[j]);
            if (m.addedNodes[j].nodeType === 1) translateAttrsOnce(m.addedNodes[j]);
          }
        }
      }
    });

    function start() {
      if (!document.documentElement) { setTimeout(start, 10); return; }
      obs.observe(document.documentElement, {
        subtree: true, childList: true, characterData: true,
      });
      fullScan();
      // 路由切换/懒加载的兜底
      setTimeout(fullScan, 400);
      setTimeout(fullScan, 1500);
      setTimeout(fullScan, 3500);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', start, { once: true });
      start();
    } else {
      start();
    }
  } catch (e) {
    try { console.warn('[stats.cc zh] inject failed', e); } catch (_) {}
  }
})();
