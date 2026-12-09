(() => {
  const $ = (id) => document.getElementById(id);
  const DATA = window.WOMIC_DATA || { dialogues: [], phrases: [], vocab: [] };

  // Navigation & Layout
  const modeBadge = $('modeBadge');
  const toggleCoachBtn = $('toggleCoachBtn');
  const settingsBtn = $('settingsBtn');
  const studioLayout = $('studioLayout');
  const whisperPanel = $('whisperPanel');
  const closeCoachDrawerBtn = $('closeCoachDrawerBtn');

  // Call Elements
  const buyerSelect = $('buyerSelect');
  const stageSelect = $('stageSelect');
  const productSelect = $('productSelect');
  const handsFreeToggle = $('handsFreeToggle');
  const blindModeToggle = $('blindModeToggle');
  const speechRateSelect = $('speechRateSelect');
  const levelSelect = $('levelSelect');
  const desktopRfqBtn = $('desktopRfqBtn');
  const desktopCustomSceneBtn = $('desktopCustomSceneBtn');
  const historyBtn = $('historyBtn');

  const liveIndicator = $('liveIndicator');
  const callTimerEl = $('callTimer');
  const dealBarFill = $('dealBarFill');
  const dealScoreText = $('dealScoreText');
  const dealDeltaToast = $('dealDeltaToast');
  const avatarStage = $('avatarStage');
  const callerAvatar = $('callerAvatar');
  const callerName = $('callerName');
  const callerSubtitle = $('callerSubtitle');
  const callStateBadge = $('callStateBadge');
  const micMeter = $('micMeter');
  const micMeterFill = $('micMeterFill');

  const subtitleSpeaker = $('subtitleSpeaker');
  const subtitleEn = $('subtitleEn');
  const subtitleZh = $('subtitleZh');
  const subtitleActions = $('subtitleActions');
  const replayLastBtn = $('replayLastBtn');
  const toggleZhBtn = $('toggleZhBtn');
  const toggleInlineHintBtn = $('toggleInlineHintBtn');
  const inlineHintCard = $('inlineHintCard');
  const inlineHintStrategy = $('inlineHintStrategy');
  const inlineHintList = $('inlineHintList');

  const muteBtn = $('muteBtn');
  const mobileCoachBtn = $('mobileCoachBtn');
  const mainCallBtn = $('mainCallBtn');
  const mainBtnIcon = $('mainBtnIcon');
  const mainBtnText = $('mainBtnText');
  const hangupBtn = $('hangupBtn');
  const keyboardToggleBtn = $('keyboardToggleBtn');
  const textBar = $('textBar');
  const textInput = $('textInput');
  const sendTextBtn = $('sendTextBtn');

  // Mobile Top & Scene Sheet
  const mobileSceneBtn = $('mobileSceneBtn');
  const mobileSceneLabel = $('mobileSceneLabel');
  const mobileRfqBtn = $('mobileRfqBtn');
  const mobileHistoryBtn = $('mobileHistoryBtn');
  const mobileSettingsBtn = $('mobileSettingsBtn');
  const rfqModal = $('rfqModal');
  const closeRfqBtn = $('closeRfqBtn');
  const okRfqBtn = $('okRfqBtn');
  const rfqBody = $('rfqBody');
  const mobileSceneModal = $('mobileSceneModal');
  const closeMobileSceneBtn = $('closeMobileSceneBtn');
  const applyMobileSceneBtn = $('applyMobileSceneBtn');
  const mBuyerSelect = $('mBuyerSelect');
  const mStageSelect = $('mStageSelect');
  const mProductSelect = $('mProductSelect');
  const mRateSelect = $('mRateSelect');
  const mHandsFreeToggle = $('mHandsFreeToggle');
  const mBlindModeToggle = $('mBlindModeToggle');
  const mCustomScenarioInput = $('mCustomScenarioInput');
  const mLevelSelect = $('mLevelSelect');
  const LEVEL_RATE = { beginner: '-15%', intermediate: '-5%', advanced: '+5%', veteran: '+15%' };
  const addCustomBuyerBtn = $('addCustomBuyerBtn');
  const delCustomBuyerBtn = $('delCustomBuyerBtn');
  const addBuyerBox = $('addBuyerBox');
  const newBuyerNameInput = $('newBuyerNameInput');
  const newBuyerDescInput = $('newBuyerDescInput');
  const cancelAddBuyerBtn = $('cancelAddBuyerBtn');
  const saveAddBuyerBtn = $('saveAddBuyerBtn');

  const addCustomStageBtn = $('addCustomStageBtn');
  const delCustomStageBtn = $('delCustomStageBtn');
  const addStageBox = $('addStageBox');
  const newStageInput = $('newStageInput');
  const cancelAddStageBtn = $('cancelAddStageBtn');
  const saveAddStageBtn = $('saveAddStageBtn');

  const addCustomProductBtn = $('addCustomProductBtn');
  const delCustomProductBtn = $('delCustomProductBtn');
  const addProductBox = $('addProductBox');
  const newProductInput = $('newProductInput');
  const cancelAddProductBtn = $('cancelAddProductBtn');
  const saveAddProductBtn = $('saveAddProductBtn');

  // Custom Dialogue Modal
  const openCustomDialogueBtn = $('openCustomDialogueBtn');
  const customDialogueModal = $('customDialogueModal');
  const closeCustomDialogueBtn = $('closeCustomDialogueBtn');
  const cancelCustomDialogueBtn = $('cancelCustomDialogueBtn');
  const customDialogueTopicInput = $('customDialogueTopicInput');
  const generateCustomDialogueBtn = $('generateCustomDialogueBtn');

  // Coach Panel
  const hintModeSelect = $('hintModeSelect');
  const revealHintBtn = $('revealHintBtn');
  const hintContent = $('hintContent');
  const feedbackContent = $('feedbackContent');

  // Modals
  const historyModal = $('historyModal');
  const closeHistoryBtn = $('closeHistoryBtn');
  const historyBody = $('historyBody');

  const settingsModal = $('settingsModal');
  const closeSettingsBtn = $('closeSettingsBtn');
  const providerSelect = $('providerSelect');
  const apiFields = $('apiFields');
  const apiKeyInput = $('apiKeyInput');
  const baseUrlGroup = $('baseUrlGroup');
  const baseUrlInput = $('baseUrlInput');
  const modelInput = $('modelInput');
  const sttFields = $('sttFields');
  const sttApiKeyInput = $('sttApiKeyInput');
  const sttBaseUrlInput = $('sttBaseUrlInput');
  const sttModelInput = $('sttModelInput');
  const sttModeSelect = $('sttModeSelect');
  const voiceSelect = $('voiceSelect');
  const testVoiceBtn = $('testVoiceBtn');
  const saveSettingsBtn = $('saveSettingsBtn');

  const reviewModal = $('reviewModal');
  const closeReviewBtn = $('closeReviewBtn');
  const doneReviewBtn = $('doneReviewBtn');
  const reviewBody = $('reviewBody');

  // Learning Modules
  const dialogueList = $('dialogueList');
  const dialogueZhToggle = $('dialogueZhToggle');
  const phraseSearch = $('phraseSearch');
  const phraseFilters = $('phraseFilters');
  const phraseList = $('phraseList');
  const vocabSearch = $('vocabSearch');
  const vocabFilters = $('vocabFilters');
  const vocabList = $('vocabList');

  // State
  const STORAGE_KEY = 'womic_voice_coach_config_v2';
  const FAV_KEY = 'womic_fav_phrases_v1';
  const CUSTOM_DIALOGUES_KEY = 'womic_custom_dialogues_v1';
  const CUSTOM_OPTIONS_KEY = 'womic_custom_options_v1';
  const ACTIVE_SCENE_KEY = 'womic_active_scene_v1';
  const NOTEBOOK_KEY = 'womic_notebook_v1';
  let llmConfig = loadConfig();
  let favPhrases = loadFavs();
  let customDialogues = loadCustomDialogues();
  let customOptions = loadCustomOptions();
  let notebookItems = loadNotebook();
  let customScenarioText = '';
  let currentRfq = null;
  let activeCallBrief = '';
  let dealScore = 50;
  let lastUserAudioUrl = null;
  let messages = [];
  let transcriptHistory = [];
  let isCallActive = false;
  let isMuted = false;
  let callState = 'idle';
  let latestBuyerText = '';
  let latestBuyerZh = '';
  let latestHints = null;
  let hintsRevealedForTurn = false;
  let inlineHintsVisible = true;

  // Audio & TTS Cache (single unlocked Audio element for iOS/Android mobile autoplay!)
  const ttsCache = new Map();
  const sharedAudio = new Audio();
  sharedAudio.playsInline = true;
  let audioUnlocked = false;
  let isTurnInFlight = false;
  let currentAudio = null;
  let activeDialoguePlaybackId = null;
  let audioCtx = null;
  let micStream = null;
  let mediaRecorder = null;
  let recordedChunks = [];
  let browserRecognition = null;
  let browserTranscript = '';
  let browserSilenceTimer = null;
  let usingBrowserSttNow = false;
  let analyser = null;
  let vadRafId = null;
  let hasDetectedSpeech = false;
  let silenceStartTs = 0;
  let recordStartTs = 0;
  let timerInterval = null;
  let callSeconds = 0;

  // Filters state
  let currentPhraseCat = 'all';
  let currentVocabCat = 'all';

  const PROVIDER_DEFAULTS = {
    demo: { baseUrl: '', model: '' },
    gemini: { baseUrl: '', model: 'gemini-2.5-flash' },
    deepseek: { baseUrl: 'https://api.deepseek.com/v1', model: 'deepseek-chat' },
    openai: { baseUrl: 'https://api.openai.com/v1', model: 'gpt-4o-mini' },
  };

  function loadConfig() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        provider: saved.provider || 'demo',
        apiKey: saved.apiKey || '',
        baseUrl: saved.baseUrl || '',
        model: saved.model || '',
        sttApiKey: saved.sttApiKey || '',
        sttBaseUrl: saved.sttBaseUrl || 'https://api.siliconflow.cn/v1',
        sttModel: saved.sttModel || 'FunAudioLLM/SenseVoiceSmall',
        sttMode: saved.sttMode || 'browser',
        voice: saved.voice || 'auto',
      };
    } catch {
      return {
        provider: 'demo', apiKey: '', baseUrl: '', model: '',
        sttApiKey: '', sttBaseUrl: 'https://api.siliconflow.cn/v1',
        sttModel: 'FunAudioLLM/SenseVoiceSmall', sttMode: 'browser', voice: 'auto',
      };
    }
  }

  function saveConfig() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(llmConfig));
    updateModeBadge();
  }

  function loadFavs() {
    try { return new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]')); }
    catch { return new Set(); }
  }

  function saveFavs() {
    localStorage.setItem(FAV_KEY, JSON.stringify([...favPhrases]));
  }

  function loadCustomDialogues() {
    try { return JSON.parse(localStorage.getItem(CUSTOM_DIALOGUES_KEY) || '[]'); }
    catch { return []; }
  }

  function saveCustomDialogues() {
    localStorage.setItem(CUSTOM_DIALOGUES_KEY, JSON.stringify(customDialogues));
  }

  function loadCustomOptions() {
    try {
      const parsed = JSON.parse(localStorage.getItem(CUSTOM_OPTIONS_KEY) || '{}');
      return {
        buyers: Array.isArray(parsed.buyers) ? parsed.buyers : [],
        stages: Array.isArray(parsed.stages) ? parsed.stages : [],
        products: Array.isArray(parsed.products) ? parsed.products : [],
      };
    } catch {
      return { buyers: [], stages: [], products: [] };
    }
  }

  function saveCustomOptions() {
    localStorage.setItem(CUSTOM_OPTIONS_KEY, JSON.stringify(customOptions));
  }

  function saveActiveScene() {
    localStorage.setItem(ACTIVE_SCENE_KEY, JSON.stringify({
      buyer: buyerSelect.value,
      stage: stageSelect.value,
      product: productSelect.value,
      customScenario: customScenarioText,
      level: levelSelect ? levelSelect.value : 'intermediate',
      rate: speechRateSelect.value,
    }));
  }

  function restoreActiveScene() {
    try {
      const saved = JSON.parse(localStorage.getItem(ACTIVE_SCENE_KEY) || '{}');
      if (saved.buyer && [...buyerSelect.options].some((o) => o.value === saved.buyer)) buyerSelect.value = saved.buyer;
      if (saved.stage && [...stageSelect.options].some((o) => o.value === saved.stage)) stageSelect.value = saved.stage;
      if (saved.product && [...productSelect.options].some((o) => o.value === saved.product)) productSelect.value = saved.product;
      if (typeof saved.customScenario === 'string') customScenarioText = saved.customScenario;
      if (levelSelect && saved.level && LEVEL_RATE[saved.level]) levelSelect.value = saved.level;
      if (saved.rate && [...speechRateSelect.options].some((o) => o.value === saved.rate)) speechRateSelect.value = saved.rate;
    } catch {}
  }

  function buildCallSettingsPayload() {
    const bOpt = buyerSelect.options[buyerSelect.selectedIndex];
    const sOpt = stageSelect.options[stageSelect.selectedIndex];
    const pOpt = productSelect.options[productSelect.selectedIndex];
    const isCustomSelection = Boolean(
      bOpt?.dataset?.custom === '1' ||
      sOpt?.dataset?.custom === '1' ||
      pOpt?.dataset?.custom === '1' ||
      customScenarioText.trim()
    );
    return {
      buyer: buyerSelect.value,
      stage: stageSelect.value,
      product: productSelect.value,
      customScenario: customScenarioText,
      isCustomSelection,
      lockedBrief: activeCallBrief,
      level: levelSelect ? levelSelect.value : 'intermediate',
    };
  }

  function loadNotebook() {
    try { return JSON.parse(localStorage.getItem(NOTEBOOK_KEY) || '[]'); }
    catch { return []; }
  }

  function saveNotebook() {
    localStorage.setItem(NOTEBOOK_KEY, JSON.stringify(notebookItems));
  }

  function addToNotebook(enText, noteZh) {
    const clean = String(enText || '').trim();
    if (!clean || clean.length < 8) return;
    if (notebookItems.some((x) => x.en.toLowerCase() === clean.toLowerCase())) return;
    notebookItems.unshift({
      id: `nb-${Date.now()}`,
      en: clean,
      zh: noteZh || '实战通话 AI 教练润色金句',
      date: new Date().toLocaleDateString('zh-CN'),
    });
    if (notebookItems.length > 80) notebookItems = notebookItems.slice(0, 80);
    saveNotebook();
    renderPhraseFilters();
    if (currentPhraseCat === 'notebook') renderPhrases();
  }

  function setDealScore(score, delta = 0, reason = '') {
    dealScore = Math.max(0, Math.min(100, Math.round(score)));
    if (dealBarFill) {
      dealBarFill.style.width = `${dealScore}%`;
      dealBarFill.style.background = dealScore >= 70
        ? 'linear-gradient(90deg, #22c55e, #10b981)'
        : dealScore >= 40
          ? 'linear-gradient(90deg, #f59e0b, #22c55e)'
          : 'linear-gradient(90deg, #ef4444, #f59e0b)';
    }
    if (dealScoreText) dealScoreText.textContent = `${dealScore}%`;
    if (dealDeltaToast && delta !== 0) {
      dealDeltaToast.hidden = false;
      dealDeltaToast.className = `deal-delta ${delta > 0 ? 'up' : 'down'}`;
      dealDeltaToast.textContent = `${delta > 0 ? '+' : ''}${delta}%${reason ? ' ' + reason : ''}`;
      setTimeout(() => { dealDeltaToast.hidden = true; }, 4500);
    }
  }

  function renderRfqModal() {
    if (!rfqBody) return;
    if (!currentRfq) {
      rfqBody.innerHTML = '<p class="muted">拨通电话后，这里会自动显示本通电话的专属钢材询盘规格、吨位和成本底价参考！</p>';
      return;
    }
    rfqBody.innerHTML = `
      <div class="rfq-row"><strong>🌍 贸易条款与目的港</strong>${escapeHtml(currentRfq.port)}</div>
      <div class="rfq-row"><strong>📦 询盘产品与规格</strong>${escapeHtml(currentRfq.items)}</div>
      <div class="rfq-row"><strong>💰 Womic 成本底价参考</strong>${escapeHtml(currentRfq.floorPrice)}</div>
      <div class="rfq-row"><strong>🚢 排产与交期参考</strong>${escapeHtml(currentRfq.leadTime)}</div>
      <div class="rfq-row"><strong>⚠️ 本单核心谈判难点</strong>${escapeHtml(currentRfq.challenge)}</div>
    `;
  }

  function injectCustomOptionsIntoSelects() {
    // Remove previously injected custom options first
    [buyerSelect, stageSelect, productSelect].forEach((sel) => {
      sel.querySelectorAll('option[data-custom="1"]').forEach((o) => o.remove());
    });

    customOptions.buyers.forEach((b) => {
      const opt = document.createElement('option');
      opt.value = b.value;
      opt.textContent = `⭐ ${b.label}`;
      opt.dataset.custom = '1';
      opt.dataset.customId = b.id;
      opt.dataset.voice = b.voice || 'en-US-AndrewMultilingualNeural';
      opt.dataset.role = b.role || '自定义客户';
      opt.dataset.initials = b.initials || 'CU';
      buyerSelect.appendChild(opt);
    });

    customOptions.stages.forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s.value;
      opt.textContent = `⭐ ${s.label}`;
      opt.dataset.custom = '1';
      opt.dataset.customId = s.id;
      stageSelect.appendChild(opt);
    });

    customOptions.products.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.value;
      opt.textContent = `⭐ ${p.label}`;
      opt.dataset.custom = '1';
      opt.dataset.customId = p.id;
      productSelect.appendChild(opt);
    });
  }

  function updateModeBadge() {
    if (llmConfig.provider === 'demo' || !llmConfig.apiKey) {
      modeBadge.textContent = 'Azure 真人音色 · 演示模式（点 ⚙️ 接真 AI）';
    } else {
      const map = { gemini: 'Gemini 原生语音', deepseek: 'DeepSeek', openai: 'OpenAI + Whisper' };
      modeBadge.textContent = `Azure 真人音色 · ${map[llmConfig.provider] || llmConfig.provider}`;
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getActiveVoice() {
    if (llmConfig.voice && llmConfig.voice !== 'auto') return llmConfig.voice;
    const opt = buyerSelect.options[buyerSelect.selectedIndex];
    return opt?.dataset?.voice || 'en-US-AndrewMultilingualNeural';
  }

  // ==================== VIEW SWITCHING (4 TABS) ====================
  function switchView(viewName) {
    document.querySelectorAll('.app-view').forEach((v) => v.classList.toggle('active', v.id === `view-${viewName}`));
    document.querySelectorAll('.nav-pill, .bottom-tab').forEach((b) => b.classList.toggle('active', b.dataset.view === viewName));
    if (toggleCoachBtn) toggleCoachBtn.style.visibility = viewName === 'call' ? 'visible' : 'hidden';
    if (viewName !== 'dialogues') stopDialoguePlayback();
  }

  document.querySelectorAll('.nav-pill, .bottom-tab').forEach((btn) => {
    btn.onclick = () => switchView(btn.dataset.view);
  });

  // ==================== AUDIO PLAYBACK & MOBILE UNLOCK ====================
  // Tiny silent WAV unlocked synchronously on user gesture so iOS Safari / Android Chrome allow playback after async fetch
  const SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  function unlockMobileAudio() {
    if (audioUnlocked) return;
    try {
      sharedAudio.src = SILENT_WAV;
      const p = sharedAudio.play();
      if (p && p.then) {
        p.then(() => {
          sharedAudio.pause();
          sharedAudio.currentTime = 0;
          audioUnlocked = true;
        }).catch(() => {});
      }
    } catch {}
  }

  function stopBuyerAudio() {
    sharedAudio.onended = null;
    sharedAudio.onerror = null;
    try {
      sharedAudio.pause();
      sharedAudio.currentTime = 0;
    } catch {}
    currentAudio = null;
  }

  function playAudioSrc(src, { isCallTurn = false, onEnded = null } = {}) {
    stopBuyerAudio();
    sharedAudio.src = src;
    currentAudio = sharedAudio;

    if (isCallTurn) setVisualState('buyer-speaking', '🔊 对方正在讲话…（可点下方随时插话）');

    sharedAudio.onended = () => {
      if (currentAudio === sharedAudio) currentAudio = null;
      if (onEnded) setTimeout(onEnded, isCallTurn ? 420 : 0);
    };
    sharedAudio.onerror = () => {
      if (currentAudio === sharedAudio) currentAudio = null;
      if (isCallTurn) {
        setVisualState('idle', '⚠️ 语音播放异常，请点字幕下方「🔊 重听」或点击按钮回复');
      } else if (onEnded) {
        onEnded();
      }
    };

    return sharedAudio.play().catch((err) => {
      console.warn('Audio play blocked:', err);
      if (currentAudio === sharedAudio) currentAudio = null;
      // NEVER auto-trigger next turn on autoplay block (prevents runaway multi-turn jumping!)
      if (isCallTurn) {
        setVisualState('idle', '🔇 手机拦截了自动发声，请点字幕下方「🔊 重听」听客户讲话');
      }
    });
  }

  function playBase64Audio(base64, opts = {}) {
    return playAudioSrc(`data:audio/mpeg;base64,${base64}`, opts);
  }

  async function speakNeural(text, { voice = null, rate = null, isCallTurn = false, onEnded = null } = {}) {
    stopBuyerAudio();
    if (!text) { if (onEnded) onEnded(); return; }

    const useVoice = voice || getActiveVoice();
    const useRate = rate || speechRateSelect.value || '-5%';
    const cacheKey = `${useVoice}|${useRate}|${text}`;

    try {
      let url = ttsCache.get(cacheKey);
      if (!url) {
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, voice: useVoice, rate: useRate }),
        });
        if (!res.ok) throw new Error('TTS failed');
        const blob = await res.blob();
        url = URL.createObjectURL(blob);
        ttsCache.set(cacheKey, url);
      }

      await playAudioSrc(url, { isCallTurn, onEnded });
    } catch (err) {
      console.warn('Server TTS failed, using device speech fallback:', err);
      // Graceful fallback to phone's built-in English voice so the call NEVER halts!
      if (window.speechSynthesis) {
        try {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(text);
          utter.lang = 'en-US';
          utter.rate = 0.95;
          if (isCallTurn) setVisualState('buyer-speaking', '🔊 对方正在讲话…');
          utter.onend = () => { if (onEnded) setTimeout(onEnded, isCallTurn ? 350 : 0); };
          utter.onerror = () => {
            if (isCallTurn) setVisualState('idle', '请直接点击下方按钮回复');
            else if (onEnded) onEnded();
          };
          window.speechSynthesis.speak(utter);
          return;
        } catch {}
      }
      if (isCallTurn) {
        setVisualState('idle', '⚠️ 语音暂时波动，可直接看字幕并点击回复');
      } else if (onEnded) {
        onEnded();
      }
    }
  }

  function playShortRingtone() {
    return new Promise((resolve) => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const gain = ctx.createGain();
        gain.gain.value = 0.045;
        gain.connect(ctx.destination);
        const o1 = ctx.createOscillator();
        const o2 = ctx.createOscillator();
        o1.frequency.value = 440; o2.frequency.value = 480;
        o1.connect(gain); o2.connect(gain);
        o1.start(); o2.start();
        setTimeout(() => { o1.stop(); o2.stop(); ctx.close(); resolve(); }, 500);
      } catch { resolve(); }
    });
  }

  // ==================== CALL HEADER & STATE ====================
  function updateCallerHeader() {
    const opt = buyerSelect.options[buyerSelect.selectedIndex];
    const name = buyerSelect.value.split('—')[0].trim();
    const role = opt?.dataset?.role || 'Overseas Buyer';
    const initials = opt?.dataset?.initials || name.slice(0, 2).toUpperCase();
    const stageText = stageSelect.options[stageSelect.selectedIndex].text.replace(/^\d+\.\s*/, '');

    callerAvatar.textContent = initials;
    callerName.textContent = name;
    callerSubtitle.textContent = customScenarioText
      ? `✏️ 自定义：${customScenarioText.slice(0, 28)}${customScenarioText.length > 28 ? '…' : ''}`
      : `${role} · ${stageText}${levelSelect ? ' · ' + (levelSelect.options[levelSelect.selectedIndex]?.dataset?.short || '') : ''}`;
    if (mobileSceneLabel) {
      const shortBuyer = buyerSelect.options[buyerSelect.selectedIndex].text.split('·')[0].trim();
      mobileSceneLabel.textContent = customScenarioText ? `${shortBuyer} · ✏️自定义` : `${shortBuyer} · ${stageText}`;
    }
    if (desktopCustomSceneBtn) {
      desktopCustomSceneBtn.textContent = customScenarioText ? '✏️ 已设自定义情景' : '✏️ 自定义情景';
    }
  }

  function setVisualState(state, badgeText) {
    callState = state;
    avatarStage.className = 'avatar-stage' + (state !== 'idle' ? ` ${state}` : '');
    callStateBadge.textContent = badgeText;
    callStateBadge.className = 'call-state-badge' +
      (state === 'user-listening' ? ' listening' : state === 'buyer-speaking' ? ' speaking' : '');
    micMeter.hidden = state !== 'user-listening';

    if (!isCallActive) {
      mainCallBtn.className = 'dock-main-btn idle';
      mainBtnIcon.textContent = '📞';
      mainBtnText.textContent = '拨通客户电话';
      mainCallBtn.disabled = false;
      muteBtn.disabled = true;
      hangupBtn.disabled = true;
      return;
    }

    muteBtn.disabled = false;
    hangupBtn.disabled = false;

    if (state === 'ringing' || state === 'thinking') {
      mainCallBtn.className = 'dock-main-btn speaking';
      mainBtnIcon.textContent = '⏳';
      mainBtnText.textContent = state === 'ringing' ? '正在拨号…' : '对方正在接话…';
      mainCallBtn.disabled = true;
    } else if (state === 'buyer-speaking') {
      mainCallBtn.className = 'dock-main-btn speaking';
      mainBtnIcon.textContent = '✋';
      mainBtnText.textContent = '打断并插话';
      mainCallBtn.disabled = false;
    } else if (state === 'user-listening') {
      mainCallBtn.className = 'dock-main-btn listening';
      mainBtnIcon.textContent = '📤';
      mainBtnText.textContent = '说完了，立即发送';
      mainCallBtn.disabled = false;
    } else {
      mainCallBtn.className = 'dock-main-btn idle';
      mainBtnIcon.textContent = '🎙️';
      mainBtnText.textContent = '点击开口回复';
      mainCallBtn.disabled = false;
    }
  }

  // ==================== REAL MIC + FAST VAD (1100ms) ====================
  async function ensureMicStream() {
    if (micStream && micStream.active) return micStream;
    micStream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
    return micStream;
  }

  function stopVadLoop() {
    if (vadRafId) { cancelAnimationFrame(vadRafId); vadRafId = null; }
    micMeterFill.style.width = '4%';
    avatarStage.querySelectorAll('.aura').forEach((r) => (r.style.transform = ''));
  }

  function startBrowserFastSTT() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return false;

    try {
      const rec = new SR();
      rec.lang = 'en-US';
      rec.continuous = true;
      rec.interimResults = true;
      browserRecognition = rec;
      browserTranscript = '';
      usingBrowserSttNow = true;

      rec.onstart = () => {
        setVisualState('user-listening', handsFreeToggle.checked
          ? '⚡ 极速收音中，请直接说英语…（停顿 2 秒自动发）'
          : '⚡ 极速收音中… 说完点下方按钮发送');
      };

      rec.onresult = (event) => {
        let finalStr = '';
        let interimStr = '';
        for (let i = 0; i < event.results.length; i++) {
          const t = event.results[i][0].transcript;
          if (event.results[i].isFinal) finalStr += t + ' ';
          else interimStr += t;
        }
        browserTranscript = (finalStr + interimStr).trim();
        if (browserTranscript) {
          updateSubtitle({ speaker: '我 (实时识别)', en: browserTranscript, isBuyer: false });
          if (handsFreeToggle.checked) {
            clearTimeout(browserSilenceTimer);
            browserSilenceTimer = setTimeout(() => {
              if (callState === 'user-listening' && usingBrowserSttNow && browserTranscript) {
                finishUserRecording(true);
              }
            }, 2000);
          }
        }
      };

      rec.onerror = (e) => {
        console.warn('Browser STT error, falling back to cloud:', e.error);
        clearTimeout(browserSilenceTimer);
        usingBrowserSttNow = false;
        browserRecognition = null;
        if (callState === 'user-listening' && isCallActive && e.error !== 'no-speech' && e.error !== 'aborted') {
          startCloudMicRecording();
        }
      };

      rec.onend = () => {
        // On iOS Safari, continuous recognition may end after a pause
        if (callState === 'user-listening' && usingBrowserSttNow && isCallActive) {
          if (browserTranscript.trim()) {
            finishUserRecording(true);
          } else {
            try { rec.start(); } catch { usingBrowserSttNow = false; startCloudMicRecording(); }
          }
        }
      };

      rec.start();
      return true;
    } catch {
      usingBrowserSttNow = false;
      return false;
    }
  }

  async function startListeningForUser() {
    if (!isCallActive || isMuted) {
      setVisualState('idle', isMuted ? '🔇 已静音 · 取消静音后继续' : '轮到你了，点击下方按钮开口');
      return;
    }
    stopBuyerAudio();

    if (llmConfig.sttMode === 'browser' && startBrowserFastSTT()) {
      return;
    }
    await startCloudMicRecording();
  }

  async function startCloudMicRecording() {
    usingBrowserSttNow = false;
    try {
      const stream = await ensureMicStream();
      recordedChunks = [];
      hasDetectedSpeech = false;
      silenceStartTs = 0;
      recordStartTs = Date.now();

      const preferred = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'];
      const mimeType = preferred.find((t) => MediaRecorder.isTypeSupported(t)) || '';
      const recOpts = mimeType ? { mimeType, audioBitsPerSecond: 16000 } : { audioBitsPerSecond: 16000 };
      mediaRecorder = new MediaRecorder(stream, recOpts);
      mediaRecorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) recordedChunks.push(e.data); };
      mediaRecorder.start(200);

      setVisualState('user-listening', handsFreeToggle.checked
        ? '🎙️ 请直接开口说…（停顿 2 秒自动发送）'
        : '🎙️ 正在录音… 说完请点下方按钮发送');

      if (!audioCtx || audioCtx.state === 'closed') {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') await audioCtx.resume();

      const source = audioCtx.createMediaStreamSource(stream);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.fftSize);
      const SPEECH_THRESHOLD = 0.036;
      const SILENCE_MS = 2000;
      let speechFrames = 0;

      const tick = () => {
        if (callState !== 'user-listening' || !mediaRecorder || mediaRecorder.state !== 'recording') {
          stopVadLoop(); return;
        }
        analyser.getByteTimeDomainData(dataArray);
        let sumSq = 0;
        for (let i = 0; i < dataArray.length; i++) {
          const norm = (dataArray[i] - 128) / 128;
          sumSq += norm * norm;
        }
        const rms = Math.sqrt(sumSq / dataArray.length);
        micMeterFill.style.width = `${Math.min(100, Math.max(4, Math.round(rms * 450)))}%`;

        const scale = 1 + Math.min(0.22, rms * 1.3);
        avatarStage.querySelectorAll('.aura').forEach((r, idx) => {
          r.style.transform = `scale(${(scale + idx * 0.02).toFixed(3)})`;
        });

        const now = Date.now();
        // Ignore the first 400ms after opening mic to avoid speaker tail / click pop
        if (now - recordStartTs > 400 && rms > SPEECH_THRESHOLD) {
          speechFrames++;
          if (speechFrames >= 8) {
            hasDetectedSpeech = true;
          }
          silenceStartTs = 0;
        } else if (handsFreeToggle.checked && hasDetectedSpeech && now - recordStartTs > 1000) {
          if (!silenceStartTs) silenceStartTs = now;
          if (now - silenceStartTs > SILENCE_MS) {
            finishUserRecording(true);
            return;
          }
        }
        vadRafId = requestAnimationFrame(tick);
      };
      vadRafId = requestAnimationFrame(tick);
    } catch {
      setVisualState('idle', '⚠️ 无法访问麦克风，请检查浏览器权限（或点 ⌨️ 打字）');
      textBar.hidden = false;
    }
  }

  function finishUserRecording(shouldSend) {
    stopVadLoop();
    clearTimeout(browserSilenceTimer);

    if (usingBrowserSttNow || browserRecognition) {
      const text = browserTranscript.trim();
      const rec = browserRecognition;
      usingBrowserSttNow = false;
      browserRecognition = null;
      browserTranscript = '';
      try { rec?.stop(); } catch {}

      if (shouldSend && isCallActive && text) {
        transcriptHistory.push({ role: 'user', text });
        messages.push({ role: 'user', content: text });
        updateSubtitle({ speaker: '我 (Womic Sales)', en: text, isBuyer: false });
        requestTextTurn();
      } else if (shouldSend && isCallActive) {
        if (handsFreeToggle.checked && !isMuted) startListeningForUser();
        else setVisualState('idle', '没听清，请再说一次');
      }
      return;
    }

    if (!mediaRecorder || mediaRecorder.state !== 'recording') return;
    const rec = mediaRecorder;
    const mime = rec.mimeType || 'audio/webm';

    rec.onstop = async () => {
      if (!shouldSend || !isCallActive) return;
      const blob = new Blob(recordedChunks, { type: mime });
      if (blob.size < 1000) {
        if (isCallActive && handsFreeToggle.checked && !isMuted) startListeningForUser();
        else setVisualState('idle', '声音太短，请再试一次');
        return;
      }
      lastUserAudioUrl = URL.createObjectURL(blob);
      const base64 = await blobToBase64(blob);
      await sendAudioTurn(base64, mime.split(';')[0], lastUserAudioUrl);
    };
    try { rec.stop(); } catch {}
  }

  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const str = String(reader.result || '');
        resolve(str.includes(',') ? str.split(',')[1] : str);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  // ==================== CALL FLOW (SINGLE-TRIP INLINE AUDIO) ====================
  function startCallTimer() {
    clearInterval(timerInterval);
    callSeconds = 0;
    liveIndicator.classList.add('active');
    callTimerEl.textContent = '00:00';
    timerInterval = setInterval(() => {
      callSeconds++;
      callTimerEl.textContent = `${String(Math.floor(callSeconds / 60)).padStart(2, '0')}:${String(callSeconds % 60).padStart(2, '0')}`;
    }, 1000);
  }

  function stopCallTimer() {
    clearInterval(timerInterval);
    liveIndicator.classList.remove('active');
  }

  function updateSubtitle({ speaker, en, zh, isBuyer }) {
    subtitleSpeaker.textContent = speaker;
    subtitleEn.textContent = en;
    subtitleEn.classList.toggle('blurred', Boolean(isBuyer && blindModeToggle.checked));
    if (isBuyer && zh) {
      subtitleZh.textContent = zh;
      subtitleZh.hidden = true;
      toggleZhBtn.textContent = '译 中文';
      subtitleActions.hidden = false;
    } else {
      subtitleZh.hidden = true;
      subtitleActions.hidden = true;
    }
  }

  function renderInlineHints(hints) {
    if (!inlineHintCard) return;
    const mode = hintModeSelect.value;
    if (!hints || !inlineHintsVisible || mode === 'off') {
      inlineHintCard.hidden = true;
      return;
    }
    inlineHintCard.hidden = false;
    inlineHintStrategy.textContent = hints.strategy ? `· ${hints.strategy}` : '';
    inlineHintList.innerHTML = '';

    const items = Array.isArray(hints.phrases) && hints.phrases.length
      ? hints.phrases.slice(0, 2)
      : (hints.sample_reply ? [{ en: hints.sample_reply, zh: '参考口语示范' }] : []);

    items.forEach((p) => {
      const div = document.createElement('div');
      div.className = 'inline-hint-item';
      div.innerHTML = `<div class="inline-hint-en">🔊 ${escapeHtml(p.en)}</div><div class="inline-hint-zh">${escapeHtml(p.zh || '')}</div>`;
      div.onclick = () => speakNeural(p.en);
      inlineHintList.appendChild(div);
    });
  }

  function renderHints(hints) {
    latestHints = hints;
    renderInlineHints(hints);
    const mode = hintModeSelect.value;
    if (!hints) { hintContent.innerHTML = '<span class="muted">暂无提词</span>'; revealHintBtn.hidden = true; return; }
    if (mode === 'off') { hintContent.innerHTML = '<span class="muted">盲打模式已关闭提词。</span>'; revealHintBtn.hidden = true; return; }
    if (mode === 'click' && !hintsRevealedForTurn) {
      hintContent.innerHTML = '<span class="muted">提词已备好，卡壳时点右上角「查看提词」。</span>';
      revealHintBtn.hidden = false;
      return;
    }
    revealHintBtn.hidden = true;
    hintContent.innerHTML = '';
    if (hints.strategy) {
      const s = document.createElement('div');
      s.innerHTML = `<strong>🧭 应对思路：</strong>${escapeHtml(hints.strategy)}`;
      hintContent.appendChild(s);
    }
    if (Array.isArray(hints.phrases) && hints.phrases.length) {
      const list = document.createElement('div');
      list.style.display = 'flex'; list.style.flexDirection = 'column'; list.style.gap = '6px';
      hints.phrases.forEach((p) => {
        const item = document.createElement('div');
        item.className = 'phrase-item';
        item.innerHTML = `<div class="phrase-en">🔊 ${escapeHtml(p.en)}</div><div class="phrase-zh">${escapeHtml(p.zh)}</div>`;
        item.onclick = () => speakNeural(p.en);
        list.appendChild(item);
      });
      hintContent.appendChild(list);
    }
    if (hints.sample_reply) {
      const box = document.createElement('div');
      box.className = 'sample-box';
      box.innerHTML = `<div class="sample-header"><span>💬 参考示范</span><button class="btn-mini" type="button">🔊 听示范</button></div><div>${escapeHtml(hints.sample_reply)}</div>`;
      box.querySelector('button').onclick = () => speakNeural(hints.sample_reply);
      hintContent.appendChild(box);
    }
  }

  function renderFeedback(feedback) {
    if (!feedback || (!feedback.praise && !feedback.better_expression && !feedback.pro_tip)) return;
    feedbackContent.innerHTML = '';
    if (feedback.praise) feedbackContent.innerHTML += `<div class="feedback-block"><strong>✅ 亮点</strong>${escapeHtml(feedback.praise)}</div>`;
    if (feedback.better_expression) {
      addToNotebook(feedback.better_expression, feedback.pro_tip || '通话中教练润色升级句');
      const block = document.createElement('div');
      block.className = 'feedback-block';
      block.innerHTML = `<strong>✨ 更地道口语（已自动存入金句本）</strong><div>${escapeHtml(feedback.better_expression)}</div>`;
      const row = document.createElement('div');
      row.className = 'audio-compare-row';
      const coachPlayBtn = document.createElement('button');
      coachPlayBtn.className = 'btn-mini';
      coachPlayBtn.textContent = '🔊 听教练地道版';
      coachPlayBtn.onclick = () => speakNeural(feedback.better_expression);
      row.appendChild(coachPlayBtn);

      if (lastUserAudioUrl) {
        const myUrl = lastUserAudioUrl;
        const selfPlayBtn = document.createElement('button');
        selfPlayBtn.className = 'btn-mini';
        selfPlayBtn.textContent = '🎙️ 回听我刚才说的';
        selfPlayBtn.onclick = () => { stopBuyerAudio(); new Audio(myUrl).play().catch(() => {}); };
        row.appendChild(selfPlayBtn);
      }
      block.appendChild(row);
      feedbackContent.appendChild(block);
    }
    if (feedback.pro_tip) feedbackContent.innerHTML += `<div class="feedback-block"><strong>📌 钢铁 / 外贸加分点</strong>${escapeHtml(feedback.pro_tip)}</div>`;
  }

  async function fetchCoachHintsAsync(buyerReply, lastUserText) {
    try {
      const res = await fetch('/api/coach-hints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          buyerReply,
          lastUserText,
          settings: buildCallSettingsPayload(),
          llmConfig,
        }),
      });
      if (!res.ok) return;
      const coach = await res.json();
      if (buyerReply !== latestBuyerText) return; // Ignore stale turn
      if (typeof coach.deal_delta === 'number' && coach.deal_delta !== 0) {
        setDealScore(dealScore + coach.deal_delta, coach.deal_delta, coach.deal_reason || '');
      }
      if (coach.buyer_reply_zh) {
        latestBuyerZh = coach.buyer_reply_zh;
        subtitleZh.textContent = latestBuyerZh;
        subtitleActions.hidden = false;
        const last = transcriptHistory[transcriptHistory.length - 1];
        if (last && last.role === 'buyer') last.zh = latestBuyerZh;
      }
      renderFeedback(coach.feedback);
      renderHints(coach.hints);
    } catch {
      // Non-blocking background hints
    }
  }

  async function handleFastPayload(payload, lastUserText, userAudioUrl = null) {
    if (payload.lockedBrief && !activeCallBrief) {
      activeCallBrief = payload.lockedBrief;
    }
    if (payload.rfq) {
      currentRfq = payload.rfq;
      renderRfqModal();
    }
    if (payload.user_transcript) {
      const last = transcriptHistory[transcriptHistory.length - 1];
      if (!last || last.role !== 'user') {
        transcriptHistory.push({ role: 'user', text: payload.user_transcript, audioUrl: userAudioUrl });
        messages.push({ role: 'user', content: payload.user_transcript });
      }
      lastUserText = payload.user_transcript;
    }

    latestBuyerText = payload.buyer_reply;
    latestBuyerZh = payload.prefilledCoach?.buyer_reply_zh || '';
    messages.push({ role: 'assistant', content: latestBuyerText });
    transcriptHistory.push({ role: 'buyer', text: latestBuyerText, zh: latestBuyerZh });

    const t = payload.timings;
    const timingLabel = t
      ? ` · ⚡ 识别${(t.sttMs / 1000).toFixed(1)}s / 思考${(t.llmMs / 1000).toFixed(1)}s / 语音${(t.ttsMs / 1000).toFixed(1)}s`
      : '';
    updateSubtitle({ speaker: `${callerName.textContent} (买家)${timingLabel}`, en: latestBuyerText, zh: latestBuyerZh || '中文翻译加载中…', isBuyer: true });
    hintsRevealedForTurn = false;

    if (payload.prefilledCoach) {
      if (typeof payload.prefilledCoach.deal_delta === 'number' && payload.prefilledCoach.deal_delta !== 0) {
        setDealScore(dealScore + payload.prefilledCoach.deal_delta, payload.prefilledCoach.deal_delta, payload.prefilledCoach.deal_reason || '');
      }
      renderFeedback(payload.prefilledCoach.feedback);
      renderHints(payload.prefilledCoach.hints);
    } else {
      fetchCoachHintsAsync(latestBuyerText, lastUserText);
    }

    const afterBuyerDone = () => {
      if (!isCallActive) return;
      if (payload.callEnded) {
        setVisualState('idle', '📞 对方已礼貌挂断，正在生成复盘报告…');
        setTimeout(() => hangupAndReview(), 500);
        return;
      }
      if (handsFreeToggle.checked && !isMuted) startListeningForUser();
      else setVisualState('idle', '轮到你了，点击下方按钮开口回复');
    };

    if (payload.audioBase64) {
      await playBase64Audio(payload.audioBase64, { isCallTurn: true, onEnded: afterBuyerDone });
    } else {
      await speakNeural(latestBuyerText, { isCallTurn: true, onEnded: afterBuyerDone });
    }
  }

  async function requestTextTurn() {
    if (isTurnInFlight) return;
    isTurnInFlight = true;
    setVisualState('thinking', '对方正在接话…');
    const lastUserMsg = [...messages].reverse().find((m) => m.role === 'user' && m.content !== '__START__');
    try {
      const res = await fetch('/api/fast-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages,
          ttsVoice: getActiveVoice(),
          ttsRate: speechRateSelect.value || '-5%',
          settings: buildCallSettingsPayload(),
          llmConfig,
        }),
      });
      const payload = await res.json();
      if (!res.ok) throw new Error(payload.error || '请求失败');
      isTurnInFlight = false;
      await handleFastPayload(payload, lastUserMsg?.content || '');
    } catch (err) {
      isTurnInFlight = false;
      updateSubtitle({ speaker: '系统提示', en: `⚠️ ${err.message}`, isBuyer: false });
      setVisualState('idle', '连接异常，请检查 ⚙️ 设置');
    }
  }

  async function sendAudioTurn(audioBase64, mimeType, userAudioUrl = null) {
    if (isTurnInFlight) return;
    isTurnInFlight = true;
    setVisualState('thinking', '对方正在听并回复…');
    updateSubtitle({ speaker: '我 (语音已发送)', en: '🎙️ 语音已发送，等待对方接话…', isBuyer: false });
    try {
      const res = await fetch('/api/fast-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioBase64,
          mimeType,
          messages,
          ttsVoice: getActiveVoice(),
          ttsRate: speechRateSelect.value || '-5%',
          settings: buildCallSettingsPayload(),
          llmConfig,
        }),
      });
      const payload = await res.json();
      if (!res.ok) throw new Error(payload.error || '语音发送失败');
      isTurnInFlight = false;
      await handleFastPayload(payload, payload.user_transcript || '', userAudioUrl);
    } catch (err) {
      isTurnInFlight = false;
      updateSubtitle({ speaker: '系统提示', en: `⚠️ ${err.message}`, isBuyer: false });
      setVisualState('idle', '请重试，或点 ⌨️ 临时打字');
    }
  }

  async function startPhoneCall() {
    // Synchronously unlock mobile audio on user tap BEFORE any await!
    unlockMobileAudio();
    stopDialoguePlayback();
    stopBuyerAudio();
    finishUserRecording(false);
    isTurnInFlight = false;
    try { await ensureMicStream(); } catch {}

    isCallActive = true;
    isMuted = false;
    muteBtn.classList.remove('active');
    messages = [{ role: 'user', content: '__START__' }];
    transcriptHistory = [];
    currentRfq = null;
    activeCallBrief = '';
    lastUserAudioUrl = null;
    setDealScore(50, 0, '');
    updateCallerHeader();
    feedbackContent.innerHTML = '<span class="muted">开口回复后，这里会即时点评你的表达并给出更地道的商务口语替换。</span>';

    setVisualState('ringing', '📞 正在拨通海外客户电话…');
    await playShortRingtone();
    startCallTimer();
    await requestTextTurn();
  }

  async function hangupAndReview() {
    stopBuyerAudio();
    finishUserRecording(false);
    stopCallTimer();
    isCallActive = false;
    setVisualState('idle', '通话已结束 · 随时可再拨通');

    if (transcriptHistory.length >= 2) {
      reviewModal.hidden = false;
      reviewBody.innerHTML = '<p class="muted">正在生成通话复盘与评分…</p>';
      try {
        const res = await fetch('/api/review', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages, llmConfig }),
        });
        const payload = await res.json();
        if (!res.ok) throw new Error(payload.error || '复盘失败');
        const r = payload.data;
        const verdictCls = dealScore >= 72 ? 'win' : dealScore >= 45 ? 'mid' : 'lose';
        const verdictText = dealScore >= 72
          ? `🎉 恭喜拿下意向订单！（最终成交意向 ${dealScore}%）`
          : dealScore >= 45
            ? `🤝 稳住客户进入跟进/发 PI 阶段（最终意向 ${dealScore}%）`
            : `❌ 客户意向偏低，建议复盘后再战（最终意向 ${dealScore}%）`;

        reviewBody.innerHTML = `
          <div class="verdict-banner ${verdictCls}">${verdictText}</div>
          <div class="score-grid">
            <div class="score-box"><div class="score-val">${r.scores?.fluency || 4}/5</div><div class="score-label">口语自然度</div></div>
            <div class="score-box"><div class="score-val">${r.scores?.negotiation || 4}/5</div><div class="score-label">外贸谈判力</div></div>
            <div class="score-box"><div class="score-val">${r.scores?.terminology || 4}/5</div><div class="score-label">钢铁专业度</div></div>
          </div>
          <div class="feedback-block"><strong>📋 通话总结</strong>${escapeHtml(r.summary)}</div>
          <div class="feedback-block"><strong>✅ 本次高光</strong><ul>${(r.strengths || []).map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul></div>
          <div class="feedback-block"><strong>🎯 下次重点提升</strong><ul>${(r.improvements || []).map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul></div>
          <div><h4 style="margin-bottom:8px;font-size:13.5px;">🗣️ 本次口语急救包（点击听发音）</h4><div id="reviewPhrases" style="display:flex;flex-direction:column;gap:7px;"></div></div>
        `;
        const list = reviewBody.querySelector('#reviewPhrases');
        (r.phrasebook || []).forEach((p) => {
          const item = document.createElement('div');
          item.className = 'phrase-item';
          item.innerHTML = `<div class="phrase-en">🔊 ${escapeHtml(p.en)}</div><div class="phrase-zh">${escapeHtml(p.zh)}</div>`;
          item.onclick = () => speakNeural(p.en);
          list.appendChild(item);
        });
      } catch (err) {
        reviewBody.innerHTML = `<p style="color:#f87171;">复盘生成失败：${escapeHtml(err.message)}</p>`;
      }
    }
  }

  // ==================== LEARNING MODULE 1: DIALOGUE AUDIO ====================
  function stopDialoguePlayback() {
    activeDialoguePlaybackId = null;
    stopBuyerAudio();
    document.querySelectorAll('.d-line.playing').forEach((el) => el.classList.remove('playing'));
    document.querySelectorAll('.play-all-btn').forEach((b) => (b.textContent = '▶ 连续播放整段'));
  }

  function renderDialogues() {
    const showZh = dialogueZhToggle.checked;
    dialogueList.innerHTML = '';

    const allDialogues = [...customDialogues, ...DATA.dialogues];
    allDialogues.forEach((d) => {
      const isCustom = Boolean(d.isCustom);
      const card = document.createElement('div');
      card.className = 'dialogue-card';
      card.innerHTML = `
        <div class="dialogue-head">
          <div>
            <div class="dialogue-title">${escapeHtml(d.title)} <span class="tag-badge">${escapeHtml(d.tag || '对话')}</span></div>
            <div class="dialogue-sub">${escapeHtml(d.subtitle)}</div>
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            ${isCustom ? `<button class="btn btn-ghost del-dialogue-btn" type="button" title="删除">🗑️</button>` : ''}
            <button class="btn btn-primary play-all-btn" data-id="${d.id}" type="button">▶ 连续播放整段</button>
          </div>
        </div>
        <div class="dialogue-lines"></div>
      `;

      const delBtn = card.querySelector('.del-dialogue-btn');
      if (delBtn) {
        delBtn.onclick = () => {
          stopDialoguePlayback();
          customDialogues = customDialogues.filter((item) => item.id !== d.id);
          saveCustomDialogues();
          renderDialogues();
        };
      }

      const linesWrap = card.querySelector('.dialogue-lines');
      const playAllBtn = card.querySelector('.play-all-btn');

      d.lines.forEach((line, idx) => {
        const lineEl = document.createElement('div');
        lineEl.className = `d-line ${line.role}`;
        lineEl.dataset.did = d.id;
        lineEl.dataset.idx = idx;
        lineEl.innerHTML = `
          <div class="d-line-top">
            <span class="d-speaker">${escapeHtml(line.speaker)}</span>
            <span style="font-size:12px;color:#94a3b8;">🔊 点听</span>
          </div>
          <div class="d-en">${escapeHtml(line.en)}</div>
          <div class="d-zh" ${showZh ? '' : 'hidden'}>${escapeHtml(line.zh)}</div>
        `;
        lineEl.onclick = () => {
          stopDialoguePlayback();
          lineEl.classList.add('playing');
          const voice = line.role === 'buyer' ? d.buyerVoice : d.salesVoice;
          speakNeural(line.en, {
            voice,
            onEnded: () => lineEl.classList.remove('playing'),
          });
        };
        linesWrap.appendChild(lineEl);
      });

      playAllBtn.onclick = () => {
        if (activeDialoguePlaybackId === d.id) {
          stopDialoguePlayback();
          return;
        }
        stopDialoguePlayback();
        activeDialoguePlaybackId = d.id;
        playAllBtn.textContent = '⏹ 停止播放';

        const playNext = (idx) => {
          if (activeDialoguePlaybackId !== d.id || idx >= d.lines.length) {
            stopDialoguePlayback();
            return;
          }
          document.querySelectorAll('.d-line.playing').forEach((el) => el.classList.remove('playing'));
          const lineEl = linesWrap.querySelector(`[data-idx="${idx}"]`);
          if (lineEl) {
            lineEl.classList.add('playing');
            lineEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
          const line = d.lines[idx];
          const voice = line.role === 'buyer' ? d.buyerVoice : d.salesVoice;
          speakNeural(line.en, {
            voice,
            onEnded: () => {
              if (activeDialoguePlaybackId === d.id) {
                setTimeout(() => playNext(idx + 1), 350);
              }
            },
          });
        };
        playNext(0);
      };

      dialogueList.appendChild(card);
    });
  }

  dialogueZhToggle.onchange = () => {
    document.querySelectorAll('.d-zh').forEach((el) => (el.hidden = !dialogueZhToggle.checked));
  };

  // ==================== LEARNING MODULE 2: COMMON PHRASES ====================
  function renderPhraseFilters() {
    const cats = [
      { id: 'all', label: `全部 (${DATA.phrases.length})` },
      { id: 'notebook', label: `🔥 金句本 (${notebookItems.length})` },
      { id: 'fav', label: `⭐ 收藏 (${favPhrases.size})` },
      { id: 'icebreak', label: '破冰开场' },
      { id: 'inquiry', label: '询盘澄清' },
      { id: 'price', label: '报价砍价' },
      { id: 'payment', label: '付款方式' },
      { id: 'delivery', label: '交期排产' },
      { id: 'quality', label: '品质验货' },
      { id: 'closing', label: '逼单签PI' },
      { id: 'shipping', label: '出货催款' },
      { id: 'claim', label: '售后客诉' },
    ];
    phraseFilters.innerHTML = '';
    cats.forEach((c) => {
      const btn = document.createElement('button');
      btn.className = `filter-chip ${currentPhraseCat === c.id ? 'active' : ''}`;
      btn.textContent = c.label;
      btn.onclick = () => { currentPhraseCat = c.id; renderPhraseFilters(); renderPhrases(); };
      phraseFilters.appendChild(btn);
    });
  }

  function renderPhrases() {
    const q = (phraseSearch.value || '').trim().toLowerCase();

    if (currentPhraseCat === 'notebook') {
      const nbFiltered = notebookItems.filter((n) => !q || n.en.toLowerCase().includes(q) || n.zh.toLowerCase().includes(q));
      phraseList.innerHTML = '';
      if (!nbFiltered.length) {
        phraseList.innerHTML = '<p class="muted" style="text-align:center;padding:24px;">通话中 AI 教练为你润色过的地道句会自动沉淀到这里，快去打一通电话吧！</p>';
        return;
      }
      nbFiltered.forEach((n) => {
        const card = document.createElement('div');
        card.className = 'learn-card';
        card.innerHTML = `
          <div class="learn-card-main">
            <div style="margin-bottom:4px;"><span class="tag-badge">🔥 金句本 · ${escapeHtml(n.date || '')}</span></div>
            <div class="learn-card-en">${escapeHtml(n.en)}</div>
            <div class="learn-card-zh">${escapeHtml(n.zh)}</div>
          </div>
          <div class="learn-card-actions">
            <button class="fav-btn" title="已掌握，移出">🗑️</button>
            <button class="icon-circle" title="真人发音">🔊</button>
          </div>
        `;
        card.onclick = (e) => {
          if (e.target.closest('.fav-btn')) return;
          speakNeural(n.en, { voice: 'en-US-AndrewMultilingualNeural' });
        };
        card.querySelector('.fav-btn').onclick = (e) => {
          e.stopPropagation();
          notebookItems = notebookItems.filter((x) => x.id !== n.id);
          saveNotebook();
          renderPhraseFilters();
          renderPhrases();
        };
        phraseList.appendChild(card);
      });
      return;
    }

    const filtered = DATA.phrases.filter((p) => {
      if (currentPhraseCat === 'fav' && !favPhrases.has(p.en)) return false;
      if (currentPhraseCat !== 'all' && currentPhraseCat !== 'fav' && p.cat !== currentPhraseCat) return false;
      if (q && !p.en.toLowerCase().includes(q) && !p.zh.toLowerCase().includes(q)) return false;
      return true;
    });

    phraseList.innerHTML = '';
    if (!filtered.length) {
      phraseList.innerHTML = '<p class="muted" style="text-align:center;padding:24px;">暂无匹配的句型</p>';
      return;
    }

    filtered.forEach((p) => {
      const isFav = favPhrases.has(p.en);
      const card = document.createElement('div');
      card.className = 'learn-card';
      card.innerHTML = `
        <div class="learn-card-main">
          <div style="margin-bottom:4px;"><span class="tag-badge">${escapeHtml(p.catLabel)}</span></div>
          <div class="learn-card-en">${escapeHtml(p.en)}</div>
          <div class="learn-card-zh">${escapeHtml(p.zh)}</div>
        </div>
        <div class="learn-card-actions">
          <button class="fav-btn ${isFav ? 'active' : ''}" title="收藏">${isFav ? '★' : '☆'}</button>
          <button class="icon-circle" title="真人发音">🔊</button>
        </div>
      `;
      card.onclick = (e) => {
        if (e.target.closest('.fav-btn')) return;
        speakNeural(p.en, { voice: 'en-US-AndrewMultilingualNeural' });
      };
      card.querySelector('.fav-btn').onclick = (e) => {
        e.stopPropagation();
        if (favPhrases.has(p.en)) favPhrases.delete(p.en);
        else favPhrases.add(p.en);
        saveFavs();
        renderPhraseFilters();
        renderPhrases();
      };
      phraseList.appendChild(card);
    });
  }

  phraseSearch.oninput = renderPhrases;

  // ==================== LEARNING MODULE 3: STEEL VOCABULARY ====================
  function renderVocabFilters() {
    const cats = [
      { id: 'all', label: `全部词汇 (${DATA.vocab.length})` },
      { id: 'pipes', label: '钢管类' },
      { id: 'plates', label: '钢板类' },
      { id: 'fittings', label: '管件法兰' },
      { id: 'surface', label: '表面防腐' },
      { id: 'process', label: '工艺与缺陷' },
      { id: 'qa', label: '标准检测' },
      { id: 'trade', label: '贸易物流' },
    ];
    vocabFilters.innerHTML = '';
    cats.forEach((c) => {
      const btn = document.createElement('button');
      btn.className = `filter-chip ${currentVocabCat === c.id ? 'active' : ''}`;
      btn.textContent = c.label;
      btn.onclick = () => { currentVocabCat = c.id; renderVocabFilters(); renderVocab(); };
      vocabFilters.appendChild(btn);
    });
  }

  function renderVocab() {
    const q = (vocabSearch.value || '').trim().toLowerCase();
    const filtered = DATA.vocab.filter((v) => {
      if (currentVocabCat !== 'all' && v.cat !== currentVocabCat) return false;
      if (q && !v.term.toLowerCase().includes(q) && !v.zh.toLowerCase().includes(q) && !v.note.toLowerCase().includes(q)) return false;
      return true;
    });

    vocabList.innerHTML = '';
    if (!filtered.length) {
      vocabList.innerHTML = '<p class="muted" style="text-align:center;padding:24px;">暂无匹配的词汇</p>';
      return;
    }

    filtered.forEach((v) => {
      const card = document.createElement('div');
      card.className = 'learn-card';
      card.innerHTML = `
        <div class="learn-card-main">
          <div style="margin-bottom:4px;"><span class="tag-badge">${escapeHtml(v.catLabel)}</span></div>
          <div class="learn-card-en">${escapeHtml(v.term)}</div>
          <div class="learn-card-zh">${escapeHtml(v.zh)}</div>
          <div class="learn-card-note">${escapeHtml(v.note)}</div>
        </div>
        <div class="learn-card-actions">
          <button class="icon-circle" title="听标准读音">🔊</button>
        </div>
      `;
      card.onclick = () => speakNeural(v.term, { voice: 'en-US-AndrewMultilingualNeural' });
      vocabList.appendChild(card);
    });
  }

  vocabSearch.oninput = renderVocab;

  // ==================== EVENT BINDINGS ====================
  mainCallBtn.onclick = () => {
    if (!isCallActive) startPhoneCall();
    else if (callState === 'buyer-speaking') { stopBuyerAudio(); startListeningForUser(); }
    else if (callState === 'user-listening') finishUserRecording(true);
    else if (callState === 'idle') startListeningForUser();
  };

  muteBtn.onclick = () => {
    isMuted = !isMuted;
    muteBtn.classList.toggle('active', isMuted);
    if (isMuted && callState === 'user-listening') {
      finishUserRecording(false);
      setVisualState('idle', '🔇 已静音 · 取消静音后继续');
    } else if (!isMuted && callState === 'idle' && isCallActive) {
      startListeningForUser();
    }
  };

  hangupBtn.onclick = hangupAndReview;
  keyboardToggleBtn.onclick = () => { textBar.hidden = !textBar.hidden; if (!textBar.hidden) textInput.focus(); };

  async function sendManualText() {
    const txt = textInput.value.trim();
    if (!txt || !isCallActive) return;
    textInput.value = '';
    finishUserRecording(false);
    stopBuyerAudio();
    transcriptHistory.push({ role: 'user', text: txt });
    messages.push({ role: 'user', content: txt });
    updateSubtitle({ speaker: '我 (Womic Sales)', en: txt, isBuyer: false });
    await requestTextTurn();
  }
  sendTextBtn.onclick = sendManualText;
  textInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); sendManualText(); } });

  replayLastBtn.onclick = () => { if (latestBuyerText) speakNeural(latestBuyerText); };
  toggleZhBtn.onclick = () => {
    subtitleZh.hidden = !subtitleZh.hidden;
    toggleZhBtn.textContent = subtitleZh.hidden ? '译 中文' : '隐藏';
  };
  if (toggleInlineHintBtn) {
    toggleInlineHintBtn.onclick = () => {
      inlineHintsVisible = !inlineHintsVisible;
      toggleInlineHintBtn.textContent = inlineHintsVisible ? '💡 隐藏提示' : '💡 显示提示';
      renderInlineHints(latestHints);
    };
  }
  blindModeToggle.onchange = () => subtitleEn.classList.toggle('blurred', blindModeToggle.checked && Boolean(latestBuyerText));
  buyerSelect.onchange = () => { updateCallerHeader(); saveActiveScene(); };
  stageSelect.onchange = () => { updateCallerHeader(); saveActiveScene(); };
  productSelect.onchange = () => { updateCallerHeader(); saveActiveScene(); };
  if (levelSelect) {
    levelSelect.onchange = () => {
      if (LEVEL_RATE[levelSelect.value]) speechRateSelect.value = LEVEL_RATE[levelSelect.value];
      updateCallerHeader();
      saveActiveScene();
    };
  }
  speechRateSelect.addEventListener('change', saveActiveScene);

  // Coach Drawer
  toggleCoachBtn.onclick = () => {
    if (window.innerWidth <= 960) whisperPanel.classList.toggle('mobile-open');
    else studioLayout.classList.toggle('coach-hidden');
  };
  mobileCoachBtn.onclick = () => whisperPanel.classList.toggle('mobile-open');
  closeCoachDrawerBtn.onclick = () => whisperPanel.classList.remove('mobile-open');
  hintModeSelect.onchange = () => renderHints(latestHints);
  revealHintBtn.onclick = () => { hintsRevealedForTurn = true; renderHints(latestHints); };

  // Mobile & Desktop Scene Sheet + Custom Options CRUD
  function cloneOptions(src, dst) { dst.innerHTML = src.innerHTML; dst.value = src.value; }

  function syncDeleteButtons() {
    const bOpt = mBuyerSelect.options[mBuyerSelect.selectedIndex];
    const sOpt = mStageSelect.options[mStageSelect.selectedIndex];
    const pOpt = mProductSelect.options[mProductSelect.selectedIndex];
    delCustomBuyerBtn.hidden = bOpt?.dataset?.custom !== '1';
    delCustomStageBtn.hidden = sOpt?.dataset?.custom !== '1';
    delCustomProductBtn.hidden = pOpt?.dataset?.custom !== '1';
  }

  function refreshModalSelects(keepBuyer, keepStage, keepProduct) {
    injectCustomOptionsIntoSelects();
    cloneOptions(buyerSelect, mBuyerSelect);
    cloneOptions(stageSelect, mStageSelect);
    cloneOptions(productSelect, mProductSelect);
    if (keepBuyer) mBuyerSelect.value = keepBuyer;
    if (keepStage) mStageSelect.value = keepStage;
    if (keepProduct) mProductSelect.value = keepProduct;
    syncDeleteButtons();
  }

  function openSceneModal() {
    refreshModalSelects(buyerSelect.value, stageSelect.value, productSelect.value);
    cloneOptions(speechRateSelect, mRateSelect);
    if (levelSelect && mLevelSelect) cloneOptions(levelSelect, mLevelSelect);
    mHandsFreeToggle.checked = handsFreeToggle.checked;
    mBlindModeToggle.checked = blindModeToggle.checked;
    if (mCustomScenarioInput) mCustomScenarioInput.value = customScenarioText;
    addBuyerBox.hidden = true;
    addStageBox.hidden = true;
    addProductBox.hidden = true;
    mobileSceneModal.hidden = false;
  }

  function syncModalToMain() {
    buyerSelect.value = mBuyerSelect.value;
    stageSelect.value = mStageSelect.value;
    productSelect.value = mProductSelect.value;
    if (levelSelect && mLevelSelect && mLevelSelect.value) levelSelect.value = mLevelSelect.value;
    if (mCustomScenarioInput) customScenarioText = mCustomScenarioInput.value.trim();
    updateCallerHeader();
    saveActiveScene();
  }

  mBuyerSelect.onchange = () => { syncDeleteButtons(); syncModalToMain(); };
  mStageSelect.onchange = () => { syncDeleteButtons(); syncModalToMain(); };
  mProductSelect.onchange = () => { syncDeleteButtons(); syncModalToMain(); };
  if (mLevelSelect) {
    mLevelSelect.onchange = () => {
      if (LEVEL_RATE[mLevelSelect.value]) mRateSelect.value = LEVEL_RATE[mLevelSelect.value];
      speechRateSelect.value = mRateSelect.value;
      syncModalToMain();
    };
  }

  // Add / Delete Custom Buyer
  addCustomBuyerBtn.onclick = () => {
    addBuyerBox.hidden = !addBuyerBox.hidden;
    if (!addBuyerBox.hidden) newBuyerNameInput.focus();
  };
  cancelAddBuyerBtn.onclick = () => (addBuyerBox.hidden = true);
  saveAddBuyerBtn.onclick = () => {
    const name = newBuyerNameInput.value.trim();
    const desc = newBuyerDescInput.value.trim();
    if (!name) return;
    const item = {
      id: `b-${Date.now()}`,
      label: name,
      value: desc ? `${name} — ${desc}` : name,
      role: desc ? desc.slice(0, 18) : '自定义海外客户',
      initials: name.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '').slice(0, 2).toUpperCase() || 'CU',
      voice: 'en-US-AndrewMultilingualNeural',
    };
    customOptions.buyers.push(item);
    saveCustomOptions();
    newBuyerNameInput.value = '';
    newBuyerDescInput.value = '';
    addBuyerBox.hidden = true;
    refreshModalSelects(item.value, mStageSelect.value, mProductSelect.value);
    syncModalToMain();
  };
  delCustomBuyerBtn.onclick = () => {
    const opt = mBuyerSelect.options[mBuyerSelect.selectedIndex];
    const cid = opt?.dataset?.customId;
    if (!cid) return;
    customOptions.buyers = customOptions.buyers.filter((x) => x.id !== cid);
    saveCustomOptions();
    refreshModalSelects(null, mStageSelect.value, mProductSelect.value);
    syncModalToMain();
  };

  // Add / Delete Custom Stage
  addCustomStageBtn.onclick = () => {
    addStageBox.hidden = !addStageBox.hidden;
    if (!addStageBox.hidden) newStageInput.focus();
  };
  cancelAddStageBtn.onclick = () => (addStageBox.hidden = true);
  saveAddStageBtn.onclick = () => {
    const txt = newStageInput.value.trim();
    if (!txt) return;
    const item = { id: `s-${Date.now()}`, label: txt, value: txt };
    customOptions.stages.push(item);
    saveCustomOptions();
    newStageInput.value = '';
    addStageBox.hidden = true;
    refreshModalSelects(mBuyerSelect.value, item.value, mProductSelect.value);
    syncModalToMain();
  };
  delCustomStageBtn.onclick = () => {
    const opt = mStageSelect.options[mStageSelect.selectedIndex];
    const cid = opt?.dataset?.customId;
    if (!cid) return;
    customOptions.stages = customOptions.stages.filter((x) => x.id !== cid);
    saveCustomOptions();
    refreshModalSelects(mBuyerSelect.value, null, mProductSelect.value);
    syncModalToMain();
  };

  // Add / Delete Custom Product
  addCustomProductBtn.onclick = () => {
    addProductBox.hidden = !addProductBox.hidden;
    if (!addProductBox.hidden) newProductInput.focus();
  };
  cancelAddProductBtn.onclick = () => (addProductBox.hidden = true);
  saveAddProductBtn.onclick = () => {
    const txt = newProductInput.value.trim();
    if (!txt) return;
    const item = { id: `p-${Date.now()}`, label: txt, value: txt };
    customOptions.products.push(item);
    saveCustomOptions();
    newProductInput.value = '';
    addProductBox.hidden = true;
    refreshModalSelects(mBuyerSelect.value, mStageSelect.value, item.value);
    syncModalToMain();
  };
  delCustomProductBtn.onclick = () => {
    const opt = mProductSelect.options[mProductSelect.selectedIndex];
    const cid = opt?.dataset?.customId;
    if (!cid) return;
    customOptions.products = customOptions.products.filter((x) => x.id !== cid);
    saveCustomOptions();
    refreshModalSelects(mBuyerSelect.value, mStageSelect.value, null);
    syncModalToMain();
  };

  mobileSceneBtn.onclick = openSceneModal;
  if (desktopCustomSceneBtn) desktopCustomSceneBtn.onclick = openSceneModal;
  closeMobileSceneBtn.onclick = () => { syncModalToMain(); mobileSceneModal.hidden = true; };
  applyMobileSceneBtn.onclick = () => {
    syncModalToMain();
    speechRateSelect.value = mRateSelect.value;
    handsFreeToggle.checked = mHandsFreeToggle.checked;
    blindModeToggle.checked = mBlindModeToggle.checked;
    blindModeToggle.onchange();
    mobileSceneModal.hidden = true;
  };

  // Custom Dialogue Audio Generator
  if (openCustomDialogueBtn) {
    openCustomDialogueBtn.onclick = () => {
      customDialogueTopicInput.value = '';
      customDialogueModal.hidden = false;
      customDialogueTopicInput.focus();
    };
  }
  if (closeCustomDialogueBtn) closeCustomDialogueBtn.onclick = () => (customDialogueModal.hidden = true);
  if (cancelCustomDialogueBtn) cancelCustomDialogueBtn.onclick = () => (customDialogueModal.hidden = true);
  if (generateCustomDialogueBtn) {
    generateCustomDialogueBtn.onclick = async () => {
      const topic = customDialogueTopicInput.value.trim();
      if (!topic) return;
      generateCustomDialogueBtn.disabled = true;
      generateCustomDialogueBtn.textContent = '⏳ 正在生成…';
      try {
        const res = await fetch('/api/generate-dialogue', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic, llmConfig }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || '生成失败');
        const item = { ...data, id: `custom-${Date.now()}`, isCustom: true };
        customDialogues.unshift(item);
        saveCustomDialogues();
        renderDialogues();
        customDialogueModal.hidden = true;
      } catch (err) {
        alert(`生成失败：${err.message}`);
      } finally {
        generateCustomDialogueBtn.disabled = false;
        generateCustomDialogueBtn.textContent = '✨ 生成对话音频';
      }
    };
  }

  // RFQ Sheet Modal
  function openRfqModal() {
    renderRfqModal();
    rfqModal.hidden = false;
  }
  if (desktopRfqBtn) desktopRfqBtn.onclick = openRfqModal;
  if (mobileRfqBtn) mobileRfqBtn.onclick = openRfqModal;
  if (closeRfqBtn) closeRfqBtn.onclick = () => (rfqModal.hidden = true);
  if (okRfqBtn) okRfqBtn.onclick = () => (rfqModal.hidden = true);

  // History Modal (with self-recording playback!)
  function openHistory() {
    historyBody.innerHTML = '';
    if (!transcriptHistory.length) {
      historyBody.innerHTML = '<p class="muted">暂无通话记录</p>';
    } else {
      transcriptHistory.forEach((item) => {
        const div = document.createElement('div');
        div.className = `history-item ${item.role}`;
        div.innerHTML = `
          <strong>${item.role === 'buyer' ? escapeHtml(callerName.textContent) : '我 (Womic Sales)'}：</strong>
          <div>${escapeHtml(item.text)}</div>
          ${item.zh ? `<div class="muted" style="font-size:12px;margin-top:3px;">${escapeHtml(item.zh)}</div>` : ''}
        `;
        if (item.role === 'user' && item.audioUrl) {
          const btn = document.createElement('button');
          btn.className = 'btn-mini';
          btn.style.marginTop = '6px';
          btn.textContent = '🎙️ 回听我的录音';
          btn.onclick = () => { stopBuyerAudio(); new Audio(item.audioUrl).play().catch(() => {}); };
          div.appendChild(btn);
        } else if (item.role === 'buyer') {
          const btn = document.createElement('button');
          btn.className = 'btn-mini';
          btn.style.marginTop = '6px';
          btn.textContent = '🔊 再听一遍';
          btn.onclick = () => speakNeural(item.text);
          div.appendChild(btn);
        }
        historyBody.appendChild(div);
      });
    }
    historyModal.hidden = false;
  }
  historyBtn.onclick = openHistory;
  mobileHistoryBtn.onclick = openHistory;
  closeHistoryBtn.onclick = () => (historyModal.hidden = true);

  // Settings Modal
  function syncProviderUI() {
    const p = providerSelect.value;
    apiFields.hidden = p === 'demo';
    baseUrlGroup.hidden = p === 'gemini' || p === 'demo';
    sttFields.hidden = p !== 'deepseek';
  }
  function openSettings() {
    providerSelect.value = llmConfig.provider;
    apiKeyInput.value = llmConfig.apiKey;
    baseUrlInput.value = llmConfig.baseUrl;
    modelInput.value = llmConfig.model;
    sttApiKeyInput.value = llmConfig.sttApiKey || '';
    sttBaseUrlInput.value = llmConfig.sttBaseUrl || 'https://api.siliconflow.cn/v1';
    sttModelInput.value = llmConfig.sttModel || 'FunAudioLLM/SenseVoiceSmall';
    if (sttModeSelect) sttModeSelect.value = llmConfig.sttMode || 'browser';
    voiceSelect.value = llmConfig.voice || 'auto';
    syncProviderUI();
    settingsModal.hidden = false;
  }
  settingsBtn.onclick = openSettings;
  mobileSettingsBtn.onclick = openSettings;
  providerSelect.onchange = () => {
    const p = providerSelect.value;
    syncProviderUI();
    baseUrlInput.value = PROVIDER_DEFAULTS[p]?.baseUrl || '';
    modelInput.value = PROVIDER_DEFAULTS[p]?.model || '';
  };
  closeSettingsBtn.onclick = () => (settingsModal.hidden = true);
  testVoiceBtn.onclick = () => {
    const prev = llmConfig.voice;
    llmConfig.voice = voiceSelect.value;
    speakNeural("Hey there! We're looking for 200 tons of API 5L Grade B seamless steel pipes, CIF Jebel Ali.");
    llmConfig.voice = prev;
  };
  saveSettingsBtn.onclick = () => {
    llmConfig = {
      provider: providerSelect.value,
      apiKey: apiKeyInput.value.trim(),
      baseUrl: baseUrlInput.value.trim(),
      model: modelInput.value.trim(),
      sttApiKey: sttApiKeyInput.value.trim(),
      sttBaseUrl: sttBaseUrlInput.value.trim() || 'https://api.siliconflow.cn/v1',
      sttModel: sttModelInput.value.trim() || 'FunAudioLLM/SenseVoiceSmall',
      sttMode: sttModeSelect ? sttModeSelect.value : 'browser',
      voice: voiceSelect.value,
    };
    saveConfig();
    settingsModal.hidden = true;
  };

  closeReviewBtn.onclick = () => (reviewModal.hidden = true);
  doneReviewBtn.onclick = () => { reviewModal.hidden = true; startPhoneCall(); };

  // Init
  injectCustomOptionsIntoSelects();
  restoreActiveScene();
  updateModeBadge();
  updateCallerHeader();
  renderDialogues();
  renderPhraseFilters();
  renderPhrases();
  renderVocabFilters();
  renderVocab();

  fetch('/api/health')
    .then((r) => r.json())
    .then((info) => {
      if (info?.envConfigured && (llmConfig.provider === 'demo' || !llmConfig.apiKey)) {
        modeBadge.textContent = 'Azure 真人音色 · 云端 AI 已就绪';
      }
    })
    .catch(() => {});
})();
