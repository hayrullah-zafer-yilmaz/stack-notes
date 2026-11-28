<template>
  <DiagramFrame caption="Yapay zekadaki dört büyük yaklaşım değişimi. Her adımda bilginin daha büyük bir kısmı insanın elinden alınıp veriden öğrenilmeye bırakıldı. Kutuların altındaki notlar, geçişi tetikleyen gelişmelerdir. Yıllar kabadır: eski yaklaşımlar ortadan kalkmadı, yenileriyle birlikte kullanılmaya devam ediyor.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="yza6-title yza6-desc">
      <title id="yza6-title">Kurallardan temel modellere yaklaşım değişimleri</title>
      <desc id="yza6-desc">Soldan sağa dört kutu: kurallar (1950'ler–1980'ler, bilgiyi uzman yazar), istatistiksel öğrenme (1990'lar–2000'ler, kuralı veri bulur ama özellikleri insan seçer), derin öğrenme (2012 ve sonrası, özellikleri de ağ öğrenir), temel modeller (2018 ve sonrası, tek büyük model çok sayıda görev). Geçişlerin altında tetikleyiciler: kuralların yetmemesi ve verinin çoğalması; GPU'lar ve büyük veri kümeleri; Transformer ve ölçekleme. En altta soldan sağa, insan bilgisinden veri ve hesaplamaya doğru bir ok.</desc>
      <defs>
        <marker id="yza6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="30" width="156" height="150" rx="6" />
      <text class="t-b" x="88" y="58">Kurallar</text>
      <text class="t-xs t-muted" x="88" y="80">1950'ler–1980'ler</text>
      <text class="t-sm" x="88" y="114">Bilgiyi uzman yazar</text>
      <text class="t-xs t-muted" x="88" y="140">mantık, arama,</text>
      <text class="t-xs t-muted" x="88" y="156">EĞER–İSE kuralları</text>

      <rect class="n-info" x="191" y="30" width="156" height="150" rx="6" />
      <text class="t-b t-on-info" x="269" y="50">İstatistiksel</text>
      <text class="t-b t-on-info" x="269" y="68">öğrenme</text>
      <text class="t-xs t-on-info" x="269" y="88">1990'lar–2000'ler</text>
      <text class="t-sm t-on-info" x="269" y="114">Kuralı veri bulur</text>
      <text class="t-xs t-on-info" x="269" y="140">ama özellikleri</text>
      <text class="t-xs t-on-info" x="269" y="156">insan seçer</text>

      <rect class="n-tip" x="372" y="30" width="156" height="150" rx="6" />
      <text class="t-b t-on-tip" x="450" y="58">Derin öğrenme</text>
      <text class="t-xs t-on-tip" x="450" y="80">2012 ve sonrası</text>
      <text class="t-sm t-on-tip" x="450" y="114">Özellikleri de</text>
      <text class="t-sm t-on-tip" x="450" y="132">ağ kendisi öğrenir</text>
      <text class="t-xs t-on-tip" x="450" y="156">görüntü, ses, metin</text>

      <rect class="n-accent" x="553" y="30" width="156" height="150" rx="6" />
      <text class="t-b t-on-accent" x="631" y="58">Temel modeller</text>
      <text class="t-xs t-on-accent" x="631" y="80">2018 ve sonrası</text>
      <text class="t-sm t-on-accent" x="631" y="114">Tek büyük model,</text>
      <text class="t-sm t-on-accent" x="631" y="132">çok sayıda görev</text>
      <text class="t-xs t-on-accent" x="631" y="156">LLM'ler ve benzerleri</text>

      <path class="l" d="M166 105 H187" marker-end="url(#yza6-ah)" />
      <path class="l" d="M347 105 H368" marker-end="url(#yza6-ah)" />
      <path class="l" d="M528 105 H549" marker-end="url(#yza6-ah)" />

      <path class="l l-dash" d="M178.5 186 V202" />
      <path class="l l-dash" d="M359.5 186 V202" />
      <path class="l l-dash" d="M540.5 186 V202" />
      <text class="t-xs t-b" x="178.5" y="216">Kurallar yetmez,</text>
      <text class="t-xs t-muted" x="178.5" y="232">veri çoğalır</text>
      <text class="t-xs t-b" x="359.5" y="216">GPU'lar,</text>
      <text class="t-xs t-muted" x="359.5" y="232">büyük veri kümeleri</text>
      <text class="t-xs t-b" x="540.5" y="216">Transformer,</text>
      <text class="t-xs t-muted" x="540.5" y="232">ölçekleme</text>

      <text class="t-xs t-muted t-start" x="10" y="272">Daha çok insan bilgisi</text>
      <path class="l" d="M160 272 H540" marker-end="url(#yza6-ah)" />
      <text class="t-xs t-muted t-end" x="710" y="272">Daha çok veri ve hesaplama</text>
    </svg>
  </DiagramFrame>
</template>
