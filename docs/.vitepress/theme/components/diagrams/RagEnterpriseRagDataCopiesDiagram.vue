<template>
  <DiagramFrame caption="Bir kişisel veri RAG sistemine girdiğinde tek bir yerde durmaz. Kaynak belgenin yanında parça metninde, gömme vektöründe, önbelleklerde, denetim kayıtlarında, yedeklerde ve harici sağlayıcının kayıtlarında kopyaları oluşur. Bir silme ya da düzeltme talebi, yalnızca kaynağa değil bütün bu kopyalara ulaşmalıdır; sağ sütun her kopya için tipik yolu gösterir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r12k-title r12k-desc">
      <title id="r12k-title">Kişisel verinin RAG sistemindeki kopyaları</title>
      <desc id="r12k-desc">Solda bir silme ya da düzeltme talebi kutusu vardır. Bu kutudan çıkan dikey bir hat, ortadaki altı kutuya oklarla bağlanır: kaynak belge, parça metni, gömme vektörü, önbellekler, denetim kayıtları, yedekler ve sağlayıcı. Her kutunun sağında o kopyanın nasıl temizlendiği yazar.</desc>
      <defs>
        <marker id="r12k-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="120" width="170" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="105" y="142">Silme ya da</text>
      <text class="t-sm t-b t-on-accent" x="105" y="160">düzeltme talebi</text>
      <path class="l" d="M190 150 H250" />
      <path class="l" d="M250 37 V267" />

      <path class="l" d="M250 37 H286" marker-end="url(#r12k-ah)" />
      <path class="l" d="M250 83 H286" marker-end="url(#r12k-ah)" />
      <path class="l" d="M250 129 H286" marker-end="url(#r12k-ah)" />
      <path class="l" d="M250 175 H286" marker-end="url(#r12k-ah)" />
      <path class="l" d="M250 221 H286" marker-end="url(#r12k-ah)" />
      <path class="l" d="M250 267 H286" marker-end="url(#r12k-ah)" />

      <rect class="n" x="290" y="20" width="250" height="34" rx="6" />
      <text class="t-sm" x="415" y="37">Kaynak belge</text>
      <rect class="n" x="290" y="66" width="250" height="34" rx="6" />
      <text class="t-sm" x="415" y="83">Parça metni (indeks)</text>
      <rect class="n-info" x="290" y="112" width="250" height="34" rx="6" />
      <text class="t-sm t-on-info" x="415" y="129">Gömme vektörü</text>
      <rect class="n" x="290" y="158" width="250" height="34" rx="6" />
      <text class="t-sm" x="415" y="175">Önbellekler (gömme, cevap)</text>
      <rect class="n" x="290" y="204" width="250" height="34" rx="6" />
      <text class="t-sm" x="415" y="221">Denetim kayıtları</text>
      <rect class="n-warn" x="290" y="250" width="250" height="34" rx="6" />
      <text class="t-sm t-on-warn" x="415" y="267">Yedekler ve harici sağlayıcı</text>

      <text class="t-xs t-muted t-start" x="552" y="37">kaynakta silinir</text>
      <text class="t-xs t-muted t-start" x="552" y="83">bağlayıcı siler</text>
      <text class="t-xs t-muted t-start" x="552" y="129">parçayla birlikte silinir</text>
      <text class="t-xs t-muted t-start" x="552" y="175">belgeye bağlı kayıtlar</text>
      <text class="t-xs t-muted t-start" x="552" y="221">saklama süresi, maskeleme</text>
      <text class="t-xs t-muted t-start" x="552" y="267">süre ve sözleşme</text>
    </svg>
  </DiagramFrame>
</template>
