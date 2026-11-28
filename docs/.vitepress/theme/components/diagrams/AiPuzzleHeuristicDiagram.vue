<template>
  <DiagramFrame caption="8 bulmacası için iki sezgisel fonksiyon. Turuncu taşlar hedefteki yerlerinde değildir: h₁ bu taşları sayar ve 5 verir. h₂ her taşın hedef yerine satır ve sütun olarak kaç kare uzak olduğunu toplar (Manhattan uzaklığı) ve 10 verir. İkisi de gerçek hamle sayısını aşmaz; h₂ gerçeğe daha yakındır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="yze9-title yze9-desc">
      <title id="yze9-title">8 bulmacasında yanlış yerdeki taşlar ve Manhattan uzaklığı</title>
      <desc id="yze9-desc">Soldaki tahta şu anki durumdur: üst satır 8, 1, 3; orta satır 4, boş, 2; alt satır 7, 6, 5. Ortadaki tahta hedeftir: 1, 2, 3; 4, 5, 6; 7, 8, boş. Sağdaki tablo taşların uzaklıklarını verir: 8 için 3, 1 için 1, 2 için 2, 6 için 2, 5 için 2; 3, 4 ve 7 yerindedir. Toplamlar h₁ = 5 ve h₂ = 10.</desc>

      <text class="t-sm t-b" x="120" y="42">Şu anki durum</text>
      <rect class="n-warn" x="33" y="63" width="54" height="54" rx="6" />
      <text class="t-lg t-on-warn" x="60" y="90">8</text>
      <rect class="n-warn" x="93" y="63" width="54" height="54" rx="6" />
      <text class="t-lg t-on-warn" x="120" y="90">1</text>
      <rect class="n-tip" x="153" y="63" width="54" height="54" rx="6" />
      <text class="t-lg t-on-tip" x="180" y="90">3</text>
      <rect class="n-tip" x="33" y="123" width="54" height="54" rx="6" />
      <text class="t-lg t-on-tip" x="60" y="150">4</text>
      <rect class="n-ghost" x="93" y="123" width="54" height="54" rx="6" />
      <rect class="n-warn" x="153" y="123" width="54" height="54" rx="6" />
      <text class="t-lg t-on-warn" x="180" y="150">2</text>
      <rect class="n-tip" x="33" y="183" width="54" height="54" rx="6" />
      <text class="t-lg t-on-tip" x="60" y="210">7</text>
      <rect class="n-warn" x="93" y="183" width="54" height="54" rx="6" />
      <text class="t-lg t-on-warn" x="120" y="210">6</text>
      <rect class="n-warn" x="153" y="183" width="54" height="54" rx="6" />
      <text class="t-lg t-on-warn" x="180" y="210">5</text>

      <text class="t-sm t-b" x="350" y="42">Hedef durum</text>
      <rect class="n" x="263" y="63" width="54" height="54" rx="6" />
      <text class="t-lg" x="290" y="90">1</text>
      <rect class="n" x="323" y="63" width="54" height="54" rx="6" />
      <text class="t-lg" x="350" y="90">2</text>
      <rect class="n" x="383" y="63" width="54" height="54" rx="6" />
      <text class="t-lg" x="410" y="90">3</text>
      <rect class="n" x="263" y="123" width="54" height="54" rx="6" />
      <text class="t-lg" x="290" y="150">4</text>
      <rect class="n" x="323" y="123" width="54" height="54" rx="6" />
      <text class="t-lg" x="350" y="150">5</text>
      <rect class="n" x="383" y="123" width="54" height="54" rx="6" />
      <text class="t-lg" x="410" y="150">6</text>
      <rect class="n" x="263" y="183" width="54" height="54" rx="6" />
      <text class="t-lg" x="290" y="210">7</text>
      <rect class="n" x="323" y="183" width="54" height="54" rx="6" />
      <text class="t-lg" x="350" y="210">8</text>
      <rect class="n-ghost" x="383" y="183" width="54" height="54" rx="6" />

      <text class="t-xs t-b" x="530" y="52">Taş</text>
      <text class="t-xs t-b" x="600" y="52">Yerinde mi?</text>
      <text class="t-xs t-b" x="670" y="52">Uzaklık</text>
      <path class="l l-thin" d="M500 64 H705" />
      <text class="t-sm t-b" x="530" y="80">1</text>
      <text class="t-sm t-warn" x="600" y="80">hayır</text>
      <text class="t-sm" x="670" y="80">1</text>
      <text class="t-sm t-b" x="530" y="102">2</text>
      <text class="t-sm t-warn" x="600" y="102">hayır</text>
      <text class="t-sm" x="670" y="102">2</text>
      <text class="t-sm t-b" x="530" y="124">3</text>
      <text class="t-sm t-tip" x="600" y="124">evet</text>
      <text class="t-sm" x="670" y="124">0</text>
      <text class="t-sm t-b" x="530" y="146">4</text>
      <text class="t-sm t-tip" x="600" y="146">evet</text>
      <text class="t-sm" x="670" y="146">0</text>
      <text class="t-sm t-b" x="530" y="168">5</text>
      <text class="t-sm t-warn" x="600" y="168">hayır</text>
      <text class="t-sm" x="670" y="168">2</text>
      <text class="t-sm t-b" x="530" y="190">6</text>
      <text class="t-sm t-warn" x="600" y="190">hayır</text>
      <text class="t-sm" x="670" y="190">2</text>
      <text class="t-sm t-b" x="530" y="212">7</text>
      <text class="t-sm t-tip" x="600" y="212">evet</text>
      <text class="t-sm" x="670" y="212">0</text>
      <text class="t-sm t-b" x="530" y="234">8</text>
      <text class="t-sm t-warn" x="600" y="234">hayır</text>
      <text class="t-sm" x="670" y="234">3</text>
      <path class="l l-thin" d="M500 250 H705" />
      <text class="t-sm t-b t-start" x="500" y="266">h₁ = 5 yanlış yerde taş</text>
      <text class="t-sm t-b t-start" x="500" y="288">h₂ = 3+1+2+2+2 = 10</text>
    </svg>
  </DiagramFrame>
</template>
