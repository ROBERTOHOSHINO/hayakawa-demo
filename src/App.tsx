
import { useState } from "react";

const KANJI_COLOR = {
  "然":"#27AE60","技":"#E67E22","電":"#5DADE2","医":"#2ECC71",
  "宇":"#1A5276","星":"#F1C40F","原":"#154360","生":"#58D68D",
  "遺":"#196F3D","環":"#148F77","数":"#1E8449","物":"#148F77",
  "社":"#2C3E50","史":"#A0522D","哲":"#8E44AD","政":"#6C3483",
  "軍":"#1B2631","経":"#34495E","法":"#1A5276","族":"#7D6608",
  "文":"#E8700A","語":"#2471A3","芸":"#E91E63","神":"#D7BDE2",
  "詩":"#C0392B","話":"#E74C3C","業":"#F1C40F","農":"#D4AC0D",
  "地":"#8B4513","海":"#1A6EA8","異":"#8E44AD","時":"#E67E22",
  "心":"#BB8FCE","機":"#BA4A00","帝":"#7D6608","革":"#922B21",
  "進":"#27AE60","知":"#3498DB","滅":"#7B241C","来":"#F39C12",
  "超":"#E91E63","記":"#566573","謎":"#6C3483","死":"#2C3E50",
  "推":"#2980B9","証":"#1A5276","罪":"#922B21","偽":"#784212",
  "理":"#2471A3","情":"#E91E63","財":"#C0A000","家":"#F0B27A",
  "建":"#D35400","都":"#A04000","戦":"#7B241C","探":"#E67E22",
  "自":"#27AE60","美":"#E91E63","育":"#58D68D","毒":"#196F3D",
};
const C = k => KANJI_COLOR[k] || "#999";

// ── SF 12冊 ──────────────────────────────────────
const SF_BOOKS = [
  { id:1,  title:"銀河ヒッチハイク・ガイド",          author:"ダグラス・アダムス",      year:1979, cover:"#3D5A99", ndc:"933", kanji:["宇","哲","語","文","社"],         tags:["宇宙SF","哲学","ユーモア","社会批評"],                    desc:"宇宙を旅しながら哲学・言語・文明・社会を問い直すSFコメディ。宇宙創造の意味を問う形而上学的問答も。" },
  { id:2,  title:"幼年期の終り",                      author:"アーサー・C・クラーク",    year:1953, cover:"#1A3A5C", ndc:"933", kanji:["宇","社","哲","進","滅","神"],     tags:["宇宙SF","社会変容","哲学","宗教","進化"],                 desc:"超知性体の出現と人類の進化を描く。宗教・社会変容・文明の終焉をテーマに人類の位置を問う。" },
  { id:3,  title:"アンドロイドは電気羊の夢を見るか？", author:"フィリップ・K・ディック",  year:1968, cover:"#2D3436", ndc:"933", kanji:["機","心","哲","環","社","滅"],     tags:["AI・ロボット","哲学","環境","ディストピア"],               desc:"核戦争後の地球でAIと人間の境界を問う。環境破壊後の社会・生命・感情・アイデンティティを横断。", tabby:false },
  { id:4,  title:"砂の惑星（デューン）",               author:"フランク・ハーバート",     year:1965, cover:"#C8A000", ndc:"933", kanji:["帝","族","環","農","政","地","神"], tags:["帝国政治","生態学","民族文化","宗教","農業"],              desc:"砂漠の星を舞台にした帝国の政治・生態学・先住民族の文化・宗教を描く壮大な歴史叙事詩的SF。" },
  { id:5,  title:"夏への扉",                          author:"ロバート・A・ハインライン", year:1957, cover:"#E67E22", ndc:"933", kanji:["時","技","経","来","機"],          tags:["タイムトラベル","技術","経済","発明"],                     desc:"タイムトラベルと発明・特許・企業経営を絡めた近未来SF。技術者の視点から経済と時間を描く。", tabby:true },
  { id:6,  title:"一九八四年",                        author:"ジョージ・オーウェル",     year:1949, cover:"#922B21", ndc:"933", kanji:["政","社","語","心","軍","法","史"], tags:["ディストピア","政治","言語","監視社会","歴史改竄"],         desc:"全体主義国家が言語・思想・歴史を管理する監視社会。言語学・政治・歴史・心理学を横断する傑作。" },
  { id:7,  title:"火星年代記",                        author:"レイ・ブラッドベリ",       year:1950, cover:"#C0392B", ndc:"933", kanji:["宇","史","族","文","詩","滅","地"], tags:["火星","歴史","民族","文学","詩"],                          desc:"火星植民の歴史を詩的に描く連作短編。先住民族の文明消滅・植民地主義・人類の業を文学的に問う。" },
  { id:8,  title:"ソラリス",                          author:"スタニスワフ・レム",        year:1961, cover:"#1565C0", ndc:"933", kanji:["宇","海","心","哲","知","然"],     tags:["宇宙","海洋","心理学","哲学","異知性"],                    desc:"異星の海（知性体）と人間の交信を描く。海洋学・心理学・認識論・異文化理解の哲学的SF。" },
  { id:9,  title:"華氏451度",                        author:"レイ・ブラッドベリ",       year:1953, cover:"#E74C3C", ndc:"933", kanji:["社","文","語","法","革","史"],     tags:["ディストピア","図書館","言語","文学","社会変革"],           desc:"本を焼く社会を描いた言論・思想統制への警告。図書館・文学・言語の価値と社会変革を問う。" },
  { id:10, title:"神々自身",                          author:"アイザック・アシモフ",      year:1972, cover:"#196F3D", ndc:"933", kanji:["宇","物","然","異","社","超","知"], tags:["並行宇宙","物理学","エネルギー","異文化","社会"],           desc:"並行宇宙の異次元生命体と人類のエネルギー問題を描く。物理学・社会学・異文化交流を包括。" },
  { id:11, title:"東海道戦争",                        author:"筒井康隆",                 year:1965, cover:"#C0392B", ndc:"913", kanji:["軍","社","史","政","文","話"],     tags:["ブラックコメディ","戦争","社会風刺","日本SF","近代史"],     desc:"東海道新幹線沿線で突如始まる架空の戦争を描いたブラックコメディ。日本の近代史・社会・政治・メディアを風刺する傑作。" },
  { id:12, title:"グイン・サーガ",                    author:"栗本薫",                   year:1979, cover:"#7D4427", ndc:"913", kanji:["史","族","帝","地","神","文","軍"], tags:["ファンタジー","大河","帝国","民族","神話","歴史"],          desc:"豹頭の戦士グインを主人公にした全130巻超の超大河ファンタジーSF。古代史・民族・帝国・神話・地政学を壮大に描く。" },
];

