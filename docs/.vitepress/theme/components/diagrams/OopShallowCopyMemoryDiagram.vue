<template>
  <DiagramFrame caption="MemberwiseClone ile alınan sığ kopyadan hemen sonra bellek. Kopya ayrı bir Ogrenci nesnesidir ve Yas değerinin kendi kopyasını taşır. Ad ve Dersler alanlarında ise yalnızca referanslar kopyalandı: İki nesne aynı string'i ve aynı List nesnesini gösteriyor.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="c406a-title c406a-desc">
      <title id="c406a-title">Sığ kopyadan sonra bellek</title>
      <desc id="c406a-desc">Solda üstte asil, altta kopya adlı iki Ogrenci nesnesi var; ikisinin de Ad, Yas ve Dersler alanları var. Yas alanında ikisi de kendi 20 değerini taşıyor. İki nesnenin Ad alanı sağdaki tek string nesnesini, Dersler alanı sağdaki tek List nesnesini gösteriyor.</desc>
      <defs>
        <marker id="c406a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c406a-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="40" y="20" width="220" height="114" rx="8" />
      <text class="t-xs t-b" x="150" y="40">asil (Ogrenci)</text>
      <rect class="n-plain" x="56" y="52" width="188" height="22" rx="4" />
      <text class="t-xs t-mono t-start" x="66" y="67">Ad</text>
      <rect class="n-plain" x="56" y="78" width="188" height="22" rx="4" />
      <text class="t-xs t-mono t-start" x="66" y="93">Yas = 20</text>
      <rect class="n-plain" x="56" y="104" width="188" height="22" rx="4" />
      <text class="t-xs t-mono t-start" x="66" y="119">Dersler</text>

      <rect class="n-tip" x="40" y="170" width="220" height="114" rx="8" />
      <text class="t-xs t-b t-on-tip" x="150" y="190">kopya (Ogrenci)</text>
      <rect class="n-plain" x="56" y="202" width="188" height="22" rx="4" />
      <text class="t-xs t-mono t-start" x="66" y="217">Ad</text>
      <rect class="n-plain" x="56" y="228" width="188" height="22" rx="4" />
      <text class="t-xs t-mono t-start" x="66" y="243">Yas = 20</text>
      <rect class="n-plain" x="56" y="254" width="188" height="22" rx="4" />
      <text class="t-xs t-mono t-start" x="66" y="269">Dersler</text>

      <circle class="dot" cx="232" cy="63" r="3" />
      <circle class="dot" cx="232" cy="115" r="3" />
      <circle class="dot" cx="232" cy="213" r="3" />
      <circle class="dot" cx="232" cy="265" r="3" />

      <path class="l" d="M232 63 L436 52" marker-end="url(#c406a-ah)" />
      <path class="l" d="M232 213 L436 70" marker-end="url(#c406a-ah)" />
      <path class="l-warn" d="M232 115 L436 220" marker-end="url(#c406a-ahw)" />
      <path class="l-warn" d="M232 265 L436 238" marker-end="url(#c406a-ahw)" />

      <rect class="n-info" x="440" y="30" width="220" height="56" rx="8" />
      <text class="t-xs t-b t-on-info" x="550" y="52">string nesnesi (değişmez)</text>
      <text class="t-xs t-mono t-on-info" x="550" y="72">"Ayşe"</text>

      <rect class="n-warn" x="440" y="200" width="220" height="56" rx="8" />
      <text class="t-xs t-b t-on-warn" x="550" y="222">List&lt;string&gt; nesnesi</text>
      <text class="t-xs t-mono t-on-warn" x="550" y="242">Matematik</text>

      <text class="t-xs t-muted" x="360" y="308">Yas: değer kopyalandı · Ad ve Dersler: referans kopyalandı, hedef paylaşılıyor</text>
    </svg>
  </DiagramFrame>
</template>
