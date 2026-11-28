<template>
  <DiagramFrame caption="Solda varsayımsal bir dünya: Hesap(no, bakiye) yapıcısı VadeliHesap'a devralınsaydı yalnızca taban parçayı doldururdu, VadeGun 0'da kalırdı ve vadenin pozitif olması kuralı hiç çalışmazdı. Sağda C#'ın gerçek kuralı: VadeliHesap kendi yapıcısını yazar, taban parçayı base(no) ile kurdurur ve kendi kuralını kendisi denetler.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c508a-title c508a-desc">
      <title id="c508a-title">Devralınmış bir yapıcı türetilmiş parçayı boş bırakırdı</title>
      <desc id="c508a-desc">İki sütun var. Solda new VadeliHesap("TR-1", 100m) çağrısı yalnızca Hesap(no, bakiye) yapıcısını çalıştırıyor; nesnenin Hesap parçası dolu, VadeliHesap parçasında VadeGun 0 ve kural çalışmamış. Sağda new VadeliHesap("TR-1", 30) çağrısı VadeliHesap(no, vadeGun) : base(no) yapıcısını çalıştırıyor; iki parça da dolu ve vade denetlenmiş.</desc>
      <defs>
        <marker id="c508a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-danger" x="185" y="18">Varsayım: yapıcı devralınsaydı</text>
      <text class="t-sm t-b t-tip" x="535" y="18">C#: kendi yapıcısı ve base(no)</text>

      <rect class="n-plain" x="40" y="34" width="290" height="28" rx="6" />
      <text class="t-xs t-mono" x="185" y="48">new VadeliHesap("TR-1", 100m)</text>
      <path class="l" d="M185 62 L185 84" marker-end="url(#c508a-ah)" />
      <rect class="n-warn" x="40" y="86" width="290" height="28" rx="6" />
      <text class="t-xs t-on-warn" x="185" y="100">çalışan: Hesap(no, bakiye)</text>
      <path class="l" d="M185 114 L185 138" marker-end="url(#c508a-ah)" />

      <rect class="n-strong" x="30" y="140" width="310" height="120" rx="8" />
      <text class="t-xs t-b" x="185" y="156">VadeliHesap nesnesi</text>
      <rect class="n-tip" x="46" y="170" width="278" height="38" rx="5" />
      <text class="t-xs t-b t-on-tip" x="185" y="182">Hesap parçası</text>
      <text class="t-xs t-mono t-on-tip" x="185" y="198">No = TR-1, Bakiye = 100</text>
      <rect class="n-danger" x="46" y="214" width="278" height="38" rx="5" />
      <text class="t-xs t-b t-on-danger" x="185" y="226">VadeliHesap parçası</text>
      <text class="t-xs t-on-danger" x="185" y="242">VadeGun = 0, kural hiç çalışmadı</text>

      <rect class="n-plain" x="390" y="34" width="290" height="28" rx="6" />
      <text class="t-xs t-mono" x="535" y="48">new VadeliHesap("TR-1", 30)</text>
      <path class="l" d="M535 62 L535 84" marker-end="url(#c508a-ah)" />
      <rect class="n-info" x="390" y="86" width="290" height="28" rx="6" />
      <text class="t-xs t-on-info" x="535" y="100">çalışan: VadeliHesap(no, vadeGun) : base(no)</text>
      <path class="l" d="M535 114 L535 138" marker-end="url(#c508a-ah)" />

      <rect class="n-strong" x="380" y="140" width="310" height="120" rx="8" />
      <text class="t-xs t-b" x="535" y="156">VadeliHesap nesnesi</text>
      <rect class="n-tip" x="396" y="170" width="278" height="38" rx="5" />
      <text class="t-xs t-b t-on-tip" x="535" y="182">Hesap parçası, base(no) ile</text>
      <text class="t-xs t-mono t-on-tip" x="535" y="198">No = TR-1, Bakiye = 0</text>
      <rect class="n-tip" x="396" y="214" width="278" height="38" rx="5" />
      <text class="t-xs t-b t-on-tip" x="535" y="226">VadeliHesap parçası, kendi gövdesiyle</text>
      <text class="t-xs t-on-tip" x="535" y="242">VadeGun = 30, vade &gt; 0 denetlendi</text>

      <text class="t-xs t-muted" x="360" y="284">Taban sınıfın yapıcısı, türetilmiş sınıfın eklediği durumu ve kuralları bilmez.</text>
    </svg>
  </DiagramFrame>
</template>