// ── ミステリー 12冊 ──────────────────────────────
const MYSTERY_BOOKS = [
  { id:101, title:"そして誰もいなくなった",          author:"アガサ・クリスティ",  year:1939, cover:"#2C3E50", ndc:"933", kanji:["死","法","心","謎","社","推"],        tags:["クローズドサークル","心理","法律","倫理","古典"],          desc:"孤島に集められた10人が次々と死んでいく密室劇。心理学・法律・社会的正義・倫理を問う古典的傑作。" },
  { id:102, title:"シャーロック・ホームズの冒険",    author:"コナン・ドイル",      year:1892, cover:"#7D4427", ndc:"933", kanji:["推","理","史","社","都","証"],        tags:["推理","科学","歴史","ヴィクトリア朝","都市"],              desc:"19世紀ロンドンを舞台に科学的推理で事件を解く。化学・生物学・歴史・都市社会学の知識が随所に登場。" },
  { id:103, title:"マルタの鷹",                     author:"ダシール・ハメット",  year:1930, cover:"#784212", ndc:"933", kanji:["都","財","法","史","謎","情","罪"],   tags:["ハードボイルド","都市","財宝","歴史","犯罪"],              desc:"ハードボイルドの原点。都市の腐敗・財宝・犯罪・歴史的遺物をめぐる欲望と裏切りの物語。" },
  { id:104, title:"長いお別れ",                     author:"レイモンド・チャンドラー",year:1953,cover:"#1B2631", ndc:"933", kanji:["都","社","情","心","法","財","罪"],  tags:["ハードボイルド","社会格差","都市","心理","文学"],           desc:"ロサンゼルスの光と影。格差社会・腐敗した権力・人間心理を叙情的文体で描くハードボイルドの極致。" },
  { id:105, title:"Yの悲劇",                        author:"エラリー・クイーン",  year:1932, cover:"#6C3483", ndc:"933", kanji:["謎","家","死","心","推","法","医"],   tags:["本格推理","家族","医学","遺伝","論理"],                    desc:"名家の連続殺人を論理で解く本格推理の傑作。家族心理・遺伝・医学・法律を絡めた複雑な構造。" },
  { id:106, title:"薔薇の名前",                     author:"ウンベルト・エーコ",  year:1980, cover:"#4A235A", ndc:"933", kanji:["史","神","語","哲","法","文","謎"],   tags:["歴史ミステリー","神学","言語","哲学","図書館"],             desc:"中世修道院の連続死を修道士が解く知的ミステリー。歴史学・神学・言語学・哲学・図書館学が融合。" },
  { id:107, title:"犬は勘定に入れません",            author:"コニー・ウィリス",   year:1997, cover:"#1565C0", ndc:"933", kanji:["時","史","社","文","謎","理"],        tags:["タイムトラベル","歴史","社会風俗","コメディ","論理"],       desc:"タイムトラベルで19世紀英国を調査するコメディミステリー。歴史学・社会風俗・文学・論理が絡み合う。" },
  { id:108, title:"ゴーン・ガール",                  author:"ギリアン・フリン",   year:2012, cover:"#922B21", ndc:"933", kanji:["心","社","法","偽","情","家","謎"],   tags:["心理スリラー","ジェンダー","メディア","家族","法律"],       desc:"妻失踪をめぐる夫婦の心理戦。メディア・ジェンダー・家族制度・法律・心理学を鋭く解剖する現代ミステリー。" },
  { id:109, title:"十角館の殺人",                   author:"綾辻行人",           year:1987, cover:"#2D3436", ndc:"913", kanji:["謎","建","死","推","心","法"],        tags:["本格推理","建築","密室","孤島","日本ミステリー"],           desc:"孤島の奇妙な建物を舞台にした本格推理。建築・密室・論理・心理を駆使した日本本格ミステリーの金字塔。" },
  { id:110, title:"模倣犯",                         author:"宮部みゆき",         year:2001, cover:"#C0392B", ndc:"913", kanji:["社","心","法","都","罪","情","史"],   tags:["社会派","犯罪心理","メディア","法律","家族"],               desc:"連続殺人犯と被害者家族・マスコミ・社会を描く大作。犯罪心理学・社会学・法律・メディア論を横断。" },
  { id:111, title:"初秋",                           author:"ロバート・B・パーカー",year:1981, cover:"#E67E22", ndc:"933", kanji:["心","社","都","自","文","美"],        tags:["ハードボイルド","成長","教育","自立","青春","人間"],        desc:"スペンサーが家庭崩壊の中に置かれた少年ポールと過ごす夏。探偵小説でありながら教育・成長・自立・美学を詩的に描く青春小説の傑作。" },
  { id:112, title:"アンドロイドは電気羊の夢を見るか？",author:"フィリップ・K・ディック",year:1968,cover:"#2D3436",ndc:"933", kanji:["機","心","哲","環","社","滅"],       tags:["AI・ロボット","哲学","SF×ミステリー","ディストピア"],      desc:"SFの棚にもミステリーの棚にも属す越境の1冊。AIと人間の境界・感情・アイデンティティを問う。両ジャンルにまたがるのはこの本のテーマそのもの。" },
];

