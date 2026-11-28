<template>
  <DiagramFrame caption="Self-RAG çıkarımında paralel adaylar. Getirme kararı verildikten sonra getirilen her pasaj için ayrı bir aday cümle üretilir ve her aday kendi eleştiri token'larıyla puanlanır. Puan, IsRel, IsSup ve IsUse puanlarının ağırlıklı toplamıdır. En yüksek puanlı aday seçilir ve bir sonraki cümleye geçilir. Sayılar bu sayfadaki elle yazılmış örnekten alınmıştır; varsayılan ağırlıklar 1, 1 ve 0,5'tir.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r10j-title r10j-desc">
      <title id="r10j-title">Self-RAG: her pasaj için bir aday, eleştiri puanı ve seçim</title>
      <desc id="r10j-desc">Solda soru ve getirici. Getiriciden üç pasaj çıkar: d1, d2, d3. Her pasajın yanında o pasajdan üretilen aday cümle ve eleştiri puanları, sağında toplam puan yazar: d1 için 2,145, d2 için 0,487, d3 için 1,557. En sağdaki seçim kutusu en yüksek puanlı d1 adayını seçer.</desc>
      <defs>
        <marker id="r10j-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="12" y="104" width="84" height="52" rx="8" />
      <text class="t-sm t-b" x="54" y="124">Soru</text>
      <text class="t-xs t-muted" x="54" y="142">getir: evet</text>
      <path class="l" d="M96 130 H116" marker-end="url(#r10j-ah)" />

      <rect class="n-info" x="118" y="104" width="78" height="52" rx="8" />
      <text class="t-sm t-b t-on-info" x="157" y="130">Getirici</text>

      <path class="l" d="M196 122 L224 52" marker-end="url(#r10j-ah)" />
      <path class="l" d="M196 130 H224" marker-end="url(#r10j-ah)" />
      <path class="l" d="M196 138 L224 208" marker-end="url(#r10j-ah)" />

      <rect class="n-info" x="226" y="32" width="44" height="40" rx="6" />
      <text class="t-xs t-b t-on-info" x="248" y="52">d1</text>
      <rect class="n-info" x="226" y="110" width="44" height="40" rx="6" />
      <text class="t-xs t-b t-on-info" x="248" y="130">d2</text>
      <rect class="n-info" x="226" y="188" width="44" height="40" rx="6" />
      <text class="t-xs t-b t-on-info" x="248" y="208">d3</text>

      <path class="l" d="M270 52 H286" marker-end="url(#r10j-ah)" />
      <path class="l" d="M270 130 H286" marker-end="url(#r10j-ah)" />
      <path class="l" d="M270 208 H286" marker-end="url(#r10j-ah)" />

      <rect class="n-tip" x="288" y="26" width="244" height="52" rx="6" />
      <text class="t-xs t-on-tip t-start" x="298" y="44">y1: üç iş günü içinde teslim</text>
      <text class="t-xs t-mono t-on-tip t-start" x="298" y="64">rel 0,95 sup 0,88 use 0,64</text>
      <rect class="n" x="288" y="104" width="244" height="52" rx="6" />
      <text class="t-xs t-start" x="298" y="122">y2: portal üzerinden yükleyin</text>
      <text class="t-xs t-mono t-muted t-start" x="298" y="142">rel 0,20 sup 0,13 use 0,33</text>
      <rect class="n" x="288" y="182" width="244" height="52" rx="6" />
      <text class="t-xs t-start" x="298" y="200">y3: gecikirse haber verin</text>
      <text class="t-xs t-mono t-muted t-start" x="298" y="220">rel 0,70 sup 0,50 use 0,72</text>

      <text class="t-sm t-b t-tip" x="566" y="52">2,145</text>
      <text class="t-sm t-b t-muted" x="566" y="130">0,487</text>
      <text class="t-sm t-b t-muted" x="566" y="208">1,557</text>

      <path class="l-tip" d="M596 52 L622 118" marker-end="url(#r10j-ah)" />
      <rect class="n-accent" x="624" y="104" width="84" height="52" rx="8" />
      <text class="t-sm t-b t-on-accent" x="666" y="124">Seç</text>
      <text class="t-xs t-on-accent" x="666" y="142">sonraki cümle</text>

      <text class="t-xs t-muted" x="566" y="18">toplam puan</text>
    </svg>
  </DiagramFrame>
</template>
