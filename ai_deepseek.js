// DeepSeek API 隐蔽接入与搜题/追问模块（Key 仅保存在用户本地浏览器 localStorage）
(function () {
  const AI_KEY = 'circuit_ds_cfg_v1';
  const FIXED_MODEL = 'deepseek-flash';
  let aiCfg = loadAiCfg();
  let currentContextQ = null;
  let chatHistory = [];
  let isStreaming = false;

  function defaultCfg() {
    return {
      enabled: false,
      endpoint: 'https://api.deepseek.com/v1/chat/completions',
      apiKey: ''
    };
  }
  function loadAiCfg() {
    try {
      const raw = localStorage.getItem(AI_KEY);
      return raw ? Object.assign(defaultCfg(), JSON.parse(raw)) : defaultCfg();
    } catch { return defaultCfg(); }
  }
  function saveAiCfg() {
    localStorage.setItem(AI_KEY, JSON.stringify(aiCfg));
    syncAiVisibility();
  }

  function isAiReady() {
    return !!(aiCfg.enabled && aiCfg.apiKey && aiCfg.apiKey.trim());
  }

  window.isDeepSeekReady = isAiReady;

  function syncAiVisibility() {
    const fab = document.getElementById('fab-ai');
    if (fab) fab.classList.toggle('hidden', !isAiReady());
    document.querySelectorAll('.ai-ask-btn').forEach(el => {
      el.classList.toggle('hidden', !isAiReady());
    });
  }

  // Open discreet settings modal
  window.openAiSettings = function () {
    document.getElementById('ds-enabled').checked = aiCfg.enabled;
    document.getElementById('ds-endpoint').value = aiCfg.endpoint;
    document.getElementById('ds-key').value = aiCfg.apiKey;
    document.getElementById('ds-test-msg').textContent = '';
    document.getElementById('ai-settings-modal').classList.remove('hidden');
  };

  window.closeAiSettings = function () {
    document.getElementById('ai-settings-modal').classList.add('hidden');
  };

  window.saveAiSettings = function () {
    aiCfg.enabled = document.getElementById('ds-enabled').checked;
    aiCfg.endpoint = document.getElementById('ds-endpoint').value.trim() || 'https://api.deepseek.com/v1/chat/completions';
    aiCfg.apiKey = document.getElementById('ds-key').value.trim();
    if (aiCfg.apiKey && !aiCfg.enabled) aiCfg.enabled = true;
    saveAiCfg();
    closeAiSettings();
  };

  window.clearAiKey = function () {
    aiCfg.apiKey = '';
    aiCfg.enabled = false;
    document.getElementById('ds-key').value = '';
    document.getElementById('ds-enabled').checked = false;
    saveAiCfg();
    document.getElementById('ds-test-msg').textContent = '已清除本地 API Key。';
  };

  window.testAiConnection = async function () {
    const msgEl = document.getElementById('ds-test-msg');
    const ep = document.getElementById('ds-endpoint').value.trim() || 'https://api.deepseek.com/v1/chat/completions';
    const key = document.getElementById('ds-key').value.trim();
    if (!key) {
      msgEl.style.color = 'var(--warn)';
      msgEl.textContent = '请先填写 API Key。';
      return;
    }
    msgEl.style.color = 'var(--text-muted)';
    msgEl.textContent = '正在测试连接...';
    try {
      const res = await fetch(ep, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
        body: JSON.stringify({
          model: FIXED_MODEL,
          messages: [{ role: 'user', content: '回复OK两个字即可' }],
          max_tokens: 10
        })
      });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`HTTP ${res.status}: ${errText.slice(0, 120)}`);
      }
      msgEl.style.color = 'var(--success)';
      msgEl.textContent = '✓ 连接成功！可以点击「保存设置」开始搜题。';
    } catch (e) {
      msgEl.style.color = 'var(--accent)';
      msgEl.textContent = '连接失败：' + e.message;
    }
  };

  // Open AI Search / Follow-up Drawer
  window.openAiDrawer = function (qid) {
    if (!isAiReady()) {
      openAiSettings();
      return;
    }
    const ctxBanner = document.getElementById('ai-ctx-banner');
    const inputEl = document.getElementById('ai-input');
    if (qid && window.QUESTIONS) {
      const q = window.QUESTIONS.find(x => x.id === qid);
      if (q) {
        if (!currentContextQ || currentContextQ.id !== q.id) {
          currentContextQ = q;
          chatHistory = [];
          renderChatMessages();
        }
        ctxBanner.classList.remove('hidden');
        document.getElementById('ai-ctx-text').textContent = `当前关联题目：${q.paperLabel} · ${q.point}`;
        inputEl.placeholder = '针对本题追问（例如：第 2 步的负号怎么来的？有没有更简单的解法？）...';
      }
    } else {
      ctxBanner.classList.add('hidden');
      currentContextQ = null;
      inputEl.placeholder = '粘贴或输入任意电路题干（如：求图示 RLC 串联电路谐振频率...），按 Enter 发送';
    }
    document.getElementById('ai-drawer-backdrop').classList.remove('hidden');
    setTimeout(() => inputEl.focus(), 60);
  };

  window.clearAiContext = function () {
    currentContextQ = null;
    document.getElementById('ai-ctx-banner').classList.add('hidden');
    document.getElementById('ai-input').placeholder = '粘贴或输入任意电路题干进行搜题与详细推导...';
  };

  window.resetAiChat = function () {
    chatHistory = [];
    renderChatMessages();
  };

  window.closeAiDrawer = function () {
    document.getElementById('ai-drawer-backdrop').classList.add('hidden');
  };

  function formatAiMarkdown(text) {
    // 1. Extract all LaTeX blocks BEFORE any markdown / <br> conversion so multi-line $$...$$ never breaks!
    const mathTokens = [];
    const stash = (expr, displayMode) => {
      const idx = mathTokens.length;
      mathTokens.push({ expr: expr.trim(), displayMode });
      return `@@MATH_${idx}@@`;
    };

    let protectedText = text
      .replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => stash(m, true))
      .replace(/\\\[([\s\S]+?)\\\]/g, (_, m) => stash(m, true))
      .replace(/\\\(([\s\S]+?)\\\)/g, (_, m) => stash(m, false))
      .replace(/(?<!\$)\$(?!\$)([^\n$]+?)\$(?!\$)/g, (_, m) => stash(m, false));

    // 2. Escape HTML and format lightweight markdown on prose only
    let html = protectedText
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/^### (.+)$/gm, '<h4 style="margin:10px 0 4px;font-family:var(--font-serif);font-size:14.5px;color:var(--accent);">$1</h4>')
      .replace(/^## (.+)$/gm, '<h4 style="margin:12px 0 6px;font-family:var(--font-serif);font-size:15px;color:var(--accent);">$1</h4>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code style="font-family:var(--font-mono);font-size:12.5px;background:var(--surface-2);padding:1px 5px;border-radius:4px;">$1</code>')
      .replace(/\n{3,}/g, '\n\n')
      .replace(/\n/g, '<br>');

    // 3. Render each stashed LaTeX block directly with KaTeX
    html = html.replace(/@@MATH_(\d+)@@/g, (_, i) => {
      const item = mathTokens[Number(i)];
      if (!item) return '';
      if (typeof katex !== 'undefined' && typeof katex.renderToString === 'function') {
        try {
          const rendered = katex.renderToString(item.expr, {
            displayMode: item.displayMode,
            throwOnError: false,
            strict: false
          });
          return item.displayMode ? `<div class="ai-math-block">${rendered}</div>` : rendered;
        } catch {}
      }
      return item.displayMode ? `$$${item.expr}$$` : `$${item.expr}$`;
    });

    return html;
  }

  function renderChatMessages() {
    const box = document.getElementById('ai-messages');
    if (!chatHistory.length) {
      box.innerHTML = `
        <div style="text-align:center;padding:36px 16px;color:var(--text-muted);font-size:13px;line-height:1.8;">
          <div style="font-family:var(--font-serif);font-size:16px;color:var(--text);margin-bottom:6px;">电路搜题与答疑</div>
          <div>直接粘贴新题目获取完整 LaTeX 分步推导，<br>或在任意题卡解析底部点「✦ 追问本题」针对某一步提问。</div>
        </div>`;
      return;
    }
    box.innerHTML = chatHistory.map(m => `
      <div class="ai-msg ${m.role === 'user' ? 'ai-msg-user' : 'ai-msg-bot'}">
        <div class="ai-msg-role">${m.role === 'user' ? '你' : 'AI 解答'}</div>
        <div class="ai-msg-body">${m.role === 'user' ? m.content.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>') : formatAiMarkdown(m.content)}</div>
      </div>
    `).join('');
    box.scrollTop = box.scrollHeight;
  }

  window.sendAiQuery = async function () {
    if (isStreaming) return;
    const inputEl = document.getElementById('ai-input');
    const qText = inputEl.value.trim();
    if (!qText) return;
    if (!isAiReady()) { openAiSettings(); return; }

    inputEl.value = '';
    chatHistory.push({ role: 'user', content: qText });
    chatHistory.push({ role: 'assistant', content: '正在思考推导中...' });
    renderChatMessages();

    const sysPrompt = [
      '你是邱关源《电路》课程的金牌辅导老师，擅长正弦稳态、耦合电感、RLC谐振、对称三相、非正弦周期、拉普拉斯复频域、二端口与非线性小信号分析。',
      '请给出清晰、零跳步、大白话且严谨的解答。所有数学公式、相量、矩阵必须使用标准 LaTeX（行内用 $...$，独立公式用 $$...$$）。',
      '回答结构：先给【最终答案】，再给【核心公式】，再给【分步推导】，最后给【易错提醒】。'
    ].join('\n');

    const apiMessages = [{ role: 'system', content: sysPrompt }];
    if (currentContextQ) {
      apiMessages.push({
        role: 'system',
        content: `用户正在查看以下真题：\n题号：${currentContextQ.paperLabel}\n考点：${currentContextQ.point}\n题干：${currentContextQ.stem}\n参考答案：${currentContextQ.answer}\n参考步骤：${currentContextQ.steps.join(' ')}`
      });
    }
    chatHistory.slice(0, -1).forEach(m => apiMessages.push({ role: m.role, content: m.content }));

    isStreaming = true;
    const sendBtn = document.getElementById('ai-send-btn');
    if (sendBtn) sendBtn.disabled = true;

    try {
      const res = await fetch(aiCfg.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + aiCfg.apiKey
        },
        body: JSON.stringify({
          model: FIXED_MODEL,
          messages: apiMessages,
          stream: true
        })
      });

      if (!res.ok) {
        const err = await res.text();
        throw new Error(`HTTP ${res.status}: ${err.slice(0, 180)}`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let acc = '';
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop();
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith('data:')) continue;
          const payload = trimmed.slice(5).trim();
          if (payload === '[DONE]') continue;
          try {
            const json = JSON.parse(payload);
            const delta = json.choices?.[0]?.delta;
            if (delta?.content) {
              acc += delta.content;
              chatHistory[chatHistory.length - 1].content = acc;
              renderChatMessages();
            }
          } catch {}
        }
      }
      if (!acc) {
        chatHistory[chatHistory.length - 1].content = '（未返回正文内容，请检查模型名称或 API 额度）';
        renderChatMessages();
      }
    } catch (e) {
      chatHistory[chatHistory.length - 1].content = `请求失败：${e.message}\n\n请检查 API Key、网络或跨域代理地址是否正确。`;
      renderChatMessages();
    } finally {
      isStreaming = false;
      if (sendBtn) sendBtn.disabled = false;
    }
  };

  // Discreet keyboard shortcut: Ctrl+Shift+K opens AI settings
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openAiSettings();
    }
    if (e.key === 'Escape') {
      closeAiSettings();
      closeAiDrawer();
    }
  });

  window.addEventListener('DOMContentLoaded', () => {
    syncAiVisibility();
    // Double-click brand icon as discreet secret trigger
    const brandIcon = document.querySelector('.brand-icon');
    if (brandIcon) {
      brandIcon.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        openAiSettings();
      });
    }
  });
})();
