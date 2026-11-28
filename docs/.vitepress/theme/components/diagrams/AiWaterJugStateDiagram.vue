<template>
  <DiagramFrame caption="Su testisi probleminin durum uzayından bir parça. Her kutu bir durumdur: (3 litrelik testideki su, 5 litrelik testideki su). Oklar eylemlerdir; okun ucundaki durum, geçiş modelinin o eylem için verdiği sonuçtur. Mavi yol, başlangıçtan hedefe giden 6 eylemlik en kısa çözümdür. Kesikli kutu, aynı başlangıçtan çıkan başka bir daldır.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="yze11-title yze11-desc">
      <title id="yze11-title">Su testisi probleminde durumlar ve eylemler</title>
      <desc id="yze11-desc">Başlangıç (0, 0). 5'liyi doldur: (0, 5). 5'liden 3'lüye dök: (3, 2). 3'lüyü boşalt: (0, 2). 5'liden 3'lüye dök: (2, 0). 5'liyi doldur: (2, 5). 5'liden 3'lüye dök: (3, 4), hedef. Başlangıçtan ayrıca 3'lüyü doldur eylemiyle (3, 0) durumuna giden kesikli bir dal vardır.</desc>
      <defs>
        <marker id="yze11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yze11-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-accent t-b" x="60" y="44">başlangıç durumu</text>

      <rect class="n-accent" x="15" y="64" width="90" height="40" rx="6" />
      <text class="t-b t-mono t-on-accent" x="60" y="84">(0, 0)</text>
      <rect class="n" x="185" y="64" width="90" height="40" rx="6" />
      <text class="t-b t-mono" x="230" y="84">(0, 5)</text>
      <rect class="n" x="355" y="64" width="90" height="40" rx="6" />
      <text class="t-b t-mono" x="400" y="84">(3, 2)</text>
      <rect class="n" x="525" y="64" width="90" height="40" rx="6" />
      <text class="t-b t-mono" x="570" y="84">(0, 2)</text>

      <path class="l-accent" d="M105 84 H181" marker-end="url(#yze11-ah-accent)" />
      <text class="t-xs" x="145" y="58">5'liyi</text>
      <text class="t-xs" x="145" y="71">doldur</text>
      <path class="l-accent" d="M275 84 H351" marker-end="url(#yze11-ah-accent)" />
      <text class="t-xs" x="315" y="58">5'liden</text>
      <text class="t-xs" x="315" y="71">3'lüye dök</text>
      <path class="l-accent" d="M445 84 H521" marker-end="url(#yze11-ah-accent)" />
      <text class="t-xs" x="485" y="58">3'lüyü</text>
      <text class="t-xs" x="485" y="71">boşalt</text>

      <path class="l-accent" d="M570 104 V196" marker-end="url(#yze11-ah-accent)" />
      <text class="t-xs t-start" x="582" y="144">5'liden</text>
      <text class="t-xs t-start" x="582" y="157">3'lüye dök</text>

      <rect class="n" x="525" y="200" width="90" height="40" rx="6" />
      <text class="t-b t-mono" x="570" y="220">(2, 0)</text>
      <rect class="n" x="355" y="200" width="90" height="40" rx="6" />
      <text class="t-b t-mono" x="400" y="220">(2, 5)</text>
      <rect class="n-tip" x="185" y="200" width="90" height="40" rx="6" />
      <text class="t-b t-mono t-on-tip" x="230" y="220">(3, 4)</text>

      <path class="l-accent" d="M525 220 H449" marker-end="url(#yze11-ah-accent)" />
      <text class="t-xs" x="485" y="194">5'liyi</text>
      <text class="t-xs" x="485" y="207">doldur</text>
      <path class="l-accent" d="M355 220 H279" marker-end="url(#yze11-ah-accent)" />
      <text class="t-xs" x="315" y="194">5'liden</text>
      <text class="t-xs" x="315" y="207">3'lüye dök</text>

      <text class="t-xs t-tip t-b" x="230" y="258">hedef testi: 5'likte 4 litre</text>

      <path class="l l-dash" d="M60 104 V196" marker-end="url(#yze11-ah)" />
      <text class="t-xs t-muted t-start" x="70" y="150">3'lüyü doldur</text>
      <rect class="n-ghost" x="15" y="200" width="90" height="40" rx="6" />
      <text class="t-b t-mono t-muted" x="60" y="220">(3, 0)</text>
      <text class="t-xs t-muted" x="60" y="258">başka bir dal</text>

      <text class="t-xs t-muted" x="360" y="292">Durum: (3'lükteki su, 5'likteki su) · Yol maliyeti: her eylem 1, toplam 6</text>
    </svg>
  </DiagramFrame>
</template>
