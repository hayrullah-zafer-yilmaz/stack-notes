<template>
  <DiagramFrame caption="Pinecone'un belgelerinde anlatılan sunucusuz mimari (2026). Küresel kontrol düzlemi projeleri ve indeksleri yönetir; her bölgedeki veri düzlemi okuma ve yazmaları yürütür. Bir yazı günlüğe sıra numarasıyla (LSN) kaydedildiğinde kalıcıdır; indeks oluşturucu onu önce bellekteki memtable'a, zamanla nesne depolamadaki değişmez slab dosyalarına taşır. Okumalar hem slab'lara hem memtable'a baktığı için yeni yazılar hemen aranabilir.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="vci9-title vci9-desc">
      <title id="vci9-title">Pinecone sunucusuz mimarisi: yazma ve okuma yolları</title>
      <desc id="vci9-desc">Üstte istemci, API ağ geçidi ve küresel kontrol düzlemi. Altta bölgesel veri düzlemi: yazma yolunda günlük yazıcı, indeks oluşturucu, memtable ve nesne depolamadaki slab'lar; okuma yolunda sorgu yönlendirici ve sorgu yürütücüleri. Yönlendirici memtable'a da bakar ve sonuçları birleştirir.</desc>
      <defs>
        <marker id="vci9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="20" width="130" height="44" rx="6" />
      <text class="t-sm t-b" x="85" y="42">İstemci</text>
      <path class="l" d="M150 42 H196" marker-end="url(#vci9-ah)" />
      <rect class="n" x="200" y="20" width="170" height="44" rx="6" />
      <text class="t-sm t-b" x="285" y="42">API ağ geçidi</text>
      <path class="l" d="M370 42 H446" marker-end="url(#vci9-ah)" />
      <rect class="n-info" x="450" y="16" width="250" height="52" rx="6" />
      <text class="t-sm t-b t-on-info" x="575" y="34">Kontrol düzlemi (küresel)</text>
      <text class="t-xs t-on-info" x="575" y="54">projeler, indeksler, faturalama</text>
      <path class="l" d="M285 64 V90" marker-end="url(#vci9-ah)" />

      <rect class="n-ghost" x="20" y="94" width="680" height="222" rx="8" />
      <text class="t-sm t-b t-start" x="36" y="112">Veri düzlemi (bölgesel)</text>

      <text class="t-xs t-b t-start t-muted" x="36" y="140">yazma yolu</text>
      <rect class="n-tip" x="36" y="150" width="150" height="50" rx="6" />
      <text class="t-sm t-b t-on-tip" x="111" y="168">Günlük yazıcı</text>
      <text class="t-xs t-on-tip" x="111" y="188">LSN, kalıcı</text>
      <path class="l" d="M186 175 H214" marker-end="url(#vci9-ah)" />
      <rect class="n-tip" x="218" y="150" width="150" height="50" rx="6" />
      <text class="t-sm t-b t-on-tip" x="293" y="168">İndeks oluşturucu</text>
      <text class="t-xs t-on-tip" x="293" y="188">arka planda</text>
      <path class="l" d="M368 175 H396" marker-end="url(#vci9-ah)" />
      <rect class="n-accent" x="400" y="150" width="120" height="50" rx="6" />
      <text class="t-sm t-b t-on-accent" x="460" y="175">memtable</text>
      <path class="l" d="M520 175 H548" marker-end="url(#vci9-ah)" />
      <rect class="n-strong" x="552" y="150" width="132" height="50" rx="6" />
      <text class="t-sm t-b" x="618" y="168">Nesne depolama</text>
      <text class="t-xs" x="618" y="188">değişmez slab'lar</text>

      <text class="t-xs t-b t-start t-muted" x="36" y="232">okuma yolu</text>
      <rect class="n-info" x="218" y="242" width="150" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="293" y="262">Sorgu yönlendirici</text>
      <text class="t-xs t-on-info" x="293" y="282">birleştirir, tekilleştirir</text>
      <path class="l" d="M368 270 H548" marker-end="url(#vci9-ah)" />
      <rect class="n-info" x="552" y="242" width="132" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="618" y="262">Sorgu yürütücü</text>
      <text class="t-xs t-on-info" x="618" y="282">önbellekli slab</text>
      <path class="l l-dash" d="M618 242 V204" marker-end="url(#vci9-ah)" />
      <path class="l l-dash" d="M330 242 V222 H460 V204" marker-end="url(#vci9-ah)" />
    </svg>
  </DiagramFrame>
</template>
