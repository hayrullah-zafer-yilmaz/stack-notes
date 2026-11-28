<template>
  <DiagramFrame caption="Bir JavaScript dosyasının tipik bölümleri, yukarıdan aşağıya. Yalnızca iki bölümün yerini dil belirler (vurgulu): hashbang dosyanın ilk satırı, yönergeler de ilk deyimler olmalıdır. Diğer bölümlerin sırası yaygın bir gelenektir; içe aktarmalar ise nereye yazılırsa yazılsın kodun geri kalanından önce işlenir.">
    <svg viewBox="0 0 720 384" role="img" aria-labelledby="f7-title f7-desc">
      <title id="f7-title">Bir JavaScript dosyasının bölümleri</title>
      <desc id="f7-desc">Sekiz yatay şerit halinde bir dosya: hashbang, başlık yorumu, yönergeler, içe aktarmalar, sabitler, fonksiyonlar ve sınıflar, ana kod, dışa aktarmalar. Her şeridin solunda bölüm adı, ortasında örnek kod, sağında yerinin zorunlu mu yoksa gelenek mi olduğu yazar. Hashbang ve yönergeler zorunlu yer olarak vurgulanmıştır.</desc>

      <text class="t-sm t-b t-start t-muted" x="36" y="20">Bölüm</text>
      <text class="t-sm t-b t-start t-muted" x="210" y="20">Örnek</text>
      <text class="t-sm t-b t-start t-muted" x="546" y="20">Yeri</text>

      <rect class="n-accent" x="20" y="36" width="500" height="34" rx="5" />
      <text class="t-sm t-b t-start t-on-accent" x="36" y="53">Hashbang</text>
      <text class="t-xs t-mono t-start t-on-accent" x="210" y="53">#!/usr/bin/env node</text>
      <text class="t-xs t-b t-start t-accent" x="546" y="53">zorunlu: ilk satır</text>

      <rect class="n-plain" x="20" y="76" width="500" height="34" rx="5" />
      <text class="t-sm t-b t-start" x="36" y="93">Başlık yorumu</text>
      <text class="t-xs t-mono t-start t-muted" x="210" y="93">/*! satir-say v1.0.0 | MIT */</text>
      <text class="t-xs t-start t-muted" x="546" y="93">isteğe bağlı</text>

      <rect class="n-accent" x="20" y="116" width="500" height="34" rx="5" />
      <text class="t-sm t-b t-start t-on-accent" x="36" y="133">Yönergeler</text>
      <text class="t-xs t-mono t-start t-on-accent" x="210" y="133">'use strict'  // betik ve CJS'de</text>
      <text class="t-xs t-b t-start t-accent" x="546" y="133">zorunlu: ilk deyimler</text>

      <rect class="n-info" x="20" y="156" width="500" height="34" rx="5" />
      <text class="t-sm t-b t-start t-on-info" x="36" y="173">İçe aktarmalar</text>
      <text class="t-xs t-mono t-start t-on-info" x="210" y="173">import { readFile } from 'node:fs/promises'</text>
      <text class="t-xs t-start t-info" x="546" y="173">gelenek: en üstte</text>

      <rect class="n-plain" x="20" y="196" width="500" height="34" rx="5" />
      <text class="t-sm t-b t-start" x="36" y="213">Sabitler</text>
      <text class="t-xs t-mono t-start" x="210" y="213">const VARSAYILAN_DOSYA = 'notlar.txt'</text>
      <text class="t-xs t-start t-muted" x="546" y="213">gelenek</text>

      <rect class="n-plain" x="20" y="236" width="500" height="34" rx="5" />
      <text class="t-sm t-b t-start" x="36" y="253">Fonksiyonlar, sınıflar</text>
      <text class="t-xs t-mono t-start" x="210" y="253">function satirlariSay(metin) { … }</text>
      <text class="t-xs t-start t-muted" x="546" y="253">gelenek</text>

      <rect class="n-tip" x="20" y="276" width="500" height="34" rx="5" />
      <text class="t-sm t-b t-start t-on-tip" x="36" y="293">Ana kod</text>
      <text class="t-xs t-mono t-start t-on-tip" x="210" y="293">await main(process.argv[2])</text>
      <text class="t-xs t-start t-tip" x="546" y="293">gelenek: tek giriş noktası</text>

      <rect class="n-plain" x="20" y="316" width="500" height="34" rx="5" />
      <text class="t-sm t-b t-start" x="36" y="333">Dışa aktarmalar</text>
      <text class="t-xs t-mono t-start" x="210" y="333">export { satirlariSay }</text>
      <text class="t-xs t-start t-muted" x="546" y="333">gelenek: sonda ya da yerinde</text>

      <rect class="n-accent" x="20" y="362" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="42" y="369">yerini dil belirler</text>
      <rect class="n-plain" x="170" y="362" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="192" y="369">yeri gelenektir</text>
    </svg>
  </DiagramFrame>
</template>
