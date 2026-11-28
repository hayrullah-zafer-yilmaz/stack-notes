<template>
  <DiagramFrame caption="Ön doldurmada asistan turu boş bırakılmaz; cevabın ilk karakterlerini siz yazarsınız ve model oradan devam eder. Böylece giriş cümlesi ve biçim seçimi modelin elinden alınır. Her API bunu desteklemez: Anthropic belgelerine göre (2026) Claude 4.6 modellerinden başlayarak son asistan turunda ön doldurma 400 hatası verir.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="pea14-title pea14-desc">
      <title id="pea14-title">Boş asistan turu ile ön doldurulmuş asistan turu</title>
      <desc id="pea14-desc">Üst satırda prompt boş bir asistan başlığıyla bitiyor ve modelin temsili cevabı bir giriş cümlesiyle başlıyor. Alt satırda prompt, asistan başlığından sonra süslü parantez ve duygu anahtarıyla bitiyor ve model yalnızca Olumsuz sözcüğünü ve kapanışı yazıyor.</desc>
      <defs>
        <marker id="pea14-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="22">Boş asistan turu</text>
      <rect class="n" x="20" y="34" width="330" height="70" rx="6" />
      <text class="t-xs t-mono t-start" x="34" y="56">...gecikti.&lt;|im_end|&gt;</text>
      <text class="t-xs t-mono t-start" x="34" y="80">&lt;|im_start|&gt;assistant</text>
      <rect class="n-warn" x="390" y="34" width="310" height="70" rx="6" />
      <text class="t-xs t-muted" x="545" y="52">temsili cevap</text>
      <text class="t-xs t-mono t-on-warn" x="545" y="78">Tabii! İşte cevap: {"duygu": ...</text>
      <path class="l" d="M350 69 H386" marker-end="url(#pea14-ah)" />

      <text class="t-sm t-b t-start" x="20" y="136">Ön doldurulmuş asistan turu</text>
      <rect class="n" x="20" y="148" width="330" height="90" rx="6" />
      <text class="t-xs t-mono t-start" x="34" y="168">...gecikti.&lt;|im_end|&gt;</text>
      <text class="t-xs t-mono t-start" x="34" y="190">&lt;|im_start|&gt;assistant</text>
      <rect class="n-accent" x="28" y="202" width="110" height="24" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="83" y="214">{"duygu": "</text>
      <rect class="n-tip" x="390" y="148" width="310" height="90" rx="6" />
      <text class="t-xs t-muted" x="545" y="170">model yalnızca devamı yazar</text>
      <text class="t-lg t-mono t-on-tip" x="545" y="204">Olumsuz"}</text>
      <path class="l" d="M350 193 H386" marker-end="url(#pea14-ah)" />

      <text class="t-xs t-muted t-start" x="20" y="264">Vurgulu parça: geliştiricinin yazdığı ön doldurma. Asistan turu kapatılmadan gönderilir.</text>
    </svg>
  </DiagramFrame>
</template>
