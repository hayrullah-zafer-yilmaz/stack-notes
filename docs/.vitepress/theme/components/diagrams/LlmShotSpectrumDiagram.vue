<template>
  <DiagramFrame caption="Örnek sayısına göre beş kullanım biçimi. İlk dördü bağlam içi öğrenmedir: model aynı kalır, yalnızca prompt uzar. İnce ayarda ise örnekler eğitimde kullanılır ve ağırlıklar değişir. Sağa gidildikçe genellikle sonuç iyileşir ama hazırlık ve maliyet de artar.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="lme2-title lme2-desc">
      <title id="lme2-title">Örneksizden ince ayara örnek sayısı yelpazesi</title>
      <desc id="lme2-desc">Soldan sağa beş kutu: örneksiz (0 örnek), tek örnekli (1 örnek), az örnekli (birkaç örnek; GPT-3 makalesinde 10 ile 100 arası), çok örnekli (100'den fazla) ve ince ayar (eğitim verisi). İlk dört kutunun üstünde "bağlam içi öğrenme, ağırlıklar aynı kalır" yazan bir ayraç vardır. İnce ayar kutusunda ağırlıklar güncellenir. Altta sağa doğru bir ok, örnek sayısının ve maliyetin arttığını gösterir.</desc>
      <defs>
        <marker id="lme2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-info" d="M20 34 V26 H562 V34" />
      <text class="t-sm t-info t-b" x="291" y="14">bağlam içi öğrenme: ağırlıklar aynı kalır</text>

      <rect class="n-info" x="20" y="44" width="128" height="116" rx="6" />
      <text class="t-b t-on-info" x="84" y="70">Örneksiz</text>
      <text class="t-sm t-on-info" x="84" y="94">0 örnek</text>
      <text class="t-xs t-on-info" x="84" y="122">yalnızca talimat</text>
      <text class="t-xs t-on-info" x="84" y="140">zero-shot</text>

      <rect class="n-info" x="158" y="44" width="128" height="116" rx="6" />
      <text class="t-b t-on-info" x="222" y="70">Tek örnekli</text>
      <text class="t-sm t-on-info" x="222" y="94">1 örnek</text>
      <text class="t-xs t-on-info" x="222" y="122">talimat + örnek</text>
      <text class="t-xs t-on-info" x="222" y="140">one-shot</text>

      <rect class="n-info" x="296" y="44" width="128" height="116" rx="6" />
      <text class="t-b t-on-info" x="360" y="70">Az örnekli</text>
      <text class="t-sm t-on-info" x="360" y="94">birkaç örnek</text>
      <text class="t-xs t-on-info" x="360" y="122">GPT-3'te 10–100</text>
      <text class="t-xs t-on-info" x="360" y="140">few-shot</text>

      <rect class="n-info" x="434" y="44" width="128" height="116" rx="6" />
      <text class="t-b t-on-info" x="498" y="70">Çok örnekli</text>
      <text class="t-sm t-on-info" x="498" y="94">100'den fazla</text>
      <text class="t-xs t-on-info" x="498" y="122">uzun bağlam</text>
      <text class="t-xs t-on-info" x="498" y="140">many-shot</text>

      <rect class="n-warn" x="572" y="44" width="128" height="116" rx="6" />
      <text class="t-b t-on-warn" x="636" y="70">İnce ayar</text>
      <text class="t-sm t-on-warn" x="636" y="94">eğitim verisi</text>
      <text class="t-xs t-on-warn" x="636" y="122">ağırlık değişir</text>
      <text class="t-xs t-on-warn" x="636" y="140">fine-tuning</text>

      <path class="l" d="M20 186 H696" marker-end="url(#lme2-ah)" />
      <text class="t-sm t-muted" x="360" y="208">daha çok örnek: çoğu zaman daha iyi sonuç, ama daha uzun prompt ya da eğitim maliyeti</text>
    </svg>
  </DiagramFrame>
</template>
