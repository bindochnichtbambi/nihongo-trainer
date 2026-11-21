// Grammatik A1 – eigene, kurze Erklärungen passend zu Marugoto A1 (Lektion = ungefähre Kurs-Lektion)
// ex: Beispiele [kana mit Leerzeichen, Kanji-Schreibweise, deutsch]
// quiz: Lückensätze – q mit ＿ als Lücke, o = Antworten (die erste ist richtig), de = Übersetzung
window.GRAMMAR = [
  {
    id: "desu", l: 3, title: "A は B です", sub: "„A ist B“ – und die Verneinung",
    expl: `<p><b>は</b> (gesprochen <b>wa</b>) markiert das Thema: „Was dich betrifft …“. <b>です</b> am Ende macht den Satz höflich und heisst „ist / bin / sind“.</p>
      <p>Verneinung: <b>じゃないです</b> (so im Kurs) oder etwas förmlicher <b>じゃ ありません</b>. Frage: einfach <b>か</b> ans Ende setzen. Fragewort „was“ vor です: <b>なん</b> – おしごとは なんですか.</p>`,
    ex: [["わたしは マリアです。", "私はマリアです。", "Ich bin Maria."],
      ["たなかさんは がくせいじゃないです。", "田中さんは学生じゃないです。", "Herr Tanaka ist kein Student."],
      ["スイスじんですか。", "スイス人ですか。", "Bist du Schweizer/in?"]],
    quiz: [{ q: "わたし＿ ゆきです。", o: ["は", "を", "に"], de: "Ich bin Yuki." },
      { q: "これは ペンです＿。", o: ["か", "の", "を"], de: "Ist das ein Stift?" },
      { q: "あには せんせい＿ないです。", o: ["じゃ", "が", "で"], de: "Mein Bruder ist kein Lehrer." },
      { q: "やまださんは にほんじん＿。", o: ["です", "ます", "でした"], de: "Frau Yamada ist Japanerin." }],
  },
  {
    id: "mo-dekimasu", l: 3, title: "わたしも・〜が できます", sub: "Ich auch – und welche Sprachen kannst du?",
    expl: `<p><b>も</b> heisst „auch“ und ersetzt は oder が: <b>わたしも エンジニアです</b> (Ich bin auch Ingenieur/in). Kurz: <b>わたしもです</b> (Ich auch).</p>
      <p>Können: <b>Sprache が できます</b>. Nicht können: <b>Sprache は できません</b>. Frage: <b>なにごが できますか</b>. Abstufen: <b>すこし できます</b> (ein bisschen). Antwort, wenn man gerade lernt: <b>べんきょうちゅうです</b>.</p>`,
    ex: [["えいごが できます。", "英語ができます。", "Ich kann Englisch."],
      ["フランスごは できません。", "フランス語はできません。", "Französisch kann ich nicht."],
      ["わたしも がくせいです。", "私も学生です。", "Ich bin auch Student/in."]],
    quiz: [{ q: "にほんご＿ できますか。", o: ["が", "を", "の"], de: "Kannst du Japanisch?" },
      { q: "ちゅうごくご＿ できません。", o: ["は", "が", "を"], de: "Chinesisch kann ich nicht." },
      { q: "わたし＿ かいしゃいんです。", o: ["も", "の", "を"], de: "Ich bin auch Angestellte/r." },
      { q: "はい、＿ できます。", o: ["すこし", "ぜんぜん", "あまり"], de: "Ja, ein bisschen." }],
  },
  {
    id: "sunde-imasu", l: 4, title: "〜と 〜・〜に すんで います", sub: "Familie vorstellen: wer, wie alt, wo?",
    expl: `<p>Personen aufzählen mit <b>と</b> (und): <b>ちちと ははと わたしです</b>. Wie viele? <b>かぞくは なんにんですか</b> → さんにんです (ひとり, ふたり, さんにん, よにん …).</p>
      <p>Wohnort: <b>Ort に すんで います</b>. Frage: <b>どこに すんで いますか</b>. Alter: <b>なんさいですか</b> (höflich: <b>おいくつですか</b>). Auf ein Foto zeigen: <b>この ひとは だれですか</b>.</p>`,
    ex: [["わたしの かぞくは よにんです。", "私の家族は4人です。", "Wir sind vier in meiner Familie."],
      ["ちちと ははと あにと わたしです。", "父と母と兄と私です。", "Mein Vater, meine Mutter, mein Bruder und ich."],
      ["わたしたちは おおさかに すんで います。", "私たちは大阪に住んでいます。", "Wir wohnen in Osaka."]],
    quiz: [{ q: "ちち＿ はは＿ わたしです。", o: ["と", "の", "も"], de: "Mein Vater, meine Mutter und ich." },
      { q: "とうきょう＿ すんで います。", o: ["に", "を", "が"], de: "Ich wohne in Tokio." },
      { q: "かぞくは ＿ですか。", o: ["なんにん", "なんさい", "なんじ"], de: "Wie viele seid ihr in der Familie?" },
      { q: "この ひとは ＿ですか。", o: ["だれ", "どこ", "なに"], de: "Wer ist diese Person?" }],
  },
  {
    id: "kosoado", l: 8, title: "これ・それ・あれ・どれ", sub: "Das hier, das da, das dort – und welches?",
    expl: `<p>Japanisch unterscheidet drei Entfernungen: <b>こ-</b> = bei mir, <b>そ-</b> = bei dir, <b>あ-</b> = weit weg von uns beiden. <b>ど-</b> ist das Fragewort.</p>
      <p><b>これ / それ / あれ / どれ</b> = dieses Ding … · <b>ここ / そこ / あそこ / どこ</b> = Ort · <b>この / その / あの / どの</b> + Nomen (この ほん = dieses Buch).</p>
      <p>Im Kurs kommt das nach und nach: この ひと (L4), あの みせ (L6), これ・ここ (L8), この・その・あの und どれ beim Einkaufen (L16).</p>`,
    ex: [["これは なんですか。", "これは何ですか。", "Was ist das (hier)?"],
      ["トイレは あそこです。", "", "Die Toilette ist dort drüben."],
      ["その かばんは いくらですか。", "", "Wie viel kostet die Tasche (bei dir)?"]],
    quiz: [{ q: "＿は なんですか。（Ding bei dir）", o: ["それ", "ここ", "この"], de: "Was ist das (da bei dir)?" },
      { q: "えきは ＿ですか。", o: ["どこ", "どれ", "だれ"], de: "Wo ist der Bahnhof?" },
      { q: "＿ ほんは わたしのです。", o: ["この", "これ", "ここ"], de: "Dieses Buch gehört mir." },
      { q: "＿が いいですか。", o: ["どれ", "どこ", "どの"], de: "Welches ist gut? / Welches möchtest du?" }],
  },
  {
    id: "no", l: 4, title: "A の B", sub: "Besitz und Zugehörigkeit",
    expl: `<p><b>の</b> verbindet zwei Nomen: A の B = „B von A“. Das kann Besitz sein (わたしの ほん = mein Buch), Herkunft (にほんの くるま = ein Auto aus Japan) oder eine Beschreibung (にほんごの せんせい = Japanischlehrer/in).</p>
      <p>Wenn klar ist, worum es geht, fällt B weg: これは わたしのです = Das ist meins.</p>`,
    ex: [["わたしの なまえは ゆきです。", "私の名前はゆきです。", "Mein Name ist Yuki."],
      ["ははの しゅみは りょうりです。", "母の趣味は料理です。", "Das Hobby meiner Mutter ist Kochen."],
      ["これは だれの かさですか。", "これは誰の傘ですか。", "Wessen Schirm ist das?"]],
    quiz: [{ q: "わたし＿ かぞくは よにんです。", o: ["の", "は", "に"], de: "Meine Familie hat vier Personen." },
      { q: "にほんご＿ せんせい", o: ["の", "が", "を"], de: "Japanischlehrer/in" },
      { q: "これは ＿の ペンですか。", o: ["だれ", "どこ", "なに"], de: "Wessen Stift ist das?" },
      { q: "その かばんは あね＿です。", o: ["の", "に", "と"], de: "Die Tasche gehört meiner älteren Schwester." }],
  },
  {
    id: "ga-suki", l: 5, title: "〜が すきです・すきじゃないです", sub: "Mögen und nicht mögen",
    expl: `<p>Was man mag, steht mit <b>が</b>: にくが すきです. Was man nicht mag, steht meist mit <b>は</b>: さかなは すきじゃないです. Frage: <b>なにが すきですか</b>. Auch so funktionieren <b>きらい</b> (nicht mögen) und <b>わかります</b> (verstehen).</p>
      <p>Mehrere Dinge mit <b>と</b>: にくと やさいが すきです. „Auch“ mit <b>も</b>: さかなも すきです (も ersetzt が). Am liebsten: <b>〜が いちばん すきです</b>. Lieblings-: <b>すきな りょうりは カレーです</b>.</p>`,
    ex: [["ねこが すきです。", "猫が好きです。", "Ich mag Katzen."],
      ["えいごが すこし わかります。", "英語が少し分かります。", "Ich verstehe ein bisschen Englisch."],
      ["にくは あまり すきじゃ ありません。", "肉はあまり好きじゃありません。", "Fleisch mag ich nicht so sehr."]],
    quiz: [{ q: "すし＿ すきです。", o: ["が", "を", "で"], de: "Ich mag Sushi." },
      { q: "にほんごが ＿ わかります。", o: ["すこし", "あまり", "ぜんぜん"], de: "Ich verstehe ein bisschen Japanisch." },
      { q: "ドイツごは ＿ わかりません。", o: ["ぜんぜん", "とても", "すこし"], de: "Deutsch verstehe ich gar nicht." },
      { q: "なに＿ すきですか。", o: ["が", "に", "の"], de: "Was magst du?" }],
  },
  {
    id: "o-masu", l: 5, title: "〜を 〜ます", sub: "Verben in der höflichen Form",
    expl: `<p><b>を</b> (gesprochen <b>o</b>) markiert das Objekt: Was esse ich? → すしを たべます.</p>
      <p>Die Höflichkeitsform hat vier Endungen: <b>〜ます</b> (Gegenwart/Zukunft), <b>〜ません</b> (nicht), <b>〜ました</b> (Vergangenheit), <b>〜ませんでした</b> (nicht getan). Das Verb steht immer am Satzende.</p>
      <p>Wie oft? <b>いつも</b> (immer) · <b>よく</b> (oft) mit 〜ます, <b>あまり</b> (nicht oft) mit 〜ません. Bei Verneinung wird を oft zu <b>は</b>: たまごは あまり たべません.</p>`,
    ex: [["あさ コーヒーを のみます。", "朝コーヒーを飲みます。", "Morgens trinke ich Kaffee."],
      ["きのう えいがを みました。", "昨日映画を見ました。", "Gestern habe ich einen Film gesehen."],
      ["さかなは たべません。", "魚は食べません。", "Fisch esse ich nicht."]],
    quiz: [{ q: "パン＿ たべます。", o: ["を", "が", "に"], de: "Ich esse Brot." },
      { q: "きのう テレビを みま＿。", o: ["した", "せん", "す"], de: "Gestern habe ich ferngesehen." },
      { q: "おさけは のみま＿。", o: ["せん", "した", "しょう"], de: "Alkohol trinke ich nicht." },
      { q: "しゅくだいを しませんで＿。", o: ["した", "す", "せん"], de: "Ich habe die Hausaufgaben nicht gemacht." }],
  },
  {
    id: "doko-de", l: 6, title: "Ort で 〜を たべます・〜を ください", sub: "Wo isst du? Bestellen im Restaurant",
    expl: `<p>Der Ort, an dem man etwas tut, bekommt <b>で</b>: <b>コーヒーショップで ひるごはんを たべます</b>. Frage: <b>どこで たべますか</b>.</p>
      <p>Bestellen: <b>Sache を Anzahl ください</b> oder ohne を: <b>ハンバーガー ひとつ ください</b>. Zählen von Dingen: ひとつ, ふたつ, みっつ … Mehrere Sachen mit <b>と</b>: ハンバーガー ふたつと コーヒー ひとつ. Vorschlag: <b>〜で たべましょう</b> (Lass uns … essen).</p>`,
    ex: [["きょうは どこで たべますか。", "今日はどこで食べますか。", "Wo essen wir heute?"],
      ["あの みせで たべましょう。", "あの店で食べましょう。", "Lass uns in dem Restaurant dort essen."],
      ["ハンバーガー ふたつと コーヒー ひとつ ください。", "", "Zwei Hamburger und einen Kaffee, bitte."]],
    quiz: [{ q: "どこ＿ ひるごはんを たべますか。", o: ["で", "に", "を"], de: "Wo isst du zu Mittag?" },
      { q: "ラーメンや＿ たべます。", o: ["で", "を", "が"], de: "Ich esse im Ramen-Restaurant." },
      { q: "サンドイッチ＿ たべます。", o: ["を", "で", "に"], de: "Ich esse ein Sandwich." },
      { q: "コーヒーを ＿ ください。", o: ["ふたつ", "ふたり", "にじ"], de: "Zwei Kaffee, bitte." }],
  },
  {
    id: "teinei", l: 6, title: "お〜・ご〜・どちら", sub: "Höfliche Wörter – schöner sprechen",
    expl: `<p>Vor viele Nomen setzt man <b>お</b> (meist bei japanischen Wörtern) oder <b>ご</b> (meist bei Wörtern aus dem Chinesischen). Das Wort klingt dann höflich und freundlich: <b>はし → おはし</b> (Stäbchen), <b>みず → おみず</b> (Wasser), <b>かぞく → ごかぞく</b> (Ihre Familie).</p>
      <p>Geht es um die <b>andere Person</b>, gehört お / ご dazu: <b>おなまえは？</b> (Ihr Name?), <b>おしごとは？</b> (Ihr Beruf?), <b>おくには？</b> (Ihr Land?). Für sich selbst sagt man es <b>nicht</b>: わたしの なまえは … Ausnahmen sind Wörter, die alle immer mit お / ご sagen: <b>おちゃ, おかね, ごはん</b>.</p>
      <p>Manche Wörter haben eine eigene höfliche Form:</p>
      <table class="gram-table"><tr><th>normal</th><th>höflich</th><th></th></tr>
        <tr><td>どこ</td><td><b>どちら</b></td><td>wo / woher</td></tr>
        <tr><td>だれ</td><td><b>どなた</b></td><td>wer</td></tr>
        <tr><td>ここ・そこ・あそこ</td><td><b>こちら・そちら・あちら</b></td><td>hier · da · dort</td></tr>
        <tr><td>なんさい</td><td><b>おいくつ</b></td><td>wie alt</td></tr>
        <tr><td>ひと</td><td><b>かた</b></td><td>Person</td></tr>
        <tr><td>いいですか</td><td><b>よろしいですか</b></td><td>ist es recht?</td></tr></table>`,
    ex: [["おなまえは なんですか。", "お名前は何ですか。", "Wie heissen Sie?"],
      ["おくには どちらですか。", "お国はどちらですか。", "Woher kommen Sie?"],
      ["すみません、おはしを ください。", "すみません、お箸をください。", "Entschuldigung, Stäbchen bitte."],
      ["あの かたは どなたですか。", "あの方はどなたですか。", "Wer ist die Person dort?"]],
    quiz: [{ q: "＿なまえは なんですか。", o: ["お", "ご", "の"], de: "Wie ist Ihr Name?" },
      { q: "＿かぞくは なんにんですか。", o: ["ご", "お", "と"], de: "Wie viele Personen hat Ihre Familie?" },
      { q: "トイレは ＿ですか。（höflich）", o: ["どちら", "どれ", "だれ"], de: "Wo ist die Toilette?" },
      { q: "あの かたは ＿ですか。（höflich）", o: ["どなた", "どこ", "なに"], de: "Wer ist die Person dort?" },
      { q: "しつれいですが、＿ですか。（Alter）", o: ["おいくつ", "いくら", "なんじ"], de: "Entschuldigung, wie alt sind Sie?" },
      { q: "すみません、＿を ください。", o: ["おはし", "ごはし", "はしお"], de: "Entschuldigung, Stäbchen bitte." }],
  },
  {
    id: "aru-iru", l: 7, title: "あります・います", sub: "Es gibt … / … ist da",
    expl: `<p>Für Dinge und Pflanzen: <b>あります</b>. Für Menschen und Tiere (alles, was sich selbst bewegt): <b>います</b>.</p>
      <p>Ort + <b>に</b> + Ding + <b>が</b> あります: へやに ベッドが あります = Im Zimmer gibt es ein Bett. Gibt es nicht: テレビ<b>は</b> ありません. Wie viele? <b>いくつ ありますか</b> → ふたつ あります (Zahl ohne Partikel vor dem Verb).</p>
      <p>Wohnen: <b>Ort に すんで います</b>. Mit wem: <b>かぞくと</b> / <b>ひとりで</b> (allein) すんで います.</p>`,
    ex: [["へやに テレビが あります。", "部屋にテレビがあります。", "Im Zimmer gibt es einen Fernseher."],
      ["こうえんに こどもが います。", "公園に子供がいます。", "Im Park sind Kinder."],
      ["ねこは ソファの うえに います。", "猫はソファの上にいます。", "Die Katze ist auf dem Sofa."]],
    quiz: [{ q: "にわに いぬが ＿。", o: ["います", "あります", "です"], de: "Im Garten ist ein Hund." },
      { q: "つくえの うえに ほんが ＿。", o: ["あります", "います", "します"], de: "Auf dem Tisch liegt ein Buch." },
      { q: "だいどころ＿ れいぞうこが あります。", o: ["に", "で", "を"], de: "In der Küche gibt es einen Kühlschrank." },
      { q: "あにが ふたり ＿。", o: ["います", "あります", "です"], de: "Ich habe zwei ältere Brüder." }],
  },
  {
    id: "adj", l: 7, title: "い-Adjektive und な-Adjektive", sub: "Dinge beschreiben",
    expl: `<p><b>い-Adjektive</b> enden auf い: おおきい いえ (grosses Haus). Verneinung: い → <b>くない</b>です (おおきくないです, やすくないです). Achtung: いい → よくないです.</p>
      <p><b>な-Adjektive</b> bekommen vor einem Nomen ein <b>な</b>: しずかな へや (ruhiges Zimmer). Verneinung: しずか<b>じゃ ありません</b>. Bekannte な-Adjektive: きれい, しずか, げんき, ゆうめい, べんり, すき.</p>`,
    ex: [["あたらしい アパートです。", "新しいアパートです。", "Es ist eine neue Wohnung."],
      ["きれいな へやですね。", "きれいな部屋ですね。", "Was für ein schönes Zimmer!"],
      ["この カレーは からくないです。", "このカレーは辛くないです。", "Dieses Curry ist nicht scharf."]],
    quiz: [{ q: "しずか＿ まちです。", o: ["な", "い", "の"], de: "Es ist eine ruhige Stadt." },
      { q: "へやは ひろ＿ないです。", o: ["く", "い", "な"], de: "Das Zimmer ist nicht gross (weit)." },
      { q: "てんきが ＿ないです。", o: ["よく", "いく", "いい"], de: "Das Wetter ist nicht gut." },
      { q: "ここは べんり＿ ありません。", o: ["じゃ", "く", "な"], de: "Hier ist es nicht praktisch." }],
  },
  {
    id: "ue-shita", l: 8, title: "〜の うえ・した・なか・よこ", sub: "Wo ist das? Dinge im Zimmer",
    expl: `<p>Frage: <b>Ding は どこですか</b>. Antwort: <b>Ort の Lage です</b>: たなの うえです (auf dem Regal). Lagewörter: <b>うえ</b> (auf, oben) · <b>した</b> (unter) · <b>なか</b> (in) · <b>よこ</b> (neben).</p>
      <p>Wohin soll es? <b>はこの なかに おねがいします</b> (In die Schachtel, bitte). Weitere Lagewörter wie まえ, となり, ちかく kommen in Lektion 14.</p>`,
    ex: [["カップは どこですか。", "", "Wo ist die Tasse?"],
      ["たなの うえです。とけいの よこです。", "棚の上です。時計の横です。", "Auf dem Regal. Neben der Uhr."],
      ["にんぎょうは はこの なかに おねがいします。", "人形は箱の中にお願いします。", "Die Puppe bitte in die Schachtel."]],
    quiz: [{ q: "ほんは テーブル＿ うえです。", o: ["の", "に", "が"], de: "Das Buch ist auf dem Tisch." },
      { q: "いぬは ベッドの ＿です。", o: ["した", "なか", "うえ"], de: "Der Hund ist unter dem Bett. (unter)" },
      { q: "とけいは ＿ですか。", o: ["どこ", "なに", "だれ"], de: "Wo ist die Uhr?" },
      { q: "はこの なか＿ おねがいします。", o: ["に", "で", "を"], de: "In die Schachtel, bitte." }],
  },
  {
    id: "time-ni", l: 9, title: "Zeit + に", sub: "Wann passiert etwas?",
    expl: `<p>Nach einer genauen Zeitangabe steht <b>に</b>: ろくじ<b>に</b> おきます (um 6 Uhr), どようび<b>に</b> (am Samstag), さんがつ<b>に</b> (im März).</p>
      <p>Bei relativen Zeitwörtern steht <b>kein</b> に: きょう, あした, きのう, まいにち, まいあさ, らいしゅう … Ungefähre Zeit: <b>〜ごろ</b> (しちじごろ = gegen 7 Uhr, meist ohne に). Von … bis: <b>〜から 〜まで</b>.</p>`,
    ex: [["まいあさ しちじに おきます。", "毎朝7時に起きます。", "Ich stehe jeden Morgen um 7 Uhr auf."],
      ["にちようびに テニスを します。", "日曜日にテニスをします。", "Am Sonntag spiele ich Tennis."],
      ["くじから ごじまで はたらきます。", "9時から5時まで働きます。", "Ich arbeite von 9 bis 17 Uhr."]],
    quiz: [{ q: "じゅうにじ＿ ひるごはんを たべます。", o: ["に", "で", "を"], de: "Um 12 Uhr esse ich zu Mittag." },
      { q: "あした＿ がっこうに いきます。", o: ["（nichts）", "に", "で"], de: "Morgen gehe ich zur Schule." },
      { q: "くじ＿ ごじまで", o: ["から", "まで", "に"], de: "von 9 bis 5 Uhr" },
      { q: "どようび＿ なにを しますか。", o: ["に", "を", "が"], de: "Was machst du am Samstag?" }],
  },
  {
    id: "ni-de-he", l: 10, title: "に・へ・で bei Orten", sub: "Wohin? Wo? Womit?",
    expl: `<p><b>に / へ</b> (へ gesprochen <b>e</b>) = Ziel/Richtung bei いきます, きます, かえります: がっこうに いきます.</p>
      <p><b>で</b> = Ort, an dem etwas <i>getan</i> wird: としょかんで べんきょうします. Ausserdem <b>で</b> = Mittel: でんしゃで, はしで (mit Stäbchen). <b>と</b> = zusammen mit: ともだちと.</p>`,
    ex: [["でんしゃで かいしゃに いきます。", "電車で会社に行きます。", "Ich fahre mit dem Zug zur Firma."],
      ["レストランで ばんごはんを たべました。", "レストランで晩ご飯を食べました。", "Ich habe im Restaurant zu Abend gegessen."],
      ["ともだちと にほんへ いきます。", "友達と日本へ行きます。", "Ich reise mit Freunden nach Japan."]],
    quiz: [{ q: "こうえん＿ さんぽします。", o: ["で", "に", "を"], de: "Ich spaziere im Park." },
      { q: "らいねん にほん＿ いきます。", o: ["に", "で", "を"], de: "Nächstes Jahr fahre ich nach Japan." },
      { q: "バス＿ がっこうに いきます。", o: ["で", "に", "と"], de: "Ich fahre mit dem Bus zur Schule." },
      { q: "かぞく＿ りょこうします。", o: ["と", "で", "が"], de: "Ich reise mit meiner Familie." }],
  },
  {
    id: "itsu-ga-ii", l: 10, title: "いつが いいですか・〜じかん", sub: "Einen Termin finden – und wie lange?",
    expl: `<p>Termin fragen: <b>いつが いいですか</b> (Wann passt es?) · <b>なんじが いいですか</b>. Antworten: <b>Tag が いいです</b> (… passt mir). Nicht möglich: <b>Tag は だめです</b> oder höflicher <b>Tag は ちょっと…</b>. Vorschlag: <b>Tag は どうですか</b> (Wie wäre …?). Alles geht: <b>いつでも いいです</b>.</p>
      <p>Dauer: Zahl + <b>じかん</b> = Stunden (にじかん = zwei Stunden), Frage <b>なんじかん</b>. Dauer bekommt <b>kein</b> に. Mit <b>ぐらい</b> = etwa: いちじかんぐらい.</p>`,
    ex: [["しょくじは いつが いいですか。", "食事はいつがいいですか。", "Wann passt es dir zum Essen?"],
      ["きんようびが いいです。もくようびは だめです。", "金曜日がいいです。木曜日はだめです。", "Freitag passt mir. Donnerstag geht nicht."],
      ["まいにち はちじかん しごとを します。", "毎日8時間仕事をします。", "Ich arbeite jeden Tag acht Stunden."]],
    quiz: [{ q: "どようび＿ いいです。", o: ["が", "は", "に"], de: "Samstag passt mir." },
      { q: "にちようび＿ だめです。", o: ["は", "が", "を"], de: "Sonntag geht nicht." },
      { q: "すいようびは ＿ですか。", o: ["どう", "いつ", "なに"], de: "Wie wäre es mit Mittwoch?" },
      { q: "まいにち ＿ テレビを みますか。", o: ["なんじかん", "なんじに", "いつに"], de: "Wie viele Stunden schaust du täglich fern?" }],
  },
  {
    id: "dekimasu", l: 11, title: "〜が できます・よく／ときどき", sub: "Was kannst du? Wie oft machst du es?",
    expl: `<p><b>Sache が できます</b> = „ich kann …“ (Sprache, Instrument, Sport): ギターが できます. Verneint mit は: ピアノは できません. Abstufen: すこし できます (ein bisschen).</p>
      <p>Wie oft? Mit positivem Verb: <b>よく</b> (oft) · <b>ときどき</b> (manchmal). Mit verneintem Verb: <b>あまり 〜ません</b> (nicht oft) · <b>ぜんぜん 〜ません</b> (nie).</p>
      <p>Wo? <b>Ort で + Tätigkeit</b>: うちで えいがを みます.</p>`,
    ex: [["えいごと スペインごが できます。", "英語とスペイン語ができます。", "Ich kann Englisch und Spanisch."],
      ["うちで よく ほんを よみます。", "家でよく本を読みます。", "Zu Hause lese ich oft."],
      ["スポーツは ぜんぜん しません。", "", "Sport mache ich nie."]],
    quiz: [{ q: "ピアノ＿ できます。", o: ["が", "を", "で"], de: "Ich kann Klavier spielen." },
      { q: "ときどき えいがを ＿。", o: ["みます", "みません", "みませんか"], de: "Manchmal schaue ich Filme." },
      { q: "マンガは あまり ＿。", o: ["よみません", "よみます", "よみましょう"], de: "Manga lese ich nicht oft." },
      { q: "こうえん＿ さんぽを します。", o: ["で", "に", "を"], de: "Im Park gehe ich spazieren." }],
  },
  {
    id: "mini-iku", l: 12, title: "みに いきます・〜で 〜が あります", sub: "Veranstaltungen: wann, wo, was?",
    expl: `<p>Zweck + gehen: ます-Form ohne ます + <b>に いきます</b>: みます → <b>みに いきます</b> (anschauen gehen), ききに いきます, かいに いきます. Bei Tätigkeiten mit します reicht das Nomen: かいものに いきます.</p>
      <p>Veranstaltungen: <b>Zeit に + Ort で + Anlass が あります</b> = „Am … gibt es in … ein …“. Achtung: hier steht beim Ort <b>で</b> (es findet statt), nicht に.</p>
      <p>Unsicher? <b>たぶん</b> = wahrscheinlich: たぶん いきます.</p>`,
    ex: [["どようびに こうえんで まつりが あります。", "土曜日に公園で祭りがあります。", "Am Samstag gibt es im Park ein Fest."],
      ["すもうを みに いきます。", "相撲を見に行きます。", "Ich gehe Sumo anschauen."],
      ["いっしょに みに いきませんか。", "一緒に見に行きませんか。", "Wollen wir zusammen hingehen?"]],
    quiz: [{ q: "コンサートを きき＿ いきます。", o: ["に", "で", "を"], de: "Ich gehe ins Konzert (zuhören)." },
      { q: "こくさいホール＿ えいがが あります。", o: ["で", "に", "を"], de: "In der internationalen Halle gibt es einen Film." },
      { q: "デパートに ふくを かい＿ いきます。", o: ["に", "て", "で"], de: "Ich gehe ins Warenhaus Kleider kaufen." },
      { q: "はい、＿ いきます。", o: ["たぶん", "ぜんぜん", "あまり"], de: "Ja, ich gehe wahrscheinlich." }],
  },
  {
    id: "masenka", l: 12, title: "〜ませんか・〜ましょう", sub: "Jemanden einladen",
    expl: `<p>Einladen: Verb mit <b>〜ませんか</b> – wörtlich „Wollen wir nicht …?“, das ist sehr höflich: いっしょに えいがを みませんか.</p>
      <p>Zusagen: <b>いいですね。〜ましょう</b> (Gute Idee, lass uns …). Absagen: <b>すみません、ちょっと…</b> – man lässt den Satz offen, das ist höflicher als „nein“.</p>`,
    ex: [["いっしょに ひるごはんを たべませんか。", "一緒に昼ご飯を食べませんか。", "Wollen wir zusammen zu Mittag essen?"],
      ["いいですね。いきましょう。", "いいですね。行きましょう。", "Gute Idee. Lass uns gehen!"],
      ["すみません、どようびは ちょっと…。", "すみません、土曜日はちょっと…。", "Sorry, Samstag ist leider etwas schwierig …"]],
    quiz: [{ q: "いっしょに カラオケに いき＿。", o: ["ませんか", "ました", "ません"], de: "Wollen wir zusammen zum Karaoke gehen?" },
      { q: "いいですね。のみ＿。", o: ["ましょう", "ません", "ませんでした"], de: "Gute Idee, lass uns etwas trinken." },
      { q: "すみません、あしたは ＿…。", o: ["ちょっと", "とても", "いっしょに"], de: "Sorry, morgen geht es leider nicht so …" },
      { q: "しゅうまつ テニスを ＿ませんか。", o: ["し", "み", "き"], de: "Wollen wir am Wochenende Tennis spielen?" }],
  },
  {
    id: "kara-made", l: 13, title: "から・まで・で・のります", sub: "Von wo bis wo, womit – einsteigen und aussteigen",
    expl: `<p><b>A から B まで</b> = „von A bis B“. <b>Verkehrsmittel + で</b> = „mit“: バスで, でんしゃで. Zu Fuss heisst <b>あるいて</b> – ohne で.</p>
      <p><b>Ort で + Verkehrsmittel に のります</b> = „an … steige ich in … ein“. <b>Ort で + Verkehrsmittel を おります</b> = „an … steige ich aus …“. Merke: einsteigen mit <b>に</b> (hinein), aussteigen mit <b>を</b>.</p>
      <p>Fragen: <b>どうやって いきますか</b> = „Wie kommst du hin?“ · <b>なんで いきますか</b> = „Womit fährst du?“</p>`,
    ex: [["うちから かいしゃまで でんしゃで いきます。", "家から会社まで電車で行きます。", "Von zu Hause bis zur Firma fahre ich mit dem Zug."],
      ["えきで ちかてつに のります。", "駅で地下鉄に乗ります。", "Am Bahnhof steige ich in die U-Bahn."],
      ["つぎの えきで バスを おります。", "次の駅でバスを降ります。", "An der nächsten Station steige ich aus dem Bus."]],
    quiz: [{ q: "えき＿ くうこうまで バスで いきます。", o: ["から", "まで", "を"], de: "Vom Bahnhof bis zum Flughafen fahre ich mit dem Bus." },
      { q: "がっこうまで じてんしゃ＿ いきます。", o: ["で", "に", "を"], de: "Ich fahre mit dem Velo zur Schule." },
      { q: "えきで でんしゃ＿ のります。", o: ["に", "を", "で"], de: "Am Bahnhof steige ich in den Zug." },
      { q: "さくらえきで ちかてつ＿ おります。", o: ["を", "に", "から"], de: "An der Station Sakura steige ich aus der U-Bahn." }],
  },
  {
    id: "ga-ii-kara", l: 13, title: "〜が いいです・〜から", sub: "Etwas empfehlen und einen Grund nennen",
    expl: `<p><b>Ziel は + Verkehrsmittel が いいです</b> = „Für … ist … am besten“. Mit <b>よ</b> am Ende klingt es wie ein freundlicher Tipp: こうえんは バスが いいですよ.</p>
      <p>Den Grund hängt man mit <b>から</b> an: <b>〜ですから</b> = „weil es … ist“. Er kann auch als eigener Satz danach kommen: はやいですから。</p>
      <p>Passende Wörter: はやい (schnell) · おそい (langsam) · やすい (billig) · たかい (teuer) · らく (bequem) · べんり (praktisch) · ふべん (unpraktisch) · ちかい (nah) · とおい (weit).</p>`,
    ex: [["くうこうは でんしゃが いいですよ。", "空港は電車がいいですよ。", "Zum Flughafen nimmst du am besten den Zug."],
      ["はやいですから。", "速いですから。", "Weil er schnell ist."],
      ["タクシーは らくですが、たかいです。", "タクシーは楽ですが、高いです。", "Das Taxi ist bequem, aber teuer."]],
    quiz: [{ q: "こうえんは バス＿ いいですよ。", o: ["が", "を", "で"], de: "Zum Park nimmst du am besten den Bus." },
      { q: "やすいです＿。", o: ["から", "まで", "が"], de: "Weil es günstig ist." },
      { q: "でんしゃは ＿です。 えきが ちかいですから。", o: ["べんり", "ふべん", "とおい"], de: "Der Zug ist praktisch. Weil der Bahnhof nah ist." },
      { q: "バスは ＿です。 じかんが かかりますから。", o: ["おそい", "はやい", "ちかい"], de: "Der Bus ist langsam. Weil er lange braucht." }],
  },
  {
    id: "te-kudasai", l: 13, title: "〜て ください", sub: "Höflich bitten",
    expl: `<p><b>て-Form + ください</b> = „Bitte tun Sie …“. Die て-Form bildet man aus der ます-Form, z. B.: たべます → たべて, みます → みて, まがります → まがって, いきます → いって (Ausnahme!), まちます → まって, よみます → よんで, かきます → かいて, します → して.</p>
      <p>Für Dinge reicht <b>Nomen + を + ください</b>: みずを ください.</p>`,
    ex: [["まっすぐ いって ください。", "まっすぐ行ってください。", "Bitte gehen Sie geradeaus."],
      ["ちょっと まって ください。", "ちょっと待ってください。", "Bitte warten Sie einen Moment."],
      ["ゆっくり はなして ください。", "ゆっくり話してください。", "Bitte sprechen Sie langsam."]],
    quiz: [{ q: "みぎに まがっ＿ ください。", o: ["て", "で", "た"], de: "Bitte biegen Sie rechts ab." },
      { q: "ここに なまえを かい＿ ください。", o: ["て", "で", "に"], de: "Bitte schreiben Sie hier Ihren Namen." },
      { q: "この ほんを よん＿ ください。", o: ["で", "て", "に"], de: "Bitte lesen Sie dieses Buch." },
      { q: "みず＿ ください。", o: ["を", "が", "に"], de: "Wasser, bitte." }],
  },
  {
    id: "ichi", l: 14, title: "〜の まえ・となり・ちかく", sub: "Wo ist etwas? Wo ist jemand?",
    expl: `<p>Den Ort genauer angeben: <b>Ort の まえ / うしろ / なか / となり / ちかく に</b>. えきの まえに あります = „ist vor dem Bahnhof“.</p>
      <p>Für Dinge <b>あります</b>, für Menschen <b>います</b>: ぎんこうは えきの となりに あります · わたしは コンビニの まえに います. Verneint: <b>ありません / いません</b>.</p>
      <p>Am Telefon: <b>いま どこに いますか</b> = „Wo bist du gerade?“</p>`,
    ex: [["びょういんは こうえんの ちかくに あります。", "病院は公園の近くにあります。", "Das Spital ist in der Nähe des Parks."],
      ["ともだちは きっさてんの なかに います。", "友達は喫茶店の中にいます。", "Meine Freundin ist im Café."],
      ["ぎんこうは えきの まえには ありません。", "銀行は駅の前にはありません。", "Die Bank ist nicht vor dem Bahnhof."]],
    quiz: [{ q: "ポストは えき＿ まえに あります。", o: ["の", "に", "を"], de: "Der Briefkasten ist vor dem Bahnhof." },
      { q: "ゆきさんは デパートの なかに ＿。", o: ["います", "あります", "です"], de: "Yuki ist im Warenhaus." },
      { q: "コンビニは ぎんこうの ＿に あります。", o: ["となり", "となる", "とおり"], de: "Der Convenience Store ist neben der Bank." },
      { q: "いま どこ＿ いますか。", o: ["に", "で", "を"], de: "Wo bist du gerade?" }],
  },
  {
    id: "machi", l: 14, title: "ゆうめいな おてら・ふるい じんじゃ", sub: "Was gibt es in deiner Stadt?",
    expl: `<p>Ein Adjektiv steht <b>vor</b> dem Nomen. い-Adjektive bleiben, wie sie sind: ふるい じんじゃ (alter Schrein). な-Adjektive bekommen ein <b>な</b>: にぎやかな とおり (belebte Strasse), ゆうめいな おてら.</p>
      <p>Was es in einer Stadt gibt: <b>Ort に + Ding が あります</b>. Was es nicht gibt: <b>Ort に + Ding は ありません</b>. Frage: <b>Ort に なにが ありますか</b>. Und wie ist die Stadt? <b>どんな まちですか</b>.</p>`,
    ex: [["わたしの まちに ふるい おてらが あります。", "私の町に古いお寺があります。", "In meiner Stadt gibt es einen alten Tempel."],
      ["えきの まえに にぎやかな とおりが あります。", "駅の前ににぎやかな通りがあります。", "Vor dem Bahnhof gibt es eine belebte Strasse."],
      ["この まちに びじゅつかんは ありません。", "この町に美術館はありません。", "In dieser Stadt gibt es kein Kunstmuseum."]],
    quiz: [{ q: "ゆうめい＿ じんじゃが あります。", o: ["な", "い", "の"], de: "Es gibt einen berühmten Schrein." },
      { q: "たか＿ ビルが あります。", o: ["い", "な", "の"], de: "Es gibt ein hohes Gebäude." },
      { q: "まちに なに＿ ありますか。", o: ["が", "を", "で"], de: "Was gibt es in der Stadt?" },
      { q: "スイスは ＿ くにですか。", o: ["どんな", "どこ", "なに"], de: "Was für ein Land ist die Schweiz?" }],
  },
  {
    id: "hoshii", l: 15, title: "〜が ほしいです", sub: "Ich hätte gern …",
    expl: `<p><b>Ding が ほしいです</b> = „ich möchte … haben“. ほしい ist ein い-Adjektiv, verneint also <b>ほしくないです</b>.</p>
      <p>Mit einem Adjektiv davor wird es genauer: <b>かわいい ハンカチが ほしいです</b>. Fragen: <b>なにが ほしいですか</b> · <b>どんな 〜が ほしいですか</b>.</p>
      <p>Für Tätigkeiten („ich möchte … tun“) braucht man 〜たいです (Lektion 18).</p>`,
    ex: [["あたらしい さいふが ほしいです。", "新しい財布が欲しいです。", "Ich hätte gern ein neues Portemonnaie."],
      ["どんな おみやげが ほしいですか。", "どんなお土産が欲しいですか。", "Was für ein Mitbringsel möchtest du?"],
      ["くるまは ほしくないです。", "車は欲しくないです。", "Ein Auto möchte ich nicht."]],
    quiz: [{ q: "カメラ＿ ほしいです。", o: ["が", "を", "に"], de: "Ich hätte gern eine Kamera." },
      { q: "なにが ＿ですか。", o: ["ほしい", "すき", "たい"], de: "Was möchtest du haben?" },
      { q: "＿ アクセサリーが ほしいですか。", o: ["どんな", "どこ", "いくら"], de: "Was für Schmuck möchtest du?" },
      { q: "テレビは ほし＿ないです。", o: ["く", "い", "な"], de: "Einen Fernseher möchte ich nicht." }],
  },
  {
    id: "ageru", l: 15, title: "あげます・もらいます", sub: "Schenken und bekommen",
    expl: `<p><b>A は B に Ding を あげます</b> = A gibt/schenkt B etwas. <b>B は A に Ding を もらいます</b> = B bekommt etwas von A.</p>
      <p>Achtung bei <b>に</b>: Bei あげます ist es die Person, die etwas bekommt. Bei もらいます ist es die Person, von der es kommt.</p>
      <p>Vergangenheit wie bei allen Verben: あげ<b>ました</b>, もらい<b>ました</b>, verneint 〜ませんでした. Fragen: <b>だれに あげますか</b> · <b>なにを もらいましたか</b>.</p>`,
    ex: [["わたしは ははに はなを あげました。", "私は母に花をあげました。", "Ich habe meiner Mutter Blumen geschenkt."],
      ["ともだちに えはがきを もらいました。", "友達に絵はがきをもらいました。", "Ich habe von einer Freundin eine Ansichtskarte bekommen."],
      ["だれに おみやげを あげますか。", "誰にお土産をあげますか。", "Wem schenkst du ein Mitbringsel?"]],
    quiz: [{ q: "あねに ハンカチ＿ あげます。", o: ["を", "に", "が"], de: "Ich schenke meiner Schwester ein Taschentuch." },
      { q: "ちちに とけいを ＿ました。（ich habe bekommen）", o: ["もらい", "あげ", "かい"], de: "Ich habe von meinem Vater eine Uhr bekommen." },
      { q: "＿に あげますか。", o: ["だれ", "なに", "どこ"], de: "Wem schenkst du es?" },
      { q: "きのう プレゼントを もらいませんで＿。", o: ["した", "す", "せん"], de: "Gestern habe ich kein Geschenk bekommen." }],
  },
  {
    id: "kaimono", l: 16, title: "この 〜・いくらですか・〜を ください", sub: "Im Laden: Preis fragen und kaufen",
    expl: `<p><b>これ / それ / あれ は いくらですか</b> = Wie viel kostet das? Mit Nomen: <b>この / その / あの + Nomen</b>: この スカーフは いくらですか. Die Verkäuferin fragt vielleicht zurück: <b>どれですか</b> (Welches?).</p>
      <p>Kaufen: <b>Ding を ください</b> oder kurz <b>これ、ください</b>. Andere Farbe: <b>ほかの いろは ありますか</b>. Alles zusammen: <b>ぜんぶで いくらですか</b>.</p>`,
    ex: [["すみません、この ジャケットは いくらですか。", "すみません、このジャケットはいくらですか。", "Entschuldigung, wie viel kostet diese Jacke?"],
      ["あの あおい かさを ください。", "あの青い傘をください。", "Den blauen Schirm dort drüben, bitte."],
      ["ほかの いろは ありますか。", "ほかの色はありますか。", "Gibt es eine andere Farbe?"]],
    quiz: [{ q: "＿ ネクタイは いくらですか。（hier bei mir）", o: ["この", "これ", "ここ"], de: "Wie viel kostet diese Krawatte?" },
      { q: "＿は いくらですか。（dort drüben）", o: ["あれ", "あの", "あそこ"], de: "Wie viel kostet das dort drüben?" },
      { q: "この Tシャツ＿ ください。", o: ["を", "が", "に"], de: "Dieses T-Shirt, bitte." },
      { q: "ほかの ＿は ありますか。", o: ["いろ", "いくら", "どれ"], de: "Gibt es eine andere Farbe?" }],
  },
  {
    id: "temoii", l: 16, title: "〜ても いいですか", sub: "Um Erlaubnis fragen",
    expl: `<p><b>て-Form + も いいですか</b> = „Darf ich …?“: しゃしんを とっても いいですか (Darf ich fotografieren?).</p>
      <p>Antworten: <b>はい、どうぞ</b> (Ja, bitte) oder höflich ablehnen mit <b>すみません、ちょっと…</b>.</p>`,
    ex: [["きても いいですか。", "着てもいいですか。", "Darf ich es anprobieren?"],
      ["ここに すわっても いいですか。", "ここに座ってもいいですか。", "Darf ich mich hier hinsetzen?"],
      ["はい、どうぞ。", "", "Ja, bitte."]],
    quiz: [{ q: "しゃしんを とって＿ いいですか。", o: ["も", "は", "を"], de: "Darf ich ein Foto machen?" },
      { q: "まどを あけても ＿ですか。", o: ["いい", "よく", "ください"], de: "Darf ich das Fenster öffnen?" },
      { q: "はい、＿。", o: ["どうぞ", "どうも", "どうして"], de: "Ja, bitte (gerne)." },
      { q: "トイレを つかっ＿も いいですか。", o: ["て", "で", "た"], de: "Darf ich die Toilette benutzen?" }],
  },
  {
    id: "past-adj", l: 17, title: "Adjektive in der Vergangenheit", sub: "Wie war es?",
    expl: `<p><b>い-Adjektive</b>: い → <b>かったです</b>: たのしい → たのし<b>かった</b>です (es hat Spass gemacht). Verneint: <b>くなかったです</b>. Achtung: いい → <b>よかった</b>です.</p>
      <p><b>な-Adjektive und Nomen</b>: <b>でした</b>: しずか<b>でした</b>, あめ<b>でした</b>. Verneint: <b>じゃなかったです</b> (oder じゃ ありませんでした). Frage: <b>どうでしたか</b> = Wie war es?</p>`,
    ex: [["コンサートは たのしかったです。", "コンサートは楽しかったです。", "Das Konzert hat Spass gemacht."],
      ["やすみは どうでしたか。", "休みはどうでしたか。", "Wie waren die Ferien?"],
      ["まちは あまり にぎやかじゃなかったです。", "町はあまりにぎやかじゃなかったです。", "Die Stadt war nicht besonders belebt."]],
    quiz: [{ q: "えいがは おもしろ＿です。", o: ["かった", "い", "でした"], de: "Der Film war interessant." },
      { q: "ホテルは しずか＿。", o: ["でした", "かったです", "いです"], de: "Das Hotel war ruhig." },
      { q: "パーティーは ＿か。", o: ["どうでした", "なんでした", "どこでした"], de: "Wie war die Party?" },
      { q: "りょこうは とても ＿です。", o: ["よかった", "いかった", "いいでした"], de: "Die Reise war sehr gut." }],
  },
  {
    id: "nanimo", l: 17, title: "どこにも・なにも 〜ません", sub: "Nirgendwohin, nichts",
    expl: `<p>Mit verneintem Verb: <b>どこにも 〜ません</b> = nirgendwohin, <b>なにも 〜ません</b> = nichts. Oft in der Vergangenheit: どこにも いきませんでした.</p>
      <p>Dazu passt: <b>うちで ゆっくり しました</b> = Ich habe mich zu Hause ausgeruht. Reaktionen: <b>よかったですね</b> (wie schön) oder <b>たいへんでしたね</b> (das war sicher anstrengend).</p>`,
    ex: [["やすみは どこにも いきませんでした。", "休みはどこにも行きませんでした。", "In den Ferien bin ich nirgendwohin gegangen."],
      ["きのうは なにも かいませんでした。", "昨日は何も買いませんでした。", "Gestern habe ich nichts gekauft."],
      ["うちで ゆっくり しました。", "家でゆっくりしました。", "Ich habe mich zu Hause ausgeruht."]],
    quiz: [{ q: "にちようびは どこ＿ いきませんでした。", o: ["にも", "にが", "でも"], de: "Am Sonntag bin ich nirgendwohin gegangen." },
      { q: "けさは なに＿ たべませんでした。", o: ["も", "が", "を"], de: "Heute Morgen habe ich nichts gegessen." },
      { q: "どようびは なにも しませ＿。", o: ["んでした", "ました", "んか"], de: "Am Samstag habe ich nichts gemacht." },
      { q: "A: しごとが いそがしかったです。 B: ＿でしたね。", o: ["たいへん", "よかった", "たのしい"], de: "A: Die Arbeit war stressig. B: Das war sicher anstrengend." }],
  },
  {
    id: "tai", l: 18, title: "〜たいです", sub: "Ich möchte …",
    expl: `<p>ます-Form ohne ます + <b>たいです</b> = „ich möchte … tun“: いきます → いき<b>たい</b>です. Das Objekt kann mit を oder が stehen: すしが たべたいです.</p>
      <p>Verneint: <b>〜たくないです</b> (möchte nicht). Für Dinge (nicht Tätigkeiten) sagt man <b>〜が ほしいです</b> (Lektion 15). Pläne: <b>つぎは 〜たいです</b> = „Das nächste Mal möchte ich …“.</p>`,
    ex: [["ふじさんに のぼりたいです。", "富士山に登りたいです。", "Ich möchte den Fuji besteigen."],
      ["きょうは なにも したくないです。", "今日は何もしたくないです。", "Heute möchte ich gar nichts tun."],
      ["つぎは しんかんせんに のりたいです。", "次は新幹線に乗りたいです。", "Das nächste Mal möchte ich mit dem Shinkansen fahren."]],
    quiz: [{ q: "にほんへ いき＿です。", o: ["たい", "ます", "たく"], de: "Ich möchte nach Japan reisen." },
      { q: "おんせんに はいり＿ないです。", o: ["たく", "たい", "たかった"], de: "Ich möchte nicht in die heisse Quelle." },
      { q: "あたらしい くつが ＿です。", o: ["ほしい", "たい", "すき"], de: "Ich hätte gern neue Schuhe." },
      { q: "なにが たべ＿ですか。", o: ["たい", "ます", "て"], de: "Was möchtest du essen?" }],
  },
  {
    id: "demo-soshite", l: 18, title: "でも・そして・それから", sub: "Sätze verbinden",
    expl: `<p><b>でも</b> = aber: zwei Sätze, die in verschiedene Richtungen gehen (gut + schlecht): たかかったです。でも、おいしかったです.</p>
      <p><b>そして</b> = und (dazu): zwei Sätze in die gleiche Richtung: きれいでした。そして、おもしろかったです.</p>
      <p><b>それから</b> = danach, und dann: Reihenfolge von Handlungen: おてらを みました。それから、おみやげを かいました.</p>`,
    ex: [["ホテルは ふるかったです。でも、しずかでした。", "ホテルは古かったです。でも、静かでした。", "Das Hotel war alt. Aber es war ruhig."],
      ["まつりは にぎやかでした。そして、たのしかったです。", "祭りはにぎやかでした。そして、楽しかったです。", "Das Fest war lebhaft. Und es hat Spass gemacht."],
      ["あさ じんじゃに いきました。それから、すしを たべました。", "朝神社に行きました。それから、寿司を食べました。", "Morgens war ich beim Schrein. Danach habe ich Sushi gegessen."]],
    quiz: [{ q: "ラーメンは おいしかったです。＿、たかかったです。", o: ["でも", "そして", "それから"], de: "Die Ramen waren lecker. Aber sie waren teuer." },
      { q: "うみは きれいでした。＿、しずかでした。", o: ["そして", "でも", "どうして"], de: "Das Meer war schön. Und es war ruhig." },
      { q: "かいものを しました。＿、きっさてんに いきました。", o: ["それから", "でも", "どうして"], de: "Ich war einkaufen. Danach bin ich ins Café gegangen." },
      { q: "かぶきは ながかったです。＿、すばらしかったです。", o: ["でも", "そして", "それから"], de: "Kabuki war lang. Aber es war grossartig." }],
  },
];

