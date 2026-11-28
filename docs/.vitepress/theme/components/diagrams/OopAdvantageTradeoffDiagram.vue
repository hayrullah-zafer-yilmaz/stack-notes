<template>
  <DiagramFrame caption="Bu sayfadaki altı avantaj ve her birinin bedeli. Soldaki her kazanç belirli bir mekanizmadan gelir; sağdaki bedel aynı mekanizmanın öbür yüzüdür. Bedellerin ayrıntısı dezavantajlar sayfasındadır.">
    <svg viewBox="0 0 720 316" role="img" aria-labelledby="opb10-title opb10-desc">
      <title id="opb10-title">OOP'nin avantajları ve bedelleri</title>
      <desc id="opb10-desc">İki sütunlu tablo. Kurallar nesnenin içinde korunur, bedeli: İç listeler sızarsa kural delinir; Değişiklikler yerel kalır, bedeli: Public arayüz değişirse her çağıran etkilenir; Bileşimle yeniden kullanım, bedeli: Ortak kod, ortak bağımlılık demektir; Yeni tür eklemek kolay, bedeli: Yeni işlem eklemek her sınıfa dokunur; Arayüzlerle test edilebilirlik, bedeli: Katman ve sahte nesne kalabalığı; Sözleşmelerle ekip çalışması, bedeli: Akış birçok nesneye dağılır.</desc>
      <defs>
        <marker id="opb10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-tip" x="170" y="18">Avantaj</text>
      <text class="t-sm t-b t-warn" x="550" y="18">Bedeli ya da sınırı</text>

      <rect class="n-tip" x="20" y="34" width="300" height="38" rx="6" />
      <text class="t-sm t-on-tip" x="170" y="53">Kurallar nesnenin içinde korunur</text>
      <path class="l" d="M322 53 H396" marker-end="url(#opb10-ah)" />
      <rect class="n-warn" x="400" y="34" width="300" height="38" rx="6" />
      <text class="t-sm t-on-warn" x="550" y="53">İç listeler sızarsa kural delinir</text>

      <rect class="n-tip" x="20" y="80" width="300" height="38" rx="6" />
      <text class="t-sm t-on-tip" x="170" y="99">Değişiklikler yerel kalır</text>
      <path class="l" d="M322 99 H396" marker-end="url(#opb10-ah)" />
      <rect class="n-warn" x="400" y="80" width="300" height="38" rx="6" />
      <text class="t-sm t-on-warn" x="550" y="99">Public arayüz değişirse her çağıran etkilenir</text>

      <rect class="n-tip" x="20" y="126" width="300" height="38" rx="6" />
      <text class="t-sm t-on-tip" x="170" y="145">Bileşimle yeniden kullanım</text>
      <path class="l" d="M322 145 H396" marker-end="url(#opb10-ah)" />
      <rect class="n-warn" x="400" y="126" width="300" height="38" rx="6" />
      <text class="t-sm t-on-warn" x="550" y="145">Ortak kod, ortak bağımlılık demektir</text>

      <rect class="n-tip" x="20" y="172" width="300" height="38" rx="6" />
      <text class="t-sm t-on-tip" x="170" y="191">Yeni tür eklemek kolay</text>
      <path class="l" d="M322 191 H396" marker-end="url(#opb10-ah)" />
      <rect class="n-warn" x="400" y="172" width="300" height="38" rx="6" />
      <text class="t-sm t-on-warn" x="550" y="191">Yeni işlem eklemek her sınıfa dokunur</text>

      <rect class="n-tip" x="20" y="218" width="300" height="38" rx="6" />
      <text class="t-sm t-on-tip" x="170" y="237">Arayüzlerle test edilebilirlik</text>
      <path class="l" d="M322 237 H396" marker-end="url(#opb10-ah)" />
      <rect class="n-warn" x="400" y="218" width="300" height="38" rx="6" />
      <text class="t-sm t-on-warn" x="550" y="237">Katman ve sahte nesne kalabalığı</text>

      <rect class="n-tip" x="20" y="264" width="300" height="38" rx="6" />
      <text class="t-sm t-on-tip" x="170" y="283">Sözleşmelerle ekip çalışması</text>
      <path class="l" d="M322 283 H396" marker-end="url(#opb10-ah)" />
      <rect class="n-warn" x="400" y="264" width="300" height="38" rx="6" />
      <text class="t-sm t-on-warn" x="550" y="283">Akış birçok nesneye dağılır</text>
    </svg>
  </DiagramFrame>
</template>
