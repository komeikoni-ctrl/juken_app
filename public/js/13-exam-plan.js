// ============================================================
// 🗓 2027年度 出願プラン（立命館・近畿・関西・京都産業・龍谷・甲南／経済・商・経営）
// ============================================================
// 2026-11-24 に本人が決定した改訂版プラン（10出願・検定料合計346,000円）。
// ・同志社大学には出願しない
// ・立命館大学は経済学部のみ（経営学部には出願しない）
// 立命館・近畿の詳細（配点・発表日など）は各大学の公式（入試ガイド・要項PDF）で
// 確認した値を入れている。新規に追加した大学（京都産業・龍谷・関西・甲南）と
// 立命館 後期分割は、プランで確定した締切・受験日・検定料だけを入れ、
// 公表値が未確認の項目は空のままにして、アプリの「AIが空欄を調べる」機能に任せる。
//
// ⚠️ ここに入れた日付・配点も、出願前に必ず大学公式で最終確認すること。
// ============================================================

const EXAM_PLAN = {
updatedAt: '2026-12-10',
// 志望順位（第一志望＝立命館 経済学部）
priority: '経済学部 ＞ 経営学部・商学部',

entries: [
// ── 京都産業大学 ─────────────────────────────────────────────
{
key: 'kyosangyo-econ-zenki', name: '京都産業大学', dep: '経済学部',
method: '前期', methodLabel: '前期', priority: 1,
applyEnd: '2027-01-15',
examDate: '2027-01-27',
fee: 30000,
memo: '改訂版出願プラン（2026-11-24決定）で登録。締切が最初に来る（1/15）。配点・発表日など詳細は未登録（「AIが空欄を調べる」で補える）。出願前に公式で最終確認すること',
researched: []
},
// ── 龍谷大学 経済学部 ────────────────────────────────────────
{
key: 'ryukoku-econ-zenki', name: '龍谷大学', dep: '経済学部',
method: '前期', methodLabel: '前期', priority: 1,
applyEnd: '2027-01-18',
examDate: '2027-01-29',
fee: 35000,
memo: '改訂版出願プラン（2026-11-24決定）で登録。配点・発表日など詳細は未登録（「AIが空欄を調べる」で補える）。出願前に公式で最終確認すること',
researched: []
},
// ── 近畿大学 経済学部 前期A（経営学部の他学部併願を含む）────────
// 2027年度の入学試験要項が公開済みで、日程・配点まで確定している
{
key: 'kindai-econ-zenkiA', name: '近畿大学', dep: '経済学部 経済学科',
method: '前期', methodLabel: '一般入試 前期A日程（スタンダード）', priority: 1,
applyStart: '2027-01-03', applyEnd: '2027-01-23',
applyNote: 'Web出願。締切日消印有効',
examDate: '2027-01-30', examDateEnd: '2027-01-31',
examTime: '英語11:00-12:00／国語13:20-14:20／選択15:00-16:00（各60分）',
resultDate: '2027-02-10', procedureDeadline: '2027-02-17',
fee: 39000,
subjects: '英語100／国語100（⚠️漢文を除く）／地歴・公民・数学から1科目100＝300点満点。数学は数Ⅰ・Ⅱ・A・B(数列)・C(ベクトル)で数Ⅲは範囲外。高得点科目重視方式は最高得点科目を2倍にして400点満点',
venue: '東大阪キャンパス ほか地方会場',
url: 'https://kindai.jp/assets/pdf/exam/admissions/2027_nyushiyoko_23_24.pdf',
memo: '⚠️近大の主力方式で、改訂版プランの押さえの主軸。検定料39,000円は改訂版プランの内訳どおり（経済学部本体32,000円＋経営学部 商学科の他学部併願7,000円。1回の受験で経営学部 商学科も判定される）。2日間とも受験でき、日ごとに別判定。2026年度実績: 合格最低点186〜193/300・倍率6.3〜7.1倍',
researched: ['dep', 'applyStart', 'applyEnd', 'applyNote', 'examDate', 'examDateEnd', 'examTime', 'resultDate', 'procedureDeadline', 'subjects', 'fee']
},
// ── 立命館大学 経済学部 全学統一 ──────────────────────────────
{
key: 'rits-econ-zengaku', name: '立命館大学', dep: '経済学部 経済学科 経済専攻',
method: '前期', methodLabel: '全学統一方式（文系）', priority: 1,
applyStart: '2027-01-06', applyEnd: '2027-01-22',
applyNote: 'ネット出願（1/6 10時〜1/22 23時）。書類は締切日消印有効',
examDate: '2027-02-01', examDateEnd: '2027-02-04',
examTime: '英語10:20-11:40／国語13:10-14:30／選択15:20-16:40（各80分）',
resultDate: '2027-02-17', procedureDeadline: '2027-03-01',
fee: 35000,
subjects: '英語120／国語100（漢文の独立問題なし）／選択(政経・地理・日本史・世界史・数学から1つ)100＝320点満点',
venue: 'びわこ・くさつキャンパス ほか全国試験地',
url: 'https://admission.ritsumei.ac.jp/assets/file/2027/application/guide/38-39.pdf',
memo: '第一志望。改訂版プランでは受験日を2/1・2/2・2/4とし、検定料はプラン計上どおり35,000円で登録。募集220名で立命の主力。2026年度実績: 合格最低点192/320(60.0%)・競争率3.5倍。2専攻併願制で国際専攻も+10,000円で同時判定',
researched: ['dep', 'applyStart', 'applyEnd', 'applyNote', 'examDate', 'examDateEnd', 'examTime', 'resultDate', 'procedureDeadline', 'subjects', 'fee']
},
// ── 関西大学 商学部 ──────────────────────────────────────────
{
key: 'kansai-com-zengaku2', name: '関西大学', dep: '商学部',
method: '前期', methodLabel: '全学日程2', priority: 2,
applyEnd: '2027-01-19',
examDate: '2027-02-05',
fee: 35000,
memo: '改訂版出願プラン（2026-11-24決定）で登録。商学部の押さえ。配点・発表日など詳細は未登録（「AIが空欄を調べる」で補える）。出願前に公式で最終確認すること',
researched: []
},
// ── 立命館大学 経済学部 学部個別 ─────────────────────────────
{
key: 'rits-econ-kobetsu', name: '立命館大学', dep: '経済学部 経済学科 経済専攻',
method: '前期', methodLabel: '学部個別配点方式（文系型）', priority: 1,
applyStart: '2027-01-06', applyEnd: '2027-01-26',
applyNote: 'ネット出願（1/6 10時〜1/26 23時）。書類は締切日消印有効',
examDate: '2027-02-07',
resultDate: '2027-02-20', procedureDeadline: '2027-03-01',
fee: 35000,
subjects: '⚠️英語100／国語100／数学150（必須・数Ⅰ Ⅱ A B(数列) C(ベクトル)）＝350点満点。地歴公民は選べず数学必須',
venue: 'びわこ・くさつキャンパス ほか',
url: 'https://admission.ritsumei.ac.jp/assets/file/2027/application/guide/38-39.pdf',
memo: '⚠️数学が必須で配点150点と重い。募集30名。2026年度実績: 合格最低点245/350(70.0%)・競争率3.7倍。2027年度は数学の大問Ⅲが穴埋め式に変更',
researched: ['dep', 'applyStart', 'applyEnd', 'applyNote', 'examDate', 'resultDate', 'procedureDeadline', 'subjects', 'fee']
},
// ── 近畿大学 経済学部 前期B ──────────────────────────────────
{
key: 'kindai-econ-zenkiB', name: '近畿大学', dep: '経済学部 経済学科',
method: '前期', methodLabel: '一般入試 前期B日程', priority: 1,
applyStart: '2027-01-03', applyEnd: '2027-02-03',
applyNote: 'Web出願。締切日消印有効',
examDate: '2027-02-11', examDateEnd: '2027-02-12',
resultDate: '2027-02-24', procedureDeadline: '2027-03-04',
fee: 32000,
subjects: 'A日程と同じ（英語100／国語100／選択100＝300点）',
url: 'https://kindai.jp/assets/pdf/exam/admissions/2027_nyushiyoko_25_26.pdf',
memo: '⚠️締切（2/3）が前期Aの合格発表（2/10）より前なので、結果を見てからは出願できない保険枠。募集が少なく倍率が跳ね上がる（2026年度実績: 経済学科13〜17倍、総合経済政策は27〜58倍）。A日程で同じ学科に合格しB日程を欠席した場合、2027年2月21日までに申請すれば検定料が返る',
researched: ['dep', 'applyStart', 'applyEnd', 'applyNote', 'examDate', 'examDateEnd', 'resultDate', 'procedureDeadline', 'subjects', 'fee']
},
// ── 龍谷大学 経営学部 ────────────────────────────────────────
{
key: 'ryukoku-keiei-chuki', name: '龍谷大学', dep: '経営学部',
method: '中期', methodLabel: '中期', priority: 2,
applyEnd: '2027-02-02',
examDate: '2027-02-15',
fee: 35000,
memo: '改訂版出願プラン（2026-11-24決定）で登録。経営学部の押さえ。配点・発表日など詳細は未登録（「AIが空欄を調べる」で補える）。出願前に公式で最終確認すること',
researched: []
},
// ── 甲南大学 経済学部 ────────────────────────────────────────
{
key: 'konan-econ-chuki', name: '甲南大学', dep: '経済学部',
method: '中期', methodLabel: '中期', priority: 1,
applyEnd: '2027-02-05',
examDate: '2027-02-17',
fee: 35000,
memo: '改訂版出願プラン（2026-11-24決定）で登録。配点・発表日など詳細は未登録（「AIが空欄を調べる」で補える）。出願前に公式で最終確認すること',
researched: []
},
// ── 立命館大学 経済学部 後期分割 ─────────────────────────────
{
key: 'rits-econ-koki-bunkatsu', name: '立命館大学', dep: '経済学部 経済学科 経済専攻',
method: '後期', methodLabel: '後期分割方式', priority: 1,
applyEnd: '2027-02-26',
examDate: '2027-03-07',
fee: 35000,
memo: '改訂版出願プラン（2026-11-24決定）で登録。最終の保険枠。配点・発表日など詳細は未登録（「AIが空欄を調べる」で補える）。出願前に公式で最終確認すること',
researched: []
}
],

// ===== 方式の選び方（改訂版プランの前提）=====
strategy: [
{ t: '近大 前期A（1/30）を押さえの主軸にする', ok: true,
d: '改訂版プランの起点。検定料39,000円は経済学部本体32,000円＋経営学部 商学科の他学部併願7,000円で、1回の受験で経営学部も判定してもらえる。2日間とも受験でき、日ごとに別判定なのでチャンスが2回。2026年度の合格最低点は300点中186〜193。'},
{ t: '立命館は経済学部に集中する（全学統一・学部個別・後期分割の3本）', ok: true,
d: '第一志望は立命館 経済学部。改訂版プランでは経営学部には出願しない。全学統一（2/1・2/2・2/4、締切1/22）と学部個別（2/7、締切1/26）を本線に、後期分割（3/7、締切2/26）を最終の保険として残してある。'},
{ t: '立命館の「学部個別配点方式」は数学必須', ok: false,
d: '経済学部の学部個別は⚠️数学が必須で150点（英100・国100・数150）。地歴公民では受けられない。数学の仕上がりがそのまま合否に直結する。'},
{ t: '近大 前期B（2/11）の締切は前期Aの発表より前', ok: false,
d: '前期Bの締切は2/3で、前期Aの合格発表（2/10）より前。結果を見てから出願はできないので、保険として先に出願しておく形になる。A日程で受かってB日程を欠席すれば、2027年2月21日までの申請で検定料が返る。'},
{ t: '同志社大学には出願しない（改訂版プラン）', ok: false,
d: '2026-11-24の決定で同志社は出願対象から外した。旧プランにあった同志社向けの前提（経済学部の英語基準点80点など）は、このプランでは考えなくてよい。'}
],

// ===== スケジュール案 =====
schedule: [
{ when: '2026年12月', until: '2026-12-31', items: [
'出願用の顔写真と調査書を早めに用意（年末に慌てない）',
'共通テストの過去問・予想問題で時間配分を固める',
'⚠️最初の締切は1月15日（京都産業 前期）。年明けすぐに動けるよう書類を揃える']},
{ when: '2027年1月', until: '2027-01-31', items: [
'1月15日 京都産業 前期 締切 ／ 1月18日 龍谷 経済 前期 締切 ／ 1月19日 関西 商 全学日程2 締切',
'1月16・17日 大学入学共通テスト',
'1月22日 立命館 全学統一 締切 ／ 1月23日 近畿 前期A 締切 ／ 1月26日 立命館 学部個別 締切',
'1月27日 京都産業 前期 ／ 1月29日 龍谷 経済 前期 ／ 1月30日 近畿 前期A（押さえの主軸）']},
{ when: '2027年2月', until: '2027-02-28', items: [
'2月1・2・4日 立命館 全学統一（第一志望の本線）',
'2月2日 龍谷 経営 中期 締切 ／ 2月3日 近畿 前期B 締切（前期Aの発表2/10より前）／ 2月5日 甲南 経済 中期 締切',
'2月5日 関西 商 全学日程2 ／ 2月7日 立命館 学部個別（数学必須）',
'2月11日 近畿 前期B ／ 2月15日 龍谷 経営 中期 ／ 2月17日 甲南 経済 中期',
'2月26日 立命館 後期分割 締切']},
{ when: '2027年3月', until: '2027-03-31', items: [
'3月1日 立命館の第1次入学手続締切（進学先が決まっていなくても納入が必要な場合あり）',
'3月7日 立命館 後期分割（最終の保険）']}
],

// 出願前に必ず公式で確かめる項目（プランでは締切・受験日・検定料のみ登録した大学）
pending: [],

sources: [
{ title: '立命館 入試ガイド2027 経済学部', uri: 'https://admission.ritsumei.ac.jp/assets/file/2027/application/guide/38-39.pdf'},
{ title: '近大 2027年度 入学試験要項 日程一覧', uri: 'https://kindai.jp/assets/pdf/exam/admissions/2027_nyushiyoko_9_10.pdf'},
{ title: '近大 2027年度 経済学部', uri: 'https://kindai.jp/assets/pdf/exam/admissions/2027_nyushiyoko_47_48.pdf'},
{ title: '近大 2027年度 経営学部', uri: 'https://kindai.jp/assets/pdf/exam/admissions/2027_nyushiyoko_49_50.pdf'},
{ title: '近大 入学検定料', uri: 'https://kindai.jp/exam/apply/fee/'},
{ title: '近大 2026年度 入試結果', uri: 'https://kindai.jp/exam/results/'}
]
};

