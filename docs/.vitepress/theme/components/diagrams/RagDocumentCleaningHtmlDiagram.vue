<template>
  <DiagramFrame caption="Bir web sayfasının bölümleri. Sarı alanlar (üst bilgi ve menü, çerez uyarısı, yan alan, alt bilgi) her sayfada tekrar eden kalıp metindir; yeşil alan asıl içeriktir. Asıl içeriğin içindeki kırmızı kutu, CSS ile gizlenmiş bir talimattır: tarayıcıda görünmez ama düz bir metin ayıklayıcısı onu okur. Etiket yığını tutan bir ayıklayıcı, atlanacak etiketlerin ve gizli öğelerin içindeki her şeyi dışarıda bırakır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r04b-title r04b-desc">
      <title id="r04b-title">Web sayfasında ana metni kalıp metinden ayırmak</title>
      <desc id="r04b-desc">Solda bir web sayfası: üstte header ve nav, altında çerez uyarısı, ortada main içinde başlık, iki paragraf ve display none ile gizlenmiş bir talimat, sağda aside, en altta footer. Ortadaki kutu html.parser ile etiket yığını tutan ayıklayıcıyı gösteriyor. Sağda iki kutu: kalan ana metin ve atılanlar listesi.</desc>
      <defs>
        <marker id="r04b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="20" width="360" height="264" rx="6" />
      <rect class="n-warn" x="30" y="30" width="340" height="28" rx="4" />
      <text class="t-xs t-on-warn" x="200" y="44">header + nav: Ana sayfa | Ürünler | SSS</text>
      <rect class="n-warn" x="30" y="66" width="340" height="26" rx="4" />
      <text class="t-xs t-on-warn" x="200" y="79">çerez uyarısı (class="cookie-banner")</text>

      <rect class="n-tip" x="30" y="100" width="250" height="140" rx="4" />
      <text class="t-xs t-on-tip t-start" x="40" y="114">main</text>
      <text class="t-sm t-b t-on-tip" x="155" y="132">İade koşulları</text>
      <text class="t-xs t-on-tip" x="155" y="154">14 gün içinde iade edebilirsiniz.</text>
      <rect class="n-danger" x="42" y="168" width="226" height="28" rx="4" />
      <text class="t-xs t-on-danger" x="155" y="182">display:none → gizli talimat</text>
      <text class="t-xs t-on-tip" x="155" y="218">Kargo ücreti şirkete aittir.</text>

      <rect class="n-warn" x="290" y="100" width="80" height="140" rx="4" />
      <text class="t-xs t-on-warn" x="330" y="150">aside</text>
      <text class="t-xs t-on-warn" x="330" y="170">popüler</text>
      <text class="t-xs t-on-warn" x="330" y="186">yazılar</text>

      <rect class="n-warn" x="30" y="248" width="340" height="26" rx="4" />
      <text class="t-xs t-on-warn" x="200" y="261">footer: © 2026 Tüm hakları saklıdır</text>

      <path class="l" d="M380 152 H404" marker-end="url(#r04b-ah)" />

      <rect class="n-info" x="408" y="96" width="154" height="112" rx="8" />
      <text class="t-sm t-b t-on-info" x="485" y="118">Etiket yığını</text>
      <text class="t-xs t-on-info" x="485" y="142">atla: header, nav,</text>
      <text class="t-xs t-on-info" x="485" y="158">aside, footer, script</text>
      <text class="t-xs t-on-info" x="485" y="182">ve gizli, çerez öğeleri</text>

      <path class="l" d="M562 130 L586 96" marker-end="url(#r04b-ah)" />
      <path class="l" d="M562 176 L586 204" marker-end="url(#r04b-ah)" />

      <rect class="n-tip" x="588" y="40" width="120" height="72" rx="8" />
      <text class="t-sm t-b t-on-tip" x="648" y="64">Ana metin</text>
      <text class="t-xs t-on-tip" x="648" y="88">başlık, 2 paragraf</text>

      <rect class="n-ghost" x="588" y="168" width="120" height="104" rx="8" />
      <text class="t-sm t-b" x="648" y="190">Atılan</text>
      <text class="t-xs t-muted" x="648" y="212">menü ve çerez</text>
      <text class="t-xs t-muted" x="648" y="228">yan alan, alt bilgi</text>
      <text class="t-xs t-muted" x="648" y="244">betik</text>
      <text class="t-xs t-danger" x="648" y="260">gizli talimat</text>
    </svg>
  </DiagramFrame>
</template>
