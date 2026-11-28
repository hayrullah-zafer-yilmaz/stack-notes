<template>
  <DiagramFrame caption="Türetilmeye açık Sepet sınıfının üyelerini kimin görebildiği. Public üyeleri herkes kullanır. Protected virtual UrunEklendi kancasını yalnızca Sepet ve ondan türeyen SayacliSepet görür; SayacliSepet onu ezebilir. Private _urunler alanı yalnızca Sepet'in içinden görünür. Ekle sanal olmadığı için kuralı taban sınıfta kalır; alt sınıf onu ezemez.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="c313b-title c313b-desc">
      <title id="c313b-title">Taban sınıf üyelerinin kime açık olduğu</title>
      <desc id="c313b-desc">Solda Sepet sınıfının dört üyesi alt alta: public int Adet, public void Ekle, protected virtual void UrunEklendi ve private List _urunler. Sağda üç sütun: Sepet'in içi, SayacliSepet ve dışarıdaki kod. Adet ve Ekle üç sütunda da görünür; Ekle SayacliSepet'te ezilemez. UrunEklendi Sepet'te ve SayacliSepet'te görünür, SayacliSepet onu ezebilir; dışarıdaki kod için CS0122. _urunler yalnızca Sepet'in içinde görünür; diğer iki sütunda CS0122.</desc>

      <text class="t-xs t-b t-start" x="20" y="36">Sepet'in üyeleri</text>
      <text class="t-xs t-b" x="426" y="36">Sepet'in içi</text>
      <text class="t-xs t-b" x="540" y="36">SayacliSepet</text>
      <text class="t-xs t-b" x="652" y="36">dışarıdaki kod</text>
      <path class="l l-thin" d="M20 48 H708" />

      <rect class="n-info" x="20" y="60" width="344" height="34" rx="6" />
      <text class="t-xs t-mono t-on-info t-start" x="32" y="77">public int Adet</text>
      <text class="t-xs t-tip" x="426" y="77">✓</text>
      <text class="t-xs t-tip" x="540" y="77">✓</text>
      <text class="t-xs t-tip" x="652" y="77">✓</text>

      <rect class="n-info" x="20" y="104" width="344" height="34" rx="6" />
      <text class="t-xs t-mono t-on-info t-start" x="32" y="121">public void Ekle(string urun)</text>
      <text class="t-xs t-tip" x="426" y="121">✓</text>
      <text class="t-xs t-tip" x="540" y="121">✓ (ezemez)</text>
      <text class="t-xs t-tip" x="652" y="121">✓</text>

      <rect class="n-warn" x="20" y="148" width="344" height="34" rx="6" />
      <text class="t-xs t-mono t-on-warn t-start" x="32" y="165">protected virtual void UrunEklendi(...)</text>
      <text class="t-xs t-tip" x="426" y="165">✓</text>
      <text class="t-xs t-tip t-b" x="540" y="165">✓ ezebilir</text>
      <text class="t-xs t-danger" x="652" y="165">✗ CS0122</text>

      <rect class="n-plain" x="20" y="192" width="344" height="34" rx="6" />
      <text class="t-xs t-mono t-start" x="32" y="209">private List&lt;string&gt; _urunler</text>
      <text class="t-xs t-tip" x="426" y="209">✓</text>
      <text class="t-xs t-danger" x="540" y="209">✗ CS0122</text>
      <text class="t-xs t-danger" x="652" y="209">✗ CS0122</text>

      <path class="l l-thin l-dash" d="M383 56 V230" />
      <path class="l l-thin l-dash" d="M483 56 V230" />
      <path class="l l-thin l-dash" d="M597 56 V230" />

      <text class="t-xs t-muted" x="364" y="258">Kural sanal olmayan Ekle'de kalır; alt sınıf yalnızca UrunEklendi kancasından araya girer.</text>
    </svg>
  </DiagramFrame>
</template>
