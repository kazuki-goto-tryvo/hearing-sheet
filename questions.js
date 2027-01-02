// 質問の内容はすべてこのファイルで変えられます。
// type: text / email / tel / url / area（複数行）/ radio（1つ）/ check（複数。max で上限）/ pairs（左右の2択）/ style（絵つきの1択）
// 公開リポジトリなので、お客様の名前や打ち合わせの内容はここに書かないこと。社名は URL の ?name= で渡す。
const SHEET = {
  title: 'ホームページ制作前ヒアリングシート',
  // 冒頭の説明。h=見出し / fig=図 / p=本文（**太字**）/ steps=絵つきの流れ（絵は figures.js）
  lead: [
    { h: 'このシートから、デザインを2案作ります', fig: 'reason', p: ['具体的に書くほど、ご希望に近づきます。'] },
    { h: '最初が、いちばん大事です', fig: 'first', p: ['**デザイン制作に入った後の、大幅な変更は出来かねます。**'] },
    { h: '制作の流れ', steps: [
      { fig: 's1', t: 'シート受領', now: 'いまここ' },
      { fig: 's2', t: 'デザイン2案' },
      { fig: 's3', t: '選択・調整' },
      { fig: 's4', t: '確認' },
      { fig: 's5', t: '実装' },
      { fig: 's6', t: '最終確認' },
    ]},
    { h: 'お送りの方法', steps: [
      { fig: 'w1', t: '記入する' },
      { fig: 'w2', t: 'まとめてコピー' },
      { fig: 'w3', t: '担当者へ' },
    ], p: ['「必須」以外は空欄でも大丈夫です。'] },
  ],
  after: '押しただけでは送信されません。コピーした回答を、担当者とのメールやLINEなどに貼り付けてお送りください。直したいときは、上に戻って選び直し、もう一度「回答をまとめる」を押してください。',
  parts: [
    { title: '今回のホームページについて', questions: [
      { q: '会社名・お名前を教えてください', fields: [
        { id: 'company', label: '会社名・屋号', type: 'text', required: true, auto: 'organization' },
        { id: 'person', label: 'ご担当者名', type: 'text', auto: 'name' },
        { id: 'current', label: '今のホームページのURL（あれば）', type: 'url', ph: '例：https://example.com' },
      ]},
      { q: 'どんなホームページにしたいですか', hint: '決まっているところだけで大丈夫です。', fields: [
        { id: 'purpose', label: 'ホームページの役割（いくつでも）', type: 'check', options: ['問い合わせ・予約を増やす', '会社の信頼感を高める', '商品・サービスを詳しく伝える', '採用につなげる', '商品を販売する', '名刺やご紹介の後に見てもらう'] },
        { id: 'target', label: 'いちばん来てほしい方', type: 'area', ph: '例：市内に住む30〜40代の子育て世代' },
        { id: 'contents', label: '載せたい内容（いくつでも）', type: 'check', options: ['サービス・商品の紹介', '料金', '実績・事例', 'お客様の声', 'スタッフ・代表の紹介', 'よくある質問', 'お知らせ・ブログ', '採用情報', '会社概要・アクセス'] },
        { id: 'contentsNote', label: 'ほかに載せたいもの', type: 'area' },
        { id: 'lang', label: '言語', type: 'check', options: ['日本語', '英語', '中国語（簡体字）', '中国語（繁体字）', '韓国語', 'その他'] },
        { id: 'due', label: '公開したい時期', type: 'text', ph: '例：来年の春ごろ' },
      ]},
      { q: '御社の強みを3つ教えてください', hint: '短い言葉で大丈夫です。', fields: [
        { id: 'str1', label: '強み1', type: 'area', ph: '例：相談から納品まで、同じ担当者が対応する' },
        { id: 'str2', label: '強み2', type: 'area' },
        { id: 'str3', label: '強み3', type: 'area' },
        { id: 'voice', label: 'お客様からよく言われること・選ばれた理由', type: 'area', ph: '例：「説明が分かりやすい」と言われる' },
      ]},
    ]},
    { title: 'デザイン', questions: [
      { q: 'デザインイメージは、どれが近いですか', hint: '絵は雰囲気の目安です。迷ったら、いちばん近いものを選んでください。', fields: [
        { id: 'style', label: 'デザインイメージ', hideLabel: true, type: 'style', required: true, options: [
          { v: 'A 信頼・人', sub: '明るい青と人の写真。親しみやすく、きちんとした印象', art: 'trust' },
          { v: 'B スタイリッシュ', sub: '濃い色と大きな英字。洗練された、先進的な印象', art: 'cool' },
          { v: 'C やわらかい', sub: '淡い色と丸い形。やさしく、相談しやすい印象', art: 'soft' },
          { v: 'D 上質・落ち着き', sub: '広い余白と明朝体。静かで、高級感のある印象', art: 'calm' },
          { v: 'いくつかの間', sub: '下の欄に「AとCの間」のようにお書きください' },
          { v: 'どれも違う', sub: '下の欄でイメージを教えてください' },
        ]},
        { id: 'styleNote', label: 'イメージの補足', type: 'area', ph: '例：AとCの間。写真は多めがよい' },
        { id: 'like', label: '好きなサイト（URLと、どこが好きか）', type: 'area' },
        { id: 'color', label: '使いたい色・会社の色', type: 'text', ph: '例：ロゴと同じ緑' },
      ]},
      { q: '細かい好みを、左右から選んでください', fields: [
        { id: 'taste', label: '細かい好み', hideLabel: true, type: 'pairs', mid: 'どちらでも', pairs: [
          ['写真', '写真中心', 'イラスト・図形中心'],
          ['余白', '余白たっぷり・すっきり', '情報しっかり・にぎやか'],
          ['形', 'やわらかい（丸み）', 'シャープ（直線）'],
          ['文字', '文字は控えめ', '大きな文字で印象的に'],
          ['英字', '日本語中心', '英字も大きく使う'],
          ['動き', '動きは控えめ', '動きをしっかり'],
        ]},
      ]},
      { q: '雰囲気に近い言葉を、3つまで選んでください', fields: [
        { id: 'words', label: '雰囲気の言葉', hideLabel: true, type: 'check', max: 3, options: ['洗練された', '知的', '信頼感', 'やわらかい', '華やか', 'グローバル', 'ナチュラル', '力強い', '親しみやすい', '高級感', 'シンプル', '先進的'] },
      ]},
    ]},
    { title: 'お問い合わせの受け先', questions: [
      { q: 'ホームページからのお問い合わせの受け先を教えてください', hint: 'ホームページに載せる連絡先と、フォームの送り先です。', fields: [
        { id: 'cta', label: 'ボタンにするもの（いくつでも）', type: 'check', options: ['お問い合わせフォーム', '予約', '資料請求', '公式LINE', '電話'] },
        { id: 'mail', label: 'フォームの内容を受け取るメールアドレス', type: 'email', ph: '例：info@example.com', auto: 'email' },
        { id: 'line', label: '公式LINEのURL', type: 'text' },
        { id: 'sns', label: '載せるSNS（URLかアカウント名）', type: 'area', ph: '例：Instagram @example' },
        { id: 'tel', label: '載せる電話番号', type: 'tel', auto: 'tel' },
      ]},
    ]},
    { title: 'そのほか', questions: [
      { q: 'ほかにもご要望があれば教えてください', fields: [
        { id: 'ng', label: '避けたい雰囲気や色', type: 'area', ph: '例：かわいすぎるのは避けたい' },
        { id: 'free', label: 'そのほか、ご自由に', type: 'area' },
      ]},
    ]},
  ],
};
