<template>
  <DiagramFrame caption="class Rapor extends Zamanli(Etiketli(Belge)) satırının kurduğu prototip zinciri. İçteki çağrı Etiketli(Belge), Belge'den türeyen yeni bir sınıf üretir; dıştaki Zamanli(...) da onun üzerine bir sınıf daha koyar. rapor.damgala() çağrıldığında metot zincirde yukarıdan aşağı aranır ve ZamanliKarisim katmanında bulunur.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="c302b-title c302b-desc">
      <title id="c302b-title">Karışımların oluşturduğu prototip zinciri</title>
      <desc id="c302b-desc">Sağda yukarıdan aşağı altı kutu: rapor nesnesi, Rapor.prototype, damgala metodunu taşıyan ZamanliKarisim.prototype, etiketle metodunu taşıyan EtiketliKarisim.prototype, Belge.prototype ve Object.prototype. Aralarında aşağı oklar var. Solda iki kutu, Zamanli ve Etiketli çağrılarının hangi katmanı ürettiğini gösteriyor.</desc>
      <defs>
        <marker id="c302b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-mono t-start" x="20" y="34">class Rapor extends</text>
      <text class="t-xs t-mono t-start" x="46" y="52">Zamanli(Etiketli(Belge)) {}</text>
      <text class="t-xs t-muted t-start" x="20" y="88">arama yönü: nesneden başlayıp aşağı</text>

      <rect class="n-strong" x="360" y="20" width="340" height="36" rx="6" />
      <text class="t-sm t-mono t-b t-start" x="374" y="38">rapor</text>
      <text class="t-xs t-end" x="688" y="38">baslik, etiketler, zaman</text>

      <rect class="n" x="360" y="72" width="340" height="36" rx="6" />
      <text class="t-sm t-mono t-start" x="374" y="90">Rapor.prototype</text>
      <text class="t-xs t-muted t-end" x="688" y="90">kendi metodu yok</text>

      <rect class="n-accent" x="360" y="124" width="340" height="36" rx="6" />
      <text class="t-sm t-mono t-b t-on-accent t-start" x="374" y="142">ZamanliKarisim.prototype</text>
      <text class="t-xs t-mono t-on-accent t-end" x="688" y="142">damgala()</text>

      <rect class="n-accent" x="360" y="176" width="340" height="36" rx="6" />
      <text class="t-sm t-mono t-b t-on-accent t-start" x="374" y="194">EtiketliKarisim.prototype</text>
      <text class="t-xs t-mono t-on-accent t-end" x="688" y="194">etiketle()</text>

      <rect class="n" x="360" y="228" width="340" height="36" rx="6" />
      <text class="t-sm t-mono t-start" x="374" y="246">Belge.prototype</text>
      <text class="t-xs t-mono t-muted t-end" x="688" y="246">constructor(baslik)</text>

      <rect class="n-ghost" x="360" y="280" width="340" height="36" rx="6" />
      <text class="t-sm t-mono t-muted t-start" x="374" y="298">Object.prototype</text>
      <text class="t-xs t-muted t-end" x="688" y="298">zincirin sonu</text>

      <path class="l" d="M530 56 V70" marker-end="url(#c302b-ah)" />
      <path class="l" d="M530 108 V122" marker-end="url(#c302b-ah)" />
      <path class="l" d="M530 160 V174" marker-end="url(#c302b-ah)" />
      <path class="l" d="M530 212 V226" marker-end="url(#c302b-ah)" />
      <path class="l" d="M530 264 V278" marker-end="url(#c302b-ah)" />

      <rect class="n-info" x="20" y="124" width="290" height="36" rx="6" />
      <text class="t-xs t-mono t-b t-on-info t-start" x="32" y="142">Zamanli(...)</text>
      <text class="t-xs t-on-info t-end" x="298" y="142">bu katmanı üretir</text>
      <rect class="n-info" x="20" y="176" width="290" height="36" rx="6" />
      <text class="t-xs t-mono t-b t-on-info t-start" x="32" y="194">Etiketli(Belge)</text>
      <text class="t-xs t-on-info t-end" x="298" y="194">bu katmanı üretir</text>

      <path class="l l-thin l-dash" d="M310 142 H360" />
      <path class="l l-thin l-dash" d="M310 194 H360" />
    </svg>
  </DiagramFrame>
</template>