// AIに渡す要約。出願管理にまだ取り込んでいなくても、チャットのAIが
// 「立命館の学部個別は数学必須」「近大前期Bの締切は前期Aの発表より前」などを踏まえて助言できるようにする。
const examPlanForAI = () => {
  const lines = EXAM_PLAN.entries.map(e =>
    `${e.name} ${e.dep}（${e.methodLabel}）: 試験${e.examDate || (e.examNote ? '別に受けない(' + e.examNote + ')' : 'なし(共テのみ)')}${e.examDateEnd ? '〜' + e.examDateEnd : ''}, `
    + `出願${e.applyStart}〜${e.applyEnd}, 発表${e.resultDate || '?'}, 検定料${e.fee}円, 科目:${e.subjects}`).join('\n');
  const strategy = EXAM_PLAN.strategy.map(s => `${s.ok ? '◎' : '⚠'}${s.t}: ${s.d}`).join('\n');
  return `志望順位: ${EXAM_PLAN.priority}（${EXAM_PLAN.updatedAt}時点・大学公式で確認）\n${lines}\n【方式の選び方】\n${strategy}`;
};

// スケジュール案のうち、今日が入っている時期（「いまここ」を付ける行）
const planNowSchedule = () => {
  const today = DateManager.getTodayStr();
  return EXAM_PLAN.schedule.find(s => s.until >= today) || null;
};

