<template>
  <DiagramFrame caption="Çift LLM (Dual LLM) kalıbı (Willison, 2023). Araç çağırabilen ayrıcalıklı model yalnızca güvenilir kaynaklardan gelen metni görür. Güvenilmez metni araçsız, karantinadaki bir model işler. Aradaki denetleyici sıradan koddur: sonuçları $VAR1 gibi değişkenlerde saklar, ayrıcalıklı modele yalnızca değişkenin adını verir.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="peh3-title peh3-desc">
      <title id="peh3-title">Çift LLM kalıbı: ayrıcalıklı model, karantinadaki model ve denetleyici</title>
      <desc id="peh3-desc">Kullanıcı isteğini denetleyiciye verir. Denetleyici ayrıcalıklı modelle plan ve değişken adları alışverişi yapar. Güvenilmez e-posta ya da web metni yalnızca karantinadaki modele gider; bu modelin aracı yoktur. Karantinadaki modelin ürettiği sonuç bir değişkende saklanır ve ayrıcalıklı modele metin olarak değil, yalnızca ad olarak ulaşır.</desc>
      <defs>
        <marker id="peh3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="peh3-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-tip" x="20" y="24" width="160" height="56" rx="6" />
      <text class="t-sm t-b t-on-tip" x="100" y="42">Kullanıcı</text>
      <text class="t-xs t-mono t-on-tip" x="100" y="64">"Son e-postayı özetle"</text>

      <rect class="n-danger" x="540" y="24" width="160" height="56" rx="6" />
      <text class="t-sm t-b t-on-danger" x="620" y="42">Güvenilmez içerik</text>
      <text class="t-xs t-on-danger" x="620" y="64">e-posta, web sayfası</text>

      <path class="l" d="M100 80 V140 H228" marker-end="url(#peh3-ah)" />

      <rect class="n-strong" x="230" y="108" width="260" height="70" rx="6" />
      <text class="t-sm t-b" x="360" y="128">Denetleyici (sıradan kod)</text>
      <text class="t-xs" x="360" y="148">araçları çalıştırır, sonuçları saklar</text>
      <text class="t-xs t-mono" x="360" y="166">$VAR1 = e-posta, $VAR2 = özet</text>

      <path class="l" d="M300 180 V206 H145 V226" marker-start="url(#peh3-ah)" marker-end="url(#peh3-ah)" />
      <text class="t-xs t-muted" x="222" y="196">plan, değişken adları</text>

      <path class="l" d="M420 180 V206 H560 V226" marker-start="url(#peh3-ah)" marker-end="url(#peh3-ah)" />
      <text class="t-xs t-muted" x="490" y="196">metin, sonuç</text>

      <path class="l-danger" d="M640 80 V226" marker-end="url(#peh3-ahd)" />

      <rect class="n-accent" x="20" y="230" width="250" height="74" rx="6" />
      <text class="t-sm t-b t-on-accent" x="145" y="250">Ayrıcalıklı LLM</text>
      <text class="t-xs t-on-accent" x="145" y="270">araç çağırabilir</text>
      <text class="t-xs t-on-accent" x="145" y="288">güvenilmez metni hiç görmez</text>

      <rect class="n-warn" x="450" y="230" width="250" height="74" rx="6" />
      <text class="t-sm t-b t-on-warn" x="575" y="250">Karantinadaki LLM</text>
      <text class="t-xs t-on-warn" x="575" y="270">aracı yok</text>
      <text class="t-xs t-on-warn" x="575" y="288">güvenilmez metni işler</text>

      <text class="t-xs t-muted" x="360" y="326">Saldırgan karantinadaki modeli kandırsa bile bir araç çağıramaz.</text>
    </svg>
  </DiagramFrame>
</template>
