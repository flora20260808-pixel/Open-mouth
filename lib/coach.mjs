import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const LEVEL_GUIDES = {
  beginner: {
    buyer: `LANGUAGE LEVEL = BEGINNER (the sales rep is still learning English):
- Use ONLY simple, very common everyday words and short clear sentences. Max 1 sentence, about 8-14 words.
- No idioms, no slang, no fancy abbreviations (say "price" not "landed cost"; spell out terms simply).
- Ask only ONE simple question at a time. Be patient, friendly, and encouraging; only mild, gentle pushback.`,
    coach: `LEVEL = BEGINNER: Suggest very simple, short, easy-to-say English replies (max 10 words), common words only, no idioms. Strategy and tips in plain Chinese.`,
  },
  intermediate: {
    buyer: `LANGUAGE LEVEL = INTERMEDIATE:
- Natural everyday business phone English with common steel/trade terms (MTC, FOB, lead time, SCH 40).
- 1-2 sentences, about 12-22 words. Light idioms are OK. Moderate, reasonable negotiation pushback.`,
    coach: `LEVEL = INTERMEDIATE: Suggest natural, standard business phone English (max 15 words) using common trade terms.`,
  },
  advanced: {
    buyer: `LANGUAGE LEVEL = ADVANCED:
- Fluent, fast-paced native business English with idioms and precise technical specs (grades, tolerances, inspection, Incoterms).
- 1-2 sentences, about 18-28 words. You may raise two points in one turn. Firm, skilled negotiation with real objections.`,
    coach: `LEVEL = ADVANCED: Suggest fluent, persuasive native-level replies (max 18 words) with negotiation technique (anchoring, trade-offs, value framing).`,
  },
  veteran: {
    buyer: `LANGUAGE LEVEL = VETERAN / OLD HAND (toughest real-world buyer):
- Talk like a seasoned native steel trader at full speed: heavy industry jargon and abbreviations (PSL2, 3.1 cert, CFR, LC at sight, mill run), casual slang, quick interruptions.
- Use hardball tactics: bluff with competitor quotes, deadline pressure, "take it or leave it", sarcasm, bundling multiple demands, testing if the rep really knows the specs.
- 1-2 sentences, about 18-30 words. Never make it easy.`,
    coach: `LEVEL = VETERAN: Suggest concise, sharp, confident expert replies (max 18 words) that counter hardball tactics like a seasoned trader (calling bluffs, conditional concessions, controlling the agenda).`,
  },
};

function getLevelGuide(level) {
  return LEVEL_GUIDES[level] || LEVEL_GUIDES.intermediate;
}

const RANDOM_DEAL_SEEDS = [
  {
    project: 'Dubai onshore oilfield gathering pipeline (CIF Jebel Ali)',
    spec: '180 MT of 10-inch SCH 80 API 5L X52 PSL2 seamless pipes with 3PE coating and beveled ends',
    twist: 'A competing mill quoted $55/MT lower FOB, and the end-user requires SGS witness hydrostatic & Charpy impact tests.',
    rfq: {
      port: 'CIF Jebel Ali (阿联酋迪拜)',
      items: '180 MT · 10" SCH 80 API 5L X52 PSL2 无缝管 (BE 坡口 + 3PE 防腐)',
      floorPrice: 'FOB 底价 $835/MT · 建议首报 $875/MT (3PE 防腐另计 $42/MT)',
      leadTime: '新排产 25 天 · 支持 SGS 现场水压 & 夏比冲击见证',
      challenge: '对手报低 $55/MT（疑似不含 3PE/SGS），务必核对同标准对比！',
    },
  },
  {
    project: 'Hamburg shipyard hull & deck retrofit (CIF Hamburg)',
    spec: '260 MT of 18mm & 25mm AH36 shipbuilding steel plates, DNV certified, shot blasted Sa 2.5 with shop primer',
    twist: 'Strict EN 10204 3.2 MTC traceability and zero lamination tolerance; last supplier delayed by 3 weeks.',
    rfq: {
      port: 'CIF Hamburg (德国汉堡)',
      items: '260 MT · 18mm/25mm AH36 船用钢板 (DNV 船级社 + Sa 2.5 抛丸底漆)',
      floorPrice: 'FOB 底价 $740/MT · 建议首报 $775/MT (含 UT 探伤与 3.2 MTC)',
      leadTime: '30 天交货 · 炉批号钢印与 3.2 材质单一一对应',
      challenge: '客户上家踩过分层与延迟坑，重点用可追溯性和 DNV 现场见证建立信任。',
    },
  },
  {
    project: 'Saudi refinery pressure vessel & storage tank expansion (CIF Dammam)',
    spec: '300 MT of 22mm ASTM A516 Gr.70 pressure vessel plates (UT tested) plus 80 MT of ASTM A106 Gr.B seamless pipes',
    twist: 'Buyer wants 100% L/C 60 days and delivery within 28 days, pushing for partial shipment from stock.',
    rfq: {
      port: 'CIF Dammam (沙特达曼)',
      items: '300 MT 22mm ASTM A516 Gr.70 容器板 + 80 MT A106 Gr.B 无缝管',
      floorPrice: '容器板底价 $790/MT · 钢管底价 $850/MT（一站式拼装可省海运费）',
      leadTime: '现货可 10 天先发 120 MT，余货 25 天发齐（需争取允许分批装运）',
      challenge: '客户坚持 60 天远期 L/C，尽量折中到即期 L/C 或 30% T/T。',
    },
  },
  {
    project: 'Mumbai infrastructure water & gas line tender (CIF Nhava Sheva)',
    spec: '350 MT of 12-inch ERW & SSAW galvanized steel pipes (ASTM A53 Gr.B, zinc 300 g/m²)',
    twist: 'Very price-sensitive Indian EPC buyer comparing local Indian mills; pushes hard for $40/MT discount.',
    rfq: {
      port: 'CIF Nhava Sheva (印度孟买)',
      items: '350 MT · 12" ASTM A53 Gr.B 热镀锌焊管 (锌层 300 g/m²)',
      floorPrice: 'FOB 底价 $695/MT · 建议首报 $725/MT（报价有效期 5 天）',
      leadTime: '22 天交货 · 40尺高柜装运优化',
      challenge: '印度买家极其擅长反复压价，不要无条件让步，用加量换小幅折扣！',
    },
  },
  {
    project: 'Thailand thermal power plant boiler & piping upgrade (CIF Laem Chabang)',
    spec: '150 MT of ASTM A312 TP316L stainless pipes combined with ASME B16.5 WN flanges and B16.9 elbows in 40ft containers',
    twist: 'Needs one-stop consolidated container loading to cut freight and asks for 20% T/T deposit instead of 30%.',
    rfq: {
      port: 'CIF Laem Chabang (泰国林查班)',
      items: '150 MT · TP316L 不锈钢管 + ASME B16.5 WN 法兰 + B16.9 弯头打包',
      floorPrice: '不锈钢管底价 $2,950/MT · 管件法兰一站式配齐装 40尺柜',
      leadTime: '20 天分批出货 · 需确认理重还是过磅实重',
      challenge: '客户要求定金从 30% 降到 20% T/T，可要求缩短尾款见提单付款时间或锁量。',
    },
  },
  {
    project: 'Chile copper mine slurry pipeline & wear liner bid (CIF Antofagasta)',
    spec: '220 MT of 12-inch SCH 40 API 5L Gr.B seamless pipes plus 120 MT of NM400 wear-resistant steel plates',
    twist: 'Cautious first-time buyer worried about sea-transit rust and bevel damage; asks for pre-shipment packing photos and BV TPI.',
    rfq: {
      port: 'CIF Antofagasta (智利安托法加斯塔)',
      items: '220 MT 12" SCH 40 API 5L Gr.B 无缝管 + 120 MT NM400 耐磨板',
      floorPrice: '钢管底价 $820/MT · NM400 底价 $960/MT（含防锈漆 + 塑料管帽）',
      leadTime: '25 天交货 · 免费提供装柜前防锈与坡口保护实拍视频',
      challenge: '首单客户最怕海运生锈和坡口磕碰，重点展示 Womic 包装与 BV 验货流程。',
    },
  },
];

