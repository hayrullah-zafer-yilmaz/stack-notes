<template>
  <DiagramFrame caption="Üç çağrı yazımı, üç farklı yol. Örnek metodunda önce alıcı ve argümanlar hesaplanır, sonra alıcının null olup olmadığına bakılır; null ise metot hiç çalışmadan NullReferenceException fırlatılır. ?. ile alıcı önce denetlenir; null ise argümanlar da hesaplanmaz. Genişletme metodu ise derleyicinin yazdığı sıradan bir statik çağrıdır; null denetimi yapılmaz, alıcı null olarak metoda ulaşır.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="c309a-title c309a-desc">
      <title id="c309a-title">Örnek metodu, null koşullu çağrı ve genişletme metodu çağrılarının adımları</title>
      <desc id="c309a-desc">Üç sütun var. Birinci sütun sayac.Artir(Hesapla()): sayac hesaplanır, Hesapla() çalışır, sayac null mı diye bakılır; null ise NullReferenceException, değilse Artir çalışır ve this sayac olur. İkinci sütun sayac?.Artir(Hesapla()): sayac hesaplanır, null mı diye bakılır; null ise Artir ve Hesapla() atlanır, değilse önce Hesapla() sonra Artir çalışır. Üçüncü sütun ad.BosMu(): derleyici bunu MetinUzantilari.BosMu(ad) çağrısına çevirir, null denetimi yapılmaz, BosMu null ile çalışır ve null'ı metot kendisi ele almalıdır.</desc>
      <defs>
        <marker id="c309a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="16" y="16" width="216" height="56" rx="6" />
      <text class="t-sm t-mono t-b" x="124" y="37">sayac.Artir(Hesapla())</text>
      <text class="t-xs t-muted" x="124" y="58">örnek metodu</text>

      <rect class="n" x="16" y="88" width="216" height="34" rx="6" />
      <text class="t-xs" x="124" y="105">1. sayac hesaplanır</text>
      <rect class="n" x="16" y="136" width="216" height="34" rx="6" />
      <text class="t-xs" x="124" y="153">2. argüman: Hesapla() çalışır</text>
      <rect class="n" x="16" y="184" width="216" height="34" rx="6" />
      <text class="t-xs" x="124" y="201">3. sayac null mı?</text>

      <path class="l" d="M124 72 V86" marker-end="url(#c309a-ah)" />
      <path class="l" d="M124 122 V134" marker-end="url(#c309a-ah)" />
      <path class="l" d="M124 170 V182" marker-end="url(#c309a-ah)" />
      <path class="l" d="M124 218 V226 H68 V234" marker-end="url(#c309a-ah)" />
      <path class="l" d="M124 226 H180 V234" marker-end="url(#c309a-ah)" />

      <rect class="n-danger" x="16" y="236" width="104" height="66" rx="6" />
      <text class="t-xs t-on-danger t-b" x="68" y="253">null ise</text>
      <text class="t-xs t-on-danger" x="68" y="270">NullReference</text>
      <text class="t-xs t-on-danger" x="68" y="285">Exception</text>
      <rect class="n-tip" x="128" y="236" width="104" height="66" rx="6" />
      <text class="t-xs t-on-tip t-b" x="180" y="253">değilse</text>
      <text class="t-xs t-on-tip" x="180" y="270">Artir çalışır</text>
      <text class="t-xs t-on-tip t-mono" x="180" y="285">this = sayac</text>

      <rect class="n-strong" x="252" y="16" width="216" height="56" rx="6" />
      <text class="t-sm t-mono t-b" x="360" y="37">sayac?.Artir(Hesapla())</text>
      <text class="t-xs t-muted" x="360" y="58">null koşullu çağrı</text>

      <rect class="n" x="252" y="88" width="216" height="34" rx="6" />
      <text class="t-xs" x="360" y="105">1. sayac hesaplanır</text>
      <rect class="n" x="252" y="136" width="216" height="34" rx="6" />
      <text class="t-xs" x="360" y="153">2. sayac null mı?</text>

      <path class="l" d="M360 72 V86" marker-end="url(#c309a-ah)" />
      <path class="l" d="M360 122 V134" marker-end="url(#c309a-ah)" />
      <path class="l" d="M360 170 V178 H304 V186" marker-end="url(#c309a-ah)" />
      <path class="l" d="M360 178 H416 V186" marker-end="url(#c309a-ah)" />

      <rect class="n-info" x="252" y="188" width="104" height="66" rx="6" />
      <text class="t-xs t-on-info t-b" x="304" y="202">null ise</text>
      <text class="t-xs t-on-info" x="304" y="217">Artir çağrılmaz,</text>
      <text class="t-xs t-on-info" x="304" y="232">Hesapla() da</text>
      <text class="t-xs t-on-info" x="304" y="247">çalışmaz</text>
      <rect class="n-tip" x="364" y="188" width="104" height="66" rx="6" />
      <text class="t-xs t-on-tip t-b" x="416" y="202">değilse</text>
      <text class="t-xs t-on-tip" x="416" y="217">önce Hesapla(),</text>
      <text class="t-xs t-on-tip" x="416" y="232">sonra Artir</text>

      <rect class="n-strong" x="488" y="16" width="216" height="56" rx="6" />
      <text class="t-sm t-mono t-b" x="596" y="37">ad.BosMu()</text>
      <text class="t-xs t-muted" x="596" y="58">genişletme metodu</text>

      <rect class="n" x="488" y="88" width="216" height="48" rx="6" />
      <text class="t-xs" x="596" y="104">derleyici şuna çevirir:</text>
      <text class="t-xs t-mono" x="596" y="122">MetinUzantilari.BosMu(ad)</text>
      <rect class="n" x="488" y="150" width="216" height="34" rx="6" />
      <text class="t-xs" x="596" y="167">null denetimi yapılmaz</text>
      <rect class="n-warn" x="488" y="198" width="216" height="48" rx="6" />
      <text class="t-xs t-on-warn" x="596" y="214">BosMu, metin = null ile çalışır;</text>
      <text class="t-xs t-on-warn" x="596" y="231">null'ı metot kendisi ele almalı</text>

      <path class="l" d="M596 72 V86" marker-end="url(#c309a-ah)" />
      <path class="l" d="M596 136 V148" marker-end="url(#c309a-ah)" />
      <path class="l" d="M596 184 V196" marker-end="url(#c309a-ah)" />
    </svg>
  </DiagramFrame>
</template>
