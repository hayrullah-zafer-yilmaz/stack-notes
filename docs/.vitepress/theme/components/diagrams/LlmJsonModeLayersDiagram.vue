<template>
  <DiagramFrame caption="Dört iç içe küme. JSON modu, çıktıyı “geçerli JSON” kümesine sokar ama şemanın içine sokmaz. Şemaya bağlı yapılandırılmış çıktı bir halka daha içeri girer. En içteki “doğru içerik” halkasını hiçbir mod garanti etmez: yaşın 31 mi 13 mü olduğunu yalnızca sizin kontrolleriniz yakalayabilir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="lmi5-title lmi5-desc">
      <title id="lmi5-title">Metin, geçerli JSON, şemaya uygun JSON ve doğru içerik</title>
      <desc id="lmi5-desc">En dışta modelin üretebileceği her metin vardır, örneği "Tabii! İşte JSON:" diye başlayan bir cümledir. İçinde geçerli JSON kümesi vardır, JSON modu bunu garanti eder ve örneği isim alanlı bir nesnedir. Onun içinde şemaya uygun JSON vardır, yapılandırılmış çıktı bunu garanti eder ve örneği yaşı 13 olan bir nesnedir. En içte doğru içerik vardır; hiçbir mod bunu garanti etmez ve örneği yaşı 31 olan nesnedir.</desc>

      <rect class="n" x="10" y="10" width="700" height="270" rx="10" />
      <text class="t-b t-start" x="26" y="32">Modelin üretebileceği her metin</text>
      <text class="t-xs t-mono t-muted t-end" x="694" y="32">Tabii! İşte JSON: {"ad": ...</text>

      <rect class="n-info" x="30" y="50" width="660" height="220" rx="8" />
      <text class="t-b t-on-info t-start" x="46" y="72">Geçerli JSON</text>
      <text class="t-xs t-on-info t-start" x="46" y="90">JSON modu bunu garanti eder</text>
      <text class="t-xs t-mono t-on-info t-end" x="674" y="72">{"isim": "Ayşe"}</text>

      <rect class="n-accent" x="50" y="106" width="620" height="154" rx="8" />
      <text class="t-b t-on-accent t-start" x="66" y="128">Şemaya uygun JSON</text>
      <text class="t-xs t-on-accent t-start" x="66" y="146">yapılandırılmış çıktı (katı şema) bunu garanti eder</text>
      <text class="t-xs t-mono t-on-accent t-end" x="654" y="128">{"ad": "Ayşe", "yas": 13}</text>

      <rect class="n-tip" x="70" y="164" width="580" height="84" rx="8" />
      <text class="t-b t-on-tip t-start" x="86" y="186">Doğru içerik</text>
      <text class="t-xs t-on-tip t-start" x="86" y="204">hiçbir mod garanti etmez:</text>
      <text class="t-xs t-on-tip t-start" x="86" y="222">kaynakla karşılaştırma, iş kuralları, insan kontrolü</text>
      <text class="t-xs t-mono t-on-tip t-end" x="634" y="186">{"ad": "Ayşe", "yas": 31}</text>
    </svg>
  </DiagramFrame>
</template>
