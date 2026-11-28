<template>
  <DiagramFrame caption="JSON'daki adlar sınıfın özellikleriyle tek tek eşleştirilir. Ad eşleşir ve değerini alır. Sınıfta karşılığı olmayan Renk varsayılan olarak sessizce yok sayılır; JsonUnmappedMemberHandling.Disallow ile hata olur. Küçük harfle yazılmış fiyat, büyük küçük harf duyarlı eşleştirmede Fiyat'a bağlanmaz; bu yüzden Fiyat hiç değer almaz ve varsayılan 0 olarak kalır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="c409b-title c409b-desc">
      <title id="c409b-title">JSON adlarının özelliklerle eşleştirilmesi</title>
      <desc id="c409b-desc">Solda üç satırlık bir JSON kutusu: Ad, Renk ve fiyat. Sağda iki satırlık Urun nesnesi: Ad eşittir Kalem ve Fiyat eşittir 0. Ad satırı yeşil bir okla eşleşiyor. Renk satırı turuncu yok sayılır kutusunda bitiyor. fiyat satırından Fiyat'a giden kırmızı kesikli çizgi harf farkı yüzünden eşleşmiyor. Altta eksik alanların varsayılan değer aldığını anlatan bir not var.</desc>
      <defs>
        <marker id="c409b-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="20" width="210" height="170" rx="8" />
      <text class="t-sm t-b" x="125" y="40">JSON</text>
      <text class="t-xs t-mono t-start" x="40" y="74">"Ad": "Kalem"</text>
      <text class="t-xs t-mono t-start" x="40" y="114">"Renk": "mavi"</text>
      <text class="t-xs t-mono t-start" x="40" y="154">"fiyat": 12</text>

      <rect class="n-strong" x="490" y="20" width="210" height="170" rx="8" />
      <text class="t-sm t-b" x="595" y="40">Urun nesnesi</text>
      <text class="t-xs t-mono t-start" x="510" y="74">Ad = "Kalem"</text>
      <text class="t-xs t-mono t-start" x="510" y="154">Fiyat = 0</text>
      <text class="t-xs t-muted t-start" x="510" y="174">değer gelmedi: varsayılan</text>

      <path class="l-tip" d="M200 74 H500" marker-end="url(#c409b-ah-tip)" />
      <text class="t-xs t-tip" x="360" y="62">eşleşti</text>

      <path class="l l-dash" d="M200 114 H286" />
      <rect class="n-warn" x="290" y="100" width="180" height="28" rx="6" />
      <text class="t-xs t-on-warn" x="380" y="114">yok sayılır (Disallow: hata)</text>

      <path class="l-danger l-dash" d="M190 154 H500" />
      <text class="t-xs t-danger" x="360" y="142">harf farkı: eşleşmez</text>
      <text class="t-xs t-muted" x="360" y="168">Web varsayılanıyla eşleşir</text>

      <rect class="n-plain" x="20" y="210" width="680" height="44" rx="6" />
      <text class="t-xs" x="360" y="225">Eksik bir alan hata vermez; özellik türünün varsayılan değeriyle kalır.</text>
      <text class="t-xs" x="360" y="241">Alanın gelmesi zorunluysa özelliği required yapın: okuma JsonException ile durur.</text>
    </svg>
  </DiagramFrame>
</template>
