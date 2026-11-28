<template>
  <DiagramFrame caption="Aynı sorgunun iki arama türündeki sonucu. Üst satırda anahtar sözcük araması &quot;kargom&quot; ve &quot;gelmedi&quot; sözcüklerini belgelerde birebir arar ve hiçbirini bulamaz; anlamsal arama ise sorguyu ve &quot;Teslimat gecikmesi&quot; belgesini yakın vektörlere çevirdiği için onu bulur. Alt satırda durum tersine döner: XR-200 gibi bir ürün kodunu anahtar sözcük araması birebir bulur, anlamsal arama ise kaçırabilir. İki yöntemi birleştirmeye hibrit arama denir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcc20-title vcc20-desc">
      <title id="vcc20-title">Anahtar sözcük araması ve anlamsal arama</title>
      <desc id="vcc20-desc">İki satır, üç sütun: sorgu, anahtar sözcük araması, anlamsal arama. İlk satırda sorgu "kargom gelmedi": anahtar sözcük araması sonuç bulamaz, anlamsal arama "Teslimat gecikmesi yaşanan siparişler" belgesini bulur. İkinci satırda sorgu "XR-200": anahtar sözcük araması "XR-200 kulaklık kullanım kılavuzu" belgesini bulur, anlamsal arama kaçırabilir.</desc>

      <text class="t-xs t-muted" x="100" y="22">sorgu</text>
      <text class="t-sm t-b" x="330" y="22">Anahtar sözcük araması</text>
      <text class="t-sm t-b" x="580" y="22">Anlamsal arama</text>

      <rect class="n-info" x="20" y="44" width="160" height="96" rx="6" />
      <text class="t-sm t-mono t-b t-on-info" x="100" y="92">kargom gelmedi</text>
      <rect class="n-danger" x="210" y="44" width="240" height="96" rx="6" />
      <text class="t-sm t-b t-on-danger" x="330" y="70">sonuç yok</text>
      <text class="t-xs t-on-danger" x="330" y="94">"kargom" ve "gelmedi" hiçbir</text>
      <text class="t-xs t-on-danger" x="330" y="112">belgede birebir geçmiyor</text>
      <rect class="n-tip" x="470" y="44" width="230" height="96" rx="6" />
      <text class="t-sm t-b t-on-tip" x="585" y="70">bulundu</text>
      <text class="t-xs t-on-tip" x="585" y="94">Teslimat gecikmesi yaşanan</text>
      <text class="t-xs t-on-tip" x="585" y="112">siparişler için ne yapmalıyım?</text>

      <rect class="n-info" x="20" y="164" width="160" height="96" rx="6" />
      <text class="t-sm t-mono t-b t-on-info" x="100" y="212">XR-200</text>
      <rect class="n-tip" x="210" y="164" width="240" height="96" rx="6" />
      <text class="t-sm t-b t-on-tip" x="330" y="190">bulundu</text>
      <text class="t-xs t-on-tip" x="330" y="214">XR-200 kulaklık</text>
      <text class="t-xs t-on-tip" x="330" y="232">kullanım kılavuzu</text>
      <rect class="n-warn" x="470" y="164" width="230" height="96" rx="6" />
      <text class="t-sm t-b t-on-warn" x="585" y="190">kaçırabilir</text>
      <text class="t-xs t-on-warn" x="585" y="214">kodun anlamı yok, yalnızca</text>
      <text class="t-xs t-on-warn" x="585" y="232">birebir yazımı önemli</text>

      <text class="t-xs t-muted" x="360" y="284">İki yöntem birbirinin açığını kapatır: hibrit arama.</text>
    </svg>
  </DiagramFrame>
</template>
