<template>
  <DiagramFrame caption="Üç sayfalık bir PDF'ten çıkarılmış metin. Her sayfanın ilk ve son iki satırı (sarı bölgeler) üst ve alt bilgi adayıdır. Rakamlar # ile değiştirilerek bu satırların kaç sayfada tekrar ettiği sayılır; sayfaların en az yarısında görülen satırlar kalıp sayılıp atılır, gövde kalır. Sayfada bir kez geçen belge başlığı ise korunur.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="r04a-title r04a-desc">
      <title id="r04a-title">PDF sayfalarında tekrar eden üst ve alt bilgiyi bulmak</title>
      <desc id="r04a-desc">Solda üç sayfa yan yana. Her sayfanın üstünde ÖRNEK HOLDİNG, altında Sayfa 1 / 3 gibi satırlar sarı bölgede. Ortadaki kutu kenar satırlarının sayımını gösteriyor: örnek holding 3 sayfanın 3'ünde, sayfa # / # 3'te 3, gizlidir satırı 3'te 3, izin yönetmeliği 3'te 1. Sağdaki kutu temiz metni gösteriyor: gövde kalır, kalıp satırlar atılır.</desc>
      <defs>
        <marker id="r04a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="68" y="36">1. sayfa</text>
      <rect class="n-plain" x="20" y="50" width="96" height="180" rx="4" />
      <rect class="n-warn" x="20" y="50" width="96" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="68" y="65">ÖRNEK HOLDİNG</text>
      <path class="l l-thin" d="M32 96 H104 M32 110 H96 M32 124 H104 M32 138 H90 M32 152 H104 M32 166 H84" />
      <rect class="n-warn" x="20" y="200" width="96" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="68" y="215">Sayfa 1 / 3</text>

      <text class="t-xs t-muted" x="178" y="36">2. sayfa</text>
      <rect class="n-plain" x="130" y="50" width="96" height="180" rx="4" />
      <rect class="n-warn" x="130" y="50" width="96" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="178" y="65">ÖRNEK HOLDİNG</text>
      <path class="l l-thin" d="M142 96 H214 M142 110 H206 M142 124 H214 M142 138 H200 M142 152 H214 M142 166 H190 M142 180 H210" />
      <rect class="n-warn" x="130" y="200" width="96" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="178" y="215">Sayfa 2 / 3</text>

      <text class="t-xs t-muted" x="288" y="36">3. sayfa</text>
      <rect class="n-plain" x="240" y="50" width="96" height="180" rx="4" />
      <rect class="n-warn" x="240" y="50" width="96" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="288" y="65">ÖRNEK HOLDİNG</text>
      <path class="l l-thin" d="M252 96 H324 M252 110 H316 M252 124 H324 M252 138 H294" />
      <rect class="n-warn" x="240" y="200" width="96" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="288" y="215">Sayfa 3 / 3</text>

      <path class="l" d="M340 140 H372" marker-end="url(#r04a-ah)" />

      <rect class="n-info" x="376" y="50" width="180" height="180" rx="8" />
      <text class="t-sm t-b t-on-info" x="466" y="72">Kenar satırlarını say</text>
      <text class="t-xs t-mono t-on-info t-start" x="388" y="102">örnek holding    3/3</text>
      <text class="t-xs t-mono t-on-info t-start" x="388" y="122">sayfa # / #      3/3</text>
      <text class="t-xs t-mono t-on-info t-start" x="388" y="142">gizlidir, ...    3/3</text>
      <text class="t-xs t-mono t-on-info t-start" x="388" y="162">izin yönetm.     1/3</text>
      <text class="t-xs t-on-info" x="466" y="192">eşik: sayfaların</text>
      <text class="t-xs t-on-info" x="466" y="208">en az yarısı</text>

      <path class="l" d="M556 140 H586" marker-end="url(#r04a-ah)" />

      <rect class="n-tip" x="590" y="90" width="112" height="100" rx="8" />
      <text class="t-sm t-b t-on-tip" x="646" y="114">Temiz metin</text>
      <text class="t-xs t-on-tip" x="646" y="138">gövde kalır</text>
      <text class="t-xs t-on-tip" x="646" y="156">kalıp satırlar</text>
      <text class="t-xs t-on-tip" x="646" y="172">atılır</text>

      <rect class="n-warn" x="20" y="252" width="14" height="14" rx="2" />
      <text class="t-xs t-muted t-start" x="42" y="259">üst ve alt bilgi adayı: her sayfanın ilk ve son iki satırı</text>
    </svg>
  </DiagramFrame>
</template>
