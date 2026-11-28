<template>
  <DiagramFrame caption="Bir alanı çıkarmanın dört adımı. Aday değerler metinden bir düzenli ifadeyle ya da bir LLM ile bulunur. Sonra OCR'ın bilinen karışıklıkları (O ile 0, boşluklar) yalnızca rakam beklenen yerlerde düzeltilir. Ardından değer, alanın kendi kuralıyla doğrulanır: IBAN'da kontrol basamakları, tarihte takvim, tabloda toplam. Geçen değer metindeki konumuyla birlikte kaydedilir; geçemeyen değer tahmin edilmez, incelemeye gönderilir.">
    <svg viewBox="0 0 720 210" role="img" aria-labelledby="r03n-title r03n-desc">
      <title id="r03n-title">Alan çıkarma: aday, düzeltme, doğrulama, karar</title>
      <desc id="r03n-desc">Soldan sağa dört kutu: OCR metni, aday bul, OCR karışıklıklarını düzelt, kuralla doğrula. Doğrulama kutusundan iki ok çıkar: geçerse kanıtıyla kaydet kutusuna, geçmezse inceleme kuyruğu kutusuna.</desc>
      <defs>
        <marker id="r03n-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="70" width="110" height="60" rx="8" />
      <text class="t-sm t-b" x="65" y="92">OCR metni</text>
      <text class="t-xs t-muted" x="65" y="110">ya da sayfa</text>

      <path class="l" d="M120 100 H141" marker-end="url(#r03n-ah)" />
      <rect class="n-info" x="145" y="70" width="130" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="210" y="92">Aday bul</text>
      <text class="t-xs t-on-info" x="210" y="110">düzenli ifade, LLM</text>

      <path class="l" d="M275 100 H296" marker-end="url(#r03n-ah)" />
      <rect class="n-info" x="300" y="70" width="130" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="365" y="92">Düzelt</text>
      <text class="t-xs t-on-info" x="365" y="110">O→0, boşluklar</text>

      <path class="l" d="M430 100 H451" marker-end="url(#r03n-ah)" />
      <rect class="n-warn" x="455" y="70" width="110" height="60" rx="8" />
      <text class="t-sm t-b t-on-warn" x="510" y="92">Doğrula</text>
      <text class="t-xs t-on-warn" x="510" y="110">mod 97, toplam</text>

      <path class="l" d="M565 88 L596 48" marker-end="url(#r03n-ah)" />
      <path class="l" d="M565 112 L596 152" marker-end="url(#r03n-ah)" />
      <text class="t-xs t-tip t-start" x="584" y="74">geçti</text>
      <text class="t-xs t-danger t-start" x="584" y="132">geçmedi</text>

      <rect class="n-tip" x="600" y="20" width="110" height="56" rx="8" />
      <text class="t-sm t-b t-on-tip" x="655" y="40">Kaydet</text>
      <text class="t-xs t-on-tip" x="655" y="58">değer + konum</text>
      <rect class="n-danger" x="600" y="124" width="110" height="56" rx="8" />
      <text class="t-sm t-b t-on-danger" x="655" y="144">İnceleme</text>
      <text class="t-xs t-on-danger" x="655" y="162">tahmin etme</text>
    </svg>
  </DiagramFrame>
</template>
