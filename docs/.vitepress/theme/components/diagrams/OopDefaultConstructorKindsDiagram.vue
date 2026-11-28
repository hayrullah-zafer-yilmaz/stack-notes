<template>
  <DiagramFrame caption="Argümansız new üç durumda üç farklı şey yapar. Hiç yapıcısı olmayan bir sınıfa derleyici varsayılan yapıcıyı ekler. Yapıcı yazılmış bir sınıfa eklemez; parametresiz yapıcı gerekiyorsa onu siz yazarsınız. Bir struct ise her zaman new S() ile oluşturulabilir, ama sizin yazdığınız parametresiz yapıcıyı yalnızca new çalıştırır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c501a-title c501a-desc">
      <title id="c501a-title">Argümansız new ifadesinin üç durumu</title>
      <desc id="c501a-desc">Üç sütun. Birinci sütun, hiç yapıcısı olmayan sınıf: derleyici public Not() : base() yapıcısını ekler, soyut sınıfta bu yapıcı protected olur, önce alan başlatıcıları sonra base() çalışır. İkinci sütun, yapıcısı yazılmış sınıf: derleyici yapıcı eklemez, new Kitap() CS7036 verir, parametresiz yapıcı gerekiyorsa kendiniz yazarsınız. Üçüncü sütun, struct: new S() her zaman yazılabilir; yapıcı yoksa değer sıfırlanır; C# 10 ile public S() yazılabilir ama default(S) ve new S[n] onu çalıştırmaz; C# 11 ile atanmayan alanlar sıfırlanır.</desc>

      <text class="t-sm t-b t-muted" x="360" y="18">new Tur() yazıldığında ne olur?</text>

      <rect class="n-tip" x="10" y="36" width="220" height="244" rx="8" />
      <text class="t-sm t-b t-on-tip" x="120" y="58">class, hiç yapıcı yok</text>
      <text class="t-xs t-on-tip" x="120" y="80">Derleyici bir yapıcı ekler:</text>
      <rect class="n-plain" x="24" y="94" width="192" height="26" rx="4" />
      <text class="t-xs t-mono" x="120" y="107">public Not() : base() { }</text>
      <text class="t-xs t-on-tip" x="120" y="142">soyut sınıfta: protected</text>
      <text class="t-xs t-on-tip" x="120" y="170">önce alan başlatıcıları,</text>
      <text class="t-xs t-on-tip" x="120" y="188">sonra base() çalışır</text>
      <text class="t-xs t-b t-on-tip" x="120" y="256">varsayılan yapıcı</text>

      <rect class="n-warn" x="250" y="36" width="220" height="244" rx="8" />
      <text class="t-sm t-b t-on-warn" x="360" y="58">class, yapıcı yazılmış</text>
      <text class="t-xs t-on-warn" x="360" y="80">Derleyici yapıcı eklemez:</text>
      <rect class="n-plain" x="264" y="94" width="192" height="26" rx="4" />
      <text class="t-xs t-mono" x="360" y="107">new Kitap() → CS7036</text>
      <text class="t-xs t-on-warn" x="360" y="142">parametresiz oluşturma</text>
      <text class="t-xs t-on-warn" x="360" y="160">gerekiyorsa o yapıcıyı</text>
      <text class="t-xs t-on-warn" x="360" y="178">kendiniz yazarsınız</text>
      <text class="t-xs t-b t-on-warn" x="360" y="256">parametresiz yapıcı</text>

      <rect class="n-info" x="490" y="36" width="220" height="244" rx="8" />
      <text class="t-sm t-b t-on-info" x="600" y="58">struct</text>
      <text class="t-xs t-on-info" x="600" y="80">new S() her zaman yazılabilir:</text>
      <rect class="n-plain" x="504" y="94" width="192" height="26" rx="4" />
      <text class="t-xs t-mono" x="600" y="107">yapıcı yoksa: sıfırlanır</text>
      <text class="t-xs t-on-info" x="600" y="142">C# 10: public S() yazılabilir,</text>
      <text class="t-xs t-on-info" x="600" y="160">ama default(S) ve new S[n]</text>
      <text class="t-xs t-on-info" x="600" y="178">onu çalıştırmaz</text>
      <text class="t-xs t-on-info" x="600" y="206">C# 11: atanmayan alanlar</text>
      <text class="t-xs t-on-info" x="600" y="224">otomatik sıfırlanır</text>
      <text class="t-xs t-b t-on-info" x="600" y="256">sıfır değeri her zaman var</text>
    </svg>
  </DiagramFrame>
</template>
