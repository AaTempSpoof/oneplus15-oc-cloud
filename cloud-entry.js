(function () {
  const PAGE_ORIGIN = location.origin;
  const ENTRY_SOURCES = [
    'cloud.json',
    'https://aatempspoof.github.io/oneplus15-oc-cloud/cloud.json',
    'https://raw.githubusercontent.com/AaTempSpoof/oneplus15-oc-cloud/main/cloud.json',
    'https://cdn.jsdelivr.net/gh/AaTempSpoof/oneplus15-oc-cloud@main/cloud.json',
  ];

  let cachedBase = '';
  let cachedAt = 0;

  function cleanUrl(url) {
    const s = String(url || '').trim().replace(/\/+$/, '');
    if (!s || !/^https?:\/\//i.test(s)) return '';
    return s;
  }

  async function resolveBase(forceRefresh) {
    const now = Date.now();
    if (!forceRefresh && cachedBase && (now - cachedAt) < 30000) {
      return cachedBase;
    }
    // If served directly from local gateway / tunnel host
    if (/^(127\.0\.0\.1|localhost)$/i.test(location.hostname) || /\.trycloudflare\.com$/i.test(location.hostname) || /\.aatempspoof\.top$/i.test(location.hostname)) {
      cachedBase = PAGE_ORIGIN;
      cachedAt = now;
      return cachedBase;
    }
    for (const src of ENTRY_SOURCES) {
      try {
        const sep = src.includes('?') ? '&' : '?';
        const resp = await fetch(src + sep + '_t=' + now, { cache: 'no-store' });
        if (!resp.ok) continue;
        const data = await resp.json().catch(() => null);
        const url = cleanUrl(data && data.url);
        if (url) {
          cachedBase = url;
          cachedAt = now;
          return url;
        }
      } catch (_) {}
    }
    throw new Error('云端入口暂不可用，请稍后重试');
  }

  async function request(path, options, maxAttempts) {
    const tries = Math.max(1, Number(maxAttempts || 2));
    let lastErr = null;
    for (let i = 0; i < tries; i++) {
      try {
        const base = await resolveBase(i > 0);
        const resp = await fetch(base + path, options || {});
        return resp;
      } catch (err) {
        lastErr = err;
        cachedBase = '';
      }
    }
    throw lastErr || new Error('网络连接失败');
  }

  window.Op15OcCloud = {
    resolveBase,
    request,
    isRetryable(err) {
      const text = String((err && err.message) || err || '').toLowerCase();
      return /云端入口|failed to fetch|networkerror|load failed|timeout|abort/.test(text);
    },
  };
})();
