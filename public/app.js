(() => {
  const $ = (id) => document.getElementById(id);

  // Top & Layout Elements
  const buyerSelect = $('buyerSelect');
  const stageSelect = $('stageSelect');
  const productSelect = $('productSelect');
  const toggleCoachBtn = $('toggleCoachBtn');
  const settingsBtn = $('settingsBtn');
  const modeBadge = $('modeBadge');
  const studioLayout = $('studioLayout');

  // Call Stage Elements
  const liveIndicator = $('liveIndicator');
  const callTimerEl = $('callTimer');
  const handsFreeToggle = $('handsFreeToggle');
  const blindModeToggle = $('blindModeToggle');
  const speechRateSelect = $('speechRateSelect');
  const historyBtn = $('historyBtn');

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

  const muteBtn = $('muteBtn');
  const mainCallBtn = $('mainCallBtn');
  const mainBtnIcon = $('mainBtnIcon');
  const mainBtnText = $('mainBtnText');
  const hangupBtn = $('hangupBtn');
  const keyboardToggleBtn = $('keyboardToggleBtn');
  const textBar = $('textBar');
  const textInput = $('textInput');
  const sendTextBtn = $('sendTextBtn');

  // Coach Panel Elements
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
  const voiceSelect = $('voiceSelect');
  const testVoiceBtn = $('testVoiceBtn');
  const saveSettingsBtn = $('saveSettingsBtn');

  const reviewModal = $('reviewModal');
  const closeReviewBtn = $('closeReviewBtn');
  const doneReviewBtn = $('doneReviewBtn');
  const reviewBody = $('reviewBody');

  // State
  const STORAGE_KEY = 'womic_voice_coach_config_v2';
  let llmConfig = loadConfig();
  let messages = [];
  let transcriptHistory = [];
  let isCallActive = false;
  let isMuted = false;
  let callState = 'idle'; // idle | ringing | buyer-speaking | user-listening | thinking
  let latestBuyerText = '';
  let latestBuyerZh = '';
  let latestHints = null;
  let hintsRevealedForTurn = false;

  // Audio / Recording State
  let currentAudio = null;
  let audioCtx = null;
  let micStream = null;
  let mediaRecorder = null;
  let recordedChunks = [];
  let analyser = null;
  let vadRafId = null;
  let hasDetectedSpeech = false;
  let silenceStartTs = 0;
  let recordStartTs = 0;
  let timerInterval = null;
  let callSeconds = 0;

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
        voice: saved.voice || 'auto',
      };
    } catch {
      return {
        provider: 'demo',
        apiKey: '',
        baseUrl: '',
        model: '',
        sttApiKey: '',
        sttBaseUrl: 'https://api.siliconflow.cn/v1',
        sttModel: 'FunAudioLLM/SenseVoiceSmall',
        voice: 'auto',
      };
    }
  }

  function saveConfig() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(llmConfig));
    updateModeBadge();
  }

  function updateModeBadge() {
    if (llmConfig.provider === 'demo' || !llmConfig.apiKey) {
      modeBadge.textContent = 'Azure 真人音色 · 演示模式（点 ⚙️ 接真 AI）';
    } else {
      const map = { gemini: 'Gemini 原生语音', deepseek: 'DeepSeek', openai: 'OpenAI + Whisper' };
      modeBadge.textContent = `Azure 真人音色 · ${map[llmConfig.provider] || llmConfig.provider}`;
    }
  }

  function getActiveVoice() {
    if (llmConfig.voice && llmConfig.voice !== 'auto') return llmConfig.voice;
    const opt = buyerSelect.options[buyerSelect.selectedIndex];
    return opt?.dataset?.voice || 'en-US-AndrewMultilingualNeural';
  }

  function updateCallerHeader() {
    const opt = buyerSelect.options[buyerSelect.selectedIndex];
    const name = buyerSelect.value.split('—')[0].trim();
    const role = opt?.dataset?.role || 'Overseas Buyer';
    const initials = opt?.dataset?.initials || name.slice(0, 2).toUpperCase();
    const stageText = stageSelect.options[stageSelect.selectedIndex].text.replace(/^\d+\.\s*/, '');

    callerAvatar.textContent = initials;
    callerName.textContent = name;
    callerSubtitle.textContent = `${role} · ${stageText}`;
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
      mainBtnText.textContent = state === 'ringing' ? '正在拨号…' : '对方听完思考中…';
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

  // ---------- Subtle Phone Ringtone (Web Audio API) ----------
  function playShortRingtone() {
    return new Promise((resolve) => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const gain = ctx.createGain();
        gain.gain.value = 0.05;
        gain.connect(ctx.destination);

        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        osc1.frequency.value = 440;
        osc2.frequency.value = 480;
        osc1.connect(gain);
        osc2.connect(gain);

        osc1.start();
        osc2.start();
        setTimeout(() => {
          osc1.stop();
          osc2.stop();
          ctx.close();
          resolve();
        }, 650);
      } catch {
        resolve();
      }
    });
  }

  // ---------- Neural Human TTS Playback (/api/tts) ----------
  function stopBuyerAudio() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.src = '';
      currentAudio = null;
    }
  }

  async function speakNeural(text, { isCallTurn = false, onEnded = null } = {}) {
    stopBuyerAudio();
    if (!text) {
      if (onEnded) onEnded();
      return;
    }

    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          voice: getActiveVoice(),
          rate: speechRateSelect.value || '-5%',
        }),
      });
      if (!res.ok) throw new Error('TTS request failed');

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      currentAudio = audio;

      if (isCallTurn) {
        setVisualState('buyer-speaking', '🔊 对方正在讲话…（可点击下方按钮随时插话）');
      }

      audio.onended = () => {
        URL.revokeObjectURL(url);
        if (currentAudio === audio) currentAudio = null;
        if (onEnded) onEnded();
      };
      audio.onerror = () => {
        URL.revokeObjectURL(url);
        if (currentAudio === audio) currentAudio = null;
        if (onEnded) onEnded();
      };
      await audio.play();
    } catch (err) {
      console.warn('Neural TTS failed:', err);
      if (onEnded) onEnded();
    }
  }

  // ---------- Real Microphone Recording + Live Volume VAD ----------
  async function ensureMicStream() {
    if (micStream && micStream.active) return micStream;
    micStream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      },
    });
    return micStream;
  }

  function stopVadLoop() {
    if (vadRafId) {
      cancelAnimationFrame(vadRafId);
      vadRafId = null;
    }
    micMeterFill.style.width = '4%';
    avatarStage.querySelectorAll('.aura').forEach((r) => (r.style.transform = ''));
  }

  async function startListeningForUser() {
    if (!isCallActive || isMuted) {
      setVisualState('idle', isMuted ? '🔇 已静音 · 取消静音后继续说话' : '轮到你了，点击下方按钮开口说话');
      return;
    }

    stopBuyerAudio();

    try {
      const stream = await ensureMicStream();
      recordedChunks = [];
      hasDetectedSpeech = false;
      silenceStartTs = 0;
      recordStartTs = Date.now();

      const preferredTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'];
      const mimeType = preferredTypes.find((t) => MediaRecorder.isTypeSupported(t)) || '';
      mediaRecorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordedChunks.push(e.data);
      };

      mediaRecorder.start(250);
      setVisualState('user-listening', handsFreeToggle.checked
        ? '🎙️ 轮到你了，请直接开口说…（说完停顿自动发送）'
        : '🎙️ 正在录音… 说完请点下方红色按钮发送');

      // Real-time volume visualizer + silence auto-send (VAD)
      if (!audioCtx || audioCtx.state === 'closed') {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') await audioCtx.resume();

      const source = audioCtx.createMediaStreamSource(stream);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.fftSize);
      const SPEECH_THRESHOLD = 0.025;
      const SILENCE_MS = 1800;

      const tick = () => {
        if (callState !== 'user-listening' || !mediaRecorder || mediaRecorder.state !== 'recording') {
          stopVadLoop();
          return;
        }
        analyser.getByteTimeDomainData(dataArray);
        let sumSq = 0;
        for (let i = 0; i < dataArray.length; i++) {
          const norm = (dataArray[i] - 128) / 128;
          sumSq += norm * norm;
        }
        const rms = Math.sqrt(sumSq / dataArray.length);
        const pct = Math.min(100, Math.max(4, Math.round(rms * 450)));
        micMeterFill.style.width = `${pct}%`;

        // React avatar rings to your real voice volume!
        const scale = 1 + Math.min(0.24, rms * 1.4);
        avatarStage.querySelectorAll('.aura').forEach((r, idx) => {
          r.style.transform = `scale(${(scale + idx * 0.02).toFixed(3)})`;
        });

        const now = Date.now();
        if (rms > SPEECH_THRESHOLD) {
          hasDetectedSpeech = true;
          silenceStartTs = 0;
        } else if (handsFreeToggle.checked && hasDetectedSpeech && now - recordStartTs > 900) {
          if (!silenceStartTs) silenceStartTs = now;
          if (now - silenceStartTs > SILENCE_MS) {
            finishUserRecording(true);
            return;
          }
        }

        vadRafId = requestAnimationFrame(tick);
      };
      vadRafId = requestAnimationFrame(tick);
    } catch (err) {
      console.error('Microphone error:', err);
      setVisualState('idle', '⚠️ 无法访问麦克风，请检查系统/浏览器权限（或点 ⌨️ 打字）');
      textBar.hidden = false;
    }
  }

  function finishUserRecording(shouldSend) {
    stopVadLoop();
    if (!mediaRecorder || mediaRecorder.state !== 'recording') return;

    const recorderRef = mediaRecorder;
    const mime = recorderRef.mimeType || 'audio/webm';

    recorderRef.onstop = async () => {
      if (!shouldSend || !isCallActive) return;
      const blob = new Blob(recordedChunks, { type: mime });
      if (blob.size < 1200) {
        // Too short / empty
        if (isCallActive && handsFreeToggle.checked && !isMuted) {
          startListeningForUser();
        } else {
          setVisualState('idle', '声音太短，请再试一次');
        }
        return;
      }

      const base64 = await blobToBase64(blob);
      await sendAudioTurn(base64, mime.split(';')[0]);
    };

    try {
      recorderRef.stop();
    } catch {
      // ignore
    }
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

  // ---------- Call Timer ----------
  function startCallTimer() {
    clearInterval(timerInterval);
    callSeconds = 0;
    liveIndicator.classList.add('active');
    callTimerEl.textContent = '00:00';
    timerInterval = setInterval(() => {
      callSeconds++;
      const m = String(Math.floor(callSeconds / 60)).padStart(2, '0');
      const s = String(callSeconds % 60).padStart(2, '0');
      callTimerEl.textContent = `${m}:${s}`;
    }, 1000);
  }

  function stopCallTimer() {
    clearInterval(timerInterval);
    liveIndicator.classList.remove('active');
  }

  // ---------- Subtitles, History & Coach UI ----------
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function updateSubtitle({ speaker, en, zh, isBuyer }) {
    subtitleSpeaker.textContent = speaker;
    subtitleEn.textContent = en;
    subtitleEn.classList.toggle('blurred', Boolean(isBuyer && blindModeToggle.checked));

    if (isBuyer && zh) {
      subtitleZh.textContent = zh;
      subtitleZh.hidden = true;
      toggleZhBtn.textContent = '译 显示中文';
      subtitleActions.hidden = false;
    } else {
      subtitleZh.hidden = true;
      subtitleActions.hidden = true;
    }
  }

  function renderHistoryModal() {
    if (!transcriptHistory.length) {
      historyBody.innerHTML = '<p class="muted">暂无通话记录</p>';
      return;
    }
    historyBody.innerHTML = transcriptHistory
      .map((item) => `
        <div class="history-item ${item.role}">
          <strong>${item.role === 'buyer' ? escapeHtml(callerName.textContent) : '我 (Womic Sales)'}：</strong>
          <div>${escapeHtml(item.text)}</div>
          ${item.zh ? `<div class="muted" style="font-size:12px;margin-top:4px;">${escapeHtml(item.zh)}</div>` : ''}
        </div>
      `)
      .join('');
  }

  function renderHints(hints) {
    latestHints = hints;
    const mode = hintModeSelect.value;

    if (!hints) {
      hintContent.innerHTML = '<span class="muted">暂无提词</span>';
      revealHintBtn.hidden = true;
      return;
    }
    if (mode === 'off') {
      hintContent.innerHTML = '<span class="muted">盲打模式已关闭提词。需要时可切换上方模式。</span>';
      revealHintBtn.hidden = true;
      return;
    }
    if (mode === 'click' && !hintsRevealedForTurn) {
      hintContent.innerHTML = '<span class="muted">提词已备好，卡壳时点击右上角「查看提词」。</span>';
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
      list.style.display = 'flex';
      list.style.flexDirection = 'column';
      list.style.gap = '6px';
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
      box.innerHTML = `
        <div class="sample-header">
          <span>💬 参考口语示范</span>
          <button class="btn-mini" type="button">🔊 听示范</button>
        </div>
        <div>${escapeHtml(hints.sample_reply)}</div>
      `;
      box.querySelector('button').onclick = () => speakNeural(hints.sample_reply);
      hintContent.appendChild(box);
    }
  }

  function renderFeedback(feedback) {
    if (!feedback || (!feedback.praise && !feedback.better_expression && !feedback.pro_tip)) return;
    feedbackContent.innerHTML = '';
    if (feedback.praise) {
      const b = document.createElement('div');
      b.className = 'feedback-block';
      b.innerHTML = `<strong>✅ 亮点</strong>${escapeHtml(feedback.praise)}`;
      feedbackContent.appendChild(b);
    }
    if (feedback.better_expression) {
      const b = document.createElement('div');
      b.className = 'feedback-block';
      b.innerHTML = `<strong>✨ 更地道口语</strong>${escapeHtml(feedback.better_expression)}`;
      feedbackContent.appendChild(b);
    }
    if (feedback.pro_tip) {
      const b = document.createElement('div');
      b.className = 'feedback-block';
      b.innerHTML = `<strong>📌 钢铁 / 外贸加分点</strong>${escapeHtml(feedback.pro_tip)}`;
      feedbackContent.appendChild(b);
    }
  }

  // ---------- Core Call Flow ----------
  async function handleBuyerResponse(data) {
    if (data.user_transcript) {
      // Save recognized user speech into history
      const lastEntry = transcriptHistory[transcriptHistory.length - 1];
      if (!lastEntry || lastEntry.role !== 'user') {
        transcriptHistory.push({ role: 'user', text: data.user_transcript });
        messages.push({ role: 'user', content: data.user_transcript });
      }
    }

    latestBuyerText = data.buyer_reply;
    latestBuyerZh = data.buyer_reply_zh || '';
    messages.push({ role: 'assistant', content: data.buyer_reply });
    transcriptHistory.push({ role: 'buyer', text: data.buyer_reply, zh: latestBuyerZh });

    updateSubtitle({
      speaker: `${callerName.textContent} (海外买家)`,
      en: latestBuyerText,
      zh: latestBuyerZh,
      isBuyer: true,
    });

    hintsRevealedForTurn = false;
    renderFeedback(data.feedback);
    renderHints(data.hints);

    await speakNeural(latestBuyerText, {
      isCallTurn: true,
      onEnded: () => {
        if (!isCallActive) return;
        if (handsFreeToggle.checked && !isMuted) {
          startListeningForUser();
        } else {
          setVisualState('idle', '轮到你了，点击下方绿色按钮开口回复');
        }
      },
    });
  }

  async function requestTextTurn() {
    setVisualState('thinking', '对方正在回应…');
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages,
          settings: {
            buyer: buyerSelect.value,
            stage: stageSelect.value,
            product: productSelect.value,
            difficulty: hintModeSelect.value === 'off' ? 'Hardcore' : 'Intermediate',
          },
          llmConfig,
        }),
      });
      const payload = await res.json();
      if (!res.ok) throw new Error(payload.error || '请求失败');
      await handleBuyerResponse(payload.data);
    } catch (err) {
      updateSubtitle({ speaker: '系统提示', en: `⚠️ ${err.message}`, isBuyer: false });
      setVisualState('idle', '连接异常，请检查 ⚙️ 设置');
    }
  }

  async function sendAudioTurn(audioBase64, mimeType) {
    setVisualState('thinking', '正在识别你的语音并等待对方回应…');
    updateSubtitle({ speaker: '我 (语音已发送)', en: '🎙️ 正在识别你的口语内容…', isBuyer: false });

    try {
      const res = await fetch('/api/chat-audio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioBase64,
          mimeType,
          messages,
          settings: {
            buyer: buyerSelect.value,
            stage: stageSelect.value,
            product: productSelect.value,
            difficulty: hintModeSelect.value === 'off' ? 'Hardcore' : 'Intermediate',
          },
          llmConfig,
        }),
      });
      const payload = await res.json();
      if (!res.ok) throw new Error(payload.error || '语音发送失败');
      await handleBuyerResponse(payload.data);
    } catch (err) {
      updateSubtitle({ speaker: '系统提示', en: `⚠️ ${err.message}`, isBuyer: false });
      setVisualState('idle', '请重试，或点 ⌨️ 临时打字回复');
    }
  }

  async function startPhoneCall() {
    stopBuyerAudio();
    finishUserRecording(false);

    // Pre-request mic permission right on user click so hands-free auto-open works smoothly!
    try {
      await ensureMicStream();
    } catch {
      // Allow call to proceed even if user only wants to listen/type
    }

    isCallActive = true;
    isMuted = false;
    muteBtn.classList.remove('active');
    messages = [{ role: 'user', content: '__START__' }];
    transcriptHistory = [];
    updateCallerHeader();
    feedbackContent.innerHTML = '<span class="muted">你开口回复后，教练会在这里点评表达，并给出更地道的商务口语替换。</span>';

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
    setVisualState('idle', '通话已结束 · 随时可再拨通一通新电话');

    if (transcriptHistory.length >= 2) {
      reviewModal.hidden = false;
      reviewBody.innerHTML = '<p class="muted">正在生成本次通话复盘与口语评分…</p>';
      try {
        const res = await fetch('/api/review', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages, llmConfig }),
        });
        const payload = await res.json();
        if (!res.ok) throw new Error(payload.error || '复盘失败');
        const r = payload.data;

        reviewBody.innerHTML = `
          <div class="score-grid">
            <div class="score-box"><div class="score-val">${r.scores?.fluency || 4}/5</div><div class="score-label">口语自然度</div></div>
            <div class="score-box"><div class="score-val">${r.scores?.negotiation || 4}/5</div><div class="score-label">外贸谈判力</div></div>
            <div class="score-box"><div class="score-val">${r.scores?.terminology || 4}/5</div><div class="score-label">钢铁专业度</div></div>
          </div>
          <div class="feedback-block"><strong>📋 通话总结</strong>${escapeHtml(r.summary)}</div>
          <div class="feedback-block"><strong>✅ 本次高光</strong><ul>${(r.strengths || []).map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul></div>
          <div class="feedback-block"><strong>🎯 下次重点提升</strong><ul>${(r.improvements || []).map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul></div>
          <div>
            <h4 style="margin-bottom:8px;font-size:13.5px;">🗣️ 本次口语急救包（点击听真人示范）</h4>
            <div id="reviewPhrases" style="display:flex;flex-direction:column;gap:7px;"></div>
          </div>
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

  // ---------- Event Listeners ----------
  mainCallBtn.onclick = () => {
    if (!isCallActive) {
      startPhoneCall();
    } else if (callState === 'buyer-speaking') {
      // Barge-in / Interrupt buyer!
      stopBuyerAudio();
      startListeningForUser();
    } else if (callState === 'user-listening') {
      finishUserRecording(true);
    } else if (callState === 'idle') {
      startListeningForUser();
    }
  };

  muteBtn.onclick = () => {
    isMuted = !isMuted;
    muteBtn.classList.toggle('active', isMuted);
    if (isMuted && callState === 'user-listening') {
      finishUserRecording(false);
      setVisualState('idle', '🔇 已静音 · 取消静音后继续开口');
    } else if (!isMuted && callState === 'idle' && isCallActive) {
      startListeningForUser();
    }
  };

  hangupBtn.onclick = hangupAndReview;

  keyboardToggleBtn.onclick = () => {
    textBar.hidden = !textBar.hidden;
    if (!textBar.hidden) textInput.focus();
  };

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
  textInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendManualText();
    }
  });

  // Spacebar shortcut during live call
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'SELECT') {
      if (!settingsModal.hidden || !reviewModal.hidden || !historyModal.hidden) return;
      e.preventDefault();
      mainCallBtn.click();
    }
  });

  replayLastBtn.onclick = () => {
    if (latestBuyerText) speakNeural(latestBuyerText);
  };

  toggleZhBtn.onclick = () => {
    subtitleZh.hidden = !subtitleZh.hidden;
    toggleZhBtn.textContent = subtitleZh.hidden ? '译 显示中文' : '隐藏中文';
  };

  blindModeToggle.onchange = () => {
    subtitleEn.classList.toggle('blurred', blindModeToggle.checked && Boolean(latestBuyerText));
  };

  buyerSelect.onchange = updateCallerHeader;
  stageSelect.onchange = updateCallerHeader;

  const whisperPanel = $('whisperPanel');
  const closeCoachDrawerBtn = $('closeCoachDrawerBtn');
  const mobileCoachBtn = $('mobileCoachBtn');
  const mobileSceneBtn = $('mobileSceneBtn');
  const mobileSceneLabel = $('mobileSceneLabel');
  const mobileHistoryBtn = $('mobileHistoryBtn');
  const mobileSettingsBtn = $('mobileSettingsBtn');
  const mobileSceneModal = $('mobileSceneModal');
  const closeMobileSceneBtn = $('closeMobileSceneBtn');
  const applyMobileSceneBtn = $('applyMobileSceneBtn');
  const mBuyerSelect = $('mBuyerSelect');
  const mStageSelect = $('mStageSelect');
  const mProductSelect = $('mProductSelect');
  const mRateSelect = $('mRateSelect');
  const mHandsFreeToggle = $('mHandsFreeToggle');
  const mBlindModeToggle = $('mBlindModeToggle');

  function syncMobileSceneLabel() {
    if (!mobileSceneLabel) return;
    const bText = buyerSelect.options[buyerSelect.selectedIndex].text.split('·')[0].trim();
    const sText = stageSelect.options[stageSelect.selectedIndex].text.replace(/^\d+\.\s*/, '');
    mobileSceneLabel.textContent = `${bText} · ${sText}`;
  }

  function cloneOptions(src, dst) {
    if (!src || !dst) return;
    dst.innerHTML = src.innerHTML;
    dst.value = src.value;
  }

  if (mobileSceneBtn) {
    mobileSceneBtn.onclick = () => {
      cloneOptions(buyerSelect, mBuyerSelect);
      cloneOptions(stageSelect, mStageSelect);
      cloneOptions(productSelect, mProductSelect);
      cloneOptions(speechRateSelect, mRateSelect);
      mHandsFreeToggle.checked = handsFreeToggle.checked;
      mBlindModeToggle.checked = blindModeToggle.checked;
      mobileSceneModal.hidden = false;
    };
  }

  if (closeMobileSceneBtn) {
    closeMobileSceneBtn.onclick = () => (mobileSceneModal.hidden = true);
  }

  if (applyMobileSceneBtn) {
    applyMobileSceneBtn.onclick = () => {
      buyerSelect.value = mBuyerSelect.value;
      stageSelect.value = mStageSelect.value;
      productSelect.value = mProductSelect.value;
      speechRateSelect.value = mRateSelect.value;
      handsFreeToggle.checked = mHandsFreeToggle.checked;
      blindModeToggle.checked = mBlindModeToggle.checked;
      blindModeToggle.onchange();
      updateCallerHeader();
      syncMobileSceneLabel();
      mobileSceneModal.hidden = true;
    };
  }

  if (mobileHistoryBtn) mobileHistoryBtn.onclick = () => historyBtn.click();
  if (mobileSettingsBtn) mobileSettingsBtn.onclick = () => settingsBtn.click();
  if (mobileCoachBtn) {
    mobileCoachBtn.onclick = () => whisperPanel.classList.toggle('mobile-open');
  }

  toggleCoachBtn.onclick = () => {
    if (window.innerWidth <= 960) {
      whisperPanel.classList.toggle('mobile-open');
    } else {
      studioLayout.classList.toggle('coach-hidden');
    }
  };

  if (closeCoachDrawerBtn) {
    closeCoachDrawerBtn.onclick = () => whisperPanel.classList.remove('mobile-open');
  }

  buyerSelect.addEventListener('change', syncMobileSceneLabel);
  stageSelect.addEventListener('change', syncMobileSceneLabel);
  syncMobileSceneLabel();

  historyBtn.onclick = () => {
    renderHistoryModal();
    historyModal.hidden = false;
  };
  closeHistoryBtn.onclick = () => (historyModal.hidden = true);

  hintModeSelect.onchange = () => renderHints(latestHints);
  revealHintBtn.onclick = () => {
    hintsRevealedForTurn = true;
    renderHints(latestHints);
  };

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      $(`tab-${btn.dataset.tab}`).classList.add('active');
    };
  });

  document.querySelectorAll('.spec-chip').forEach((chip) => {
    chip.onclick = () => speakNeural(chip.dataset.speak);
  });

  // Settings Modal
  function syncProviderUI() {
    const p = providerSelect.value;
    apiFields.hidden = p === 'demo';
    baseUrlGroup.hidden = p === 'gemini' || p === 'demo';
    sttFields.hidden = p !== 'deepseek';
  }

  settingsBtn.onclick = () => {
    providerSelect.value = llmConfig.provider;
    apiKeyInput.value = llmConfig.apiKey;
    baseUrlInput.value = llmConfig.baseUrl;
    modelInput.value = llmConfig.model;
    sttApiKeyInput.value = llmConfig.sttApiKey || '';
    sttBaseUrlInput.value = llmConfig.sttBaseUrl || 'https://api.siliconflow.cn/v1';
    sttModelInput.value = llmConfig.sttModel || 'FunAudioLLM/SenseVoiceSmall';
    voiceSelect.value = llmConfig.voice || 'auto';
    syncProviderUI();
    settingsModal.hidden = false;
  };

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
    speakNeural("Hey there! We're bidding on an oil and gas project in Dubai, and we need 200 tons of API 5L Grade B seamless pipes.");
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
      voice: voiceSelect.value,
    };
    saveConfig();
    settingsModal.hidden = true;
  };

  closeReviewBtn.onclick = () => (reviewModal.hidden = true);
  doneReviewBtn.onclick = () => {
    reviewModal.hidden = true;
    startPhoneCall();
  };

  // Init
  updateModeBadge();
  updateCallerHeader();
  fetch('/api/health')
    .then((r) => r.json())
    .then((info) => {
      if (info?.envConfigured && (llmConfig.provider === 'demo' || !llmConfig.apiKey)) {
        modeBadge.textContent = 'Azure 真人音色 · 云端 AI 已就绪';
      }
    })
    .catch(() => {});
})();
