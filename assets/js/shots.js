// 이미지 칸(.shot)에 그림이 두 장 이상이면 넘겨 볼 수 있게 한다.
// 그림마다 data-caption을 적으면 그 그림이 보일 때 아래 설명이 바뀐다. 저절로 넘어가지는 않는다.
// 조작: ‹ › 단추, 좌우로 밀기, 보고 있는 장에서 ←·→. 스크립트가 없거나 인쇄할 때는 첫 그림만 보인다(deck.css).
(function () {
  const sets = [];

  document.querySelectorAll('.shot').forEach((shot) => {
    const box = shot.querySelector('.shot__box');
    const cap = shot.querySelector('figcaption');
    const imgs = box ? Array.from(box.querySelectorAll(':scope > img')) : [];
    if (imgs.length < 2 || !cap) return;

    const first = cap.textContent.trim();
    const label = document.createElement('span');
    label.className = 'shot__label';
    label.setAttribute('aria-live', 'polite');
    // 몇 장 가운데 몇 번째인지 보여 주는 점. 보기만 하는 표시라 낭독기에는 숨기고 장수는 칸 이름으로 알린다.
    const dots = document.createElement('span');
    dots.className = 'shot__dots';
    dots.setAttribute('aria-hidden', 'true');
    imgs.forEach(() => dots.append(document.createElement('i')));

    let now = 0;
    function show(i) {
      now = (i + imgs.length) % imgs.length;
      imgs.forEach((img, k) => img.classList.toggle('is-on', k === now));
      label.textContent = imgs[now].dataset.caption || first;
      Array.from(dots.children).forEach((dot, k) => dot.classList.toggle('is-on', k === now));
    }
    function button(text, name, step, side) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'shot__nav shot__nav--' + side;
      b.textContent = text;
      b.setAttribute('aria-label', name);
      b.addEventListener('click', () => show(now + step));
      // deck.js는 Space를 장 넘기기로 쓴다. 단추에 초점이 있을 때는 단추를 누르는 키로 둔다.
      b.addEventListener('keydown', (e) => { if (e.key === ' ') e.stopPropagation(); });
      return b;
    }
    cap.textContent = '';
    cap.append(label, dots);
    box.before(button('‹', '이전 그림', -1, 'prev'));
    box.after(button('›', '다음 그림', 1, 'next'));
    shot.setAttribute('role', 'group');
    shot.setAttribute('aria-label', '그림 ' + imgs.length + '장');
    shot.classList.add('shot--slides');

    let x0 = null;
    let y0 = 0;
    box.addEventListener('touchstart', (e) => {
      x0 = e.touches.length === 1 ? e.touches[0].clientX : null;
      if (x0 !== null) y0 = e.touches[0].clientY;
    }, { passive: true });
    box.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) show(now + (dx < 0 ? 1 : -1));
    }, { passive: true });

    show(0);
    sets.push({ slide: shot.closest('.slide'), step: (d) => show(now + d) });
  });

  if (!sets.length) return;
  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (/INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '')) return;
    const line = window.innerHeight * 0.4; // deck.js slideAtLine과 같은 기준
    const set = sets.find((s) => {
      const r = s.slide.getBoundingClientRect();
      return r.top <= line && r.bottom > line;
    });
    if (!set) return;
    e.preventDefault();
    set.step(e.key === 'ArrowRight' ? 1 : -1);
  });
})();
