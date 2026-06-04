import type { RequestHandler } from '@sveltejs/kit';

const widgetScript = `(() => {
  const script = document.currentScript;
  const fallbackText = 'Payment widget could not be loaded.';

  function previousSiblingTarget(node) {
    let previous = node ? node.previousElementSibling : null;
    return previous && previous.tagName === 'DIV' && previous.id ? previous : null;
  }

  function resolveTarget() {
    const targetId = script && script.dataset ? script.dataset.target : '';
    if (targetId) return document.getElementById(targetId);
    return previousSiblingTarget(script);
  }

  function showFallback(target) {
    if (!target) return;
    const message = document.createElement('div');
    message.textContent = fallbackText;
    message.style.font = '13px system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
    message.style.color = '#b91c1c';
    message.style.padding = '8px 0';
    target.replaceChildren(message);
  }

  async function loadWidget() {
    const target = resolveTarget();
    if (!script || !target) {
      console.error('[CorePay widget] Missing script element or target container.');
      return;
    }

    try {
      const endpoint = new URL('/api/v1/widget/render', script.src || window.location.href);
      for (const [key, value] of Object.entries(script.dataset || {})) {
        if (key === 'target') continue;
        const param = key.replace(/[A-Z]/g, (match) => '-' + match.toLowerCase());
        endpoint.searchParams.set(param, value);
      }

      const response = await fetch(endpoint.href, { credentials: 'omit' });
      if (!response.ok) throw new Error('Widget render failed with HTTP ' + response.status);
      target.innerHTML = await response.text();
    } catch (error) {
      console.error('[CorePay widget] Failed to load widget.', error);
      showFallback(target);
    }
  }

  void loadWidget();
})();
`;

export const GET: RequestHandler = async () =>
	new Response(widgetScript, {
		headers: {
			'Content-Type': 'application/javascript; charset=utf-8',
			'Cache-Control': 'public, max-age=300'
		}
	});
