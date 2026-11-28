<template>
  <DiagramFrame caption="Derinlemesine savunma. Altı katmanın her biri saldırıların bir kısmını durdurur, hiçbiri tek başına yetmez. Kırmızı oklar üç farklı saldırıyı temsil eder: biri prompt tasarımında, biri çıktı doğrulamasında takılır, üçüncüsü yetki katmanına kadar ilerler ama orada insan onayına takılır. Son katman olan izleme, durdurulan denemeleri de kaydeder.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="peh11-title peh11-desc">
      <title id="peh11-title">Prompt güvenliğinde altı savunma katmanı</title>
      <desc id="peh11-desc">Soldan sağa altı sütun: ayrım, prompt tasarımı, filtreler, doğrulama, yetki ve izleme. Altta üç kırmızı ok soldan başlar. Birinci ok ikinci katmanda, ikinci ok dördüncü katmanda, üçüncü ok beşinci katmanda durur.</desc>
      <defs>
        <marker id="peh11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="20" width="100" height="150" rx="6" />
      <text class="t-lg t-on-info" x="70" y="48">1</text>
      <text class="t-sm t-b t-on-info" x="70" y="78">Ayrım</text>
      <text class="t-xs t-on-info" x="70" y="104">güvenilmez veri</text>
      <text class="t-xs t-on-info" x="70" y="122">işaretli ve</text>
      <text class="t-xs t-on-info" x="70" y="140">ayrı tutulur</text>

      <rect class="n-info" x="136" y="20" width="100" height="150" rx="6" />
      <text class="t-lg t-on-info" x="186" y="48">2</text>
      <text class="t-sm t-b t-on-info" x="186" y="78">Prompt</text>
      <text class="t-xs t-on-info" x="186" y="104">net roller,</text>
      <text class="t-xs t-on-info" x="186" y="122">net sınırlar,</text>
      <text class="t-xs t-on-info" x="186" y="140">sır yok</text>

      <rect class="n-info" x="252" y="20" width="100" height="150" rx="6" />
      <text class="t-lg t-on-info" x="302" y="48">3</text>
      <text class="t-sm t-b t-on-info" x="302" y="78">Filtreler</text>
      <text class="t-xs t-on-info" x="302" y="104">girdi ve çıktı</text>
      <text class="t-xs t-on-info" x="302" y="122">sınıflandırıcı,</text>
      <text class="t-xs t-on-info" x="302" y="140">temizleme</text>

      <rect class="n-info" x="368" y="20" width="100" height="150" rx="6" />
      <text class="t-lg t-on-info" x="418" y="48">4</text>
      <text class="t-sm t-b t-on-info" x="418" y="78">Doğrulama</text>
      <text class="t-xs t-on-info" x="418" y="104">şema, izinli</text>
      <text class="t-xs t-on-info" x="418" y="122">eylem listesi,</text>
      <text class="t-xs t-on-info" x="418" y="140">adres süzgeci</text>

      <rect class="n-tip" x="484" y="20" width="100" height="150" rx="6" />
      <text class="t-lg t-on-tip" x="534" y="48">5</text>
      <text class="t-sm t-b t-on-tip" x="534" y="78">Yetki</text>
      <text class="t-xs t-on-tip" x="534" y="104">en az yetki,</text>
      <text class="t-xs t-on-tip" x="534" y="122">araç kapısı,</text>
      <text class="t-xs t-on-tip" x="534" y="140">insan onayı</text>

      <rect class="n-strong" x="600" y="20" width="100" height="150" rx="6" />
      <text class="t-lg" x="650" y="48">6</text>
      <text class="t-sm t-b" x="650" y="78">İzleme</text>
      <text class="t-xs" x="650" y="104">günlük, uyarı,</text>
      <text class="t-xs" x="650" y="122">hız sınırı,</text>
      <text class="t-xs" x="650" y="140">kırmızı takım</text>

      <path class="l-danger" d="M20 200 H132" marker-end="url(#peh11-ah)" />
      <path class="l-danger" d="M136 190 V210" />
      <path class="l-danger" d="M20 230 H364" marker-end="url(#peh11-ah)" />
      <path class="l-danger" d="M368 220 V240" />
      <path class="l-danger" d="M20 260 H480" marker-end="url(#peh11-ah)" />
      <path class="l-danger" d="M484 250 V270" />
      <text class="t-xs t-muted t-start" x="146" y="200">talimat hiyerarşisi durdurdu</text>
      <text class="t-xs t-muted t-start" x="378" y="230">beklenmeyen eylem</text>
      <text class="t-xs t-muted t-start" x="494" y="260">onay verilmedi</text>
    </svg>
  </DiagramFrame>
</template>
