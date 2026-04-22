
const tabs = document.querySelectorAll('.tab-btn');
const prefillPanel = document.getElementById('prefill-panel');
const decodePanel = document.getElementById('decode-panel');
tabs.forEach(btn => {
  btn.addEventListener('click', () => {
    tabs.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const target = btn.dataset.tab;
    prefillPanel.classList.toggle('active', target === 'prefill');
    decodePanel.classList.toggle('active', target === 'decode');
  });
});
const seqLen = document.getElementById('seqLen');
const layers = document.getElementById('layers');
const batch = document.getElementById('batch');
const heads = document.getElementById('heads');
const headDim = document.getElementById('headDim');
const precision = document.getElementById('precision');
const seqVal = document.getElementById('seqVal');
const layerVal = document.getElementById('layerVal');
const batchVal = document.getElementById('batchVal');
const headVal = document.getElementById('headVal');
const headDimVal = document.getElementById('headDimVal');
const precisionVal = document.getElementById('precisionVal');
const kvMb = document.getElementById('kvMb');
function updateKV() {
  seqVal.textContent = seqLen.value;
  layerVal.textContent = layers.value;
  batchVal.textContent = batch.value;
  headVal.textContent = heads.value;
  headDimVal.textContent = headDim.value;
  precisionVal.textContent = precision.value;
  const bytes = 2 * Number(layers.value) * Number(batch.value) * Number(heads.value) * Number(seqLen.value) * Number(headDim.value) * Number(precision.value);
  const mb = bytes / 1024 / 1024;
  kvMb.textContent = `${mb.toFixed(1)} MB`;
}
[seqLen, layers, batch, heads, headDim, precision].forEach(el => el.addEventListener('input', updateKV));
updateKV();

const promptTokens = document.getElementById('promptTokens');
const outputTokens = document.getElementById('outputTokens');
const concurrency = document.getElementById('concurrency');
const promptVal = document.getElementById('promptVal');
const outputVal = document.getElementById('outputVal');
const concVal = document.getElementById('concVal');
const ttftMetric = document.getElementById('ttftMetric');
const tpotMetric = document.getElementById('tpotMetric');
const e2eMetric = document.getElementById('e2eMetric');
const tpsMetric = document.getElementById('tpsMetric');
const sloLabel = document.getElementById('sloLabel');
const sloText = document.getElementById('sloText');
const sloNote = document.getElementById('sloNote');
const modeButtons = document.querySelectorAll('.mode-btn');
let currentMode = 'chat';
const sloMap = {
  chat: { label: '目前場景：即時聊天', ttft: 1.5, e2e: 8, note: '聊天最怕第一個字太久才出來' },
  copilot: { label: '目前場景：寫作 / 助理', ttft: 2.2, e2e: 12, note: '可接受稍微思考，但不能卡太久' },
  batch: { label: '目前場景：批次任務', ttft: 6, e2e: 35, note: '比較重視整體吞吐量而不是首字速度' }
};
modeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    modeButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentMode = btn.dataset.mode;
    updateBenchmark();
  });
});
function updateBenchmark() {
  promptVal.textContent = promptTokens.value;
  outputVal.textContent = outputTokens.value;
  concVal.textContent = concurrency.value;
  const p = Number(promptTokens.value);
  const o = Number(outputTokens.value);
  const c = Number(concurrency.value);
  const ttft = +(0.18 + p / 3000 + c * 0.08).toFixed(2);
  const tpot = +(0.025 + o / 30000 + c * 0.015).toFixed(3);
  const e2e = +(ttft + o * tpot).toFixed(2);
  const tps = +(((o * c) / e2e).toFixed(1));
  ttftMetric.textContent = `${ttft}s`;
  tpotMetric.textContent = `${tpot}s`;
  e2eMetric.textContent = `${e2e}s`;
  tpsMetric.textContent = `${tps}`;
  const slo = sloMap[currentMode];
  sloLabel.textContent = slo.label;
  sloText.textContent = `SLO 建議：TTFT ≤ ${slo.ttft}s，End-to-end ≤ ${slo.e2e}s`;
  sloNote.textContent = slo.note;
}
[promptTokens, outputTokens, concurrency].forEach(el => el.addEventListener('input', updateBenchmark));
updateBenchmark();
