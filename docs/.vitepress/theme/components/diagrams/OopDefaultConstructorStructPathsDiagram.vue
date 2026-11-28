<template>
  <DiagramFrame caption="Parametresiz yapıcısı olan Olcum yapısına beş yoldan değer üretmek. Yalnızca new ifadeleri (doğrudan new Olcum() ya da genel kodda new T()) yapıcıyı çalıştırır ve birimi °C yapar. default, dizi elemanları ve bir sınıfın başlatılmamış alanı belleği sıfırlamakla yetinir; yapıcı hiç çalışmaz.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="c501b-title c501b-desc">
      <title id="c501b-title">Bir struct değerinin hangi yollarda yapıcıdan geçtiği</title>
      <desc id="c501b-desc">Solda beş kutu: new Olcum(), new T() ile Uret&lt;Olcum&gt;(), default(Olcum), new Olcum[2] ve Sensor.Son sınıf alanı. İlk ikisinden çıkan oklar sağ üstteki "Olcum() çalışır, 0 °C" kutusuna gider. Son üçünden çıkan oklar sağ alttaki "yalnızca sıfırlanır, 0 (birim yok)" kutusuna gider.</desc>
      <defs>
        <marker id="c501b-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c501b-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-muted" x="160" y="18">değeri üreten ifade</text>
      <text class="t-sm t-b t-muted" x="565" y="18">sonuç</text>

      <rect class="n" x="20" y="36" width="280" height="36" rx="6" />
      <text class="t-sm t-mono" x="160" y="54">new Olcum()</text>

      <rect class="n" x="20" y="86" width="280" height="36" rx="6" />
      <text class="t-sm t-mono" x="160" y="104">new T() → Uret&lt;Olcum&gt;()</text>

      <rect class="n" x="20" y="156" width="280" height="36" rx="6" />
      <text class="t-sm t-mono" x="160" y="174">default(Olcum)</text>

      <rect class="n" x="20" y="206" width="280" height="36" rx="6" />
      <text class="t-sm t-mono" x="160" y="224">new Olcum[2]</text>

      <rect class="n" x="20" y="256" width="280" height="36" rx="6" />
      <text class="t-sm t-mono" x="160" y="274">sensor.Son (sınıf alanı)</text>

      <rect class="n-tip" x="430" y="44" width="270" height="70" rx="8" />
      <text class="t-sm t-b t-on-tip" x="565" y="66">Olcum() çalışır</text>
      <text class="t-xs t-mono t-on-tip" x="565" y="92">0 °C</text>

      <rect class="n-warn" x="430" y="186" width="270" height="86" rx="8" />
      <text class="t-sm t-b t-on-warn" x="565" y="208">yalnızca sıfırlanır</text>
      <text class="t-xs t-on-warn" x="565" y="230">yapıcı atlanır</text>
      <text class="t-xs t-mono t-on-warn" x="565" y="252">0 (birim yok)</text>

      <path class="l-tip" d="M300 54 L426 70" marker-end="url(#c501b-aht)" />
      <path class="l-tip" d="M300 104 L426 88" marker-end="url(#c501b-aht)" />
      <path class="l-warn" d="M300 174 L426 212" marker-end="url(#c501b-ahw)" />
      <path class="l-warn" d="M300 224 L426 229" marker-end="url(#c501b-ahw)" />
      <path class="l-warn" d="M300 274 L426 246" marker-end="url(#c501b-ahw)" />

      <text class="t-xs t-muted" x="360" y="314">Yapıcıyı yalnızca new çalıştırır; varsayılan değer üreten yollar onu atlar.</text>
    </svg>
  </DiagramFrame>
</template>
