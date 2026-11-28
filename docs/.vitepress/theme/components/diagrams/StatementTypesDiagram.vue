<template>
  <DiagramFrame caption="ECMA-262'deki deyim türleri sekiz gruba ayrılır; dokuzuncu grup olan bildirimler (let, const, function, class) standartta deyimlerden ayrı tutulur. var ile yapılan bildirim ise tarihsel nedenle bir deyimdir. import ve export yalnızca modüllerin en üst düzeyinde yazılabilir.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="a5-title a5-desc">
      <title id="a5-title">JavaScript deyim türleri</title>
      <desc id="a5-desc">Üç satır ve üç sütundan oluşan bir ızgara. Birinci satır: ifade deyimi, değişken deyimi (var), blok ve boş deyim. İkinci satır: koşul ve seçim (if, switch), döngüler (for, for...of, while, do), akış aktarımı (return, break, continue, throw). Üçüncü satır: hata yakalama (try, catch, finally), etiket, debugger ve with; son kutu vurgulu renkte bildirimler: let, const, function, class. Altta renklerin anlamını açıklayan bir gösterge vardır.</desc>

      <text class="t-sm t-muted" x="360" y="20">Bir betik = deyimlerden (Statement) ve bildirimlerden (Declaration) oluşan bir liste</text>

      <rect class="n" x="20" y="44" width="215" height="76" rx="6" />
      <text class="t-b" x="127.5" y="64">İfade deyimi</text>
      <text class="t-xs t-muted" x="127.5" y="82">expression statement</text>
      <text class="t-sm t-mono" x="127.5" y="102">toplam = a + b;</text>

      <rect class="n" x="255" y="44" width="215" height="76" rx="6" />
      <text class="t-b" x="362.5" y="64">Değişken deyimi</text>
      <text class="t-xs t-muted" x="362.5" y="82">variable statement · var</text>
      <text class="t-sm t-mono" x="362.5" y="102">var sayac = 0;</text>

      <rect class="n" x="490" y="44" width="215" height="76" rx="6" />
      <text class="t-b" x="597.5" y="64">Blok ve boş deyim</text>
      <text class="t-xs t-muted" x="597.5" y="82">block · empty statement</text>
      <text class="t-sm t-mono" x="597.5" y="102">{ … }     ;</text>

      <rect class="n" x="20" y="132" width="215" height="76" rx="6" />
      <text class="t-b" x="127.5" y="152">Koşul ve seçim</text>
      <text class="t-xs t-muted" x="127.5" y="170">if · switch</text>
      <text class="t-sm t-mono" x="127.5" y="190">if (…) … else …</text>

      <rect class="n" x="255" y="132" width="215" height="76" rx="6" />
      <text class="t-b" x="362.5" y="152">Döngüler</text>
      <text class="t-xs t-muted" x="362.5" y="170">iteration statements</text>
      <text class="t-sm t-mono" x="362.5" y="190">for  for…of  while  do</text>

      <rect class="n" x="490" y="132" width="215" height="76" rx="6" />
      <text class="t-b" x="597.5" y="152">Akış aktarımı</text>
      <text class="t-xs t-muted" x="597.5" y="170">control transfer</text>
      <text class="t-sm t-mono" x="597.5" y="190">return break continue throw</text>

      <rect class="n" x="20" y="220" width="215" height="76" rx="6" />
      <text class="t-b" x="127.5" y="240">Hata yakalama</text>
      <text class="t-xs t-muted" x="127.5" y="258">try statement</text>
      <text class="t-sm t-mono" x="127.5" y="278">try { } catch { } finally</text>

      <rect class="n" x="255" y="220" width="215" height="76" rx="6" />
      <text class="t-b" x="362.5" y="240">Etiket, debugger, with</text>
      <text class="t-xs t-muted" x="362.5" y="258">labelled · debugger · with</text>
      <text class="t-sm t-mono" x="362.5" y="278">dis: for (…)   debugger;</text>

      <rect class="n-accent" x="490" y="220" width="215" height="76" rx="6" />
      <text class="t-b t-on-accent" x="597.5" y="240">Bildirimler</text>
      <text class="t-xs t-on-accent" x="597.5" y="258">declarations</text>
      <text class="t-sm t-mono t-on-accent" x="597.5" y="278">let  const  function  class</text>

      <rect class="n" x="20" y="307" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="42" y="314">ECMA-262'de Statement</text>
      <rect class="n-accent" x="200" y="307" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="222" y="314">ECMA-262'de Declaration</text>
      <rect class="n-ghost" x="400" y="307" width="14" height="14" rx="3" />
      <text class="t-xs t-muted t-start" x="422" y="314">import · export: yalnızca modüllerde</text>
    </svg>
  </DiagramFrame>
</template>