// nach Kurs-Lektion ordnen (gleiche Lektion: Reihenfolge wie oben)
window.GRAMMAR.sort((a, b) => a.l - b.l);

// Fragewörter: [kana, kanji, Bedeutung, Frage kana, Frage kanji, Frage deutsch, Antwort kana, Antwort kanji, Antwort deutsch, Lektion]
// Lektion: soweit möglich aus dem Kurs-Inhaltsverzeichnis (Marugoto A1), sonst geschätzt – die Person liefert die genauen Lektionen noch nach
window.QWORDS = [
  ["なに", "何", "was", "なにを たべますか。", "何を食べますか。", "Was isst du?", "すしを たべます。", "寿司を食べます。", "Ich esse Sushi.", 5],
  ["なん", "何", "was (vor です, の und Zählwörtern)", "おしごとは なんですか。", "お仕事は何ですか。", "Was ist Ihr Beruf?", "がくせいです。", "学生です。", "Ich bin Student/in.", 3],
  ["なんじ", "何時", "wie viel Uhr", "いま なんじですか。", "今何時ですか。", "Wie spät ist es?", "さんじです。", "三時です。", "Drei Uhr.", 9],
  ["なんぷん", "何分", "wie viele Minuten", "えきまで なんぷんですか。", "駅まで何分ですか。", "Wie viele Minuten bis zum Bahnhof?", "ごふんです。", "五分です。", "Fünf Minuten.", 9],
  ["なんようび", "何曜日", "welcher Wochentag", "きょうは なんようびですか。", "今日は何曜日ですか。", "Welcher Wochentag ist heute?", "げつようびです。", "月曜日です。", "Montag.", 10],
  ["なんじかん", "何時間", "wie viele Stunden", "まいにち なんじかん しごとを しますか。", "毎日何時間仕事をしますか。", "Wie viele Stunden arbeitest du täglich?", "はちじかんです。", "8時間です。", "Acht Stunden.", 10],
  ["なんがつ", "何月", "welcher Monat", "たんじょうびは なんがつですか。", "誕生日は何月ですか。", "In welchem Monat hast du Geburtstag?", "しがつです。", "四月です。", "Im April.", 12],
  ["なんにち", "何日", "welcher Tag (Datum)", "きょうは なんにちですか。", "今日は何日ですか。", "Der Wievielte ist heute?", "とおかです。", "十日です。", "Der 10.", 12],
  ["なんさい", "何歳", "wie alt", "なんさいですか。", "何歳ですか。", "Wie alt bist du?", "にじゅうごさいです。", "二十五歳です。", "Ich bin 25.", 4],
  ["なんにん", "何人", "wie viele Personen", "かぞくは なんにんですか。", "家族は何人ですか。", "Wie viele seid ihr in der Familie?", "よにんです。", "四人です。", "Vier.", 4],
  ["なにご", "何語", "welche Sprache", "なにごを はなしますか。", "何語を話しますか。", "Welche Sprache sprichst du?", "ドイツごを はなします。", "ドイツ語を話します。", "Ich spreche Deutsch.", 3],
  ["なにじん", "何人", "welche Nationalität", "なにじんですか。", "何人ですか。", "Woher kommst du? (Nationalität)", "スイスじんです。", "スイス人です。", "Ich bin Schweizer/in.", 3],
  ["いつ", "", "wann", "たんじょうびは いつですか。", "誕生日はいつですか。", "Wann hast du Geburtstag?", "ごがつ みっかです。", "五月三日です。", "Am 3. Mai.", 10],
  ["どこ", "", "wo", "どこに すんで いますか。", "どこに住んでいますか。", "Wo wohnst du?", "おおさかに すんで います。", "大阪に住んでいます。", "In Osaka.", 4],
  ["どこで", "", "wo (tut man etwas / findet etwas statt)", "きょうは どこで たべますか。", "今日はどこで食べますか。", "Wo essen wir heute?", "あの みせで たべましょう。", "あの店で食べましょう。", "In dem Restaurant dort.", 6],
  ["だれ", "誰", "wer", "あの ひとは だれですか。", "あの人は誰ですか。", "Wer ist diese Person?", "たなかさんです。", "田中さんです。", "Das ist Frau Tanaka.", 4],
  ["いくら", "", "wie viel (Preis)", "これは いくらですか。", "", "Wie viel kostet das?", "ごひゃくえんです。", "五百円です。", "500 Yen.", 12],
  ["いくつ", "", "wie viele (Stück); bei Kindern auch: wie alt", "りんごは いくつですか。", "", "Wie viele Äpfel sind es?", "みっつです。", "三つです。", "Drei.", 7],
  ["どれ", "", "welches (von mehreren)", "どれが いいですか。", "", "Welches möchtest du?", "これが いいです。", "", "Das hier.", 16],
  ["どの", "", "welcher / welche + Nomen", "どの みせですか。", "どの店ですか。", "Welches Restaurant ist es?", "あの みせです。", "あの店です。", "Das dort drüben.", 6],
  ["どちら", "", "höflich für „wo / woher“; auch: welches von zweien", "どちらからですか。", "", "Woher kommen Sie?", "ちゅうごくです。", "中国です。", "Aus China.", 3],
  ["どう", "", "wie (ist/war es)", "やすみは どうでしたか。", "休みはどうでしたか。", "Wie waren die Ferien?", "たのしかったです。", "楽しかったです。", "Es hat Spass gemacht.", 17],
  ["なにいろ", "何色", "welche Farbe", "なにいろが すきですか。", "何色が好きですか。", "Welche Farbe magst du?", "あおが すきです。", "青が好きです。", "Ich mag Blau.", 16],
  ["どんな", "", "was für ein", "どんな おんがくが すきですか。", "どんな音楽が好きですか。", "Was für Musik magst du?", "ロックが すきです。", "ロックが好きです。", "Ich mag Rock.", 7],
  ["どうして", "", "warum", "どうして にほんごを べんきょうしますか。", "どうして日本語を勉強しますか。", "Warum lernst du Japanisch?", "アニメが すきですから。", "アニメが好きですから。", "Weil ich Anime mag.", 13],
  ["どのくらい", "", "wie lange / wie viel", "どのくらい かかりますか。", "", "Wie lange dauert es?", "いちじかんぐらいです。", "一時間ぐらいです。", "Etwa eine Stunde.", 13],
  ["なんで", "何で", "womit (Verkehrsmittel); locker auch: warum", "なんで いきますか。", "何で行きますか。", "Womit fährst du hin?", "でんしゃで いきます。", "電車で行きます。", "Mit dem Zug.", 13],
  ["どうやって", "", "wie, auf welchem Weg", "えきまで どうやって いきますか。", "駅までどうやって行きますか。", "Wie kommst du zum Bahnhof?", "バスで いきます。", "バスで行きます。", "Mit dem Bus.", 13],
];
