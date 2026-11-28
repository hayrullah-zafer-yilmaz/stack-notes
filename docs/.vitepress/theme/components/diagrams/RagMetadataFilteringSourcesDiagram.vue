<template>
  <DiagramFrame caption="Bir RAG isteğinde filtre koşullarının kaynakları. Oturumdan gelen kiracı ve yetki koşulları zorunludur ve hiçbir zaman gevşetilmez. Sistem varsayılanları, arayüz seçimleri ve sorgudan çıkarılan koşullar isteğe bağlıdır; sonuç kalmazsa sabit bir sırayla gevşetilir ve kullanıcıya bildirilir. İki grup VE ile birleşir ve hattaki her getirme yoluna uygulanır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r08i-title r08i-desc">
      <title id="r08i-title">Filtre koşullarının kaynakları ve birleşmesi</title>
      <desc id="r08i-desc">Solda dört kaynak: oturum, sistem varsayılanı, arayüz seçimi ve sorgudan çıkarım. Oturumdan gelen ok zorunlu koşullar kutusuna, diğer üç kaynaktan gelen oklar isteğe bağlı koşullar kutusuna gider. İki kutu VE ile filtreli getirme kutusunda birleşir; filtreli getirme vektör araması, BM25 ve ek sorgular dahil her yola uygulanır ve bağlamı üretir.</desc>
      <defs>
        <marker id="r08i-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="30" width="170" height="44" rx="8" />
      <text class="t-sm t-b t-on-accent" x="105" y="46">Oturum</text>
      <text class="t-xs t-on-accent" x="105" y="63">kiracı, yetki grupları</text>

      <rect class="n-plain" x="20" y="96" width="170" height="44" rx="8" />
      <text class="t-sm t-b" x="105" y="112">Sistem varsayılanı</text>
      <text class="t-xs t-muted" x="105" y="129">yürürlükteki sürüm</text>

      <rect class="n-plain" x="20" y="162" width="170" height="44" rx="8" />
      <text class="t-sm t-b" x="105" y="178">Arayüz seçimi</text>
      <text class="t-xs t-muted" x="105" y="195">birim, tarih aralığı</text>

      <rect class="n-plain" x="20" y="228" width="170" height="44" rx="8" />
      <text class="t-sm t-b" x="105" y="244">Sorgudan çıkarım</text>
      <text class="t-xs t-muted" x="105" y="261">kendi sorgusunu kuran</text>

      <path class="l" d="M190 52 H246" marker-end="url(#r08i-ah)" />
      <path class="l" d="M190 118 L246 170" marker-end="url(#r08i-ah)" />
      <path class="l" d="M190 184 L246 190" marker-end="url(#r08i-ah)" />
      <path class="l" d="M190 250 L246 210" marker-end="url(#r08i-ah)" />

      <rect class="n-accent" x="250" y="25" width="180" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="340" y="46">Zorunlu koşullar</text>
      <text class="t-xs t-on-accent" x="340" y="66">asla gevşetilmez</text>

      <rect class="n-warn" x="250" y="150" width="180" height="80" rx="8" />
      <text class="t-sm t-b t-on-warn" x="340" y="172">İsteğe bağlı koşullar</text>
      <text class="t-xs t-on-warn" x="340" y="192">sonuç yoksa sırayla</text>
      <text class="t-xs t-on-warn" x="340" y="208">gevşetilir, bildirilir</text>

      <path class="l" d="M430 55 L476 110" marker-end="url(#r08i-ah)" />
      <path class="l" d="M430 190 L476 140" marker-end="url(#r08i-ah)" />
      <text class="t-sm t-b" x="452" y="125">VE</text>

      <rect class="n-tip" x="480" y="88" width="220" height="74" rx="8" />
      <text class="t-sm t-b t-on-tip" x="590" y="108">Filtreli getirme</text>
      <text class="t-xs t-on-tip" x="590" y="128">her getirme yoluna:</text>
      <text class="t-xs t-on-tip" x="590" y="145">vektör, BM25, ek sorgular</text>

      <path class="l" d="M590 162 V202" marker-end="url(#r08i-ah)" />
      <rect class="n" x="530" y="206" width="120" height="40" rx="8" />
      <text class="t-sm t-b" x="590" y="226">Bağlam</text>
    </svg>
  </DiagramFrame>
</template>
