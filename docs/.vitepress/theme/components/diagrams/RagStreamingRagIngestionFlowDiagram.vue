<template>
  <DiagramFrame caption="Sürekli gelen veriyi indekse almak. Kaynak veritabanındaki her değişiklik önce veritabanının işlem günlüğüne yazılır. Değişiklik yakalama (CDC) aracı bu günlüğü okur ve her değişikliği bir olay olarak kuyruğa koyar. Tüketici olayları sırayla işler: yeni metni parçalar, gömme vektörlerini hesaplar, belgenin eski parçalarını siler ve yenilerini yazar. Değişikliğin yapıldığı an ile aranabilir olduğu an arasındaki süre, veri alım gecikmesidir.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r12d-title r12d-desc">
      <title id="r12d-title">Değişiklik yakalama ile akışlı veri alımı</title>
      <desc id="r12d-desc">Soldan sağa beş kutu oklarla bağlıdır: kaynak veritabanı, işlem günlüğü, CDC aracı, kuyruk ve tüketici. Tüketiciden aşağıya bir ok indekse iner. Altta, kaynak veritabanından indekse uzanan bir çizgi veri alım gecikmesini gösterir. Kuyruğun altında örnek bir olay yazar: işlem güncelle, belge t-101, sürüm 3.</desc>
      <defs>
        <marker id="r12d-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="40" width="120" height="60" rx="8" />
      <text class="t-sm t-b" x="80" y="62">Kaynak DB</text>
      <text class="t-xs t-muted" x="80" y="82">talepler tablosu</text>
      <path class="l" d="M140 70 H156" marker-end="url(#r12d-ah)" />

      <rect class="n" x="160" y="40" width="120" height="60" rx="8" />
      <text class="t-sm t-b" x="220" y="62">İşlem günlüğü</text>
      <text class="t-xs t-muted" x="220" y="82">WAL, binlog</text>
      <path class="l" d="M280 70 H296" marker-end="url(#r12d-ah)" />

      <rect class="n-info" x="300" y="40" width="120" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="360" y="62">CDC aracı</text>
      <text class="t-xs t-on-info" x="360" y="82">örn. Debezium</text>
      <path class="l" d="M420 70 H436" marker-end="url(#r12d-ah)" />

      <rect class="n-info" x="440" y="40" width="120" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="500" y="62">Kuyruk</text>
      <text class="t-xs t-on-info" x="500" y="82">olay konusu</text>
      <path class="l" d="M560 70 H576" marker-end="url(#r12d-ah)" />

      <rect class="n-accent" x="580" y="40" width="120" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="640" y="58">Tüketici</text>
      <text class="t-xs t-on-accent" x="640" y="76">parçala, göm,</text>
      <text class="t-xs t-on-accent" x="640" y="90">sil ve yaz</text>
      <path class="l" d="M640 100 V136" marker-end="url(#r12d-ah)" />

      <rect class="n-tip" x="580" y="140" width="120" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="640" y="158">İndeks</text>
      <text class="t-xs t-on-tip" x="640" y="176">aranabilir</text>

      <rect class="n-plain" x="300" y="128" width="260" height="40" rx="6" />
      <text class="t-xs t-mono" x="430" y="148">güncelle · t-101 · sürüm 3</text>
      <path class="l l-thin l-dash" d="M500 100 V128" />

      <path class="l-warn" d="M80 222 H640" marker-start="url(#r12d-ah)" marker-end="url(#r12d-ah)" />
      <path class="l-warn" d="M80 100 V214 M640 190 V214" />
      <text class="t-xs t-b t-warn" x="360" y="244">veri alım gecikmesi: değişiklik anı → aranabilir olduğu an</text>
    </svg>
  </DiagramFrame>
</template>
