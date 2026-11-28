<template>
  <DiagramFrame caption="Modelin görüntüde ne gördüğünü doğrulamanın yolu, önce okuduğunu yapılandırılmış biçimde yazdırmak, sonra bunu kodla denetlemektir. Satırların toplamı yazılan toplamı tutuyorsa cevap kabul edilir. Tutmuyorsa ya da model bir alanı okuyamadığını söylüyorsa, cevap kullanılmadan önce yeniden sorulur ya da bir insana gider.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="pef2-title pef2-desc">
      <title id="pef2-title">Görüntüden okunan veriyi kodla doğrulamak</title>
      <desc id="pef2-desc">Soldan sağa: görüntü ve prompt modele gider, model okuduğu satırları, toplamı ve okunamayan alanları JSON olarak yazar, kod denetimi satır toplamını yazılan toplamla karşılaştırır. Denetimden üç sonuç çıkar: kabul, tutarsız ve okunamayan alan var.</desc>
      <defs>
        <marker id="pef2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="30" width="150" height="70" rx="6" />
      <text class="t-sm t-b t-on-info" x="95" y="55">Görüntü + prompt</text>
      <text class="t-xs t-on-info" x="95" y="78">"önce okuduğunu yaz"</text>

      <rect class="n-strong" x="200" y="30" width="120" height="70" rx="6" />
      <text class="t-b" x="260" y="65">Model</text>

      <rect class="n" x="350" y="20" width="170" height="90" rx="6" />
      <text class="t-xs t-mono t-start" x="362" y="45">satirlar: [...]</text>
      <text class="t-xs t-mono t-start" x="362" y="65">toplam: "75.50"</text>
      <text class="t-xs t-mono t-start" x="362" y="85">okunamayan: []</text>

      <rect class="n-accent" x="550" y="30" width="150" height="70" rx="6" />
      <text class="t-sm t-b t-on-accent" x="625" y="55">Kod denetimi</text>
      <text class="t-xs t-on-accent" x="625" y="78">satır toplamı = toplam?</text>

      <path class="l" d="M170 65 H198" marker-end="url(#pef2-ah)" />
      <path class="l" d="M320 65 H348" marker-end="url(#pef2-ah)" />
      <path class="l" d="M520 65 H548" marker-end="url(#pef2-ah)" />

      <path class="l" d="M625 100 V130 H125 V156" marker-end="url(#pef2-ah)" />
      <path class="l" d="M360 130 V156" marker-end="url(#pef2-ah)" />
      <path class="l" d="M595 130 V156" marker-end="url(#pef2-ah)" />

      <rect class="n-tip" x="20" y="160" width="210" height="64" rx="6" />
      <text class="t-b t-on-tip" x="125" y="182">Kabul</text>
      <text class="t-xs t-on-tip" x="125" y="204">toplam tutuyor, eksik alan yok</text>

      <rect class="n-warn" x="255" y="160" width="210" height="64" rx="6" />
      <text class="t-b t-on-warn" x="360" y="182">Tutarsız</text>
      <text class="t-xs t-on-warn" x="360" y="204">yeniden sor ya da insana ver</text>

      <rect class="n-info" x="490" y="160" width="210" height="64" rx="6" />
      <text class="t-b t-on-info" x="595" y="182">Okunamayan alan var</text>
      <text class="t-xs t-on-info" x="595" y="204">uydurma yerine insana gönder</text>
    </svg>
  </DiagramFrame>
</template>
