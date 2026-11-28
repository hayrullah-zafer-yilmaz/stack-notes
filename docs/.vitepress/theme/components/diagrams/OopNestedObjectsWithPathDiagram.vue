<template>
  <DiagramFrame caption="İç içe with ifadesinden sonra bellek. Kökten değiştirilen Adres'e giden yoldaki üç nesne (Siparis, Musteri, Adres) yeniden üretildi. Yolun dışında kalan değerler, siparişin durumu ve müşterinin adı, eski ve yeni nesneler arasında paylaşılıyor. Eski sipariş hiç değişmedi.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c413c-title c413c-desc">
      <title id="c413c-title">İç içe with: yol üzerindeki nesneler kopyalanır</title>
      <desc id="c413c-desc">Sol sütunda eski Siparis, Musteri ve Adres nesneleri alt alta, oklarla bağlı. Sağ sütunda yeni Siparis, Musteri ve Adres nesneleri aynı biçimde bağlı; yeni Adres'in şehri Manisa. Ortadaki sütunda iki metin nesnesi var: Hazırlanıyor durumu ve Ayşe adı. Hem eski hem yeni Siparis aynı durum metnini, hem eski hem yeni Musteri aynı ad metnini gösteriyor.</desc>
      <defs>
        <marker id="c413c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c413c-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c413c-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="125" y="28">eski</text>
      <text class="t-sm t-b t-tip" x="360" y="28">paylaşılan</text>
      <text class="t-sm t-b t-accent" x="595" y="28">yeni (with sonucu)</text>

      <rect class="n-strong" x="40" y="50" width="170" height="44" rx="6" />
      <text class="t-xs t-b" x="125" y="72">Siparis S-1</text>
      <rect class="n-strong" x="40" y="130" width="170" height="44" rx="6" />
      <text class="t-xs t-b" x="125" y="152">Musteri</text>
      <rect class="n-strong" x="40" y="210" width="170" height="44" rx="6" />
      <text class="t-xs t-b" x="125" y="232">Adres: İzmir, 35210</text>
      <path class="l" d="M125 94 V127" marker-end="url(#c413c-ah)" />
      <path class="l" d="M125 174 V207" marker-end="url(#c413c-ah)" />

      <rect class="n-accent" x="510" y="50" width="170" height="44" rx="6" />
      <text class="t-xs t-b t-on-accent" x="595" y="72">Siparis S-1 (yeni)</text>
      <rect class="n-accent" x="510" y="130" width="170" height="44" rx="6" />
      <text class="t-xs t-b t-on-accent" x="595" y="152">Musteri (yeni)</text>
      <rect class="n-accent" x="510" y="210" width="170" height="44" rx="6" />
      <text class="t-xs t-b t-on-accent" x="595" y="232">Adres: Manisa, 45000</text>
      <path class="l-accent" d="M595 94 V127" marker-end="url(#c413c-aha)" />
      <path class="l-accent" d="M595 174 V207" marker-end="url(#c413c-aha)" />

      <rect class="n-tip" x="275" y="50" width="170" height="44" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="360" y="72">"Hazırlanıyor"</text>
      <rect class="n-tip" x="275" y="130" width="170" height="44" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="360" y="152">"Ayşe"</text>

      <path class="l-tip" d="M210 72 H272" marker-end="url(#c413c-aht)" />
      <path class="l-tip" d="M510 72 H448" marker-end="url(#c413c-aht)" />
      <path class="l-tip" d="M210 152 H272" marker-end="url(#c413c-aht)" />
      <path class="l-tip" d="M510 152 H448" marker-end="url(#c413c-aht)" />

      <text class="t-xs t-muted" x="360" y="284">with yalnızca kökten Adres'e giden yoldaki üç nesneyi yeniden üretti; yolun dışındakiler paylaşılır.</text>
    </svg>
  </DiagramFrame>
</template>
