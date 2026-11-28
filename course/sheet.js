// The Kelingking course page: copy buttons, the frame lightbox, and online links for the landing page.
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  const area = document.createElement('textarea'); area.value = text; area.style.position = 'fixed'; area.style.opacity = '0';
  document.body.append(area); area.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} area.remove(); return ok;
}
document.querySelectorAll('button.copy').forEach(b => b.addEventListener('click', async () => {
  const pre = b.closest('.prompt').querySelector('pre');
  const ok = await copyText(pre.textContent);
  b.textContent = ok ? 'Copied' : 'Select and copy'; b.classList.toggle('done', ok);
  setTimeout(() => { b.textContent = 'Copy prompt'; b.classList.remove('done'); }, 1800);
}));
// Online, the landing page opens from the site's root, on disk from its file.
if (location.protocol.startsWith('http')) document.querySelectorAll('[data-online]').forEach(a => { a.href = a.dataset.online; });
const box = document.querySelector('.lightbox');
if (box) {
  document.querySelectorAll('figure img').forEach(img => img.addEventListener('click', () => { box.querySelector('img').src = img.src; box.classList.add('on'); }));
  box.addEventListener('click', () => box.classList.remove('on'));
  addEventListener('keydown', e => { if (e.key === 'Escape') box.classList.remove('on'); });
}