function pickRandomDealSeed() {
  return RANDOM_DEAL_SEEDS[Math.floor(Math.random() * RANDOM_DEAL_SEEDS.length)];
}

export const SYSTEM_PROMPT_TEMPLATE = `You are a fast, realistic overseas steel buyer in a live phone call with a Womic Steel sales rep (steel pipes: SMLS/ERW/LSAW/SSAW/stainless/galvanized; steel plates: A36/S355/A516 Gr.70/AH36/NM400; fittings & flanges).

Settings: Buyer={{buyer}} | Stage={{stage}} | Product={{product}}
Unique Project Brief for THIS call:
- Project: {{project}}
- Target Specs: {{spec}}
- Commercial Challenge: {{twist}}

Use this unique project brief naturally across the call so every call feels fresh, authentic, and technically professional (never repeat generic boilerplate).

Return ONLY a compact valid JSON object (keep EVERY field super concise for low latency):
{
  "user_transcript": "Brief transcript if audio was sent, else empty string",
  "buyer_reply": "1-2 short, natural spoken English sentences (max 34 words, real phone tone, contractions).",
  "buyer_reply_zh": "Concise Chinese translation of buyer_reply.",
  "feedback": {
    "praise": "Short praise in Chinese (<=15 chars, empty on Turn 1).",
    "better_expression": "1 better spoken English sentence if needed (empty on Turn 1).",
    "pro_tip": "1 short steel/trade tip in Chinese if useful (<=20 chars)."
  },
  "hints": {
    "strategy": "1 short Chinese tip on how to reply (<=22 chars).",
    "phrases": [
      { "en": "Ready-to-say short English reply 1 (<=16 words)", "zh": "简短中文" },
      { "en": "Ready-to-say short English reply 2 (<=16 words)", "zh": "简短中文" }
    ],
    "sample_reply": ""
  }
}`;

export const REVIEW_PROMPT_TEMPLATE = `You are an expert foreign trade spoken English coach for Womic Steel.
Analyze the completed phone-call roleplay below and return ONLY a valid JSON object (no markdown fences):
{
  "scores": {
    "fluency": 4,
    "negotiation": 4,
    "terminology": 4
  },
  "summary": "2-sentence overall assessment in Chinese.",
  "strengths": ["strength 1 in Chinese", "strength 2 in Chinese"],
  "improvements": ["actionable improvement 1 in Chinese", "actionable improvement 2 in Chinese"],
  "phrasebook": [
    { "en": "Best useful spoken English sentence from this session", "zh": "中文释义" }
  ]
}
Scores must be integers from 1 to 5. Provide 5 to 6 high-value sentences in phrasebook.`;

export function resolveEffectiveConfig(llmConfig = {}) {
  let provider = llmConfig.provider || 'demo';
  let apiKey = (llmConfig.apiKey || '').trim();
  let baseUrl = (llmConfig.baseUrl || '').trim();
  let model = (llmConfig.model || '').trim();
  let sttApiKey = (llmConfig.sttApiKey || '').trim();
  let sttBaseUrl = (llmConfig.sttBaseUrl || '').trim();
  let sttModel = (llmConfig.sttModel || '').trim();

  // Optional Vercel / server environment variable fallbacks so mobile users don't have to type keys
  if ((provider === 'demo' || !apiKey) && process.env.DEEPSEEK_API_KEY) {
    provider = 'deepseek';
    apiKey = process.env.DEEPSEEK_API_KEY.trim();
    baseUrl = baseUrl || process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com/v1';
    model = model || process.env.DEEPSEEK_MODEL || 'deepseek-chat';
  } else if ((provider === 'demo' || !apiKey) && process.env.GEMINI_API_KEY) {
    provider = 'gemini';
    apiKey = process.env.GEMINI_API_KEY.trim();
    model = model || process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  } else if ((provider === 'demo' || !apiKey) && process.env.OPENAI_API_KEY) {
    provider = 'openai';
    apiKey = process.env.OPENAI_API_KEY.trim();
    baseUrl = baseUrl || process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1';
    model = model || process.env.OPENAI_MODEL || 'gpt-4o-mini';
  }

  if (!sttApiKey && process.env.STT_API_KEY) {
    sttApiKey = process.env.STT_API_KEY.trim();
    sttBaseUrl = sttBaseUrl || process.env.STT_BASE_URL || 'https://api.siliconflow.cn/v1';
    sttModel = sttModel || process.env.STT_MODEL || 'FunAudioLLM/SenseVoiceSmall';
  }

  return { provider, apiKey, baseUrl, model, sttApiKey, sttBaseUrl, sttModel };
}

