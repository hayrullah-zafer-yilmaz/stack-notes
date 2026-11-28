<template>
  <DiagramFrame caption="Veri alımı grubundaki sayfaların önerilen sırası. Mavi adımlar bilgiyi korur, sarı adımlar metin atar (orijinali saklayın), mor adım pahalıdır ve kopyalar atıldıktan sonra çalışır. Son satırdaki adımlar sonraki grupların konusudur. Her kaynak bütün adımlara ihtiyaç duymaz; atlanan adımlar sırayı değiştirmez.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="r04c-title r04c-desc">
      <title id="r04c-title">Belge ön işleme adımlarının haritası</title>
      <desc id="r04c-desc">Yılan biçiminde üç sıra. Birinci sıra soldan sağa: yükleme 17.22, ayrıştırma 17.23, bilgi çıkarma 17.24, normalleştirme 17.25, kurallarla üst veri 17.29. İkinci sıra sağdan sola: temizleme 17.26, kişisel veri maskeleme, sürümleme 17.32, tekilleştirme 17.31, sınıflandırma ve LLM ile üst veri 17.30. Üçüncü sıra: parçalama 17.33, gömme 17.14, indeksleme 17.44. Sağ altta renklerin açıklaması.</desc>
      <defs>
        <marker id="r04c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="40" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="80" y="60">Yükleme</text>
      <text class="t-xs t-on-info" x="80" y="80">17.22 · ham bayt</text>
      <path class="l" d="M140 68 H156" marker-end="url(#r04c-ah)" />
      <rect class="n-info" x="160" y="40" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="220" y="60">Ayrıştırma</text>
      <text class="t-xs t-on-info" x="220" y="80">17.23 · yapı</text>
      <path class="l" d="M280 68 H296" marker-end="url(#r04c-ah)" />
      <rect class="n-info" x="300" y="40" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="360" y="60">Bilgi çıkarma</text>
      <text class="t-xs t-on-info" x="360" y="80">17.24 · gerekirse</text>
      <path class="l" d="M420 68 H436" marker-end="url(#r04c-ah)" />
      <rect class="n-info" x="440" y="40" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="500" y="60">Normalleştirme</text>
      <text class="t-xs t-on-info" x="500" y="80">17.25 · biçim</text>
      <path class="l" d="M560 68 H576" marker-end="url(#r04c-ah)" />
      <rect class="n-info" x="580" y="40" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="640" y="60">Üst veri</text>
      <text class="t-xs t-on-info" x="640" y="80">17.29 · kurallarla</text>

      <path class="l" d="M640 96 V146" marker-end="url(#r04c-ah)" />

      <rect class="n-warn" x="580" y="150" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="640" y="170">Temizleme</text>
      <text class="t-xs t-on-warn" x="640" y="190">17.26 · kayıplı</text>
      <path class="l" d="M580 178 H564" marker-end="url(#r04c-ah)" />
      <rect class="n-warn" x="440" y="150" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="500" y="170">Maskeleme</text>
      <text class="t-xs t-on-warn" x="500" y="190">kişisel veri</text>
      <path class="l" d="M440 178 H424" marker-end="url(#r04c-ah)" />
      <rect class="n-info" x="300" y="150" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="360" y="170">Sürümleme</text>
      <text class="t-xs t-on-info" x="360" y="190">17.32 · yeni sürüm?</text>
      <path class="l" d="M300 178 H284" marker-end="url(#r04c-ah)" />
      <rect class="n-warn" x="160" y="150" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="220" y="170">Tekilleştirme</text>
      <text class="t-xs t-on-warn" x="220" y="190">17.31 · kopya mı?</text>
      <path class="l" d="M160 178 H144" marker-end="url(#r04c-ah)" />
      <rect class="n-accent" x="20" y="150" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-accent" x="80" y="170">Sınıflandırma</text>
      <text class="t-xs t-on-accent" x="80" y="190">17.30 · pahalı adım</text>

      <path class="l" d="M80 206 V256" marker-end="url(#r04c-ah)" />

      <rect class="n-ghost" x="20" y="260" width="120" height="56" rx="8" />
      <text class="t-sm t-b" x="80" y="280">Parçalama</text>
      <text class="t-xs t-muted" x="80" y="300">17.33</text>
      <path class="l" d="M140 288 H156" marker-end="url(#r04c-ah)" />
      <rect class="n-ghost" x="160" y="260" width="120" height="56" rx="8" />
      <text class="t-sm t-b" x="220" y="280">Gömme</text>
      <text class="t-xs t-muted" x="220" y="300">17.14</text>
      <path class="l" d="M280 288 H296" marker-end="url(#r04c-ah)" />
      <rect class="n-ghost" x="300" y="260" width="120" height="56" rx="8" />
      <text class="t-sm t-b" x="360" y="280">İndeksleme</text>
      <text class="t-xs t-muted" x="360" y="300">17.44</text>

      <rect class="n-info" x="450" y="246" width="12" height="12" rx="2" />
      <text class="t-xs t-muted t-start" x="470" y="252">bilgiyi ve yapıyı korur</text>
      <rect class="n-warn" x="450" y="266" width="12" height="12" rx="2" />
      <text class="t-xs t-muted t-start" x="470" y="272">metin atar: orijinali saklayın</text>
      <rect class="n-accent" x="450" y="286" width="12" height="12" rx="2" />
      <text class="t-xs t-muted t-start" x="470" y="292">pahalı: kopyalardan sonra</text>
      <rect class="n-ghost" x="450" y="306" width="12" height="12" rx="2" />
      <text class="t-xs t-muted t-start" x="470" y="312">sonraki gruplar</text>
    </svg>
  </DiagramFrame>
</template>
