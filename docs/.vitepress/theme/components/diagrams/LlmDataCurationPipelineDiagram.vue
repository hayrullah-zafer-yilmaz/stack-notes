<template>
  <DiagramFrame caption="Bir ön eğitim verisinin hazırlanması, ham web sayfalarından eğitime hazır token dizisine kadar uzanan bir hattır. Adımların sırası ve ayrıntısı veri kümesinden veri kümesine değişir; her adımda verinin bir kısmı atılır.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="lmn1-title lmn1-desc">
      <title id="lmn1-title">Veri küratörlüğü hattı</title>
      <desc id="lmn1-desc">Üst sırada soldan sağa toplama, metin çıkarma, dil tespiti ve kalite filtresi kutuları vardır. Kalite filtresinden aşağı inen ok alt sıraya geçer; alt sırada sağdan sola tekilleştirme, güvenlik, test ayıklama ve karıştırma kutuları sıralanır. Karıştırmadan aşağı inen ok, en alttaki tokenizasyon kutusuna ulaşır.</desc>
      <defs>
        <marker id="lmn1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="30" width="155" height="64" rx="6" />
      <text class="t-b" x="97" y="52">1. Toplama</text>
      <text class="t-xs t-muted" x="97" y="74">web, kod, kitap</text>

      <rect class="n" x="195" y="30" width="155" height="64" rx="6" />
      <text class="t-b" x="272" y="52">2. Metin çıkarma</text>
      <text class="t-xs t-muted" x="272" y="74">HTML'den düz metin</text>

      <rect class="n" x="370" y="30" width="155" height="64" rx="6" />
      <text class="t-b" x="447" y="52">3. Dil tespiti</text>
      <text class="t-xs t-muted" x="447" y="74">dil puanı ve eşik</text>

      <rect class="n-info" x="545" y="30" width="155" height="64" rx="6" />
      <text class="t-b t-on-info" x="622" y="52">4. Kalite filtresi</text>
      <text class="t-xs t-on-info" x="622" y="74">kurallar, model</text>

      <path class="l" d="M175 62 H191" marker-end="url(#lmn1-ah)" />
      <path class="l" d="M350 62 H366" marker-end="url(#lmn1-ah)" />
      <path class="l" d="M525 62 H541" marker-end="url(#lmn1-ah)" />
      <path class="l" d="M622 94 V136" marker-end="url(#lmn1-ah)" />

      <rect class="n-info" x="545" y="140" width="155" height="64" rx="6" />
      <text class="t-b t-on-info" x="622" y="162">5. Tekilleştirme</text>
      <text class="t-xs t-on-info" x="622" y="184">hash, MinHash</text>

      <rect class="n-warn" x="370" y="140" width="155" height="64" rx="6" />
      <text class="t-b t-on-warn" x="447" y="162">6. Güvenlik</text>
      <text class="t-xs t-on-warn" x="447" y="184">kişisel veri, zarar</text>

      <rect class="n-warn" x="195" y="140" width="155" height="64" rx="6" />
      <text class="t-b t-on-warn" x="272" y="162">7. Test ayıklama</text>
      <text class="t-xs t-on-warn" x="272" y="184">kıyaslama örtüşmesi</text>

      <rect class="n" x="20" y="140" width="155" height="64" rx="6" />
      <text class="t-b" x="97" y="162">8. Karıştırma</text>
      <text class="t-xs t-muted" x="97" y="184">kaynak ağırlıkları</text>

      <path class="l" d="M545 172 H529" marker-end="url(#lmn1-ah)" />
      <path class="l" d="M370 172 H354" marker-end="url(#lmn1-ah)" />
      <path class="l" d="M195 172 H179" marker-end="url(#lmn1-ah)" />
      <path class="l" d="M97 204 V246" marker-end="url(#lmn1-ah)" />

      <rect class="n-tip" x="20" y="250" width="680" height="60" rx="6" />
      <text class="t-b t-on-tip" x="360" y="270">9. Tokenizasyon</text>
      <text class="t-xs t-on-tip" x="360" y="291">metin, token kimliklerine çevrilir ve eğitime hazır diziler olarak kaydedilir</text>
    </svg>
  </DiagramFrame>
</template>
