<template>
  <DiagramFrame caption="Spektrogram, sesi kısa çerçevelere bölüp her çerçevede hangi frekans bandının ne kadar güçlü olduğunu gösterir. Bu yükselen seste enerji önce en alttaki bantta, sonra üçüncü bantta. Bütün çerçevelerin ortalaması alınınca tek bir vektör kalır, ama hangi tonun önce çaldığı bilgisi kaybolur.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="vcb3-title vcb3-desc">
      <title id="vcb3-title">Dalga biçiminden spektrograma ve ortalama vektöre</title>
      <desc id="vcb3-desc">Üstte bir dalga biçimi: ilk yarısında yavaş, ikinci yarısında hızlı salınıyor. Kesikli dikey çizgiler onu dört çerçeveye böler. Altta dört sütunlu, dört satırlı bir tablo: satırlar frekans bantlarıdır. Çerçeve 0 ve 1'de en alttaki bant, çerçeve 2 ve 3'te 1000–2000 Hz bandı doludur. Sağda bir ok ortalama vektör kutusuna gider: 0.5, 0, 0.5, 0. Kutunun altında sıra bilgisinin kaybolduğu yazar.</desc>
      <defs>
        <marker id="vcb3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-end" x="132" y="64">dalga biçimi</text>
      <text class="t-xs t-muted t-end" x="132" y="82">pes, sonra tiz</text>
      <path class="l-info" d="M140 70 L142 66 L144 62 L146 58 L148 54 L150 51 L152 49 L154 47 L156 46 L158 46 L160 47 L162 48 L164 50 L166 53 L168 56 L170 60 L172 64 L174 68 L176 72 L178 76 L180 80 L182 84 L184 87 L186 90 L188 92 L190 93 L192 94 L194 94 L196 93 L198 91 L200 89 L202 86 L204 82 L206 78 L208 74 L210 70 L212 66 L214 62 L216 58 L218 54 L220 51 L222 49 L224 47 L226 46 L228 46 L230 47 L232 48 L234 50 L236 53 L238 56 L240 60 L242 64 L244 68 L246 72 L248 76 L250 80 L252 84 L254 87 L256 90 L258 92 L260 93 L262 94 L264 94 L266 93 L268 91 L270 89 L272 86 L274 82 L276 78 L278 74 L280 70 L282 53 L284 46 L286 54 L288 72 L290 89 L292 94 L294 84 L296 66 L298 50 L300 47 L302 58 L304 76 L306 91 L308 93 L310 80 L312 62 L314 48 L316 48 L318 62 L320 80 L322 93 L324 91 L326 76 L328 58 L330 47 L332 50 L334 66 L336 84 L338 94 L340 89 L342 72 L344 54 L346 46 L348 53 L350 70 L352 87 L354 94 L356 86 L358 68 L360 51 L362 46 L364 56 L366 74 L368 90 L370 93 L372 82 L374 64 L376 49 L378 47 L380 60 L382 78 L384 92 L386 92 L388 78 L390 60 L392 47 L394 49 L396 64 L398 82 L400 93 L402 90 L404 74 L406 56 L408 46 L410 51 L412 68 L414 86 L416 94 L418 87 L420 70" />
      <path class="l l-thin l-dash" d="M210 36 V234" />
      <path class="l l-thin l-dash" d="M280 36 V234" />
      <path class="l l-thin l-dash" d="M350 36 V234" />

      <text class="t-xs t-muted" x="175" y="118">çerçeve 0</text>
      <text class="t-xs t-muted" x="245" y="118">çerçeve 1</text>
      <text class="t-xs t-muted" x="315" y="118">çerçeve 2</text>
      <text class="t-xs t-muted" x="385" y="118">çerçeve 3</text>
      <rect class="n" x="140" y="130" width="70" height="26" />
      <rect class="n" x="140" y="156" width="70" height="26" />
      <rect class="n" x="140" y="182" width="70" height="26" />
      <rect class="n-accent" x="140" y="208" width="70" height="26" />
      <rect class="n" x="210" y="130" width="70" height="26" />
      <rect class="n" x="210" y="156" width="70" height="26" />
      <rect class="n" x="210" y="182" width="70" height="26" />
      <rect class="n-accent" x="210" y="208" width="70" height="26" />
      <rect class="n" x="280" y="130" width="70" height="26" />
      <rect class="n-accent" x="280" y="156" width="70" height="26" />
      <rect class="n" x="280" y="182" width="70" height="26" />
      <rect class="n" x="280" y="208" width="70" height="26" />
      <rect class="n" x="350" y="130" width="70" height="26" />
      <rect class="n-accent" x="350" y="156" width="70" height="26" />
      <rect class="n" x="350" y="182" width="70" height="26" />
      <rect class="n" x="350" y="208" width="70" height="26" />
      <text class="t-xs t-mono t-muted" x="175" y="143">0</text>
      <text class="t-xs t-mono t-muted" x="175" y="169">0</text>
      <text class="t-xs t-mono t-muted" x="175" y="195">0</text>
      <text class="t-xs t-mono t-on-accent" x="175" y="221">1.0</text>
      <text class="t-xs t-mono t-muted" x="245" y="143">0</text>
      <text class="t-xs t-mono t-muted" x="245" y="169">0</text>
      <text class="t-xs t-mono t-muted" x="245" y="195">0</text>
      <text class="t-xs t-mono t-on-accent" x="245" y="221">1.0</text>
      <text class="t-xs t-mono t-muted" x="315" y="143">0</text>
      <text class="t-xs t-mono t-on-accent" x="315" y="169">1.0</text>
      <text class="t-xs t-mono t-muted" x="315" y="195">0</text>
      <text class="t-xs t-mono t-muted" x="315" y="221">0</text>
      <text class="t-xs t-mono t-muted" x="385" y="143">0</text>
      <text class="t-xs t-mono t-on-accent" x="385" y="169">1.0</text>
      <text class="t-xs t-mono t-muted" x="385" y="195">0</text>
      <text class="t-xs t-mono t-muted" x="385" y="221">0</text>
      <text class="t-xs t-end" x="132" y="143">2000–4000 Hz</text>
      <text class="t-xs t-end" x="132" y="169">1000–2000 Hz</text>
      <text class="t-xs t-end" x="132" y="195">500–1000 Hz</text>
      <text class="t-xs t-end" x="132" y="221">0–500 Hz</text>
      <text class="t-xs t-muted" x="280" y="252">zaman →</text>

      <path class="l" d="M430 182 H486" marker-end="url(#vcb3-ah)" />
      <text class="t-xs t-muted" x="458" y="168">ortalama</text>
      <rect class="n-warn" x="492" y="150" width="210" height="64" rx="6" />
      <text class="t-sm t-mono t-on-warn" x="597" y="172">[0.5, 0, 0.5, 0]</text>
      <text class="t-xs t-on-warn" x="597" y="196">sıra bilgisi kayboldu</text>
    </svg>
  </DiagramFrame>
</template>
