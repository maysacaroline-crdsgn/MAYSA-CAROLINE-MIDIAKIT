const reels = [["CxbVOuPrEDt", "bts", "BTS • ARMY OT7"], ["CRy6m6CniQi", "bts", "BTS • ARMY OT7"], ["DgmzhivMxyE", "bts", "BTS • ARMY OT7"], ["CRFObkcnxb4", "bts", "BTS • ARMY OT7"], ["DhIwWIUTHyv", "bts", "BTS • ARMY OT7"], ["DhJcMK5zbqi", "bts", "BTS • ARMY OT7"], ["DUnvwfbgGSq", "bts", "BTS • ARMY OT7"], ["DUeInJGicYm", "bts", "BTS • ARMY OT7"], ["DcbR9ZSBwrB", "bts", "BTS • ARMY OT7"], ["DclT99-hi2e", "bts", "BTS • ARMY OT7"], ["De9mDeRTzwV", "bts", "BTS • ARMY OT7"], ["DWzb3OCBBAI", "music", "MUSIC & COVER · BTS"], ["Da8MDxyzmuF", "makeup", "MAKEUP & TRANSITIONS"], ["DgWCGJeTKb8", "makeup", "MAKEUP & TRANSITIONS"], ["DgnXxs1TrjT", "makeup", "MAKEUP & TRANSITIONS"], ["DIZI-E3uGP_", "makeup", "MAKEUP & TRANSITIONS"], ["CmnF82Bor17", "makeup", "MAKEUP & TRANSITIONS"], ["CSaN2arnE_j", "makeup", "MAKEUP & TRANSITIONS"], ["CXw84Z-B7mF", "makeup", "MAKEUP & TRANSITIONS"], ["CVtigulgHF_", "makeup", "MAKEUP & TRANSITIONS"], ["CPgtIm4nAWG", "makeup", "MAKEUP & TRANSITIONS"], ["CPTJlt1neMs", "makeup", "MAKEUP & TRANSITIONS"], ["CJUheFbHC-p", "makeup", "MAKEUP & TRANSITIONS"], ["CFhmX57HXOJ", "makeup", "MAKEUP & TRANSITIONS"], ["CYAWdF6ocFm", "makeup", "MAKEUP & TRANSITIONS"], ["CYe2pwToIvM", "makeup", "MAKEUP & TRANSITIONS"], ["C1Is14cNUyk", "makeup", "MAKEUP & TRANSITIONS"], ["Cm1qGLBoMD-", "makeup", "MAKEUP & TRANSITIONS"], ["DfACIwTzjl6", "makeup", "MAKEUP & TRANSITIONS"], ["DcWzb_bphYk", "makeup", "MAKEUP & TRANSITIONS"], ["DAjunOrSQVb", "makeup", "MAKEUP & TRANSITIONS"], ["CEKrQE_HLcP", "makeup", "MAKEUP & TRANSITIONS"], ["DcezYsxpZB5", "fun", "FUN & RANDOM"], ["DcwLnH_Tlpg", "fun", "FUN & RANDOM"], ["DeFAowYzG28", "fun", "FUN & RANDOM"], ["CO5ZYbVHInm", "fun", "FUN & RANDOM"], ["CMw7WAwnq65", "fun", "FUN & RANDOM"], ["CLur-JZHy0j", "fun", "FUN & RANDOM"], ["CJBurM1nlbl", "fun", "FUN & RANDOM"], ["CIiinxyHEU7", "fun", "FUN & RANDOM"], ["CHNqRgAnmes", "fun", "FUN & RANDOM"], ["CHBDP34H4wF", "fun", "FUN & RANDOM"], ["CEacxssHEP4", "fun", "FUN & RANDOM"]];
const grid = document.getElementById('reel-grid');
function render(filter='all') {
  grid.innerHTML = '';
  reels.filter(r => filter === 'all' || r[1] === filter).forEach(([id, category, label]) => {
    const card = document.createElement('article');
    card.className = 'reel-card';
    card.innerHTML = `<span class="reel-category">${label}</span><strong class="reel-title">Reel do Instagram</strong><button class="reel-play" type="button">▶ Assistir aqui</button><div class="reel-embed" hidden></div>`;
    const play = card.querySelector('.reel-play');
    const embed = card.querySelector('.reel-embed');
    play.addEventListener('click', () => {
      if (embed.hidden) {
        embed.hidden = false;
        embed.innerHTML = `<blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/${id}/?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14" style="background:#fff;border:0;border-radius:12px;margin:0 auto;max-width:420px;width:100%;"></blockquote>`;
        play.textContent = 'Carregando vídeo…';
        if (window.instgrm?.Embeds) window.instgrm.Embeds.process();
        else {
          const script = document.createElement('script');
          script.src = 'https://www.instagram.com/embed.js'; script.async = true;
          script.onload = () => window.instgrm?.Embeds?.process(); document.body.appendChild(script);
        }
        play.textContent = 'Vídeo carregado abaixo';
      } else {
        embed.hidden = true; embed.innerHTML = ''; play.textContent = '▶ Assistir aqui';
      }
    });
    grid.appendChild(card);
  });
}
document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active'); btn.classList.add('active'); render(btn.dataset.filter);
}));
const toggle = document.querySelector('.menu-toggle'), nav = document.getElementById('nav');
toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
render();
