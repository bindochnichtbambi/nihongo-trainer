// Daten für die Spiele (alles selbst zusammengestellt, A1-Niveau)
(function () {
  // ---------- Kana-Regen ----------
  const H_BASIC = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん";
  const H_DAKU = "がぎぐげござじずぜぞだでどばびぶべぼぱぴぷぺぽ";
  const H_YOUON = ["きゃ", "きゅ", "きょ", "しゃ", "しゅ", "しょ", "ちゃ", "ちゅ", "ちょ", "にゃ", "にゅ", "にょ", "ひゃ", "ひゅ", "ひょ", "みゃ", "みゅ", "みょ", "りゃ", "りゅ", "りょ", "ぎゃ", "ぎゅ", "ぎょ", "じゃ", "じゅ", "じょ", "びゃ", "びゅ", "びょ"];
  const toKata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
  // leicht verwechselbare Zeichen – kommen gern als falsche Antwort
  const CONFUSE = {
    "シ": "ツ", "ツ": "シ", "ソ": "ン", "ン": "ソ", "ク": "タ", "タ": "ク", "ワ": "ウ", "ウ": "ワ", "ヌ": "ス", "ス": "ヌ",
    "チ": "テ", "テ": "チ", "コ": "ユ", "ユ": "コ", "マ": "ア", "ア": "マ", "ナ": "メ", "メ": "ナ", "ロ": "コ", "ケ": "ク",
    "ぬ": "め", "め": "ぬ", "ね": "れ", "れ": "わ", "わ": "ね", "る": "ろ", "ろ": "る", "さ": "き", "き": "さ", "い": "り", "り": "い",
    "は": "ほ", "ほ": "は", "あ": "お", "お": "あ",
  };
  window.RAIN = {
    levels(script) {          // je Stufe kommen mehr Zeichen dazu
      const conv = script === "kata" ? toKata : (s => s);
      const split = s => [...s];
      const base = split(H_BASIC), daku = split(H_DAKU);
      const mk = arr => arr.map(conv);
      if (script === "mix") return [[...base, ...base.map(toKata)], [...daku, ...daku.map(toKata)], [...H_YOUON, ...H_YOUON.map(toKata)]];
      return [mk(base), mk(daku), mk(H_YOUON)];
    },
    CONFUSE,
  };

  // ---------- Sushi-Band ----------
  // [kana, kanji, deutsch]
  window.SUSHI_CATS = [
    { id: "essen", title: "Essen & Trinken", items: [["すし", "寿司", "Sushi"], ["ごはん", "ご飯", "Reis, Mahlzeit"], ["パン", "", "Brot"], ["ラーメン", "", "Ramen"], ["てんぷら", "天ぷら", "Tempura"], ["さかな", "魚", "Fisch"], ["にく", "肉", "Fleisch"], ["やさい", "野菜", "Gemüse"], ["くだもの", "果物", "Obst"], ["りんご", "", "Apfel"], ["たまご", "卵", "Ei"], ["みず", "水", "Wasser"], ["おちゃ", "お茶", "Tee"], ["コーヒー", "", "Kaffee"], ["ぎゅうにゅう", "牛乳", "Milch"], ["ジュース", "", "Saft"], ["ビール", "", "Bier"], ["ケーキ", "", "Kuchen"], ["うどん", "", "Udon"], ["カレー", "", "Curry"]] },
    { id: "tiere", title: "Tiere", items: [["いぬ", "犬", "Hund"], ["ねこ", "猫", "Katze"], ["とり", "鳥", "Vogel"], ["うま", "馬", "Pferd"], ["うし", "牛", "Kuh"], ["ぶた", "豚", "Schwein"], ["さる", "猿", "Affe"], ["くま", "熊", "Bär"], ["ぞう", "象", "Elefant"], ["パンダ", "", "Panda"], ["うさぎ", "", "Hase"], ["ねずみ", "", "Maus"], ["かえる", "", "Frosch"]] },
    { id: "verben", title: "Tätigkeiten (Verben)", items: [["たべます", "食べます", "essen"], ["のみます", "飲みます", "trinken"], ["みます", "見ます", "sehen"], ["ききます", "聞きます", "hören"], ["よみます", "読みます", "lesen"], ["かきます", "書きます", "schreiben"], ["いきます", "行きます", "gehen"], ["きます", "来ます", "kommen"], ["かえります", "帰ります", "heimgehen"], ["ねます", "寝ます", "schlafen"], ["おきます", "起きます", "aufstehen"], ["はたらきます", "働きます", "arbeiten"], ["およぎます", "泳ぎます", "schwimmen"], ["かいます", "買います", "kaufen"]] },
    { id: "orte", title: "Orte in der Stadt", items: [["えき", "駅", "Bahnhof"], ["ぎんこう", "銀行", "Bank"], ["びょういん", "病院", "Spital"], ["がっこう", "学校", "Schule"], ["こうえん", "公園", "Park"], ["スーパー", "", "Supermarkt"], ["コンビニ", "", "Konbini"], ["レストラン", "", "Restaurant"], ["としょかん", "図書館", "Bibliothek"], ["ゆうびんきょく", "郵便局", "Post"], ["ホテル", "", "Hotel"], ["くうこう", "空港", "Flughafen"]] },
    { id: "familie", title: "Familie", items: [["ちち", "父", "(mein) Vater"], ["はは", "母", "(meine) Mutter"], ["あに", "兄", "älterer Bruder"], ["あね", "姉", "ältere Schwester"], ["おとうと", "弟", "jüngerer Bruder"], ["いもうと", "妹", "jüngere Schwester"], ["おっと", "夫", "Ehemann"], ["つま", "妻", "Ehefrau"], ["むすこ", "息子", "Sohn"], ["むすめ", "娘", "Tochter"], ["そふ", "祖父", "Grossvater"], ["そぼ", "祖母", "Grossmutter"]] },
    { id: "kleider", title: "Kleidung", items: [["シャツ", "", "Hemd"], ["ズボン", "", "Hose"], ["スカート", "", "Rock"], ["くつ", "靴", "Schuhe"], ["ぼうし", "帽子", "Hut"], ["セーター", "", "Pullover"], ["コート", "", "Mantel"], ["くつした", "靴下", "Socken"], ["てぶくろ", "手袋", "Handschuhe"], ["マフラー", "", "Schal"], ["ネクタイ", "", "Krawatte"], ["ゆかた", "浴衣", "Yukata"]] },
    { id: "farben", title: "Farben", items: [["あか", "赤", "Rot"], ["あお", "青", "Blau"], ["しろ", "白", "Weiss"], ["くろ", "黒", "Schwarz"], ["きいろ", "黄色", "Gelb"], ["みどり", "緑", "Grün"], ["ちゃいろ", "茶色", "Braun"], ["ピンク", "", "Rosa"], ["オレンジ", "", "Orange"], ["グレー", "", "Grau"], ["むらさき", "紫", "Violett"]] },
    { id: "adj", title: "Eigenschaften (Adjektive)", items: [["おおきい", "大きい", "gross"], ["ちいさい", "小さい", "klein"], ["たかい", "高い", "teuer, hoch"], ["やすい", "安い", "billig"], ["あたらしい", "新しい", "neu"], ["ふるい", "古い", "alt"], ["おいしい", "", "lecker"], ["たのしい", "楽しい", "lustig"], ["さむい", "寒い", "kalt"], ["あつい", "暑い", "heiss"], ["しずか", "静か", "ruhig"], ["きれい", "", "schön, sauber"], ["げんき", "元気", "munter"], ["ゆうめい", "有名", "berühmt"]] },
    { id: "zeit", title: "Zeitwörter", items: [["きょう", "今日", "heute"], ["あした", "明日", "morgen"], ["きのう", "昨日", "gestern"], ["あさ", "朝", "Morgen"], ["ひる", "昼", "Mittag"], ["よる", "夜", "Abend, Nacht"], ["まいにち", "毎日", "jeden Tag"], ["らいしゅう", "来週", "nächste Woche"], ["せんしゅう", "先週", "letzte Woche"], ["ことし", "今年", "dieses Jahr"], ["らいねん", "来年", "nächstes Jahr"], ["しゅうまつ", "週末", "Wochenende"], ["ごご", "午後", "Nachmittag"]] },
    { id: "natur", title: "Natur & Wetter", items: [["あめ", "雨", "Regen"], ["ゆき", "雪", "Schnee"], ["はれ", "晴れ", "sonnig"], ["くもり", "曇り", "bewölkt"], ["かぜ", "風", "Wind"], ["やま", "山", "Berg"], ["うみ", "海", "Meer"], ["かわ", "川", "Fluss"], ["はな", "花", "Blume"], ["き", "木", "Baum"], ["そら", "空", "Himmel"], ["ほし", "星", "Stern"]] },
  ];

  // ---------- Satz-Puzzle ----------
  // { l: Lektion, k: Kana-Teile, j: Kanji-Teile (gleich viele), de, alt: weitere richtige Reihenfolgen (Indexlisten) }
  const S = (l, k, j, de, alt) => ({ l, k: k.split("/"), j: (j || k).split("/"), de, alt: alt || [] });
  window.PUZZLES = [
    S(1, "わたし/は/スイスじん/です", "私/は/スイス人/です", "Ich bin Schweizer/in."),
    S(1, "これ/は/なん/です/か", "これ/は/何/です/か", "Was ist das?"),
    S(2, "たなかさん/は/にほんじん/です/か", "田中さん/は/日本人/です/か", "Ist Herr/Frau Tanaka Japaner/in?"),
    S(2, "わたし/の/なまえ/は/ゆき/です", "私/の/名前/は/ゆき/です", "Mein Name ist Yuki."),
    S(3, "かぞく/は/よにん/です", "家族/は/4人/です", "Meine Familie hat vier Personen."),
    S(3, "あに/が/ふたり/います", "兄/が/2人/います", "Ich habe zwei ältere Brüder."),
    S(4, "えいご/が/すこし/わかります", "英語/が/少し/分かります", "Ich verstehe ein bisschen Englisch."),
    S(4, "ねこ/が/すき/です", "猫/が/好き/です", "Ich mag Katzen."),
    S(5, "わたし/は/すし/を/たべます", "私/は/寿司/を/食べます", "Ich esse Sushi."),
    S(5, "あさ/コーヒー/を/のみます", "朝/コーヒー/を/飲みます", "Morgens trinke ich Kaffee."),
    S(6, "にく/は/あまり/たべません", "肉/は/あまり/食べません", "Fleisch esse ich nicht so oft."),
    S(6, "なに/が/すき/です/か", "何/が/好き/です/か", "Was magst du (gern)?"),
    S(6, "ラーメン/を/ください", "", "Ramen, bitte."),
    S(7, "へや/に/ベッド/が/あります", "部屋/に/ベッド/が/あります", "Im Zimmer gibt es ein Bett."),
    S(7, "いぬ/は/にわ/に/います", "犬/は/庭/に/います", "Der Hund ist im Garten."),
    S(8, "わたし/の/いえ/は/ふるい/です", "私/の/家/は/古い/です", "Mein Haus ist alt."),
    S(8, "つくえ/の/うえ/に/ほん/が/あります", "机/の/上/に/本/が/あります", "Auf dem Tisch liegt ein Buch."),
    S(9, "まいあさ/ろくじ/に/おきます", "毎朝/6時/に/起きます", "Ich stehe jeden Morgen um 6 Uhr auf."),
    S(9, "でんしゃ/で/かいしゃ/に/いきます", "電車/で/会社/に/行きます", "Ich fahre mit dem Zug zur Firma.", [[2, 3, 0, 1, 4]]),
    S(10, "よる/テレビ/を/みます", "夜/テレビ/を/見ます", "Abends schaue ich fern."),
    S(10, "きのう/としょかん/で/べんきょう/しました", "昨日/図書館/で/勉強/しました", "Gestern habe ich in der Bibliothek gelernt."),
    S(10, "にちようび/は/やすみ/です", "日曜日/は/休み/です", "Am Sonntag habe ich frei."),
    S(11, "わたし/の/しゅみ/は/りょこう/です", "私/の/趣味/は/旅行/です", "Mein Hobby ist Reisen."),
    S(11, "いっしょに/えいが/を/みません/か", "一緒に/映画/を/見ません/か", "Wollen wir zusammen einen Film schauen?"),
    S(12, "しゅうまつ/に/テニス/を/しました", "週末/に/テニス/を/しました", "Am Wochenende habe ich Tennis gespielt."),
    S(12, "コンサート/は/たのしかった/です", "コンサート/は/楽しかった/です", "Das Konzert hat Spass gemacht."),
    S(12, "どようび/に/ともだち/と/カラオケ/に/いきます", "土曜日/に/友達/と/カラオケ/に/行きます", "Am Samstag gehe ich mit Freunden zum Karaoke.", [[2, 3, 0, 1, 4, 5, 6]]),
    S(13, "えき/は/どこ/です/か", "駅/は/どこ/です/か", "Wo ist der Bahnhof?"),
    S(13, "バス/で/びょういん/に/いきます", "バス/で/病院/に/行きます", "Ich fahre mit dem Bus ins Spital.", [[2, 3, 0, 1, 4]]),
    S(14, "つぎ/の/しんごう/を/みぎ/に/まがって/ください", "次/の/信号/を/右/に/曲がって/ください", "Biegen Sie an der nächsten Ampel rechts ab."),
    S(15, "この/かばん/は/いくら/です/か", "この/かばん/は/いくら/です/か", "Wie viel kostet diese Tasche?"),
    S(16, "あかい/セーター/が/ほしい/です", "赤い/セーター/が/欲しい/です", "Ich möchte einen roten Pullover."),
    S(17, "なつやすみ/に/きょうと/に/いきました", "夏休み/に/京都/に/行きました", "In den Sommerferien bin ich nach Kyoto gefahren."),
    S(18, "ふじさん/に/のぼりたい/です", "富士山/に/登りたい/です", "Ich möchte den Fuji besteigen."),
    S(18, "やすみ/は/どう/でした/か", "休み/は/どう/でした/か", "Wie waren die Ferien?"),
  ];

  // ---------- Was ist das? (Rätsel mit 3 Hinweisen) ----------
  // a = [kana, kanji, deutsch], alt = weitere richtige Antworten, c = Kategorie (für die 3 Auswahl-Antworten),
  // h = 3 Hinweise im Format der Gespräche: "kana=kanji=deutsch|…" (Deutsch nur, wo es hilft)
  const R = (a, c, h, alt) => ({ a, c, h, alt: alt || [] });
  window.RIDDLES = [
    R(["ピザ", "", "Pizza"], "essen", ["イタリア|の|りょうり=料理|です。", "まるい=丸い=rund|です。", "トマト|と|チーズ|が|あります。"]),
    R(["すし", "寿司", "Sushi"], "essen", ["にほん=日本|の|りょうり=料理|です。", "ごはん=ご飯|と|さかな=魚|です。", "しょうゆ=醤油=Sojasauce|で|たべます。=食べます。"], ["おすし"]),
    R(["ラーメン", "", "Ramen"], "essen", ["ちゅうごく=中国=China|から|きました。=来ました。=ist gekommen", "めん=麺=Nudeln|と|スープ|です。", "あつい=熱い=heiss|です。"]),
    R(["てんぷら", "天ぷら", "Tempura"], "essen", ["にほん=日本|の|りょうり=料理|です。", "あぶら=油=Öl|で|つくります。=作ります。=macht man", "えび=海老=Crevetten|や|やさい=野菜|です。"]),
    R(["おにぎり", "", "Reisball"], "essen", ["ごはん=ご飯|です。", "さんかく=三角=dreieckig|です。", "のり=海苔=Seetang|が|あります。"]),
    R(["ケーキ", "", "Kuchen, Torte"], "essen", ["あまい=甘い=süss|です。", "たんじょうび=誕生日|に|たべます。=食べます。", "いちご=苺=Erdbeeren|が|あります。"]),
    R(["パン", "", "Brot"], "essen", ["あさごはん=朝ご飯|に|たべます。=食べます。", "パンや=パン屋=Bäckerei|で|かいます。=買います。", "こむぎ=小麦=Weizen|で|つくります。=作ります。=macht man"]),
    R(["たまご", "卵", "Ei"], "essen", ["しろい=白い=weiss|です。", "にわとり=鶏=Huhn|から|です。", "なか=中|は|きいろい=黄色い=gelb|です。"]),
    R(["りんご", "", "Apfel"], "obst", ["くだもの=果物|です。", "あかい=赤い|です。", "まるい=丸い=rund|です。"]),
    R(["バナナ", "", "Banane"], "obst", ["くだもの=果物|です。", "きいろい=黄色い=gelb|です。", "ながい=長い=lang|です。"]),
    R(["すいか", "", "Wassermelone"], "obst", ["くだもの=果物|です。", "なつ=夏=Sommer|に|たべます。=食べます。", "そと=外=aussen|は|みどり=緑=grün|で、==und|なか=中|は|あかい=赤い|です。"]),
    R(["コーヒー", "", "Kaffee"], "trinken", ["のみもの=飲み物|です。", "くろい=黒い=schwarz|です。", "あさ=朝|に|よく==oft|のみます。=飲みます。"]),
    R(["おちゃ", "お茶", "Tee"], "trinken", ["のみもの=飲み物|です。", "にほん=日本|で|よく==oft|のみます。=飲みます。", "みどり=緑=grün|です。"], ["ちゃ", "りょくちゃ"]),
    R(["ぎゅうにゅう", "牛乳", "Milch"], "trinken", ["のみもの=飲み物|です。", "しろい=白い=weiss|です。", "うし=牛=Kuh|から|です。"], ["ミルク"]),
    R(["ビール", "", "Bier"], "trinken", ["のみもの=飲み物|です。", "おとな=大人=Erwachsene|が|のみます。=飲みます。", "きいろい=黄色い=gelb|で、==und|うえ=上|は|しろい=白い=weiss|です。"]),
    R(["ねこ", "猫", "Katze"], "tier", ["どうぶつ=動物=Tier|です。", "さかな=魚|が|すき=好き|です。", "「ニャー」==Miau|と|なきます。=鳴きます。=macht"]),
    R(["いぬ", "犬", "Hund"], "tier", ["どうぶつ=動物=Tier|です。", "さんぽ=散歩=Spaziergang|が|すき=好き|です。", "「ワンワン」==Wau wau|と|なきます。=鳴きます。=macht"]),
    R(["さかな", "魚", "Fisch"], "tier", ["どうぶつ=動物=Tier|です。", "うみ=海=Meer|や|かわ=川=Fluss|に|います。", "すし=寿司|に|も|なります。==wird (auch) zu"]),
    R(["でんしゃ", "電車", "Zug"], "fahrzeug", ["のりもの=乗り物=Verkehrsmittel|です。", "えき=駅|に|とまります。=止まります。=hält", "ながい=長い=lang|です。"]),
    R(["じてんしゃ", "自転車", "Velo"], "fahrzeug", ["のりもの=乗り物=Verkehrsmittel|です。", "タイヤ==Räder|が|ふたつ=二つ|あります。", "ガソリン==Benzin|は|いりません。=要りません。=braucht es nicht"]),
    R(["ひこうき", "飛行機", "Flugzeug"], "fahrzeug", ["のりもの=乗り物=Verkehrsmittel|です。", "そら=空=Himmel|を|とびます。=飛びます。=fliegt", "くうこう=空港|に|あります。"]),
    R(["タクシー", "", "Taxi"], "fahrzeug", ["のりもの=乗り物=Verkehrsmittel|です。", "くるま=車|です。", "ちょっと==etwas|たかい=高い=teuer|です。"]),
    R(["ゆうびんきょく", "郵便局", "Post"], "ort", ["たてもの=建物=Gebäude|です。", "てがみ=手紙=Brief|を|だします。=出します。=schickt man", "きって=切手=Briefmarken|を|かいます。=買います。"]),
    R(["としょかん", "図書館", "Bibliothek"], "ort", ["たてもの=建物=Gebäude|です。", "ほん=本|が|たくさん==viele|あります。", "しずか=静か=ruhig|です。"]),
    R(["びょういん", "病院", "Spital"], "ort", ["たてもの=建物=Gebäude|です。", "いしゃ=医者=Arzt|が|います。", "びょうき=病気=krank|の|とき=時=wenn|いきます。=行きます。"]),
    R(["えき", "駅", "Bahnhof"], "ort", ["でんしゃ=電車|が|とまります。=止まります。=hält", "きっぷ=切符=Fahrkarte|を|かいます。=買います。", "ひと=人|が|たくさん==viele|います。"]),
    R(["がっこう", "学校", "Schule"], "ort", ["たてもの=建物=Gebäude|です。", "せんせい=先生|と|がくせい=学生|が|います。", "ここ==hier|で|べんきょう=勉強=lernen|します。"]),
    R(["ふじさん", "富士山", "Fuji (Berg)"], "natur", ["やま=山|です。", "にほん=日本|で|いちばん=一番=am|たかい=高い=höchsten|です。", "とうきょう=東京|から|みえます。=見えます。=sieht man"]),
    R(["さくら", "桜", "Kirschblüte"], "natur", ["はな=花|です。", "ピンク|です。", "はる=春=Frühling|に|さきます。=咲きます。=blüht"]),
    R(["ゆき", "雪", "Schnee"], "natur", ["ふゆ=冬=Winter|です。", "しろい=白い=weiss|です。", "つめたい=冷たい=kalt|です。"]),
    R(["うみ", "海", "Meer"], "natur", ["なつ=夏=Sommer|に|いきます。=行きます。", "ひろい=広い=weit|です。", "みず=水|は|しょっぱい==salzig|です。"]),
    R(["つき", "月", "Mond"], "natur", ["よる=夜|に|みえます。=見えます。=sieht man", "そら=空=Himmel|に|あります。", "まるい=丸い=rund|です。"]),
    R(["かさ", "傘", "Regenschirm"], "ding", ["あめ=雨|の|ひ=日=Tag|に|つかいます。=使います。=benutzt man", "ながい=長い=lang|です。", "ひらきます。=開きます。=öffnet man"]),
    R(["とけい", "時計", "Uhr"], "ding", ["じかん=時間|が|わかります。=分かります。=weiss man, sieht man", "かべ=壁=Wand|に|あります。", "「チクタク」==Tick-tack|と|いいます。=言います。=macht"]),
    R(["はし", "箸", "Essstäbchen"], "ding", ["ふたつ=二つ|で|ひとつ=一つ=ein Paar|です。", "これ|で|ごはん=ご飯|を|たべます。=食べます。", "き=木=Holz|です。"], ["おはし"]),
    R(["めがね", "眼鏡", "Brille"], "ding", ["め=目=Augen|の|まえ=前|に|かけます。=掛けます。=trägt man (Brille)", "よく|みえます。=見えます。=sieht man gut", "ガラス==Glas|です。"]),
    R(["くつ", "靴", "Schuhe"], "ding", ["あし=足=Füsse|に|はきます。=履きます。=trägt man (Schuhe)", "にほん=日本|の|うち=家|では==in (betont)|ぬぎます。=脱ぎます。=zieht man aus", "ふたつ=二つ|です。"]),
    R(["カメラ", "", "Kamera"], "ding", ["しゃしん=写真|を|とります。=撮ります。=macht man", "りょこう=旅行|に|もって いきます。=持って行きます。=nimmt man mit", "「パシャ」==Klick|と|いいます。=言います。=macht"]),
    R(["テレビ", "", "Fernseher"], "ding", ["うち=家|に|あります。", "ニュース|や|アニメ|を|みます。=見ます。", "でんき=電気=Strom|で|うごきます。=動きます。=läuft"]),
  ];

  // ---------- Weg finden ----------
  // Ziele auf dem Stadtplan: [kana, kanji, deutsch, Bild im Sprite oder ""]
  window.ROUTE_GOALS = [
    ["えき", "駅", "Bahnhof", "s-train"], ["ぎんこう", "銀行", "Bank", "c-yen"], ["ゆうびんきょく", "郵便局", "Post", "c-paper"],
    ["びょういん", "病院", "Spital", ""], ["コンビニ", "", "Laden (Konbini)", "s-shop"], ["こうえん", "公園", "Park", "s-tree"],
    ["ホテル", "", "Hotel", "s-hotel"], ["がっこう", "学校", "Schule", "s-school"], ["としょかん", "図書館", "Bibliothek", "s-books"],
    ["きっさてん", "喫茶店", "Café", "s-coffee"], ["スーパー", "", "Supermarkt", "s-bag"], ["じんじゃ", "神社", "Schrein", "i-torii"],
  ];
  // Wegbeschreibung: je Schritt mehrere Formulierungen (Token-Format wie in Gesprächen)
  window.ROUTE_STEPS = {
    s: ["まっすぐ==geradeaus|いって=行って=gehen Sie", "まっすぐ==geradeaus|いって=行って=gehen Sie"],
    l: ["ひだり=左=links|に|まがって=曲がって=biegen Sie ab", "かど=角=Ecke|を|ひだり=左=links|に|まがって=曲がって=biegen Sie ab"],
    r: ["みぎ=右=rechts|に|まがって=曲がって=biegen Sie ab", "かど=角=Ecke|を|みぎ=右=rechts|に|まがって=曲がって=biegen Sie ab"],
  };
  // Richtungen kurz (Pfeil-Quiz): [kana, kanji, deutsch, Pfeil]
  window.ROUTE_WORDS = [
    ["まっすぐ", "", "geradeaus", "s"], ["みぎ", "右", "rechts", "r"], ["ひだり", "左", "links", "l"], ["うしろ", "後ろ", "zurück, hinten", "b"],
    ["まっすぐ いって ください", "まっすぐ行ってください", "Gehen Sie geradeaus.", "s"],
    ["みぎに まがって ください", "右に曲がってください", "Biegen Sie rechts ab.", "r"],
    ["ひだりに まがって ください", "左に曲がってください", "Biegen Sie links ab.", "l"],
    ["かどを みぎに まがって ください", "角を右に曲がってください", "Biegen Sie an der Ecke rechts ab.", "r"],
    ["かどを ひだりに まがって ください", "角を左に曲がってください", "Biegen Sie an der Ecke links ab.", "l"],
    ["しんごうを みぎに まがって ください", "信号を右に曲がってください", "Biegen Sie an der Ampel rechts ab.", "r"],
    ["しんごうを ひだりに まがって ください", "信号を左に曲がってください", "Biegen Sie an der Ampel links ab.", "l"],
    ["うしろを みて ください", "後ろを見てください", "Schauen Sie nach hinten.", "b"],
  ];
  // Wo ist die Katze? Positionswörter: [kana, kanji, deutsch, Gegenstand]
  window.POS_WORDS = [
    ["うえ", "上", "auf, oben", "つくえ"], ["した", "下", "unter, unten", "つくえ"], ["なか", "中", "in, drinnen", "はこ"],
    ["まえ", "前", "vor, davor", "はこ"], ["うしろ", "後ろ", "hinter, dahinter", "はこ"], ["よこ", "横", "neben, daneben", "はこ"],
    ["となり", "隣", "direkt neben (Gleiches)", "いぬ"], ["あいだ", "間", "zwischen", "はこ"],
  ];
  window.POS_THINGS = { "つくえ": ["机", "Tisch"], "はこ": ["箱", "Schachtel"], "いぬ": ["犬", "Hund"] };
})();