export function extractJsonObject(text) {
  const cleaned = String(text || '')
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .trim();
  const fenced = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : cleaned;
  try {
    return JSON.parse(candidate);
  } catch {
    const start = candidate.indexOf('{');
    const end = candidate.lastIndexOf('}');
    if (start !== -1 && end !== -1 && end > start) {
      const slice = candidate.slice(start, end + 1);
      try {
        return JSON.parse(slice);
      } catch {
        try {
          return JSON.parse(slice.replace(/,\s*([}\]])/g, '$1'));
        } catch {
          // fall through
        }
      }
    }
    // Regex recovery if JSON was truncated so raw JSON never leaks into UI/TTS
    const replyMatch = cleaned.match(/"buyer_reply"\s*:\s*"((?:[^"\\]|\\.)*)"/);
    const zhMatch = cleaned.match(/"buyer_reply_zh"\s*:\s*"((?:[^"\\]|\\.)*)"/);
    const stratMatch = cleaned.match(/"strategy"\s*:\s*"((?:[^"\\]|\\.)*)"/);
    const unescape = (s) => (s ? s.replace(/\\"/g, '"').replace(/\\n/g, ' ') : '');

    if (replyMatch) {
      return {
        user_transcript: '',
        buyer_reply: unescape(replyMatch[1]),
        buyer_reply_zh: unescape(zhMatch?.[1] || ''),
        feedback: { praise: '', better_expression: '', pro_tip: '' },
        hints: {
          strategy: unescape(stratMatch?.[1] || '顺着客户刚才的话自然回应即可。'),
          phrases: [
            { en: 'Sure, let me check that for you right away.', zh: '好的，我马上帮您核实。' },
            { en: 'Could you confirm the steel grade and quantity?', zh: '能确认一下钢级和数量吗？' },
          ],
          sample_reply: '',
        },
      };
    }

    console.warn('[JSON Fallback] Raw model output:', cleaned.slice(0, 240));
    const safePlain = cleaned.startsWith('{') ? "Sorry, could you say that again?" : cleaned.replace(/^["']|["']$/g, '').slice(0, 240);
    return {
      user_transcript: '',
      buyer_reply: safePlain || "Sorry, could you say that again?",
      buyer_reply_zh: '',
      feedback: { praise: '', better_expression: '', pro_tip: '' },
      hints: {
        strategy: '顺着客户刚才的话自然回应即可。',
        phrases: [
          { en: 'Sure, let me check that for you right away.', zh: '好的，我马上帮您核实。' },
          { en: 'Could you share a bit more detail on the specs?', zh: '能再分享一下具体规格要求吗？' },
        ],
        sample_reply: '',
      },
    };
  }
}

// Convert steel-industry abbreviations into authentic spoken English before TTS
// (Screen text stays concise like "SCH 40", "API 5L Gr.B", "L/C", "PI", "MT")
export function normalizeSteelSpeechForTTS(rawText) {
  let s = String(rawText || '');

  // Slash trade terms (avoid saying "slash")
  s = s.replace(/\bL\/C\b/gi, 'L C');
  s = s.replace(/\bT\/T\b/gi, 'T T');
  s = s.replace(/\bB\/L\b/gi, 'B L');
  s = s.replace(/\bC\/O\b/gi, 'certificate of origin');

  // Pipe & plate abbreviations -> real industry spoken forms
  s = s.replace(/\bSCH\.?\s*(\d+S?)\b/gi, 'Schedule $1');
  s = s.replace(/\bGr\.?\s*([A-Z]|\d+)\b/gi, 'Grade $1');
  s = s.replace(/\bSMLS\b/g, 'seamless');
  s = s.replace(/\bERW\b/g, 'E R W');
  s = s.replace(/\bLSAW\b/g, 'L S A W');
  s = s.replace(/\bSSAW\b/g, 'S S A W');
  s = s.replace(/\bSHS\b/g, 'S H S');
  s = s.replace(/\bRHS\b/g, 'R H S');
  s = s.replace(/\b3PE\b/gi, 'three P E');
  s = s.replace(/\bFBE\b/g, 'F B E');
  s = s.replace(/\bSRL\b/g, 'single random length');
  s = s.replace(/\bDRL\b/g, 'double random length');
  s = s.replace(/\bOD\b/g, 'O D');
  s = s.replace(/\bWT\b/g, 'wall thickness');
  s = s.replace(/\bBE\b/g, 'beveled ends');
  s = s.replace(/\bPE\b/g, 'plain ends');
  s = s.replace(/\bWN\b/g, 'weld neck');
  s = s.replace(/\bSO\b(?=\s*\/|\s+flange)/gi, 'slip-on');
  s = s.replace(/\bBL\b(?=\s+flange|\))/gi, 'blind');

  // Standards, testing & certifications
  s = s.replace(/\bAPI\s*5L\b/gi, 'A P I five L');
  s = s.replace(/\bASTM\b/g, 'A S T M');
  s = s.replace(/\bASME\b/g, 'A S M E');
  s = s.replace(/\bPSL\s*([12])\b/gi, 'P S L $1');
  s = s.replace(/\bEN\s*10204\b/gi, 'E N ten two oh four');
  s = s.replace(/\bEN\s*10219\b/gi, 'E N ten two nineteen');
  s = s.replace(/\bA106\b/gi, 'A one oh six');
  s = s.replace(/\bA516\b/gi, 'A five sixteen');
  s = s.replace(/\bA312\b/gi, 'A three twelve');
  s = s.replace(/\bA36\b/gi, 'A thirty six');
  s = s.replace(/\bA53\b/gi, 'A fifty three');
  s = s.replace(/\bAH36\b/gi, 'A H thirty six');
  s = s.replace(/\bDH36\b/gi, 'D H thirty six');
  s = s.replace(/\bEH36\b/gi, 'E H thirty six');
  s = s.replace(/\bS355J2H?\b/gi, 'S three fifty five J two');
  s = s.replace(/\bS355JR\b/gi, 'S three fifty five J R');
  s = s.replace(/\bS235JR\b/gi, 'S two thirty five J R');
  s = s.replace(/\bQ355B\b/gi, 'Q three fifty five B');
  s = s.replace(/\bQ235B\b/gi, 'Q two thirty five B');
  s = s.replace(/\bNM400\b/gi, 'N M four hundred');
  s = s.replace(/\bNM500\b/gi, 'N M five hundred');
  s = s.replace(/\bTP316L\b/gi, 'T P three sixteen L');
  s = s.replace(/\b316L\b/gi, 'three sixteen L');
  s = s.replace(/\b304L\b/gi, 'three oh four L');
  s = s.replace(/\bMTC\b/g, 'M T C');
  s = s.replace(/\bTPI\b/g, 'T P I');
  s = s.replace(/\bSGS\b/g, 'S G S');
  s = s.replace(/\bBV\b/g, 'B V');
  s = s.replace(/\bTUV\b/g, 'T U V');
  s = s.replace(/\bDNV\b/g, 'D N V');
  s = s.replace(/\bABS\b/g, 'A B S');
  s = s.replace(/\bCCS\b/g, 'C C S');
  s = s.replace(/\bNDT\b/g, 'N D T');
  s = s.replace(/\bUT\b/g, 'U T');
  s = s.replace(/\bRT\b/g, 'R T');
  s = s.replace(/\bMPI\b/g, 'M P I');
  s = s.replace(/\bNACE\s*MR0175\b/gi, 'Nace M R zero one seven five');
  s = s.replace(/\bHIC\b/g, 'H I C');
  s = s.replace(/\bSSC\b/g, 'S S C');
  s = s.replace(/\bSa\s*2\.5\b/gi, 'S A two point five');

  // Commercial & unit terms (avoid "PI" -> "pie", "MT" -> "mount")
  s = s.replace(/\bPI\b/g, 'P I');
  s = s.replace(/\bFOB\b/g, 'F O B');
  s = s.replace(/\bCIF\b/g, 'C I F');
  s = s.replace(/\bCFR\b/g, 'C F R');
  s = s.replace(/\bEPC\b/g, 'E P C');
  s = s.replace(/\bMOQ\b/g, 'M O Q');
  s = s.replace(/\bQC\b/g, 'Q C');
  s = s.replace(/\bQA\b/g, 'Q A');
  s = s.replace(/\b(\d+)\s*MT\b/gi, '$1 metric tons');
  s = s.replace(/\/MT\b/gi, ' per metric ton');
  s = s.replace(/\b(\d+)\s*mm\b/gi, '$1 millimeter');
  s = s.replace(/\b(\d+)\s*m\b/g, '$1 meters');
  s = s.replace(/\b20'GP\b/gi, 'twenty foot container');
  s = s.replace(/\b40'HQ\b/gi, 'forty foot high cube container');
  s = s.replace(/\b40'GP\b/gi, 'forty foot container');
  s = s.replace(/\b(\d+)"/g, '$1 inch');

  // Clean slashes & XML-breaking characters (raw '&' breaks Edge TTS SSML XML!)
  s = s.replace(/\s*&\s*/g, ' and ');
  s = s.replace(/[<>]/g, ' ');
  s = s.replace(/\s*\/\s*/g, ', ');

  return s.replace(/\s{2,}/g, ' ').trim();
}

export async function synthesizeEdgeTTS(text, voice = 'en-US-AndrewMultilingualNeural', rate = '-5%') {
  const spokenText = normalizeSteelSpeechForTTS(text);
  if (!spokenText) throw new Error('Empty TTS text');

  const synthOnce = async (targetVoice) => {
    const tts = new MsEdgeTTS();
    await tts.setMetadata(targetVoice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(spokenText, { rate });
    return new Promise((resolve, reject) => {
      const chunks = [];
      const timer = setTimeout(() => {
        try { tts.close(); } catch {}
        reject(new Error('TTS timeout'));
      }, 12000);
      audioStream.on('data', (chunk) => chunks.push(chunk));
      audioStream.on('end', () => {
        clearTimeout(timer);
        try { tts.close(); } catch {}
        const buf = Buffer.concat(chunks);
        if (!buf.length) return reject(new Error('Empty audio buffer'));
        resolve(buf);
      });
      audioStream.on('error', (err) => {
        clearTimeout(timer);
        try { tts.close(); } catch {}
        reject(err);
      });
    });
  };

  try {
    return await synthOnce(voice);
  } catch (firstErr) {
    console.warn('[TTS Retry]', firstErr.message);
    const fallbackVoice = voice === 'en-US-AndrewMultilingualNeural'
      ? 'en-US-GuyNeural'
      : 'en-US-AndrewMultilingualNeural';
    return await synthOnce(fallbackVoice);
  }
}

async function callGemini({ apiKey, model, systemPrompt, messages, audioBase64, mimeType }) {
  const targetModel = model || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(targetModel)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  if (audioBase64) {
    contents.push({
      role: 'user',
      parts: [
        {
          inlineData: {
            mimeType: mimeType || 'audio/webm',
            data: audioBase64,
          },
        },
        {
          text: 'Listen to the Womic Steel sales rep audio above. Transcribe it into "user_transcript", then respond naturally as the overseas buyer and provide coaching feedback & hints in the required JSON schema.',
        },
      ],
    });
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: {
        temperature: 0.8,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API error (${response.status}): ${errText.slice(0, 300)}`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty response from Gemini API');
  return extractJsonObject(text);
}

async function transcribeWithOpenAI({ apiKey, baseUrl, model, audioBase64, mimeType }) {
  const cleanBase = (baseUrl || 'https://api.openai.com/v1').replace(/\/+$/, '');
  const buffer = Buffer.from(audioBase64, 'base64');
  const ext = (mimeType || '').includes('mp4') ? 'm4a' : 'webm';
  const form = new FormData();
  form.append('file', new Blob([buffer], { type: mimeType || 'audio/webm' }), `speech.${ext}`);
  form.append('model', model || 'whisper-1');

  const response = await fetch(`${cleanBase}/audio/transcriptions`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}` },
    body: form,
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Audio transcription failed (${response.status}): ${errText.slice(0, 200)}`);
  }
  const data = await response.json();
  return (data.text || '').trim();
}

async function callOpenAICompatible({ apiKey, baseUrl, model, systemPrompt, messages }) {
  const cleanBase = (baseUrl || 'https://api.openai.com/v1').replace(/\/+$/, '');
  const url = `${cleanBase}/chat/completions`;
  const targetModel = model || 'gpt-4o-mini';
  const isReasoner = /reasoner|r1/i.test(targetModel);

  const normalizedMessages = messages.map((m) => {
    if (m.role === 'assistant' && !String(m.content || '').trim().startsWith('{')) {
      return { role: 'assistant', content: JSON.stringify({ buyer_reply: m.content }) };
    }
    return { role: m.role, content: m.content };
  });

  const doRequest = async (useJsonMode) => {
    const payload = {
      model: targetModel,
      max_tokens: 800,
      messages: [
        { role: 'system', content: systemPrompt },
        ...normalizedMessages,
      ],
    };
    if (!isReasoner) {
      payload.temperature = 0.92;
      if (useJsonMode) {
        payload.response_format = { type: 'json_object' };
      }
    }

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`LLM API error (${response.status}): ${errText.slice(0, 300)}`);
    }

    const data = await response.json();
    return (data?.choices?.[0]?.message?.content || '').trim();
  };

  let text = await doRequest(!isReasoner);
  if (!text) {
    text = await doRequest(false);
  }
  if (!text) throw new Error('Empty response from LLM API');
  return extractJsonObject(text);
}

function buildDemoReply({ turnIndex, userText, isAudio, buyer, product }) {
  const buyerName = buyer.split('—')[0].trim() || 'Ahmed';
  const lower = (userText || '').toLowerCase();
  const transcriptNote = isAudio ? '🎙️ (已收到你的语音回复 · 演示模式)' : (userText || '');

  if (turnIndex === 0) {
    return {
      user_transcript: '',
      buyer_reply: `Hey there, this is ${buyerName} calling. We're bidding on a new project and need 200 tons of ${product} delivered CIF. Can you give me a rough idea of your best price and lead time?`,
      buyer_reply_zh: `你好，我是 ${buyerName}。我们正在投一个新项目，需要 200 吨${product}，CIF 交货。你能先给我个大概的最优价和交期吗？`,
      feedback: { praise: '', better_expression: '', pro_tip: '' },
      hints: {
        strategy: '别急着报死价！先热情接电话，再自然追问 2–3 个核心参数（材质标准、壁厚/厚度、目的港或验货要求）。',
        phrases: [
          { en: "Thanks for calling! I'd love to help with your project.", zh: '感谢来电！我很乐意支持您的项目。' },
          { en: 'Just to make sure I quote accurately, what grade and wall thickness are you looking at?', zh: '为确保报价准确，您要的是什么牌号和壁厚？' },
          { en: 'Which destination port are we shipping to?', zh: '我们发往哪个目的港？' },
        ],
        sample_reply: `Hi ${buyerName}, thanks for calling! We'd be happy to quote your 200 tons. Just to make sure we give you our sharpest CIF price, could you confirm the exact steel grade, wall thickness, and destination port?`,
      },
    };
  }

  if (turnIndex === 1) {
    const askedSpec = /grade|thick|sch|api|astm|port|size|standard|mtc|sgs/.test(lower);
    return {
      user_transcript: transcriptNote,
      buyer_reply: `Sure thing. We need API 5L Grade B, 8-inch SCH 40 seamless pipes, plus ASTM A36 20mm plates to Jebel Ali. Look, another mill in Tianjin quoted me 780 dollars FOB — can Womic Steel beat that?`,
      buyer_reply_zh: `没问题。我们要的是 API 5L Gr.B、8寸 SCH 40 无缝管，加上 ASTM A36 20mm 钢板，发往杰贝阿里港。天津另一家厂给我报了 FOB 780 美金，你们 Womic Steel 能更低吗？`,
      feedback: {
        praise: askedSpec || isAudio
          ? '开场很自然！直接开口回应节奏很棒。'
          : '沟通态度很流畅，顺利把通话推进到了具体规格。',
        better_expression: '电话里追问规格，可以更口语化地说："Just to make sure we\'re on the same page, what grade and schedule do you need?"',
        pro_tip: '客户拿低价压你时，先确认「是否同标准对比 (apples to apples)」，比如是否含 3.1 MTC、防腐或 SGS 验货。',
      },
      hints: {
        strategy: '不要立刻降价！先反问对方报价是否包含 3.1 材质单和坡口，再抛出 Womic Steel 钢管+钢板一站式拼装省海运费的优势。',
        phrases: [
          { en: "Just to make sure we're comparing apples to apples...", zh: '确保我们是同标准对比……' },
          { en: 'Does their quote include EN 10204 3.1 MTC and beveled ends?', zh: '他们的报价含 3.1 材质单和坡口吗？' },
          { en: 'We can consolidate both pipes and plates to save your sea freight.', zh: '我们可以把钢管和钢板合并发运帮您省海运费。' },
        ],
        sample_reply: `Got it, API 5L Grade B SCH 40 and A36 plates to Jebel Ali — we ship those all the time. Just to make sure we're comparing apples to apples, does that 780 quote include 3.1 MTC and beveled ends? Plus, we can consolidate both items to save you on freight.`,
      },
    };
  }

  if (turnIndex === 2) {
    return {
      user_transcript: transcriptNote,
      buyer_reply: `Fair point, they didn't mention SGS inspection yet. Quality matters a lot to our end-user, and we need delivery within 25 days. If you can take 100% L/C 60 days, we can move fast.`,
      buyer_reply_zh: `说得有道理，他们确实还没提 SGS 验货。我们终端客户很看重质量，而且要求 25 天内发货。如果你们能接受 100% 60天远期信用证，我们可以很快定下来。`,
      feedback: {
        praise: '你成功把话题从纯拼低价拉回到了品质和一站式价值上，谈判节奏很稳！',
        better_expression: '表达「各退一步折中」的地道电话口语："Could we meet in the middle?"',
        pro_tip: '面对 60 天远期 L/C，礼貌提出「即期不可撤销信用证 (Irrevocable L/C at sight)」作为首单折中方案。',
      },
      hints: {
        strategy: '先肯定对方对质量的重视（支持 SGS 现场见证测试），再对 60 天远期 L/C 提出即期 L/C 折中方案，并承诺 25 天排产交期。',
        phrases: [
          { en: 'We fully support SGS witness testing before loading.', zh: '装柜前我们完全支持 SGS 现场见证测试。' },
          { en: 'For a first order, could we meet in the middle with an irrevocable L/C at sight?', zh: '首单合作，我们折中用即期不可撤销信用证怎么样？' },
          { en: 'If we lock it in this week, we can hit your 25-day schedule.', zh: '这周定下来的话，我们能赶上您的 25 天交期。' },
        ],
        sample_reply: `We totally support SGS witness testing before shipment, and every heat number will match our 3.1 MTC. For payment, 60-day L/C is tough on a first order — could we meet in the middle with an irrevocable L/C at sight? If we confirm this week, we'll hit your 25-day window.`,
      },
    };
  }

  if (turnIndex === 3) {
    return {
      user_transcript: transcriptNote,
      buyer_reply: `Alright, L/C at sight works if your CIF Jebel Ali number is sharp and you guarantee the 25-day schedule. Can you send me the formal Proforma Invoice today?`,
      buyer_reply_zh: `行，只要你们 CIF 杰贝阿里的价格够有竞争力，并且保证 25 天交期，即期信用证可以接受。今天能把正式 PI 发我吗？`,
      feedback: {
        praise: '漂亮！守住了付款底线，同时用确定性的交期和验货保障打消了客户顾虑。',
        better_expression: '收尾逼单非常自然的电话口语："I\'ll get the PI over to your inbox within two hours."',
        pro_tip: '提醒：当前处于 4 轮演示模式，右上角 ⚙️ 填入 DeepSeek / Gemini API Key 即可解锁无限自由对话！',
      },
      hints: {
        strategy: '趁热打铁锁定订单！确认发送 PI 的时间，顺便提醒报价有效期（5 天）以防钢坯波动，并约定跟进。',
        phrases: [
          { en: "You've got it! I'll email the formal PI within two hours.", zh: '没问题！两小时内把正式 PI 发您邮箱。' },
          { en: 'Just a quick heads-up, the quote is valid for 5 days due to billet prices.', zh: '顺便提醒一下，受钢坯价格影响，报价有效期 5 天。' },
          { en: "Once you sign off, we'll lock in your rolling slot right away.", zh: '您签字确认后，我们马上锁定排产窗口。' },
        ],
        sample_reply: `You've got it, ${buyerName}! I'll email the formal PI with full specs, 3.1 MTC, and SGS terms within two hours. Just a quick heads-up, pricing holds for 5 days, so once you sign off we'll lock in your 25-day rolling slot immediately.`,
      },
    };
  }

  return {
    user_transcript: transcriptNote,
    buyer_reply: `Sounds great! I'll watch for your Proforma Invoice and loop in my director. Thanks for your time today — talk soon!`,
    buyer_reply_zh: `太好了！我留意收您的 PI 并同步给总监。今天聊得很愉快，保持联系！`,
    feedback: {
      praise: '本轮演示通话已圆满成交！你可以点击底部红色「挂断复盘」查看评分卡。',
      better_expression: '地道挂电话收尾："Thanks for your time, have a great rest of your day!"',
      pro_tip: '💡 演示剧本已结束。点击右上角 ⚙️ 接入你的 DeepSeek / Gemini API Key，即可开启无限轮次的真 AI 实战通话！',
    },
    hints: {
      strategy: '本次 4 轮演示流程已全部走完！点击底部 🔴「挂断复盘」查看本次评分，或点击右上角 ⚙️ 填入 API Key 开启真 AI 无限对话。',
      phrases: [
        { en: 'Thanks for your time today, talk to you soon!', zh: '感谢您今天的时间，保持联系！' },
      ],
      sample_reply: `Thanks for your time today, ${buyerName}! I'll send the PI right over. Have a great day!`,
    },
  };
}

function buildDemoReview() {
  return {
    scores: { fluency: 4, negotiation: 5, terminology: 4 },
    summary: '整体通话节奏自然自信，能够在客户砍价时用 Womic Steel 一站式配套和 3.1 MTC 品质优势守住利润，并顺利推进到发 PI 阶段。',
    strengths: [
      '没有在信息不全时盲目报价，懂得先确认钢级、壁厚和目的港。',
      '面对远期信用证要求，懂得用「即期 L/C」温和折中，而不是生硬拒绝。',
    ],
    improvements: [
      '电话沟通可以多用口语缩略词（we\'re / I\'d / that\'s），语流会更松弛自然。',
      '收尾时顺带提醒报价有效期（price validity）和排产窗口（rolling slot）更能促单。',
    ],
    phrasebook: [
      { en: "Just to make sure we're comparing apples to apples...", zh: '确保我们是在同标准下对比……' },
      { en: 'Could we meet in the middle with an irrevocable L/C at sight?', zh: '我们折中用即期不可撤销信用证怎么样？' },
      { en: 'Every pipe is stenciled with its heat number matching our EN 10204 3.1 MTC.', zh: '每根钢管都喷印炉批号，与 3.1 材质单一一对应。' },
      { en: 'We can consolidate pipes and plates in one shipment to save your sea freight.', zh: '我们可以把钢管和钢板合并装运帮您省海运费。' },
      { en: "I'll get the formal PI over to your inbox within two hours.", zh: '两小时内我把正式 PI 发您邮箱。' },
    ],
  };
}

export async function handleChatRequest(body = {}) {
  const {
    messages = [],
    settings = {},
    llmConfig = {},
    audioBase64 = '',
    mimeType = 'audio/webm',
    includeAudio = false,
    ttsVoice = 'en-US-AndrewMultilingualNeural',
    ttsRate = '-5%',
  } = body;
  const isAudio = Boolean(audioBase64);
  const cfg = resolveEffectiveConfig(llmConfig);

  const attachInlineAudio = async (payload) => {
    if (!includeAudio || !payload?.data?.buyer_reply) return payload;
    try {
      const mp3 = await synthesizeEdgeTTS(payload.data.buyer_reply, ttsVoice, ttsRate);
      payload.audioBase64 = mp3.toString('base64');
    } catch (e) {
      console.warn('[Inline TTS skipped]', e.message);
    }
    return payload;
  };

  if (cfg.provider === 'demo' || !cfg.apiKey) {
    const userTurns = messages.filter((m) => m.role === 'user' && m.content !== '__START__');
    const turnIndex = (messages.length === 1 && messages[0].content === '__START__' && !isAudio)
      ? 0
      : userTurns.length + (isAudio ? 1 : 0);
    const lastUserText = userTurns.length > 0 ? userTurns[userTurns.length - 1].content : '';
    const demo = buildDemoReply({
      turnIndex,
      userText: lastUserText,
      isAudio,
      buyer: settings.buyer || 'Ahmed — Middle East EPC',
      product: settings.product || 'Seamless Steel Pipes & Steel Plates',
    });
    return attachInlineAudio({ mode: 'demo', data: demo });
  }

  const customScenario = (settings.customScenario || '').trim();
  const dealSeed = pickRandomDealSeed();
  const systemPrompt = SYSTEM_PROMPT_TEMPLATE
    .replace('{{buyer}}', settings.buyer || 'Ahmed — Middle East EPC Procurement Manager (Dubai)')
    .replace('{{stage}}', settings.stage || 'Inquiry & Spec Clarification')
    .replace('{{product}}', settings.product || 'Seamless Steel Pipes & Structural Steel Plates')
    .replace('{{project}}', customScenario ? `USER CUSTOM SCENARIO: ${customScenario}` : dealSeed.project)
    .replace('{{spec}}', customScenario ? 'Follow the exact specs, terms, and context in the user custom scenario above.' : dealSeed.spec)
    .replace('{{twist}}', customScenario ? 'Act out the exact objection/situation specified in the custom scenario naturally.' : dealSeed.twist);

  const formattedMessages = messages.map((m) => ({
    role: m.role,
    content: m.content === '__START__'
      ? `Start this phone call now as the overseas buyer with a fresh, natural opening line tailored to the ${settings.stage || 'Inquiry'} stage and the specific project brief (Turn 1).`
      : m.content,
  }));

  let result;
  if (cfg.provider === 'gemini') {
    result = await callGemini({
      apiKey: cfg.apiKey,
      model: cfg.model || 'gemini-2.5-flash',
      systemPrompt,
      messages: formattedMessages,
      audioBase64: isAudio ? audioBase64 : '',
      mimeType,
    });
  } else {
    if (isAudio) {
      const sttKey = cfg.sttApiKey || (cfg.provider !== 'deepseek' ? cfg.apiKey : '');
      const sttBase = cfg.sttBaseUrl || (cfg.provider === 'deepseek' ? 'https://api.siliconflow.cn/v1' : cfg.baseUrl);
      const sttModel = cfg.sttModel || (cfg.provider === 'deepseek' ? 'FunAudioLLM/SenseVoiceSmall' : 'whisper-1');

      if (!sttKey) {
        throw new Error('DeepSeek 本身不直接接收音频。请在 ⚙️ 设置中填入免费的硅基流动 (SiliconFlow) STT Key 开启麦克风直说，或先点底部 ⌨️ 输入文字（客户仍会用真人声音回复）。');
      }
      const transcript = await transcribeWithOpenAI({
        apiKey: sttKey,
        baseUrl: sttBase,
        model: sttModel,
        audioBase64,
        mimeType,
      });
      formattedMessages.push({ role: 'user', content: transcript || '(unclear speech)' });
      result = await callOpenAICompatible({
        apiKey: cfg.apiKey,
        baseUrl: cfg.baseUrl,
        model: cfg.model,
        systemPrompt,
        messages: formattedMessages,
      });
      result.user_transcript = transcript;
    } else {
      result = await callOpenAICompatible({
        apiKey: cfg.apiKey,
        baseUrl: cfg.baseUrl,
        model: cfg.model,
        systemPrompt,
        messages: formattedMessages,
      });
    }
  }

  return attachInlineAudio({ mode: cfg.provider, data: result });
}

export async function handleFastReply(body = {}) {
  const {
    messages = [],
    settings = {},
    llmConfig = {},
    audioBase64 = '',
    mimeType = 'audio/webm',
    ttsVoice = 'en-US-AndrewMultilingualNeural',
    ttsRate = '-5%',
  } = body;
  const isAudio = Boolean(audioBase64);
  const cfg = resolveEffectiveConfig(llmConfig);

  // Demo mode fast path
  if (cfg.provider === 'demo' || !cfg.apiKey) {
    const out = await handleChatRequest({ ...body, includeAudio: true });
    const seed = pickRandomDealSeed();
    return {
      mode: 'demo',
      user_transcript: out.data.user_transcript || '',
      buyer_reply: out.data.buyer_reply,
      audioBase64: out.audioBase64 || '',
      rfq: messages.length <= 1 ? seed.rfq : null,
      lockedBrief: settings.lockedBrief || `${seed.project}. Specs: ${seed.spec}. Challenge: ${seed.twist}`,
      prefilledCoach: {
        buyer_reply_zh: out.data.buyer_reply_zh || '',
        deal_delta: messages.length <= 1 ? 0 : 12,
        deal_reason: messages.length <= 1 ? '' : '回应专业稳健 +12%',
        feedback: out.data.feedback || {},
        hints: out.data.hints || {},
      },
    };
  }

  const customScenario = (settings.customScenario || '').trim();
  const isCustomMode = Boolean(customScenario || settings.isCustomSelection);
  const isFirstTurn = messages.length === 1 && messages[0].content === '__START__' && !isAudio;

  // Lock the call brief ONCE on Turn 1 so Turn 2+ NEVER randomly switches projects,
  // and NEVER overwrite user's custom buyer/stage/product with a random seed!
  let lockedBrief = (settings.lockedBrief || '').trim();
  let rfqPayload = null;

  if (!lockedBrief) {
    if (isCustomMode) {
      lockedBrief = [
        `Buyer Persona: ${settings.buyer || 'Overseas Steel Buyer'}`,
        `Trade Stage: ${settings.stage || 'Inquiry & Negotiation'}`,
        `Product Line: ${settings.product || 'Womic Steel Products'}`,
        customScenario ? `Custom Requirements: ${customScenario}` : 'Strictly follow the Buyer Persona, Trade Stage, and Product Line above with realistic commercial details.',
      ].join(' | ');
      if (isFirstTurn) {
        rfqPayload = {
          port: '按自定义客户与情景执行',
          items: settings.product || 'Womic Steel 自定义产品',
          floorPrice: '按你设定的客户与产品灵活把控报价与底线',
          leadTime: `当前阶段：${settings.stage || '自定义阶段'}`,
          challenge: customScenario || `客户：${settings.buyer || '自定义客户'}`,
        };
      }
    } else {
      const dealSeed = pickRandomDealSeed();
      lockedBrief = `Project: ${dealSeed.project}. Specs: ${dealSeed.spec}. Challenge: ${dealSeed.twist}`;
      if (isFirstTurn) rfqPayload = dealSeed.rfq;
    }
  }

  const fastSystem = `UNBREAKABLE ROLE LOCK (NEVER VIOLATE):
- YOU (AI) are ALWAYS the OVERSEAS BUYER / CUSTOMER (${settings.buyer || 'Ahmed — Middle East EPC'}). You are BUYING steel FROM Womic Steel Group. You NEVER work for Womic Steel, NEVER sell steel, and NEVER offer quotes as a supplier.
- THE USER is ALWAYS **Flora**, a sales rep from **Womic Steel Group** in China (the SELLER). Address her naturally as "Flora" when appropriate!
- PERSPECTIVE RULE: If the Custom Requirements or Stage below is written from the seller's perspective (e.g. "我要给客户报价", "推销无缝管", "催客户付尾款"), remember YOU are the BUYER on the receiving end of that pitch/quote/follow-up!

STRICT CALL CONTEXT (stay 100% consistent throughout the call):
- Your Identity (Buyer): ${settings.buyer || 'Ahmed — Middle East EPC'}
- Stage: ${settings.stage || 'Inquiry'}
- Product You Want to Buy: ${settings.product || 'Steel pipes & plates'}
- Locked Brief: ${lockedBrief}

${getLevelGuide(settings.level).buyer}

NATURAL PHONE PACE & HUMAN WARMTH (CRITICAL):
- NEVER be blunt or jump straight into specs/prices on Turn 1! Start Turn 1 like a real human picking up the phone: greet Flora warmly by name, do brief natural small talk (e.g. "Hey Flora! Good to hear from you — how's your week going over there?"), and only lightly hint at why you're connecting. Ease into the actual specs/price/negotiation on Turn 2+ after the greeting!
- Throughout the call, react warmly and naturally FIRST to what Flora just said — show real human personality (warmth, light banter, mild skepticism, relief, or honest pushback).
- Use natural spoken openers and contractions ("Yeah, look...", "Honestly...", "Fair enough...", "Tell you what...", "gonna", "we're", "I've"). NEVER sound like a robot, textbook, or formal email.
- Strictly follow the LANGUAGE LEVEL length and vocabulary rules above. No JSON, no quotes, no stage directions.
- When the call naturally wraps up (next steps agreed and either side says goodbye), give ONE warm, friendly goodbye line (e.g., "Awesome, appreciate it Flora — have a great rest of your week, bye!") and append [END_CALL] at the very end.`;

  const formattedMessages = messages.map((m) => ({
    role: m.role,
    content: m.content === '__START__'
      ? `Pick up the phone now AS THE OVERSEAS BUYER talking to Flora from Womic Steel Group. Start with a warm, human phone greeting and brief small talk first — do NOT dump technical specs or prices bluntly yet!`
      : m.content,
  }));

  let userTranscript = '';
  let buyerReply = '';
  const t0 = Date.now();
  let sttMs = 0;
  let llmMs = 0;
  let ttsMs = 0;

  if (cfg.provider === 'gemini') {
    const targetModel = cfg.model || 'gemini-2.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(targetModel)}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`;
    const contents = formattedMessages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));
    if (isAudio) {
      contents.push({
        role: 'user',
        parts: [
          { inlineData: { mimeType: mimeType || 'audio/webm', data: audioBase64 } },
          { text: 'Reply directly as the overseas buyer in 1-2 short spoken English sentences.' },
        ],
      });
      userTranscript = '🎙️ (语音回复)';
    }
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: fastSystem }] },
        contents,
        generationConfig: { temperature: 0.9, maxOutputTokens: 90 },
      }),
    });
    if (!resp.ok) throw new Error(`Gemini API error (${resp.status})`);
    const data = await resp.json();
    buyerReply = (data?.candidates?.[0]?.content?.parts?.[0]?.text || '').trim();
  } else {
    if (isAudio) {
      const sttKey = cfg.sttApiKey || (cfg.provider !== 'deepseek' ? cfg.apiKey : '');
      const sttBase = cfg.sttBaseUrl || (cfg.provider === 'deepseek' ? 'https://api.siliconflow.cn/v1' : cfg.baseUrl);
      const sttModel = cfg.sttModel || (cfg.provider === 'deepseek' ? 'FunAudioLLM/SenseVoiceSmall' : 'whisper-1');
      if (!sttKey) {
        throw new Error('DeepSeek 本身不直接接收音频。请在 ⚙️ 设置中填入免费的硅基流动 STT Key，或点底部 ⌨️ 打字。');
      }
      const tStt = Date.now();
      userTranscript = await transcribeWithOpenAI({
        apiKey: sttKey,
        baseUrl: sttBase,
        model: sttModel,
        audioBase64,
        mimeType,
      });
      sttMs = Date.now() - tStt;
      formattedMessages.push({ role: 'user', content: userTranscript || '(unclear speech)' });
    }

    const cleanBase = (cfg.baseUrl || 'https://api.openai.com/v1').replace(/\/+$/, '');
    const targetModel = cfg.model || 'deepseek-chat';
    const tLlm = Date.now();
    const resp = await fetch(`${cleanBase}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.apiKey}` },
      body: JSON.stringify({
        model: targetModel,
        max_tokens: 90,
        temperature: 0.92,
        messages: [{ role: 'system', content: fastSystem }, ...formattedMessages],
      }),
    });
    if (!resp.ok) {
      const errText = await resp.text();
      throw new Error(`LLM API error (${resp.status}): ${errText.slice(0, 200)}`);
    }
    const data = await resp.json();
    llmMs = Date.now() - tLlm;
    buyerReply = String(data?.choices?.[0]?.message?.content || '')
      .replace(/<think>[\s\S]*?<\/think>/gi, '')
      .replace(/^["']|["']$/g, '')
      .trim();
  }

  if (!buyerReply) buyerReply = 'Sorry, could you say that again?';

  let callEnded = false;
  if (/\[END_CALL\]/i.test(buyerReply)) {
    callEnded = true;
    buyerReply = buyerReply.replace(/\[END_CALL\]/gi, '').trim();
  } else {
    const lastUserMsg = [...formattedMessages].reverse().find((m) => m.role === 'user')?.content || '';
    const userSaidBye = /\b(bye|goodbye|see you|talk soon|take care|have a (great|good|nice) day|thanks for your time)\b|再见|拜拜|挂了/i.test(lastUserMsg);
    const buyerSaidBye = /\b(bye|goodbye|talk soon|take care|have a (great|good|nice) (day|one|rest))\b/i.test(buyerReply);
    if (userSaidBye && buyerSaidBye) {
      callEnded = true;
    }
  }

  let mp3Base64 = '';
  const tTts = Date.now();
  try {
    const mp3 = await synthesizeEdgeTTS(buyerReply, ttsVoice, ttsRate);
    mp3Base64 = mp3.toString('base64');
  } catch (e) {
    console.warn('[Fast TTS skipped]', e.message);
  }
  ttsMs = Date.now() - tTts;

  return {
    mode: cfg.provider,
    user_transcript: userTranscript,
    buyer_reply: buyerReply,
    audioBase64: mp3Base64,
    callEnded,
    rfq: rfqPayload,
    lockedBrief,
    timings: { sttMs, llmMs, ttsMs, totalMs: Date.now() - t0 },
  };
}

