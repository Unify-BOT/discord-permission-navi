// Discord公式の権限フラグ（2026-12-27確認）。47番は未定義。
const groups=["サーバー管理","メッセージ","通話・音声","メンバー管理","その他"];
const raw=[
[0,"CREATE_INSTANT_INVITE","招待リンクを作成",0,"新しい招待を発行"],
[1,"KICK_MEMBERS","メンバーをキック",3,"メンバーを退出させる",1],
[2,"BAN_MEMBERS","メンバーをBAN",3,"サーバーから追放する",1],
[3,"ADMINISTRATOR","管理者",0,"チャンネルの権限制限を無視して全権限を取得",1],
[4,"MANAGE_CHANNELS","チャンネルを管理",0,"チャンネルの編集・削除",1],
[5,"MANAGE_GUILD","サーバーを管理",0,"サーバー設定の変更",1],
[6,"ADD_REACTIONS","リアクションを追加",1,"新しいリアクションを付ける"],
[7,"VIEW_AUDIT_LOG","監査ログを表示",0,"管理操作の記録を閲覧",1],
[8,"PRIORITY_SPEAKER","優先スピーカー",2,"音声接続中に優先して聞こえる"],
[9,"STREAM","配信する",2,"画面や映像を配信"],
[10,"VIEW_CHANNEL","チャンネルを表示",0,"閲覧可能なチャンネルにアクセス"],
[11,"SEND_MESSAGES","メッセージを送信",1,"通常チャンネルに投稿"],
[12,"SEND_TTS_MESSAGES","読み上げメッセージを送信",1,"TTSメッセージを投稿"],
[13,"MANAGE_MESSAGES","メッセージを管理",1,"他人の投稿を削除",1],
[14,"EMBED_LINKS","リンクを埋め込む",1,"リンクのプレビューを表示"],
[15,"ATTACH_FILES","ファイルを添付",1,"画像やファイルを送信"],
[16,"READ_MESSAGE_HISTORY","履歴を読む",1,"過去の投稿を閲覧"],
[17,"MENTION_EVERYONE","全員に通知",1,"全員への一斉メンション",1],
[18,"USE_EXTERNAL_EMOJIS","外部絵文字を使用",1,"別サーバーの絵文字を使用"],
[19,"VIEW_GUILD_INSIGHTS","サーバー分析を表示",0,"統計データを閲覧"],
[20,"CONNECT","音声に接続",2,"音声チャンネルに参加"],
[21,"SPEAK","音声で話す",2,"音声を送信"],
[22,"MUTE_MEMBERS","メンバーをミュート",2,"他人の音声送信を停止",1],
[23,"DEAFEN_MEMBERS","メンバーをスピーカーミュート",2,"他人の音声受信を停止",1],
[24,"MOVE_MEMBERS","音声メンバーを移動",2,"他人を音声チャンネル間で移動",1],
[25,"USE_VAD","音声検出を使用",2,"発声でマイクを有効化"],
[26,"CHANGE_NICKNAME","自分のニックネーム変更",3,"自分の表示名を変更"],
[27,"MANAGE_NICKNAMES","ニックネームを管理",3,"他人の表示名を変更",1],
[28,"MANAGE_ROLES","ロールを管理",0,"ロール作成・編集・付与",1],
[29,"MANAGE_WEBHOOKS","ウェブフックを管理",0,"投稿用ウェブフックの管理",1],
[30,"MANAGE_GUILD_EXPRESSIONS","絵文字等を管理",0,"全ユーザーの絵文字等を編集・削除",1],
[31,"USE_APPLICATION_COMMANDS","アプリのコマンドを使用",4,"スラッシュ等のコマンドを利用"],
[32,"REQUEST_TO_SPEAK","発言をリクエスト",2,"ステージで発言を申し込む"],
[33,"MANAGE_EVENTS","イベントを管理",0,"他人が作った予定を編集・削除",1],
[34,"MANAGE_THREADS","スレッドを管理",1,"スレッドの削除・非公開スレッド管理",1],
[35,"CREATE_PUBLIC_THREADS","公開スレッドを作成",1,"公開スレッドを開始"],
[36,"CREATE_PRIVATE_THREADS","非公開スレッドを作成",1,"非公開スレッドを開始"],
[37,"USE_EXTERNAL_STICKERS","外部スタンプを使用",1,"別サーバーのスタンプを使用"],
[38,"SEND_MESSAGES_IN_THREADS","スレッドで送信",1,"スレッドに投稿"],
[39,"USE_EMBEDDED_ACTIVITIES","アクティビティを使用",4,"埋め込みアプリを利用"],
[40,"MODERATE_MEMBERS","タイムアウト",3,"一定時間利用を制限",1],
[41,"VIEW_CREATOR_MONETIZATION_ANALYTICS","収益分析を表示",0,"ロール購読の分析情報を閲覧",1],
[42,"USE_SOUNDBOARD","サウンドボードを使用",2,"効果音を再生"],
[43,"CREATE_GUILD_EXPRESSIONS","絵文字等を作成",0,"自分の絵文字等を作成・編集"],
[44,"CREATE_EVENTS","イベントを作成",0,"自分の予定を作成・編集"],
[45,"USE_EXTERNAL_SOUNDS","外部サウンドを使用",2,"別サーバーの効果音を再生"],
[46,"SEND_VOICE_MESSAGES","ボイスメッセージ送信",1,"録音した音声を投稿"],
[48,"SET_VOICE_CHANNEL_STATUS","音声チャンネル状態を設定",2,"音声チャンネルの状態を変更"],
[49,"SEND_POLLS","投票を送信",1,"アンケートを投稿"],
[50,"USE_EXTERNAL_APPS","外部アプリを使用",4,"ユーザー導入アプリから公開応答"],
[51,"PIN_MESSAGES","メッセージを固定",1,"投稿のピン留め・解除",1],
[52,"BYPASS_SLOWMODE","低速モードを回避",1,"投稿間隔の制限を回避",1],
];
export const permissions=Object.freeze(raw.map(([bit,key,name,group,desc,risk])=>Object.freeze({bit,key,name,group:groups[group],desc,risk:!!risk,value:1n<<BigInt(bit)})));
export const categories=Object.freeze(groups);
export const knownMask=permissions.reduce((m,p)=>m|p.value,0n);
export const presets=Object.freeze({empty:[],message:[10,11,14,16],moderation:[10,11,16,13,40],voice:[10,20,21],thread:[10,16,38]});
export function parseBits(raw){if(typeof raw!=="string")throw Error("文字列で入力してください");const v=raw.trim();if(!/^(?:[0-9]{1,78}|0[xX][0-9a-fA-F]{1,64})$/.test(v))throw Error("0以上の整数（10進数または0xで始まる16進数）を入力してください");const n=BigInt(v);if(n<0n||n>=(1n<<256n))throw Error("256ビットを超えています");return n}
export function decode(n){if(typeof n!=="bigint"||n<0n)throw Error("権限値が不正です");return{selected:permissions.filter(p=>(n&p.value)!==0n),unknown:n&~knownMask}}
export function encode(bits){let n=0n;for(const b of bits){const p=permissions.find(x=>x.bit===b);if(!p)throw Error("未対応の権限です");n|=p.value}return n}
export function toggle(n,bit,checked){const p=permissions.find(x=>x.bit===bit);if(!p)throw Error("未対応の権限です");return checked?n|p.value:n&~p.value}
export function invite(id,n,commands=true){if(typeof id!=="string"||!/^[1-9][0-9]{16,19}$/.test(id)||BigInt(id)>=(1n<<64n))throw Error("アプリケーションID（17〜20桁の数字）を入力してください");if(typeof n!=="bigint"||n<0n)throw Error("権限値が不正です");const url=new URL("https://discord.com/oauth2/authorize");url.searchParams.set("client_id",id);url.searchParams.set("scope",commands?"bot applications.commands":"bot");url.searchParams.set("permissions",String(n));url.searchParams.set("integration_type","0");return url.href}
