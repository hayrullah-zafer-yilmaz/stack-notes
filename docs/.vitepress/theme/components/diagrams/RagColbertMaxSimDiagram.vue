<template>
  <DiagramFrame caption="MaxSim'in tablosu. Satırlar soru token'ları, sütunlar A belgesinin token'larıdır; her hücre iki token vektörünün nokta çarpımıdır. Her satırın en büyük değeri vurgulanmıştır ve puan bu en büyüklerin toplamıdır. Belgenin ücretle ilgili çok sayıda token'ı, devir eşleşmesini sulandırmaz. Değerler elle yazılmış vektörlerden hesaplandı.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r09e-title r09e-desc">
      <title id="r09e-title">MaxSim: her soru token'ı için en benzer belge token'ı</title>
      <desc id="r09e-desc">İki satırlı bir tablo. izin satırında en büyük değer izin sütununda 1,00. devri satırında ertesi 0,98, yıla 0,93 ve aktarılır 1,00; en büyüğü aktarılır. Sağdaki sütunda iki satırın en büyükleri 1,00 ve 1,00; MaxSim toplamı 2,00. Altta tek vektörlü karşılaştırma: A 0,72, B 0,77; MaxSim'de A 2,00, B 1,22.</desc>

      <text class="t-xs t-muted" x="60" y="44">soru / belge</text>
      <text class="t-xs t-b" x="146" y="44">izin</text>
      <text class="t-xs t-b" x="218" y="44">ücret</text>
      <text class="t-xs t-b" x="290" y="44">olarak</text>
      <text class="t-xs t-b" x="362" y="44">ertesi</text>
      <text class="t-xs t-b" x="434" y="44">yıla</text>
      <text class="t-xs t-b" x="506" y="44">aktarılır</text>
      <rect class="n-accent" x="110" y="60" width="72" height="40" />
      <text class="t-sm t-b t-on-accent" x="146" y="80">1,00</text>
      <rect class="n" x="182" y="60" width="72" height="40" />
      <text class="t-sm" x="218" y="80">0,05</text>
      <rect class="n" x="254" y="60" width="72" height="40" />
      <text class="t-sm" x="290" y="80">0,58</text>
      <rect class="n" x="326" y="60" width="72" height="40" />
      <text class="t-sm" x="362" y="80">0,19</text>
      <rect class="n" x="398" y="60" width="72" height="40" />
      <text class="t-sm" x="434" y="80">0,45</text>
      <rect class="n" x="470" y="60" width="72" height="40" />
      <text class="t-sm" x="506" y="80">0,10</text>
      <rect class="n" x="110" y="100" width="72" height="40" />
      <text class="t-sm" x="146" y="120">0,15</text>
      <rect class="n" x="182" y="100" width="72" height="40" />
      <text class="t-sm" x="218" y="120">0,00</text>
      <rect class="n" x="254" y="100" width="72" height="40" />
      <text class="t-sm" x="290" y="120">0,63</text>
      <rect class="n" x="326" y="100" width="72" height="40" />
      <text class="t-sm" x="362" y="120">0,98</text>
      <rect class="n" x="398" y="100" width="72" height="40" />
      <text class="t-sm" x="434" y="120">0,93</text>
      <rect class="n-accent" x="470" y="100" width="72" height="40" />
      <text class="t-sm t-b t-on-accent" x="506" y="120">1,00</text>
      <text class="t-sm t-b" x="60" y="80">izin</text>
      <text class="t-sm t-b" x="60" y="120">devri</text>

      <text class="t-sm t-muted" x="560" y="80">…</text>
      <text class="t-sm t-muted" x="560" y="120">…</text>

      <text class="t-xs t-b" x="640" y="44">en büyük</text>
      <rect class="n-tip" x="604" y="60" width="72" height="40" />
      <text class="t-sm t-b t-on-tip" x="640" y="80">1,00</text>
      <rect class="n-tip" x="604" y="100" width="72" height="40" />
      <text class="t-sm t-b t-on-tip" x="640" y="120">1,00</text>

      <text class="t-xs t-muted" x="640" y="156">toplam</text>
      <text class="t-lg" x="640" y="174">2,00</text>
      <text class="t-sm t-b t-start" x="110" y="170">MaxSim(soru, A) = 1,00 + 1,00 = 2,00</text>

      <text class="t-xs t-muted t-start" x="110" y="198">Gösterilmeyen 4 token hiçbir satırın en büyüğünü değiştirmez.</text>
      <text class="t-xs t-warn t-start" x="110" y="222">Tek vektör: A 0,72 &lt; B 0,77 (ücret sözcükleri ortalamayı çekti)</text>
      <text class="t-xs t-tip t-start" x="110" y="242">MaxSim: A 2,00 &gt; B 1,22 (B'de devir için iyi bir eş yok)</text>
    </svg>
  </DiagramFrame>
</template>