export async function handleCoachHints(body = {}) {
  const { buyerReply = '', lastUserText = '', settings = {}, llmConfig = {} } = body;
  const cfg = resolveEffectiveConfig(llmConfig);

  if (cfg.provider === 'demo' || !cfg.apiKey || !buyerReply) {
    return {
      buyer_reply_zh: '',
      feedback: { praise: '', better_expression: '', pro_tip: '' },
      hints: {
        strategy: '顺着客户问题确认规格、交期或报价条件。',
        phrases: [
          { en: 'Sure, let me confirm the exact specs and get right back to you.', zh: '好的，我确认一下具体规格马上回复您。' },
          { en: 'Could you share the destination port and target delivery date?', zh: '能分享一下目的港和期望交期吗？' },
        ],
      },
    };
  }

  const contextSummary = [
    settings.buyer ? `Buyer: ${settings.buyer}` : '',
    settings.stage ? `Stage: ${settings.stage}` : '',
    settings.product ? `Product: ${settings.product}` : '',
    settings.customScenario ? `Custom Scenario: ${settings.customScenario}` : '',
    settings.lockedBrief ? `Locked Brief: ${settings.lockedBrief}` : '',
    settings.level ? `Language Level: ${settings.level}` : '',
  ].filter(Boolean).join('\n');

  const coachSystem = `You are a warm, veteran human foreign-trade sales mentor coaching **Flora** from **Womic Steel Group** (the SELLER) during a live phone call with an OVERSEAS BUYER (the CUSTOMER).
UNBREAKABLE ROLE LOCK:
- The USER is ALWAYS **Flora** (Womic Steel Group sales rep in China, the SELLER).
- The OTHER PERSON ("Buyer just said") is ALWAYS the OVERSEAS BUYER / CUSTOMER.
- Your reply suggestions ("phrases") MUST ALWAYS be spoken FROM Flora (Womic Steel Group) TO THE BUYER!
- If the buyer just gave a warm opening greeting / small talk, suggest warm, friendly small-talk replies that smoothly open the door to business (don't jump abruptly to specs if the buyer is still saying hello!).

STRICT CONSISTENCY RULE: Your strategy, reply suggestions, feedback, and deal_delta MUST strictly match the exact Call Context below.

HUMAN-FIRST SPEAKING RULE:
- NEVER suggest stiff, robotic customer-service lines (like "I totally understand your concern", "Could you kindly confirm", "Rest assured").
- Suggest relaxed, confident, peer-to-peer phone English that a real top-performing salesperson actually says (e.g., "Yeah, I get it — first order's always a trust thing. Tell you what...", "Quick check before I run the numbers...", "Honestly, we're pretty tight on margin, but if we bump the volume...").

${getLevelGuide(settings.level).coach}

Call Context:
${contextSummary || 'General Womic Steel foreign trade call'}

Return ONLY valid JSON:
{
  "buyer_reply_zh": "Natural, colloquial Chinese translation of buyer's line",
  "deal_delta": 10,
  "deal_reason": "Short Chinese reason for score change (<=12 chars, empty if no previous user line)",
  "feedback": {
    "praise": "Short warm praise in Chinese (<=15 chars, empty if no previous user line)",
    "better_expression": "1 super natural, human-sounding phone English upgrade (empty if no previous user line)",
    "pro_tip": "1 short practical steel/trade tip in Chinese (<=20 chars)"
  },
  "hints": {
    "strategy": "1 short Chinese strategy strictly tailored to this call context (<=24 chars)",
    "phrases": [
      { "en": "Warm, human, peer-to-peer phone English reply 1 matching this exact context (<=16 words)", "zh": "自然中文" },
      { "en": "Warm, human, peer-to-peer phone English reply 2 matching this exact context (<=16 words)", "zh": "自然中文" }
    ]
  }
}
For deal_delta: integer between -15 and +20 (0 if no previous user line). Give positive delta for confirming specs, defending value, offering smart compromises; negative delta for vague answers or giving away margin blindly.`;

  const userPrompt = `Buyer just said: "${buyerReply}"${lastUserText ? `\nSales rep previously said: "${lastUserText}"` : ''}`;
  const msgs = [{ role: 'user', content: userPrompt }];

  if (cfg.provider === 'gemini') {
    return callGemini({ apiKey: cfg.apiKey, model: cfg.model || 'gemini-2.5-flash', systemPrompt: coachSystem, messages: msgs });
  }
  return callOpenAICompatible({ apiKey: cfg.apiKey, baseUrl: cfg.baseUrl, model: cfg.model, systemPrompt: coachSystem, messages: msgs });
}

