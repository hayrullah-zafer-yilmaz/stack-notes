<template>
  <DiagramFrame caption="Bir metodun parçaları. Başlık; kimin çağırabileceğini, metodun ne döndürdüğünü, adını ve ne beklediğini söyler. Ad ile parametre listesi birlikte imzayı oluşturur; aşırı yüklemede dönüş tipi imzaya dahil değildir. Süslü parantezler arasındaki gövde, metot çağrıldığında çalışan koddur.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="ope1-title ope1-desc">
      <title id="ope1-title">IndirimUygula metodunun başlığı ve gövdesi</title>
      <desc id="ope1-desc">Üstte dört kutu yan yana: public erişim belirleyici, void dönüş tipi, IndirimUygula adı ve int yuzde parametre listesi. Ad ile parametre listesinin altında imza yazan bir ayraç var. Altta geniş bir kutuda metodun gövdesi: yüzde denetimi ve fiyatın düşürülmesi.</desc>

      <rect class="n-info" x="40" y="30" width="100" height="44" rx="6" />
      <text class="t-mono t-b t-on-info" x="90" y="52">public</text>
      <rect class="n-tip" x="156" y="30" width="90" height="44" rx="6" />
      <text class="t-mono t-b t-on-tip" x="201" y="52">void</text>
      <rect class="n-accent" x="262" y="30" width="190" height="44" rx="6" />
      <text class="t-mono t-b t-on-accent" x="357" y="52">IndirimUygula</text>
      <rect class="n-warn" x="468" y="30" width="212" height="44" rx="6" />
      <text class="t-mono t-b t-on-warn" x="574" y="52">(int yuzde)</text>

      <text class="t-sm t-info" x="90" y="92">erişim belirleyici</text>
      <text class="t-sm t-tip" x="201" y="92">dönüş tipi</text>
      <text class="t-sm t-accent" x="357" y="92">ad</text>
      <text class="t-sm t-warn" x="574" y="92">parametre listesi</text>

      <path class="l" d="M262 110 V120 H680 V110" />
      <text class="t-sm" x="471" y="136">imza: ad + parametre listesi</text>
      <text class="t-xs t-muted" x="471" y="154">dönüş tipi aşırı yüklemede imzaya dahil değil</text>

      <rect class="n-plain" x="40" y="172" width="640" height="100" rx="6" />
      <text class="t-xs t-muted t-end" x="664" y="188">gövde: çağrılınca çalışan kod</text>
      <text class="t-sm t-mono t-start" x="60" y="190">{</text>
      <text class="t-sm t-mono t-start" x="92" y="212">if (yuzde &lt; 1 || yuzde &gt; 90) throw ...;</text>
      <text class="t-sm t-mono t-start" x="92" y="234">Fiyat -= Fiyat * yuzde / 100;</text>
      <text class="t-sm t-mono t-start" x="60" y="256">}</text>
    </svg>
  </DiagramFrame>
</template>
