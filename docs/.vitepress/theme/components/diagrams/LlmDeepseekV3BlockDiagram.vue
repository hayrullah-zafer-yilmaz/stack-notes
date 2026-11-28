<template>
  <DiagramFrame caption="DeepSeek-V3'ün 61 bloğundan biri, sadeleştirilmiş hali. Dikkat kısmında MLA, anahtar ve değerleri 512 boyutlu bir gizli vektöre sıkıştırır; önbelleğe token ve katman başına yalnızca 512 + 64 = 576 sayı yazılır. İleri beslemeli kısımda DeepSeekMoE çalışır: 1 ortak uzman her token'da, 256 yönlendirilen uzmanın ise 8'i çalışır. İlk 3 blokta MoE yerine yoğun bir FFN vardır. Normalizasyon ve artık bağlantılar çizilmemiştir.">
    <svg viewBox="0 0 720 410" role="img" aria-labelledby="lml7-title lml7-desc">
      <title id="lml7-title">DeepSeek-V3'te bir Transformer bloğu: MLA ve DeepSeekMoE</title>
      <desc id="lml7-desc">Yukarıdan aşağı akış. Girdi token başına 7168 sayıdır. Birinci bölüm çok başlı gizli dikkat MLA: token vektörü ortak sıkıştırmayla anahtar ve değer için 512 boyutlu vektöre indirilir, KV önbelleğine token başına 576 sayı yazılır. İkinci bölüm DeepSeekMoE: yönlendirici sigmoid puanına sapma ekleyerek en iyi 8 uzmanı seçer, bir ortak uzman her token'da çalışır, 256 yönlendirilen uzmandan 8'i çalışır. Çıktı sonraki bloğa gider; toplam 61 blok vardır.</desc>
      <defs>
        <marker id="lml7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="235" y="14" width="250" height="34" rx="6" />
      <text class="t-sm" x="360" y="31">Girdi: token başına 7168 sayı</text>
      <path class="l" d="M360 48 V66" marker-end="url(#lml7-ah)" />

      <rect class="n-info" x="40" y="70" width="640" height="110" rx="8" />
      <text class="t-b t-on-info" x="360" y="88">1. Çok başlı gizli dikkat (MLA)</text>

      <rect class="n-plain" x="60" y="104" width="180" height="58" rx="6" />
      <text class="t-sm t-b" x="150" y="122">Token vektörü</text>
      <text class="t-xs t-muted" x="150" y="142">7168 boyut</text>
      <path class="l" d="M240 133 H266" marker-end="url(#lml7-ah)" />

      <rect class="n-plain" x="270" y="104" width="180" height="58" rx="6" />
      <text class="t-sm t-b" x="360" y="122">Ortak sıkıştırma</text>
      <text class="t-xs t-muted" x="360" y="142">K ve V → 512 boyut</text>
      <path class="l" d="M450 133 H476" marker-end="url(#lml7-ah)" />

      <rect class="n-plain" x="480" y="104" width="180" height="58" rx="6" />
      <text class="t-sm t-b" x="570" y="122">KV önbelleği</text>
      <text class="t-xs t-muted" x="570" y="142">token başına 576 sayı</text>

      <path class="l" d="M360 180 V206" marker-end="url(#lml7-ah)" />

      <rect class="n-strong" x="40" y="210" width="640" height="130" rx="8" />
      <text class="t-b" x="360" y="228">2. DeepSeekMoE (yoğun FFN yerine)</text>

      <rect class="n-tip" x="60" y="246" width="150" height="76" rx="6" />
      <text class="t-sm t-b t-on-tip" x="135" y="264">Ortak uzman</text>
      <text class="t-xs t-on-tip" x="135" y="284">1 tane</text>
      <text class="t-xs t-on-tip" x="135" y="302">her token'da çalışır</text>

      <rect class="n-info" x="230" y="246" width="170" height="76" rx="6" />
      <text class="t-sm t-b t-on-info" x="315" y="264">Yönlendirici</text>
      <text class="t-xs t-on-info" x="315" y="284">sigmoid puan + sapma</text>
      <text class="t-xs t-on-info" x="315" y="302">en iyi 8 uzman</text>

      <rect class="n-plain" x="420" y="246" width="240" height="76" rx="6" />
      <text class="t-sm t-b" x="540" y="262">256 yönlendirilen uzman</text>
      <rect class="n-ghost" x="428" y="276" width="11" height="14" rx="2" />
      <rect class="n-accent" x="442" y="276" width="11" height="14" rx="2" />
      <rect class="n-ghost" x="456" y="276" width="11" height="14" rx="2" />
      <rect class="n-ghost" x="470" y="276" width="11" height="14" rx="2" />
      <rect class="n-ghost" x="484" y="276" width="11" height="14" rx="2" />
      <rect class="n-accent" x="498" y="276" width="11" height="14" rx="2" />
      <rect class="n-ghost" x="512" y="276" width="11" height="14" rx="2" />
      <rect class="n-ghost" x="526" y="276" width="11" height="14" rx="2" />
      <rect class="n-ghost" x="540" y="276" width="11" height="14" rx="2" />
      <rect class="n-ghost" x="554" y="276" width="11" height="14" rx="2" />
      <rect class="n-accent" x="568" y="276" width="11" height="14" rx="2" />
      <rect class="n-ghost" x="582" y="276" width="11" height="14" rx="2" />
      <rect class="n-ghost" x="596" y="276" width="11" height="14" rx="2" />
      <rect class="n-ghost" x="610" y="276" width="11" height="14" rx="2" />
      <rect class="n-accent" x="624" y="276" width="11" height="14" rx="2" />
      <rect class="n-ghost" x="638" y="276" width="11" height="14" rx="2" />
      <text class="t-xs t-muted" x="540" y="306">token başına 8'i çalışır</text>

      <path class="l" d="M400 284 H416" marker-end="url(#lml7-ah)" />

      <path class="l" d="M360 340 V358" marker-end="url(#lml7-ah)" />
      <rect class="n" x="200" y="362" width="320" height="34" rx="6" />
      <text class="t-sm" x="360" y="379">Çıktı → sonraki blok (toplam 61 blok)</text>
    </svg>
  </DiagramFrame>
</template>