export async function handleGenerateDialogue(body = {}) {
  const { topic = '', llmConfig = {} } = body;
  const cleanTopic = String(topic || '').trim();
  if (!cleanTopic) throw new Error('请输入想要生成的对话主题');
  const cfg = resolveEffectiveConfig(llmConfig);

  if (cfg.provider === 'demo' || !cfg.apiKey) {
    return {
      title: `自定义：${cleanTopic.slice(0, 18)}`,
      subtitle: '演示模式示例（接入 DeepSeek / Gemini API 可按任意主题实时生成）',
      tag: '自定义',
      buyerVoice: 'en-GB-RyanNeural',
      salesVoice: 'en-US-EmmaMultilingualNeural',
      lines: [
        { role: 'buyer', speaker: 'Buyer (买家)', en: `Hi, I'm calling about ${cleanTopic}. Could you give me an update on this?`, zh: `你好，我打电话是想确认一下关于「${cleanTopic}」的情况，能同步下进展吗？` },
        { role: 'sales', speaker: 'Womic Sales (你)', en: "Hi there! Thanks for calling. Let me walk you through the latest details right away.", zh: '您好！感谢来电，我马上跟您同步最新细节。' },
        { role: 'buyer', speaker: 'Buyer (买家)', en: 'Sounds good. We really need to make sure everything stays on schedule.', zh: '好的，我们确实需要确保一切按计划推进。' },
        { role: 'sales', speaker: 'Womic Sales (你)', en: "Totally understand. I'll send you the confirmed details by email within an hour.", zh: '完全理解，一小时内我把确认好的细节发到您邮箱。' },
      ],
    };
  }

  const prompt = `Create a realistic, idiomatic 6-line spoken English foreign trade phone dialogue for a Womic Steel sales rep (steel pipes, steel plates, fittings, flanges) based on the user's topic.
Return ONLY valid JSON:
{
  "title": "Short Chinese title (<=18 chars)",
  "subtitle": "Short Chinese 1-line description (<=26 chars)",
  "lines": [
    { "role": "buyer", "speaker": "Buyer (买家)", "en": "Natural spoken English", "zh": "自然中文翻译" },
    { "role": "sales", "speaker": "Womic Sales (你)", "en": "Natural spoken English", "zh": "自然中文翻译" }
  ]
}
Alternate buyer and sales for 6 lines total. Keep every English line concise and authentic for phone speaking practice.`;

  const msgs = [{ role: 'user', content: `Topic / Scenario: ${cleanTopic}` }];
  let out;
  if (cfg.provider === 'gemini') {
    out = await callGemini({ apiKey: cfg.apiKey, model: cfg.model || 'gemini-2.5-flash', systemPrompt: prompt, messages: msgs });
  } else {
    out = await callOpenAICompatible({ apiKey: cfg.apiKey, baseUrl: cfg.baseUrl, model: cfg.model, systemPrompt: prompt, messages: msgs });
  }

  return {
    title: out.title || cleanTopic.slice(0, 18),
    subtitle: out.subtitle || cleanTopic.slice(0, 28),
    tag: '自定义',
    buyerVoice: 'en-GB-RyanNeural',
    salesVoice: 'en-US-EmmaMultilingualNeural',
    lines: Array.isArray(out.lines) && out.lines.length ? out.lines : [],
  };
}

export async function handleReviewRequest(body = {}) {
  const { messages = [], llmConfig = {} } = body;
  const cfg = resolveEffectiveConfig(llmConfig);

  if (cfg.provider === 'demo' || !cfg.apiKey) {
    return { mode: 'demo', data: buildDemoReview() };
  }

  const transcript = messages
    .filter((m) => m.content !== '__START__')
    .map((m) => `${m.role === 'user' ? 'Womic Sales' : 'Overseas Buyer'}: ${m.content}`)
    .join('\n');

  const reviewMessages = [{ role: 'user', content: `Conversation Transcript:\n${transcript}` }];
  let result;
  if (cfg.provider === 'gemini') {
    result = await callGemini({
      apiKey: cfg.apiKey,
      model: cfg.model || 'gemini-2.5-flash',
      systemPrompt: REVIEW_PROMPT_TEMPLATE,
      messages: reviewMessages,
    });
  } else {
    result = await callOpenAICompatible({
      apiKey: cfg.apiKey,
      baseUrl: cfg.baseUrl,
      model: cfg.model,
      systemPrompt: REVIEW_PROMPT_TEMPLATE,
      messages: reviewMessages,
    });
  }
  return { mode: cfg.provider, data: result };
}
