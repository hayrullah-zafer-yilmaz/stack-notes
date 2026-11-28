<template>
  <DiagramFrame caption="Aynı parçanın üç sıkıştırma yoluyla kısaltılması. Seçme, soruyla ilgili cümleleri olduğu gibi bırakır; metin değişmediği için atıf doğrulanabilir. Özetleme, bilgiyi tek bir yeni cümlede birleştirir; en çok kısaltır ama bir sayıyı yanlış yazabilir. Token budama, sözcük sözcük siler; metin model için yeterli olabilir ama insan için okunaksızdır ve olumsuzluk gibi kritik sözcükler kaybolabilir. Cümleler kısaltılarak yazılmıştır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r09i-title r09i-desc">
      <title id="r09i-title">Getirilen bağlamı sıkıştırmanın üç yolu</title>
      <desc id="r09i-desc">Solda dört cümlelik bir parça: mazeret izni, evlilik izni verilir, süresi üç iş günü, bir ay içinde kullanılmalı. Sağda üç çıktı kutusu. Seçme: ikinci ve üçüncü cümle aynen kalır. Özetleme: tek bir yeni cümle, parça etiketiyle. Token budama: sözcükleri silinmiş, okunması zor bir metin.</desc>
      <defs>
        <marker id="r09i-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="145" y="28">Getirilen parça [c1]</text>
      <rect class="n" x="20" y="40" width="250" height="200" rx="8" />
      <text class="t-xs t-start" x="34" y="74">1 Mazeret izni yönetici onayıyla.</text>
      <text class="t-xs t-start" x="34" y="114">2 Evlenene evlilik izni verilir.</text>
      <text class="t-xs t-start" x="34" y="154">3 Bu hakkın süresi 3 iş günüdür.</text>
      <text class="t-xs t-start" x="34" y="194">4 Bir ay içinde kullanılmalıdır.</text>
      <text class="t-xs t-muted" x="145" y="258">soru: evlilik izni kaç gün?</text>

      <path class="l" d="M270 110 C298 110 298 55 326 55" marker-end="url(#r09i-ah)" />
      <path class="l" d="M270 140 H326" marker-end="url(#r09i-ah)" />
      <path class="l" d="M270 170 C298 170 298 225 326 225" marker-end="url(#r09i-ah)" />

      <rect class="n-tip" x="330" y="20" width="370" height="76" rx="8" />
      <text class="t-sm t-b t-on-tip t-start" x="344" y="38">Seçme</text>
      <text class="t-xs t-on-tip t-start" x="344" y="58">2 Evlenene evlilik izni verilir.</text>
      <text class="t-xs t-on-tip t-start" x="344" y="74">3 Bu hakkın süresi 3 iş günüdür.</text>
      <text class="t-xs t-b t-on-tip t-end" x="690" y="38">metin aynı, atıf doğrulanır</text>

      <rect class="n-warn" x="330" y="106" width="370" height="76" rx="8" />
      <text class="t-sm t-b t-on-warn t-start" x="344" y="124">Özetleme</text>
      <text class="t-xs t-on-warn t-start" x="344" y="146">[c1] Evlilik izni 3 iş günüdür, bir ay içinde</text>
      <text class="t-xs t-on-warn t-start" x="344" y="162">kullanılır.</text>
      <text class="t-xs t-b t-on-warn t-end" x="690" y="124">kısa, ama sayıyı uydurabilir</text>

      <rect class="n-info" x="330" y="192" width="370" height="76" rx="8" />
      <text class="t-sm t-b t-on-info t-start" x="344" y="210">Token budama</text>
      <text class="t-xs t-on-info t-start" x="344" y="232">evlenene evlilik izni süresi 3 iş günü</text>
      <text class="t-xs t-on-info t-start" x="344" y="248">ay içinde kullanılmalı</text>
      <text class="t-xs t-b t-on-info t-end" x="690" y="210">en kısa, okunaksız</text>
    </svg>
  </DiagramFrame>
</template>
