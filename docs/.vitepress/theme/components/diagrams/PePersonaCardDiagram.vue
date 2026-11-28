<template>
  <DiagramFrame caption="Persona kartı, ürünün sesini tek bir yerde tanımlar: kim olduğunu, nasıl konuştuğunu, hangi kurallara uyduğunu, nerede durduğunu ve örnek cevaplarını. Kart koddan sistem prompt'una çevrilir; aynı kart, modelin cevaplarını denetleyen testlerin de kaynağıdır.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="peb3-title peb3-desc">
      <title id="peb3-title">Persona kartı ve kullanıldığı iki yer</title>
      <desc id="peb3-desc">Solda beş bölümlü bir persona kartı: kimlik, ton, üslup kuralları, sınırlar ve örnek cevaplar. Karttan sağa iki ok çıkar. Üstteki ok sistem prompt'u kutusuna, alttaki ok persona testleri kutusuna gider. Testler, cevaplarda siz hitabını, emoji kullanımını ve cümle sayısını denetler.</desc>
      <defs>
        <marker id="peb3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="16" width="380" height="298" rx="8" />
      <text class="t-b" x="210" y="38">Persona kartı: Pusula</text>

      <rect class="n-accent" x="36" y="56" width="348" height="46" rx="4" />
      <text class="t-sm t-b t-start t-on-accent" x="50" y="71">Kimlik</text>
      <text class="t-xs t-start t-on-accent" x="50" y="89">Ad, kime hizmet ettiği, ana görevi</text>

      <rect class="n" x="36" y="108" width="348" height="46" rx="4" />
      <text class="t-sm t-b t-start" x="50" y="123">Ton</text>
      <text class="t-xs t-start" x="50" y="141">Olduğu: sakin, net, sıcak · Olmadığı: şakacı, soğuk</text>

      <rect class="n" x="36" y="160" width="348" height="46" rx="4" />
      <text class="t-sm t-b t-start" x="50" y="175">Üslup kuralları</text>
      <text class="t-xs t-start" x="50" y="193">siz hitabı · en fazla 4 cümle · emoji yok</text>

      <rect class="n-warn" x="36" y="212" width="348" height="46" rx="4" />
      <text class="t-sm t-b t-start t-on-warn" x="50" y="227">Sınırlar</text>
      <text class="t-xs t-start t-on-warn" x="50" y="245">Konu dışı, insana devir, yapay zeka olduğunu söylemek</text>

      <rect class="n-tip" x="36" y="264" width="348" height="40" rx="4" />
      <text class="t-sm t-b t-start t-on-tip" x="50" y="277">Örnek cevaplar</text>
      <text class="t-xs t-start t-on-tip" x="50" y="294">Sık durumlar için 3-5 kısa örnek</text>

      <path class="l" d="M400 110 H470" marker-end="url(#peb3-ah)" />
      <path class="l" d="M400 230 H470" marker-end="url(#peb3-ah)" />

      <rect class="n" x="474" y="66" width="226" height="88" rx="6" />
      <text class="t-b" x="587" y="90">Sistem prompt'u</text>
      <text class="t-xs t-muted" x="587" y="112">kart koddan metne çevrilir,</text>
      <text class="t-xs t-muted" x="587" y="128">her istekle birlikte gider</text>

      <rect class="n-info" x="474" y="186" width="226" height="88" rx="6" />
      <text class="t-b t-on-info" x="587" y="210">Persona testleri</text>
      <text class="t-xs t-on-info" x="587" y="232">cevaplarda hitap, emoji ve</text>
      <text class="t-xs t-on-info" x="587" y="248">uzunluk kuralları denetlenir</text>
    </svg>
  </DiagramFrame>
</template>
