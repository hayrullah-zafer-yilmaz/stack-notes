<template>
  <DiagramFrame caption="Bir metodu statik yapıp yapmamaya karar vermek için üç soru. Metot nesnenin durumunu kullanıyorsa örnek metodu olmalıdır. Türe göre farklı çalışması ya da testte değiştirilmesi gerekiyorsa bir arayüzün ya da soyut sınıfın arkasındaki örnek metodu, ya da statik soyut arayüz üyesi gerekir. Gizlice saate, dosyaya, ağa ya da değiştirilebilir statik duruma dokunuyorsa bu bağımlılık dışarıdan verilmelidir. Üç cevap da hayırsa statik metot doğru seçimdir.">
    <svg viewBox="0 0 720 316" role="img" aria-labelledby="c310c-title c310c-desc">
      <title id="c310c-title">Statik mi, örnek metodu mu? Karar akışı</title>
      <desc id="c310c-desc">Solda alt alta üç soru kutusu var. Birinci soru: Metot nesnenin alanlarını ya da this'i kullanıyor mu? Evet ise örnek metodu. İkinci soru: Türe göre farklı çalışması ya da testte başka bir sürümle değiştirilmesi gerekiyor mu? Evet ise arayüzün ya da soyut sınıfın arkasında örnek metodu, ya da statik soyut arayüz üyesi. Üçüncü soru: Saate, dosyaya, ağa ya da değiştirilebilir statik duruma gizlice dokunuyor mu? Evet ise bağımlılığı parametre ya da yapıcıyla dışarıdan verin. Üç sorunun cevabı da hayırsa en altta statik metot kutusu var.</desc>
      <defs>
        <marker id="c310c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="16" y="16" width="400" height="52" rx="6" />
      <text class="t-xs" x="216" y="36">Metot nesnenin alanlarını</text>
      <text class="t-xs" x="216" y="53">ya da this'i kullanıyor mu?</text>

      <rect class="n" x="16" y="100" width="400" height="52" rx="6" />
      <text class="t-xs" x="216" y="120">Türe göre farklı çalışması ya da testte</text>
      <text class="t-xs" x="216" y="137">başka bir sürümle değiştirilmesi gerekiyor mu?</text>

      <rect class="n" x="16" y="184" width="400" height="52" rx="6" />
      <text class="t-xs" x="216" y="204">Saate, dosyaya, ağa ya da değiştirilebilir</text>
      <text class="t-xs" x="216" y="221">statik duruma gizlice dokunuyor mu?</text>

      <rect class="n-tip" x="16" y="268" width="400" height="40" rx="6" />
      <text class="t-sm t-b t-on-tip" x="216" y="288">statik metot: saf ve test etmesi kolay</text>

      <path class="l" d="M216 68 V98" marker-end="url(#c310c-ah)" />
      <path class="l" d="M216 152 V182" marker-end="url(#c310c-ah)" />
      <path class="l" d="M216 236 V266" marker-end="url(#c310c-ah)" />
      <text class="t-xs t-muted t-start" x="226" y="84">hayır</text>
      <text class="t-xs t-muted t-start" x="226" y="168">hayır</text>
      <text class="t-xs t-muted t-start" x="226" y="252">hayır</text>

      <path class="l" d="M416 42 H462" marker-end="url(#c310c-ah)" />
      <path class="l" d="M416 126 H462" marker-end="url(#c310c-ah)" />
      <path class="l" d="M416 210 H462" marker-end="url(#c310c-ah)" />
      <text class="t-xs t-muted" x="440" y="32">evet</text>
      <text class="t-xs t-muted" x="440" y="116">evet</text>
      <text class="t-xs t-muted" x="440" y="200">evet</text>

      <rect class="n-accent" x="464" y="16" width="240" height="52" rx="6" />
      <text class="t-sm t-b t-on-accent" x="584" y="42">örnek metodu</text>

      <rect class="n-info" x="464" y="100" width="240" height="52" rx="6" />
      <text class="t-xs t-on-info" x="584" y="120">arayüz ya da soyut sınıf arkasında</text>
      <text class="t-xs t-on-info" x="584" y="137">örnek metodu; ya da statik soyut üye</text>

      <rect class="n-warn" x="464" y="184" width="240" height="52" rx="6" />
      <text class="t-xs t-on-warn" x="584" y="204">bağımlılığı parametre ya da</text>
      <text class="t-xs t-on-warn" x="584" y="221">yapıcıyla dışarıdan verin</text>
    </svg>
  </DiagramFrame>
</template>
