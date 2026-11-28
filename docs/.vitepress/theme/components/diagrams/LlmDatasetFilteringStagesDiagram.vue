<template>
  <DiagramFrame caption="Web verisinin geçtiği filtrelerin şematik bir sırası. Her satırdaki örnek kural, adı geçen veri kümesinin raporundan alınmıştır. Kutuların daralması, her adımda verinin bir kısmının atıldığını anlatır; genişlikler gerçek oranları göstermez. Gerçek hatlarda tekilleştirme de bu adımların arasına girer.">
    <svg viewBox="0 0 720 410" role="img" aria-labelledby="lmn3-title lmn3-desc">
      <title id="lmn3-title">Veri kümesi filtreleme adımları</title>
      <desc id="lmn3-desc">Yukarıdan aşağı daralan altı kutu: URL filtresi, dil tespiti, kural tabanlı kalite, tekrar kuralları, model tabanlı kalite ve kişisel veri. Her kutuda örnek bir kural yazar. En altta eğitime giren metin kutusu vardır.</desc>

      <rect class="n" x="20" y="20" width="680" height="46" rx="6" />
      <text class="t-sm t-b" x="360" y="35">1. URL filtresi</text>
      <text class="t-xs t-muted" x="360" y="52">engel listesindeki alan adlarından gelen sayfalar atılır</text>

      <rect class="n" x="45" y="74" width="630" height="46" rx="6" />
      <text class="t-sm t-b" x="360" y="89">2. Dil tespiti</text>
      <text class="t-xs t-muted" x="360" y="106">fastText dil puanı 0,65'in altındaysa atılır (FineWeb)</text>

      <rect class="n-info" x="70" y="128" width="580" height="46" rx="6" />
      <text class="t-sm t-b t-on-info" x="360" y="143">3. Kural tabanlı kalite</text>
      <text class="t-xs t-on-info" x="360" y="160">50 ile 100.000 kelime, ortalama kelime 3–10 harf (Gopher)</text>

      <rect class="n-info" x="95" y="182" width="530" height="46" rx="6" />
      <text class="t-sm t-b t-on-info" x="360" y="197">4. Tekrar kuralları</text>
      <text class="t-xs t-on-info" x="360" y="214">satırların %30'undan fazlası tekrarsa atılır (Gopher)</text>

      <rect class="n-accent" x="120" y="236" width="480" height="46" rx="6" />
      <text class="t-sm t-b t-on-accent" x="360" y="251">5. Model tabanlı kalite</text>
      <text class="t-xs t-on-accent" x="360" y="268">eğitsel puanı 3'ün altındaysa atılır (FineWeb-Edu)</text>

      <rect class="n-warn" x="145" y="290" width="430" height="46" rx="6" />
      <text class="t-sm t-b t-on-warn" x="360" y="305">6. Kişisel veri</text>
      <text class="t-xs t-on-warn" x="360" y="322">e-posta ve IP adresleri maskelenir (FineWeb)</text>

      <rect class="n-tip" x="170" y="344" width="380" height="46" rx="6" />
      <text class="t-b t-on-tip" x="360" y="367">Eğitime giren metin</text>
    </svg>
  </DiagramFrame>
</template>