const TAB_ACCENT = { SF:"#3498DB", ミステリー:"#8E44AD" };

function KChip({ k, size=32, muted=false }) {
  return (
    <span style={{
      display:"inline-flex", alignItems:"center", justifyContent:"center",
      width:size, height:size, borderRadius:6, background:C(k),
      color:"#fff", fontWeight:"bold", fontSize:size*0.5, margin:2,
      textShadow:"0 1px 2px rgba(0,0,0,0.4)", boxShadow:"0 1px 4px rgba(0,0,0,0.2)",
      opacity:muted?0.15:1, flexShrink:0, transition:"opacity 0.2s",
    }}>{k}</span>
  );
}

export default function App() {
  const [tab,   setTab]   = useState("SF");
  const [sel,   setSel]   = useState([]);
  const [mode,  setMode]  = useState("OR");
  const [focus, setFocus] = useState(null);

  const books  = tab==="SF" ? SF_BOOKS : MYSTERY_BOOKS;
  const accent = TAB_ACCENT[tab];
  const allKanji = Array.from(new Set(books.flatMap(b=>b.kanji))).sort();

  const toggle    = k => { setSel(s=>s.includes(k)?s.filter(x=>x!==k):[...s,k]); setFocus(null); };
  const switchTab = t => { setTab(t); setSel([]); setFocus(null); };

  const matched = sel.length===0 ? books : books.filter(b =>
    mode==="AND" ? sel.every(k=>b.kanji.includes(k)) : sel.some(k=>b.kanji.includes(k))
  );

  const sfK  = new Set(SF_BOOKS.flatMap(b=>b.kanji));
  const myK  = new Set(MYSTERY_BOOKS.flatMap(b=>b.kanji));
  const common = [...sfK].filter(k=>myK.has(k));

  return (
    <div style={{fontFamily:"sans-serif", background:"#0f0f1a", minHeight:"100vh", color:"#eee", padding:16}}>
      {/* ヘッダ */}
      <div style={{marginBottom:12}}>
        <div style={{fontSize:11, color:"#F39C12", letterSpacing:2, marginBottom:4}}>天然色漢字INDEX® デモ</div>
        <h2 style={{margin:"0 0 2px", fontSize:18, color:"#fff"}}>📚 早川書房 × 複合ジャンル分析</h2>
        <p style={{margin:0, fontSize:11, color:"#888"}}>SF・ミステリーはあらゆる分野にまたがる「メタ文学」。漢字で本来の棚を可視化します。</p>
      </div>

      {/* タブ */}
      <div style={{display:"flex", gap:4, marginBottom:12}}>
        {["SF","ミステリー"].map(t=>(
          <button key={t} onClick={()=>switchTab(t)}
            style={{flex:1, padding:"10px", borderRadius:8, border:"none", cursor:"pointer",
              fontWeight:"bold", fontSize:14,
              background:tab===t?TAB_ACCENT[t]:"#1a1a2e", color:tab===t?"#fff":"#888",
              borderBottom:tab===t?`3px solid ${TAB_ACCENT[t]}`:"3px solid transparent",
              transition:"all 0.2s"}}>
            {t==="SF"?"🚀 SF":"🔍 ミステリー"}
          </button>
        ))}
      </div>

      {/* 共通漢字バナー */}
      <div style={{background:"rgba(243,156,18,0.08)", border:"1px solid rgba(243,156,18,0.3)",
        borderRadius:8, padding:"8px 12px", marginBottom:12}}>
        <div style={{fontSize:11, color:"#F39C12", marginBottom:6}}>
          🔗 SF・ミステリー 両ジャンル共通の漢字 — ここが「メタ文学」のつながり
        </div>
        <div style={{display:"flex", flexWrap:"wrap"}}>
          {common.map(k=><KChip key={k} k={k} size={30}/>)}
        </div>
      </div>

      {/* キーメッセージ */}
      <div style={{background:`rgba(${tab==="SF"?"52,152,219":"142,68,173"},0.1)`,
        border:`1px solid ${accent}40`, borderRadius:8,
        padding:"8px 14px", marginBottom:12, fontSize:12, color:accent, lineHeight:1.8}}>
        📖 図書館では全て <strong>「9類 文学」の棚のみ</strong> に存在<br/>
        💡 天然色漢字INDEXなら本来の内容で横断検索・他の本・人・企業とつながれます
      </div>

      {/* 漢字フィルター */}
      <div style={{background:"#1a1a2e", borderRadius:10, padding:12, marginBottom:12}}>
        <div style={{display:"flex", alignItems:"center", gap:8, marginBottom:8}}>
          <span style={{fontSize:12, color:"#aaa"}}>漢字で絞り込み：</span>
          <div style={{marginLeft:"auto", display:"flex", gap:4}}>
            {["OR","AND"].map(m=>(
              <button key={m} onClick={()=>setMode(m)}
                style={{padding:"3px 12px", borderRadius:12, border:"none", cursor:"pointer",
                  fontSize:11, fontWeight:"bold",
                  background:mode===m?accent:"#2C3E50", color:"#fff"}}>{m}</button>
            ))}
            {sel.length>0 && (
              <button onClick={()=>setSel([])}
                style={{padding:"3px 10px", borderRadius:12, border:"none",
                  cursor:"pointer", fontSize:11, background:"#922B21", color:"#fff"}}>
                ✕ リセット
              </button>
            )}
          </div>
        </div>
        <div style={{display:"flex", flexWrap:"wrap"}}>
          {allKanji.map(k=>(
            <div key={k} onClick={()=>toggle(k)} style={{cursor:"pointer"}}>
              <KChip k={k} size={36} muted={sel.length>0&&!sel.includes(k)}/>
            </div>
          ))}
        </div>
        {sel.length>0 && (
          <div style={{marginTop:8, fontSize:12, color:accent}}>
            「{sel.join("・")}」で {mode} 検索 → {matched.length}冊ヒット
          </div>
        )}
      </div>

      {/* 書籍グリッド */}
      <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:10}}>
        {matched.map(b=>(
          <div key={b.id} onClick={()=>setFocus(focus===b.id?null:b.id)}
            style={{background:"#1a1a2e", borderRadius:10, overflow:"hidden", cursor:"pointer",
              border:`1px solid ${focus===b.id?accent:"#2C3E50"}`,
              boxShadow:focus===b.id?`0 0 0 2px ${accent}`:"none", transition:"all 0.15s"}}>
            <div style={{height:6, background:b.cover}}/>
            <div style={{padding:"12px 14px"}}>
              <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8}}>
                <div>
                  <div style={{fontSize:13, fontWeight:"bold", color:"#fff", lineHeight:1.3}}>{b.title}</div>
                  <div style={{fontSize:11, color:"#aaa", marginTop:2}}>{b.author}（{b.year}）</div>
                </div>
                <div style={{fontSize:10, color:"#888", textAlign:"right", flexShrink:0, marginLeft:8}}>
                  NDC {b.ndc}<br/><span style={{color:accent}}>文学の棚</span>
                </div>
              </div>

              {b.tabby && (
                <div style={{display:"flex", alignItems:"center", gap:8, marginBottom:8,
                  padding:"6px 10px", background:"rgba(241,196,15,0.1)",
                  borderRadius:6, border:"1px solid rgba(241,196,15,0.3)"}}>
                  <span style={{fontSize:16}}>🐱</span>
                  <div style={{fontSize:10, color:"#F1C40F", lineHeight:1.5}}>
                    愛猫<strong>タビー</strong>がダンクソフトの<strong>ビッキーマネPROJECT</strong>でAIとして復活！
                  </div>
                </div>
              )}

              <div style={{display:"flex", flexWrap:"wrap", marginBottom:8}}>
                {b.kanji.map(k=><KChip key={k} k={k} size={32} muted={sel.length>0&&!sel.includes(k)}/>)}
              </div>
              <div style={{display:"flex", flexWrap:"wrap", gap:3, marginBottom:4}}>
                {b.tags.map(t=>(
                  <span key={t} style={{fontSize:10, padding:"2px 6px", borderRadius:10,
                    background:"rgba(255,255,255,0.06)", color:"#aaa"}}>{t}</span>
                ))}
              </div>

              {focus===b.id && (
                <div style={{marginTop:8, paddingTop:10, borderTop:"1px solid #2C3E50",
                  fontSize:12, color:"#ccc", lineHeight:1.8}}>
                  {b.desc}
                  <div style={{marginTop:8, padding:"8px 10px",
                    background:`rgba(${tab==="SF"?"52,152,219":"142,68,173"},0.1)`,
                    borderRadius:6, border:`1px solid ${accent}40`}}>
                    <div style={{fontSize:11, color:accent, marginBottom:4}}>💡 本来並べるべき棚：</div>
                    <div style={{display:"flex", flexWrap:"wrap", gap:4}}>
                      {b.kanji.map(k=>(
                        <div key={k} style={{display:"flex", alignItems:"center", gap:3}}>
                          <KChip k={k} size={20}/>
                          <span style={{fontSize:10, color:"#aaa"}}>{k}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* フッター統計 */}
      <div style={{marginTop:14, background:"#1a1a2e", borderRadius:8, padding:12}}>
        <div style={{fontSize:12, color:accent, fontWeight:"bold", marginBottom:8}}>
          📊 {tab}で使われた漢字の分布
        </div>
        <div style={{display:"flex", flexWrap:"wrap", gap:4, marginBottom:10}}>
          {allKanji.map(k=>{
            const cnt = books.filter(b=>b.kanji.includes(k)).length;
            return (
              <div key={k} style={{display:"flex", flexDirection:"column", alignItems:"center", gap:1}}>
                <KChip k={k} size={30}/>
                <span style={{fontSize:9, color:"#777"}}>{cnt}冊</span>
              </div>
            );
          })}
        </div>
        <div style={{fontSize:11, color:"#555", borderTop:"1px solid #2C3E50", paddingTop:8, lineHeight:1.9}}>
          <div>📖 全作品が図書館では「9類文学」の棚のみに存在</div>
          <div>🔍 天然色漢字INDEXなら漢字で本来の内容を横断検索できます</div>
          <div>🤝 SF・ミステリー共通漢字「{common.join("・")}」でジャンルを超えてつながる</div>
          <div style={{marginTop:4, color:"#444"}}>天然色漢字INDEX® 株式会社ダンクソフト</div>
        </div>
      </div>
    </div>
  );
}
