<template>
  <DiagramFrame caption="Ölçülebilir bir talimatın her ölçütü küçük bir kod denetimine dönüşebilir. Cevap bütün denetimlerden geçerse kabul edilir. Geçemezse ya istek yeniden denenir ya da sık tekrarlanan bir hata varsa talimat düzeltilir. Denetlenemeyen bir talimatın tutulup tutulmadığını ancak elle okuyarak anlayabilirsiniz.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="peb6-title peb6-desc">
      <title id="peb6-title">Talimat ölçütlerini kodla denetleme döngüsü</title>
      <desc id="peb6-desc">Soldan sağa dört kutu: ölçülebilir talimat, model cevabı, kodla denetim ve kabul. Denetim kutusundan aşağıya kırmızı bir ok çıkar ve yeniden dene ya da talimatı düzelt kutusuna gider. Bu kutudan talimat kutusuna kesikli bir ok döner.</desc>
      <defs>
        <marker id="peb6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="peb6-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="peb6-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="30" width="150" height="90" rx="6" />
      <text class="t-sm t-b t-on-accent" x="95" y="52">Talimat</text>
      <text class="t-xs t-on-accent" x="95" y="76">en fazla 3 cümle</text>
      <text class="t-xs t-on-accent" x="95" y="92">"Özet:" ile başla</text>
      <text class="t-xs t-on-accent" x="95" y="108">madde işareti yok</text>

      <rect class="n" x="200" y="30" width="150" height="90" rx="6" />
      <text class="t-sm t-b" x="275" y="52">Model cevabı</text>
      <text class="t-xs t-mono" x="275" y="80">Özet: Kargo iki</text>
      <text class="t-xs t-mono" x="275" y="96">gün gecikti. ...</text>

      <rect class="n-info" x="380" y="30" width="150" height="90" rx="6" />
      <text class="t-sm t-b t-on-info" x="455" y="52">Kodla denetim</text>
      <text class="t-xs t-on-info" x="455" y="76">cümle sayısı ≤ 3</text>
      <text class="t-xs t-on-info" x="455" y="92">startswith("Özet:")</text>
      <text class="t-xs t-on-info" x="455" y="108">satır başında - yok</text>

      <rect class="n-tip" x="560" y="30" width="140" height="90" rx="6" />
      <text class="t-sm t-b t-on-tip" x="630" y="66">Kabul</text>
      <text class="t-xs t-on-tip" x="630" y="88">bütün ölçütler ✓</text>

      <path class="l" d="M170 75 H196" marker-end="url(#peb6-ah)" />
      <path class="l" d="M350 75 H376" marker-end="url(#peb6-ah)" />
      <path class="l-tip" d="M530 75 H556" marker-end="url(#peb6-ah-tip)" />

      <path class="l-danger" d="M455 120 V160" marker-end="url(#peb6-ah-danger)" />
      <text class="t-xs t-danger t-start" x="462" y="140">bir ölçüt ✗</text>

      <rect class="n-danger" x="330" y="164" width="250" height="64" rx="6" />
      <text class="t-sm t-b t-on-danger" x="455" y="186">Yeniden dene ya da</text>
      <text class="t-sm t-b t-on-danger" x="455" y="206">talimatı düzelt</text>

      <path class="l l-dash" d="M330 196 H95 V124" marker-end="url(#peb6-ah)" />
      <text class="t-xs t-muted" x="212" y="184">hata sık tekrarlanıyorsa</text>
    </svg>
  </DiagramFrame>
</template>
