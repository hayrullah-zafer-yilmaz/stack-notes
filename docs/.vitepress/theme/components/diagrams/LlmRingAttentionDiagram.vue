<template>
  <DiagramFrame caption="Ring Attention'da dört GPU bir halka oluşturur. Her GPU kendi token'larının sorgularını (Q) tutar. Anahtar ve değer (K/V) blokları her adımda bir sonraki GPU'ya geçer. Her K/V bloğu, geldiği GPU'nun rengini taşır. Dört adımın sonunda her GPU, kendi sorguları için bütün dizinin dikkatini hesaplamış olur. Tablo, Python örneğindeki çıktının aynısıdır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lmo15-title lmo15-desc">
      <title id="lmo15-title">Ring Attention: K/V bloklarının halkada dolaşması</title>
      <desc id="lmo15-desc">Solda kare biçiminde dizilmiş dört GPU; her birinde bir Q token aralığı ve bir renkli K/V bloğu var, oklar GPU 0'dan 1'e, 2'ye, 3'e ve yeniden 0'a gider. Sağda bir tablo: adım 0'da GPU'lar 0, 1, 2, 3 numaralı blokları tutar; adım 1'de 3, 0, 1, 2; adım 2'de 2, 3, 0, 1; adım 3'te 1, 2, 3, 0.</desc>
      <defs>
        <marker id="lmo15-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="40" width="140" height="84" rx="8" />
      <text class="t-xs t-b t-muted" x="90" y="52">GPU 0</text>
      <rect class="n-strong" x="30" y="64" width="120" height="22" rx="3" />
      <text class="t-xs" x="90" y="75">Q: token 1-2</text>
      <rect class="n-accent" x="30" y="92" width="120" height="22" rx="3" />
      <text class="t-xs t-on-accent" x="90" y="103">K/V bloğu 0</text>
      <rect class="n-plain" x="220" y="40" width="140" height="84" rx="8" />
      <text class="t-xs t-b t-muted" x="290" y="52">GPU 1</text>
      <rect class="n-strong" x="230" y="64" width="120" height="22" rx="3" />
      <text class="t-xs" x="290" y="75">Q: token 3-4</text>
      <rect class="n-info" x="230" y="92" width="120" height="22" rx="3" />
      <text class="t-xs t-on-info" x="290" y="103">K/V bloğu 1</text>
      <rect class="n-plain" x="220" y="180" width="140" height="84" rx="8" />
      <text class="t-xs t-b t-muted" x="290" y="192">GPU 2</text>
      <rect class="n-strong" x="230" y="204" width="120" height="22" rx="3" />
      <text class="t-xs" x="290" y="215">Q: token 5-6</text>
      <rect class="n-tip" x="230" y="232" width="120" height="22" rx="3" />
      <text class="t-xs t-on-tip" x="290" y="243">K/V bloğu 2</text>
      <rect class="n-plain" x="20" y="180" width="140" height="84" rx="8" />
      <text class="t-xs t-b t-muted" x="90" y="192">GPU 3</text>
      <rect class="n-strong" x="30" y="204" width="120" height="22" rx="3" />
      <text class="t-xs" x="90" y="215">Q: token 7-8</text>
      <rect class="n-warn" x="30" y="232" width="120" height="22" rx="3" />
      <text class="t-xs t-on-warn" x="90" y="243">K/V bloğu 3</text>
      <path class="l-accent" d="M160 82 H216" marker-end="url(#lmo15-ah-accent)" />
      <path class="l-accent" d="M290 124 V176" marker-end="url(#lmo15-ah-accent)" />
      <path class="l-accent" d="M220 222 H164" marker-end="url(#lmo15-ah-accent)" />
      <path class="l-accent" d="M90 180 V128" marker-end="url(#lmo15-ah-accent)" />
      <text class="t-xs t-accent" x="190" y="152">K/V halkada</text>
      <text class="t-xs t-accent" x="190" y="166">sağa kayar</text>
      <text class="t-sm t-b" x="545" y="24">GPU'nun elindeki K/V bloğu</text>
      <text class="t-xs t-muted" x="420" y="48">adım</text>
      <text class="t-xs t-b t-muted" x="485" y="48">GPU 0</text>
      <text class="t-xs t-b t-muted" x="547" y="48">GPU 1</text>
      <text class="t-xs t-b t-muted" x="609" y="48">GPU 2</text>
      <text class="t-xs t-b t-muted" x="671" y="48">GPU 3</text>
      <text class="t-sm" x="420" y="74">0</text>
      <rect class="n-accent" x="458" y="60" width="54" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="485" y="74">0</text>
      <rect class="n-info" x="520" y="60" width="54" height="28" rx="3" />
      <text class="t-sm t-on-info" x="547" y="74">1</text>
      <rect class="n-tip" x="582" y="60" width="54" height="28" rx="3" />
      <text class="t-sm t-on-tip" x="609" y="74">2</text>
      <rect class="n-warn" x="644" y="60" width="54" height="28" rx="3" />
      <text class="t-sm t-on-warn" x="671" y="74">3</text>
      <text class="t-sm" x="420" y="110">1</text>
      <rect class="n-warn" x="458" y="96" width="54" height="28" rx="3" />
      <text class="t-sm t-on-warn" x="485" y="110">3</text>
      <rect class="n-accent" x="520" y="96" width="54" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="547" y="110">0</text>
      <rect class="n-info" x="582" y="96" width="54" height="28" rx="3" />
      <text class="t-sm t-on-info" x="609" y="110">1</text>
      <rect class="n-tip" x="644" y="96" width="54" height="28" rx="3" />
      <text class="t-sm t-on-tip" x="671" y="110">2</text>
      <text class="t-sm" x="420" y="146">2</text>
      <rect class="n-tip" x="458" y="132" width="54" height="28" rx="3" />
      <text class="t-sm t-on-tip" x="485" y="146">2</text>
      <rect class="n-warn" x="520" y="132" width="54" height="28" rx="3" />
      <text class="t-sm t-on-warn" x="547" y="146">3</text>
      <rect class="n-accent" x="582" y="132" width="54" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="609" y="146">0</text>
      <rect class="n-info" x="644" y="132" width="54" height="28" rx="3" />
      <text class="t-sm t-on-info" x="671" y="146">1</text>
      <text class="t-sm" x="420" y="182">3</text>
      <rect class="n-info" x="458" y="168" width="54" height="28" rx="3" />
      <text class="t-sm t-on-info" x="485" y="182">1</text>
      <rect class="n-tip" x="520" y="168" width="54" height="28" rx="3" />
      <text class="t-sm t-on-tip" x="547" y="182">2</text>
      <rect class="n-warn" x="582" y="168" width="54" height="28" rx="3" />
      <text class="t-sm t-on-warn" x="609" y="182">3</text>
      <rect class="n-accent" x="644" y="168" width="54" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="671" y="182">0</text>
      <text class="t-xs t-muted" x="545" y="216">4 adımın sonunda her sorgu bloğu</text>
      <text class="t-xs t-muted" x="545" y="232">K/V bloklarının hepsini görmüş olur</text>
      <text class="t-xs" x="360" y="288">Q blokları yerinden kıpırdamaz; yalnızca K/V blokları dolaşır ve aktarım hesaplamayla üst üste bindirilir.</text>
    </svg>
  </DiagramFrame>
</template>
