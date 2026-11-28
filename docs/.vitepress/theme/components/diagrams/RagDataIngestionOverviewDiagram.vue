<template>
  <DiagramFrame caption="Veri alımı grubunun haritası. Belgeler kaynaklarından okunur, ayrıştırılır, gerekirse görüntüden metin çıkarılır, normalleştirilir ve temizlenir. Ardından üst veriyle zenginleştirilir, sınıflandırılır, tekilleştirilir ve sürümlenir. Sonra parçalama ve indeksleme gelir. Numaralar bu bölümdeki konu sayfalarıdır; adımların hangi sırayla ve ne zaman gerektiği 17.27'de ele alınır.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="r03g-title r03g-desc">
      <title id="r03g-title">Veri alımı hattının adımları</title>
      <desc id="r03g-desc">Sol üstte kaynaklar kutusu, aşağı ok ile ilk satıra bağlanır. İlk satırda soldan sağa yükleme 17.22, ayrıştırma 17.23, bilgi çıkarma 17.24, normalleştirme 17.25 ve temizleme 17.26. Son kutudan bir çizgi aşağı inip ikinci satırın başına döner. İkinci satırda üst veri 17.28 ve 17.29, sınıflandırma 17.30, tekilleştirme 17.31, sürümleme 17.32 ve parçalama 17.33 ile 17.43. Son kutudan aşağıya, gömme ve indeksleme kutusuna ok iner.</desc>
      <defs>
        <marker id="r03g-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="10" y="8" width="270" height="34" rx="8" />
      <text class="t-xs t-b" x="145" y="25">Kaynaklar: dosya · web · veritabanı · API</text>
      <path class="l" d="M72 42 V66" marker-end="url(#r03g-ah)" />

      <rect class="n-info" x="10" y="70" width="124" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="72" y="92">Yükleme</text>
      <text class="t-xs t-on-info" x="72" y="112">17.22</text>
      <path class="l" d="M134 100 H150" marker-end="url(#r03g-ah)" />
      <rect class="n-info" x="154" y="70" width="124" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="216" y="92">Ayrıştırma</text>
      <text class="t-xs t-on-info" x="216" y="112">17.23</text>
      <path class="l" d="M278 100 H294" marker-end="url(#r03g-ah)" />
      <rect class="n-info" x="298" y="70" width="124" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="360" y="92">Bilgi çıkarma</text>
      <text class="t-xs t-on-info" x="360" y="112">17.24 · OCR, tablo</text>
      <path class="l" d="M422 100 H438" marker-end="url(#r03g-ah)" />
      <rect class="n-info" x="442" y="70" width="124" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="504" y="92">Normalleştirme</text>
      <text class="t-xs t-on-info" x="504" y="112">17.25</text>
      <path class="l" d="M566 100 H582" marker-end="url(#r03g-ah)" />
      <rect class="n-info" x="586" y="70" width="124" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="648" y="92">Temizleme</text>
      <text class="t-xs t-on-info" x="648" y="112">17.26</text>

      <path class="l" d="M648 130 V160 H72 V186" marker-end="url(#r03g-ah)" />
      <text class="t-xs t-muted" x="360" y="152">ön işleme sırası ve gereklilik: 17.27</text>

      <rect class="n-accent" x="10" y="190" width="124" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="72" y="212">Üst veri</text>
      <text class="t-xs t-on-accent" x="72" y="232">17.28 · 17.29</text>
      <path class="l" d="M134 220 H150" marker-end="url(#r03g-ah)" />
      <rect class="n-accent" x="154" y="190" width="124" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="216" y="212">Sınıflandırma</text>
      <text class="t-xs t-on-accent" x="216" y="232">17.30</text>
      <path class="l" d="M278 220 H294" marker-end="url(#r03g-ah)" />
      <rect class="n-accent" x="298" y="190" width="124" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="360" y="212">Tekilleştirme</text>
      <text class="t-xs t-on-accent" x="360" y="232">17.31</text>
      <path class="l" d="M422 220 H438" marker-end="url(#r03g-ah)" />
      <rect class="n-accent" x="442" y="190" width="124" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="504" y="212">Sürümleme</text>
      <text class="t-xs t-on-accent" x="504" y="232">17.32</text>
      <path class="l" d="M566 220 H582" marker-end="url(#r03g-ah)" />
      <rect class="n-tip" x="586" y="190" width="124" height="60" rx="8" />
      <text class="t-sm t-b t-on-tip" x="648" y="212">Parçalama</text>
      <text class="t-xs t-on-tip" x="648" y="232">17.33 – 17.43</text>

      <path class="l" d="M648 250 V274" marker-end="url(#r03g-ah)" />
      <rect class="n-strong" x="526" y="278" width="184" height="44" rx="8" />
      <text class="t-sm t-b" x="618" y="294">Gömme ve indeksleme</text>
      <text class="t-xs t-muted" x="618" y="311">17.14 · 17.44 – 17.48</text>

      <text class="t-xs t-muted t-start" x="10" y="292">Üst satır: belgeyi metne çevirme</text>
      <text class="t-xs t-muted t-start" x="10" y="310">Alt satır: belgeyi tanıma ve düzenleme</text>
    </svg>
  </DiagramFrame>
</template>
