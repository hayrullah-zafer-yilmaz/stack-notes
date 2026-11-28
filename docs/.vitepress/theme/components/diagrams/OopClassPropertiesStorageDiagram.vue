<template>
  <DiagramFrame caption="Belge sınıfındaki üç özellik, değerini üç farklı yoldan bulur. Saklanan özellik değeri destek alanında tutar ve okunduğunda onu verir. Hesaplanan özelliğin alanı yoktur; üç okumada Say metodu üç kez çalıştı ve metin değişince sonuç da hemen değişti. Tembel özellik ilk okumada hesaplar ve sonucu saklar; üç okumada OzetCikar yalnızca bir kez çalıştı, ama metin değişince eski özeti vermeye devam etti.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c304b-title c304b-desc">
      <title id="c304b-title">Saklanan, hesaplanan ve tembel özellik</title>
      <desc id="c304b-desc">Yan yana üç sütun. Saklanan özellik sütununda değer destek alanındadır ve okuma hesap gerektirmez. Hesaplanan özellik sütununda alan yoktur, her okumada hesap yapılır, üç okuma üç hesap eder ve sonuç her zaman günceldir. Tembel özellik sütununda alan boş başlar, ilk okumada hesaplanıp saklanır, üç okuma bir hesap eder ve girdi değişince sonuç bayatlar.</desc>

      <rect class="n-strong" x="20" y="20" width="220" height="262" rx="8" />
      <text class="t-sm t-b" x="130" y="42">saklanan</text>
      <rect class="n-plain" x="34" y="58" width="192" height="30" rx="4" />
      <text class="t-xs t-mono" x="130" y="73">Metin { get; set; }</text>
      <rect class="n-accent" x="34" y="104" width="192" height="44" rx="6" />
      <text class="t-xs t-on-accent" x="130" y="118">destek alanı</text>
      <text class="t-xs t-mono t-on-accent" x="130" y="136">"Sınıf bir kalıptır..."</text>
      <text class="t-xs" x="130" y="172">okuma: alandaki değeri verir</text>
      <text class="t-xs" x="130" y="196">hesap yok</text>
      <rect class="n-tip" x="34" y="222" width="192" height="44" rx="6" />
      <text class="t-xs t-on-tip" x="130" y="236">yer: her nesnede bir alan</text>
      <text class="t-xs t-on-tip" x="130" y="254">süre: anında</text>

      <rect class="n-strong" x="250" y="20" width="220" height="262" rx="8" />
      <text class="t-sm t-b" x="360" y="42">hesaplanan</text>
      <rect class="n-plain" x="264" y="58" width="192" height="30" rx="4" />
      <text class="t-xs t-mono" x="360" y="73">KelimeSayisi =&gt; Say();</text>
      <rect class="n-ghost" x="264" y="104" width="192" height="44" rx="6" />
      <text class="t-xs t-muted" x="360" y="126">alan yok</text>
      <text class="t-xs" x="360" y="172">her okumada Say() çalışır</text>
      <text class="t-xs" x="360" y="196">3 okuma, 3 hesap</text>
      <rect class="n-tip" x="264" y="222" width="192" height="44" rx="6" />
      <text class="t-xs t-on-tip" x="360" y="236">metin değişince</text>
      <text class="t-xs t-on-tip" x="360" y="254">sonuç hemen günceldir</text>

      <rect class="n-strong" x="480" y="20" width="220" height="262" rx="8" />
      <text class="t-sm t-b" x="590" y="42">tembel</text>
      <rect class="n-plain" x="494" y="58" width="192" height="30" rx="4" />
      <text class="t-xs t-mono" x="590" y="73">field ??= OzetCikar()</text>
      <rect class="n-info" x="494" y="104" width="192" height="44" rx="6" />
      <text class="t-xs t-on-info" x="590" y="118">alan null başlar,</text>
      <text class="t-xs t-on-info" x="590" y="136">ilk okumada dolar</text>
      <text class="t-xs" x="590" y="172">sonraki okumalar saklananı verir</text>
      <text class="t-xs" x="590" y="196">3 okuma, 1 hesap</text>
      <rect class="n-warn" x="494" y="222" width="192" height="44" rx="6" />
      <text class="t-xs t-on-warn" x="590" y="236">metin değişince</text>
      <text class="t-xs t-on-warn" x="590" y="254">eski özet kalır: bayat</text>
    </svg>
  </DiagramFrame>
</template>
