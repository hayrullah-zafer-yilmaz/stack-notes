<template>
  <DiagramFrame caption="Bağlamı küçültmenin üç temel yolu. Kesme en eski mesajları atar; basittir ama konunun başı kaybolabilir. Özetleme eski mesajları birkaç cümleye indirir; konu korunur ama özete girmeyen ayrıntı kaybolur ve özet bir model çağrısına mal olur. Seçme, uzun bir kaynaktan yalnızca o anki soruyla ilgili parçaları alır; seçim yanlışsa doğru cevap bağlama hiç girmez.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="peg8-title peg8-desc">
      <title id="peg8-title">Kesme, özetleme ve seçme</title>
      <desc id="peg8-desc">Üç sütun. Kesme: beş mesajdan en eski üçü atılır, son ikisi kalır. Özetleme: en eski üç mesaj tek bir özet kutusuna dönüşür, son ikisi kalır. Seçme: beş belge paragrafından soruyla ilgili ikisi seçilir. Altta her birinin kazancı ve riski yazar.</desc>

      <text class="t-b" x="130" y="30">Kesme</text>
      <rect class="n-ghost" x="40" y="50" width="180" height="24" rx="4" />
      <text class="t-xs t-muted" x="130" y="62">mesaj 1 (atıldı)</text>
      <rect class="n-ghost" x="40" y="80" width="180" height="24" rx="4" />
      <text class="t-xs t-muted" x="130" y="92">mesaj 2 (atıldı)</text>
      <rect class="n-ghost" x="40" y="110" width="180" height="24" rx="4" />
      <text class="t-xs t-muted" x="130" y="122">mesaj 3 (atıldı)</text>
      <rect class="n" x="40" y="140" width="180" height="24" rx="4" />
      <text class="t-xs" x="130" y="152">mesaj 4</text>
      <rect class="n" x="40" y="170" width="180" height="24" rx="4" />
      <text class="t-xs" x="130" y="182">mesaj 5</text>

      <text class="t-b" x="360" y="30">Özetleme</text>
      <rect class="n-info" x="270" y="50" width="180" height="84" rx="4" />
      <text class="t-xs t-b t-on-info" x="360" y="80">özet</text>
      <text class="t-xs t-on-info" x="360" y="100">mesaj 1-3, birkaç cümle</text>
      <rect class="n" x="270" y="140" width="180" height="24" rx="4" />
      <text class="t-xs" x="360" y="152">mesaj 4</text>
      <rect class="n" x="270" y="170" width="180" height="24" rx="4" />
      <text class="t-xs" x="360" y="182">mesaj 5</text>

      <text class="t-b" x="590" y="30">Seçme</text>
      <rect class="n-ghost" x="500" y="50" width="180" height="24" rx="4" />
      <text class="t-xs t-muted" x="590" y="62">paragraf 1</text>
      <rect class="n-tip" x="500" y="80" width="180" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="590" y="92">paragraf 2 (ilgili)</text>
      <rect class="n-ghost" x="500" y="110" width="180" height="24" rx="4" />
      <text class="t-xs t-muted" x="590" y="122">paragraf 3</text>
      <rect class="n-tip" x="500" y="140" width="180" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="590" y="152">paragraf 4 (ilgili)</text>
      <rect class="n-ghost" x="500" y="170" width="180" height="24" rx="4" />
      <text class="t-xs t-muted" x="590" y="182">paragraf 5</text>

      <text class="t-xs t-tip" x="130" y="224">+ basit, ek çağrı yok</text>
      <text class="t-xs t-danger" x="130" y="244">− konunun başı kaybolur</text>
      <text class="t-xs t-tip" x="360" y="224">+ konu ve kararlar kalır</text>
      <text class="t-xs t-danger" x="360" y="244">− ayrıntı kaybolur, ek çağrı</text>
      <text class="t-xs t-tip" x="590" y="224">+ büyük kaynak küçülür</text>
      <text class="t-xs t-danger" x="590" y="244">− yanlış parça seçilebilir</text>

      <text class="t-xs t-muted" x="360" y="280">Uygulamalar üçünü genellikle birlikte kullanır.</text>
    </svg>
  </DiagramFrame>
</template>
