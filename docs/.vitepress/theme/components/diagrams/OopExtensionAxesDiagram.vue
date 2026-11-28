<template>
  <DiagramFrame caption="Türler ve işlemler tablosu. OOP'de her satır bir sınıftır. Yeni bir satır, yani yeni bir ödeme türü eklemek tek bir yeni sınıf yazmak demektir. Yeni bir sütun, yani yeni bir işlem eklemek ise bütün satırlara, yani var olan her sınıfa dokunmayı gerektirir.">
    <svg viewBox="0 0 720 316" role="img" aria-labelledby="opb11-title opb11-desc">
      <title id="opb11-title">Genişlemenin iki ekseni: yeni tür ve yeni işlem</title>
      <desc id="opb11-desc">Satırlarda ödeme türleri var: KrediKarti, Havale, HediyeCeki ve yeni eklenen KapidaOdeme. Sütunlarda işlemler var: Ode ve yeni eklenen IadeEt. Yeni satır tek bir yeni sınıfla eklenir. Yeni sütun için var olan üç sınıfın da değişmesi gerekir.</desc>

      <text class="t-xs t-muted" x="110" y="24">tür (sınıf)</text>
      <text class="t-sm t-b t-mono" x="320" y="24">Ode</text>
      <text class="t-sm t-b t-mono t-warn" x="530" y="24">IadeEt (yeni işlem)</text>

      <rect class="n-strong" x="20" y="40" width="180" height="40" rx="6" />
      <text class="t-sm t-mono" x="110" y="60">KrediKarti</text>
      <rect class="n-info" x="230" y="40" width="180" height="40" rx="6" />
      <text class="t-xs t-on-info" x="320" y="60">var</text>
      <rect class="n-warn" x="440" y="40" width="180" height="40" rx="6" />
      <text class="t-xs t-on-warn" x="530" y="60">bu sınıf değişmeli</text>

      <rect class="n-strong" x="20" y="90" width="180" height="40" rx="6" />
      <text class="t-sm t-mono" x="110" y="110">Havale</text>
      <rect class="n-info" x="230" y="90" width="180" height="40" rx="6" />
      <text class="t-xs t-on-info" x="320" y="110">var</text>
      <rect class="n-warn" x="440" y="90" width="180" height="40" rx="6" />
      <text class="t-xs t-on-warn" x="530" y="110">bu sınıf değişmeli</text>

      <rect class="n-strong" x="20" y="140" width="180" height="40" rx="6" />
      <text class="t-sm t-mono" x="110" y="160">HediyeCeki</text>
      <rect class="n-info" x="230" y="140" width="180" height="40" rx="6" />
      <text class="t-xs t-on-info" x="320" y="160">var</text>
      <rect class="n-warn" x="440" y="140" width="180" height="40" rx="6" />
      <text class="t-xs t-on-warn" x="530" y="160">bu sınıf değişmeli</text>

      <rect class="n-tip" x="20" y="190" width="180" height="40" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="110" y="210">KapidaOdeme</text>
      <rect class="n-tip" x="230" y="190" width="180" height="40" rx="6" />
      <text class="t-xs t-on-tip" x="320" y="210">yeni sınıfta yazılır</text>
      <rect class="n-ghost" x="440" y="190" width="180" height="40" rx="6" />
      <text class="t-xs t-muted" x="530" y="210">yeni sınıfta yazılır</text>

      <path class="l-tip" d="M20 244 H410" />
      <text class="t-xs t-tip" x="215" y="262">yeni tür: tek yeni sınıf, eski koda dokunulmaz</text>

      <path class="l-warn" d="M640 40 V230" />
      <text class="t-xs t-start t-warn" x="648" y="120">yeni</text>
      <text class="t-xs t-start t-warn" x="648" y="136">işlem:</text>
      <text class="t-xs t-start t-warn" x="648" y="152">her sınıf</text>
      <text class="t-xs t-start t-warn" x="648" y="168">değişir</text>

      <text class="t-xs t-muted" x="360" y="296">Fonksiyonel tarzda durum çoğu zaman tersidir: yeni işlem kolay, yeni tür zordur.</text>
    </svg>
  </DiagramFrame>
</template>
