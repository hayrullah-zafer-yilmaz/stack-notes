<template>
  <DiagramFrame caption="Veri kaymasının iki belirtisi. Eski haftanın sorguları koleksiyondaki belgelerin çevresinde toplanıyor; yeni haftada sorguların bir kısmı koleksiyonda karşılığı olmayan bir bölgeye (kampanya ve indirim soruları) kaydı. Sorguların ağırlık merkezi yer değiştirdi ve en iyi eşleşme skorları düştü. Sağdaki sayılar sayfadaki benzetimden alındı; iki dönem karşılaştırılırken taban çizgisi, konuları aynı olan iki normal haftanın değeridir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcd17-title vcd17-desc">
      <title id="vcd17-title">Sorgu merkezinin kayması ve en iyi eşleşme skorlarının düşmesi</title>
      <desc id="vcd17-desc">Solda bir düzlem. Kare işaretli belgeler kargo, fatura ve şifre bölgelerinde. Eski haftanın sorguları bu bölgelerin yakınında daireler. Yeni haftanın sorgularının çoğu sağ üstte, belgelerden uzak bir kampanya bölgesinde. Eski ve yeni sorgu merkezleri çarpı işaretleriyle gösterilmiş ve aralarında bir ok var. Sağda bir kutu: eski hafta medyan en iyi skor 0,71, 0,5 altı yüzde 0; yeni hafta medyan 0,50, 0,5 altı yüzde 50; merkezler arası kosinüs 0,15, taban çizgisi 0,44.</desc>
      <defs>
        <marker id="vcd17-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="14" width="400" height="272" rx="8" />

      <rect class="n-info" x="70" y="200" width="10" height="10" />
      <rect class="n-info" x="92" y="220" width="10" height="10" />
      <text class="t-xs t-info" x="90" y="246">kargo</text>
      <rect class="n-info" x="70" y="80" width="10" height="10" />
      <rect class="n-info" x="96" y="66" width="10" height="10" />
      <text class="t-xs t-info" x="88" y="52">fatura</text>
      <rect class="n-info" x="200" y="226" width="10" height="10" />
      <rect class="n-info" x="226" y="210" width="10" height="10" />
      <text class="t-xs t-info" x="218" y="254">şifre, uygulama</text>

      <circle class="dot" cx="104" cy="206" r="4" />
      <circle class="dot" cx="84" cy="232" r="4" />
      <circle class="dot" cx="88" cy="96" r="4" />
      <circle class="dot" cx="110" cy="84" r="4" />
      <circle class="dot" cx="214" cy="204" r="4" />
      <circle class="dot" cx="236" cy="230" r="4" />

      <circle class="dot-accent" cx="330" cy="70" r="4" />
      <circle class="dot-accent" cx="352" cy="92" r="4" />
      <circle class="dot-accent" cx="312" cy="96" r="4" />
      <circle class="dot-accent" cx="366" cy="60" r="4" />
      <circle class="dot-accent" cx="340" cy="112" r="4" />
      <circle class="dot-accent" cx="102" cy="214" r="4" />
      <text class="t-xs t-accent" x="340" y="30">kampanya, indirim</text>
      <text class="t-xs t-muted" x="340" y="45">karşılığı olan belge yok</text>

      <path class="l-warn" d="M153 158 L282 115" marker-end="url(#vcd17-ah)" />
      <path class="l" d="M140 152 L152 164 M152 152 L140 164" />
      <text class="t-xs t-b t-start" x="96" y="176">eski merkez</text>
      <path class="l-accent" d="M284 104 L296 116 M296 104 L284 116" />
      <text class="t-xs t-b t-accent t-start" x="296" y="130">yeni merkez</text>
      <text class="t-xs t-warn" x="226" y="150">kayma</text>

      <circle class="dot" cx="40" cy="274" r="4" />
      <text class="t-xs t-start" x="50" y="274">eski hafta</text>
      <circle class="dot-accent" cx="130" cy="274" r="4" />
      <text class="t-xs t-start" x="140" y="274">yeni hafta</text>
      <rect class="n-info" x="216" y="269" width="10" height="10" />
      <text class="t-xs t-start" x="232" y="274">belge</text>

      <rect class="n" x="440" y="14" width="260" height="84" rx="8" />
      <text class="t-sm t-b" x="570" y="34">eski hafta</text>
      <text class="t-xs" x="570" y="58">medyan en iyi skor 0,71</text>
      <text class="t-xs" x="570" y="78">0,5 altında: %0</text>

      <rect class="n-warn" x="440" y="108" width="260" height="84" rx="8" />
      <text class="t-sm t-b t-on-warn" x="570" y="128">yeni hafta</text>
      <text class="t-xs t-on-warn" x="570" y="152">medyan en iyi skor 0,50</text>
      <text class="t-xs t-on-warn" x="570" y="172">0,5 altında: %50</text>

      <rect class="n-accent" x="440" y="202" width="260" height="84" rx="8" />
      <text class="t-sm t-b t-on-accent" x="570" y="222">merkezler arası kosinüs</text>
      <text class="t-xs t-on-accent" x="570" y="246">eski ile yeni: 0,15</text>
      <text class="t-xs t-on-accent" x="570" y="266">taban çizgisi (iki normal hafta): 0,44</text>
    </svg>
  </DiagramFrame>
</template>
