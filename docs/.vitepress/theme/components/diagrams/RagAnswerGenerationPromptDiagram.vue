<template>
  <DiagramFrame caption="Bağlama dayalı bir cevap prompt'unun parçaları. Rol, kurallar ve cevap biçimi her istekte aynıdır ve sistem mesajında durur. Kaynaklar, soru ve kısa bir kural hatırlatması kullanıcı mesajında, bu sırayla gelir. Model bu prompt'tan üç çıktıdan birini üretmelidir: kaynaklara dayalı tam cevap, eksiğini söyleyen kısmi cevap ya da sabit bir 'bilgi yok' cümlesi.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="r03a-title r03a-desc">
      <title id="r03a-title">Cevap prompt'unun yapısı ve üç olası çıktı</title>
      <desc id="r03a-desc">Solda üst üste altı kutu. Sistem mesajı başlığı altında rol ve kapsam, kurallar ve cevap biçimi; kullanıcı mesajı başlığı altında kaynaklar, soru ve kural hatırlatması. Kutulardan bir ok ortadaki LLM kutusuna gider. LLM'den sağdaki üç kutuya ok çıkar: cevaplandı, kısmi cevap ve bilgi yok.</desc>
      <defs>
        <marker id="r03a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-accent" x="180" y="18">Sistem mesajı (her istekte aynı)</text>
      <rect class="n-accent" x="20" y="30" width="320" height="34" rx="6" />
      <text class="t-sm t-on-accent" x="180" y="47">Rol ve kapsam</text>
      <rect class="n-accent" x="20" y="70" width="320" height="50" rx="6" />
      <text class="t-sm t-b t-on-accent" x="180" y="86">Kurallar</text>
      <text class="t-xs t-on-accent" x="180" y="105">yalnızca kaynak · yetmiyorsa sabit cümle · çelişki</text>
      <rect class="n-accent" x="20" y="126" width="320" height="34" rx="6" />
      <text class="t-sm t-on-accent" x="180" y="143">Cevap biçimi ve uzunluk</text>

      <text class="t-xs t-b t-info" x="180" y="182">Kullanıcı mesajı (her istekte değişir)</text>
      <rect class="n-info" x="20" y="194" width="320" height="50" rx="6" />
      <text class="t-sm t-b t-on-info" x="180" y="210">Kaynaklar</text>
      <text class="t-xs t-mono t-on-info" x="180" y="229">&lt;kaynak id tarih&gt; … &lt;/kaynak&gt;</text>
      <rect class="n-info" x="20" y="250" width="320" height="34" rx="6" />
      <text class="t-sm t-on-info" x="180" y="267">Soru</text>
      <rect class="n-info" x="20" y="290" width="320" height="34" rx="6" />
      <text class="t-sm t-on-info" x="180" y="307">Kısa kural hatırlatması</text>

      <path class="l" d="M340 177 H396" marker-end="url(#r03a-ah)" />
      <rect class="n-strong" x="400" y="147" width="110" height="60" rx="8" />
      <text class="t-lg" x="455" y="177">LLM</text>

      <path class="l" d="M510 167 L566 92" marker-end="url(#r03a-ah)" />
      <path class="l" d="M510 177 H566" marker-end="url(#r03a-ah)" />
      <path class="l" d="M510 187 L566 262" marker-end="url(#r03a-ah)" />

      <rect class="n-tip" x="570" y="70" width="130" height="44" rx="6" />
      <text class="t-sm t-b t-on-tip" x="635" y="85">Cevaplandı</text>
      <text class="t-xs t-on-tip" x="635" y="101">kaynaklara dayalı</text>
      <rect class="n-warn" x="570" y="155" width="130" height="44" rx="6" />
      <text class="t-sm t-b t-on-warn" x="635" y="170">Kısmi cevap</text>
      <text class="t-xs t-on-warn" x="635" y="186">eksiği söylenir</text>
      <rect class="n-plain" x="570" y="240" width="130" height="44" rx="6" />
      <text class="t-sm t-b" x="635" y="255">Bilgi yok</text>
      <text class="t-xs t-muted" x="635" y="271">sabit cümle</text>
    </svg>
  </DiagramFrame>
</template>