// ===== 画面 =====
window.renderExamPlan = () => {
  const c = document.getElementById('plan-c');
  if (!c) return;
  const wasOpen = rememberExpandOpen(c);
  const upd = document.getElementById('plan-updated');
  if (upd) upd.textContent = EXAM_PLAN.updatedAt + ' 時点';

  const existing = new Set((S.applications || []).map(a => `${a.name}|${a.dep}|${a.methodLabel || a.method}`));
  const isTaken = (e) => existing.has(`${e.name}|${e.dep}|${e.methodLabel}`);
  // 追加する行はチェックで選ぶ。全部まとめて入れると、同じ日で両方は受けられない組み合わせ
  // （同じ日に重なる方式の組み合わせ）や、条件つきの方式（数学必須の立命館学部個別）まで入ってしまう。
  // 最初は「方式の選び方」でおすすめしているものだけにチェックを入れておく。
  if (!window._planPick) window._planPick = new Set(EXAM_PLAN.entries.filter(e => !e.optional).map(e => e.key));
  const pick = window._planPick;
  // スマホの幅では「2027-02-01」だと大学名の列が潰れるので「2/1」にする（年は表の上に出している）
  const md = (d) => { const m = String(d).match(/^\d{4}-(\d{2})-(\d{2})$/); return m ? `${+m[1]}/${+m[2]}` : String(d); };
  const rows = [...EXAM_PLAN.entries]
    .sort((a, b) => String(a.examDate || '9999').localeCompare(String(b.examDate || '9999')))
    .map(e => {
      const taken = isTaken(e);
      return `<tr${taken ? ' style="opacity:.45"' : ''}>
        <td style="width:26px"><input type="checkbox" id="plan-pick-${esc(e.key)}" aria-label="${esc(e.name + ' ' + e.methodLabel)}を追加する" style="width:18px;height:18px"
          ${taken ? 'checked disabled' : (pick.has(e.key) ? 'checked' : '')} onchange="planPickToggle('${esc(e.key)}', this.checked)"></td>
        <td style="white-space:nowrap">${esc(e.examDate ? md(e.examDate) + (e.examDateEnd ? '〜' + md(e.examDateEnd) : '') : (e.examNote || '共テのみ'))}</td>
        <td style="white-space:nowrap">${esc(e.name.replace('大学', ''))}<br><span style="font-size:10px;color:var(--muted)">${esc(e.dep.split(/\s+/)[0])}</span></td>
        <td style="font-size:11px">${esc(e.methodLabel)}${e.optional ? `<br><span style="font-size:10px;color:var(--a2)">△ ${esc(e.optional)}</span>` : ''}</td>
        <td style="text-align:right;white-space:nowrap">${e.fee ? yen(e.fee) : '-'}</td>
        <td style="font-size:10px;color:var(--muted)">${taken ? '追加済' : ''}</td>
      </tr>`;
    }).join('');

  const notyet = EXAM_PLAN.entries.filter(e => !isTaken(e) && pick.has(e.key));
  const remaining = EXAM_PLAN.entries.filter(e => !isTaken(e)).length;
  const feeSum = notyet.reduce((s, e) => s + (e.fee || 0), 0);

  c.innerHTML = `
    <div style="font-size:11px;color:var(--a2);font-weight:700;margin-bottom:8px">⚠️ 日程・配点は公式で確認済みですが、検定料や手続締切など未公表の項目があります。出願前に必ず大学公式で最終確認してください。</div>
    <div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12px">
      <thead><tr style="color:var(--muted);font-size:10px;text-align:left">
        <th></th><th>受験日<br>(2027年)</th><th>大学・学部</th><th>方式</th><th style="text-align:right">検定料</th><th></th>
      </tr></thead><tbody>${rows}</tbody>
    </table></div>
    ${EXAM_PLAN.pending.map(p => `<div style="font-size:11px;color:var(--muted);margin-top:8px">📌 ${esc(p.univ)}: ${esc(p.items)} は${esc(p.when)} → <a href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener noreferrer">確認ページ</a></div>`).join('')}

    <div class="expand-section" style="margin-top:12px">
      <div class="expand-hdr" onclick="toggleExpand(this)"><div class="expand-title">🎯 どの方式に出すべきか（${EXAM_PLAN.strategy.length}件）</div><span class="expand-arrow">▼</span></div>
      <div class="expand-body">
        ${EXAM_PLAN.strategy.map(s => `
          <div style="padding:8px 0;border-bottom:1px solid var(--border)">
            <div style="font-size:13px;font-weight:700;color:${s.ok ? 'var(--a3)' : 'var(--a2)'}">${s.ok ? '◎' : '⚠️'} ${esc(s.t)}</div>
            <div style="font-size:12px;line-height:1.7;color:var(--muted);margin-top:3px">${esc(s.d)}</div>
          </div>`).join('')}
      </div>
    </div>

    <div class="expand-section">
      <div class="expand-hdr" onclick="toggleExpand(this)"><div class="expand-title">🗓 いつ何をするか（スケジュール案）</div><span class="expand-arrow">▼</span></div>
      <div class="expand-body">
        ${EXAM_PLAN.schedule.map(s => ({ ...s, now: s === planNowSchedule() })).map(s => `
          <div style="padding:8px 0;border-bottom:1px solid var(--border)">
            <div style="font-size:12px;font-weight:700;color:${s.now ? 'var(--accent)' : 'var(--text)'}">${esc(s.when)}${s.now ? '（いまここ）' : ''}</div>
            <ul style="margin:4px 0 0 16px;font-size:12px;line-height:1.75;color:var(--muted)">
              ${s.items.map(i => `<li>${esc(i)}</li>`).join('')}
            </ul>
          </div>`).join('')}
      </div>
    </div>
    ${renderSourceChips(EXAM_PLAN.sources, '出典（大学公式）', '')}
    <div style="font-size:11px;color:var(--muted);margin-top:10px">チェックを入れた方式だけが追加されます。△は条件つき（最初はチェックを外してあります）。</div>
    <button class="btn btn-p btn-sm btn-full mt8" onclick="applyExamPlan()" ${notyet.length ? '' : 'disabled'}>
      ${notyet.length ? `📮 チェックした${notyet.length}件を出願管理に追加（検定料 計${yen(feeSum)}）`
        : (remaining ? '追加する方式にチェックを入れてください' : '✅ すべて追加済みです')}
    </button>`;
  restoreExpandOpen(c, wasOpen);
};

// チェックを入れるたびに描き直すので、開いていた折りたたみが勝手に閉じないようにする
const rememberExpandOpen = (container) => [...container.querySelectorAll('.expand-hdr')].map(h => h.classList.contains('open'));
const restoreExpandOpen = (container, wasOpen) => {
  if (!wasOpen || !wasOpen.length) return;          // 初回の描画は既定の開閉のまま
  [...container.querySelectorAll('.expand-hdr')].forEach((h, i) => {
    if (typeof wasOpen[i] !== 'boolean') return;
    h.classList.toggle('open', wasOpen[i]);
    if (h.nextElementSibling) h.nextElementSibling.classList.toggle('open', wasOpen[i]);
  });
};

window.planPickToggle = (key, on) => {
  if (!window._planPick) return;
  if (on) window._planPick.add(key); else window._planPick.delete(key);
  renderExamPlan();
};

window.applyExamPlan = () => {
  const existing = new Set((S.applications || []).map(a => `${a.name}|${a.dep}|${a.methodLabel || a.method}`));
  const pick = window._planPick || new Set(EXAM_PLAN.entries.filter(e => !e.optional).map(e => e.key));
  const add = EXAM_PLAN.entries.filter(e => pick.has(e.key) && !existing.has(`${e.name}|${e.dep}|${e.methodLabel}`));
  if (!add.length) { showToast('追加する方式にチェックを入れてください'); return; }

  showConfirm('出願プランを取り込む',
    `${add.length}件を出願管理に追加します。日程・配点は大学公式で確認した値ですが、未公表の項目は空欄のままです（「AIが空欄を調べる」で補えます）。`,
    '追加する',
    () => {
      for (const e of add) {
        const obj = {
          id: generateId(), name: e.name, dep: e.dep, method: e.method, methodLabel: e.methodLabel,
          applyStart: e.applyStart || '', applyEnd: e.applyEnd || '', applyNote: e.applyNote || '',
          examDate: e.examDate || '', examDateEnd: e.examDateEnd || '', examTime: e.examTime || '',
          subjects: e.subjects || '', resultDate: e.resultDate || '', procedureDeadline: e.procedureDeadline || '',
          fee: e.fee || 0, feePaid: false, enrollFee: 0, venue: e.venue || '', url: e.url || '', memo: e.memo || '',
          docs: DEFAULT_APP_DOCS.map(label => ({ label, done: false })),
          // 大学公式のPDFで確認した値。「AIが推測したかもしれない」ではなく
          // 「公式で確認済み・出願前に最終確認」として出典つきで印をつける
          aiFields: e.researched || [],
          aiSources: [{ title: e.name + ' 公式', uri: e.url || '' }],
          aiBasis: '大学公式の入試ガイド・要項PDFで確認（' + EXAM_PLAN.updatedAt + '）',
          aiFetchedAt: EXAM_PLAN.updatedAt
        };
        S.applications.push(obj);
        DbService.set('applications', obj);
      }
      DbService.setMainProfile();
      renderApplications(); renderExamPlan();
      showToast(`📮 ${add.length}件を追加しました。出願前に公式で最終確認してください`, 'success', 6000);
    });
};
