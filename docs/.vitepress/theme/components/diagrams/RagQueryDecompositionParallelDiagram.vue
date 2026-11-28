<template>
  <DiagramFrame caption="Paralel bölme ve bağlam bütçesi, üç parçalık bütçeyle. Bölücü soruyu iki bağımsız alt soruya ayırıyor; bütçe alt sorular arasında paylaşılıyor (2 ve 1). Her alt soru kendi payı kadar parça getiriyor ve bağlama iki konunun parçaları da giriyor. Aynı bütçeyle tek arama, gerekli iki parçadan yalnızca birini buldu.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r07m-title r07m-desc">
      <title id="r07m-title">Bir sorudan iki paralel alt soru ve paylaştırılmış bağlam bütçesi</title>
      <desc id="r07m-desc">Solda soru: Yedi yıllık çalışanım; yıllık iznim kaç gün ve haftada kaç gün evden çalışabilirim. Bölücü LLM'den iki alt soruya ok gidiyor. Alt soru 1, pay 2: Kıdemi yedi yıl olan çalışanın yıllık izni kaç gün; BM25 ilk 2 sonucu izin 1 ve izin 2. Alt soru 2, pay 1: Evden haftada kaç gün çalışabilirim; BM25 ilk 1 sonucu uzaktan 1. İki sonuç sağdaki bağlam kutusunda birleşiyor: izin 1, izin 2, uzaktan 1, toplam 3 parça.</desc>
      <defs>
        <marker id="r07m-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="15" y="70" width="150" height="110" rx="8" />
      <text class="t-xs t-muted" x="90" y="88">soru</text>
      <text class="t-xs" x="90" y="108">Yedi yıllık çalışanım;</text>
      <text class="t-xs" x="90" y="125">yıllık iznim kaç gün ve</text>
      <text class="t-xs" x="90" y="142">haftada kaç gün evden</text>
      <text class="t-xs" x="90" y="159">çalışabilirim?</text>

      <path class="l" d="M165 125 H181" marker-end="url(#r07m-ah)" />
      <rect class="n-accent" x="185" y="95" width="80" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="225" y="118">bölücü</text>
      <text class="t-xs t-on-accent" x="225" y="137">(LLM)</text>

      <path class="l" d="M265 125 L281 65" marker-end="url(#r07m-ah)" />
      <path class="l" d="M265 125 L281 185" marker-end="url(#r07m-ah)" />

      <rect class="n-info" x="285" y="30" width="195" height="70" rx="8" />
      <text class="t-xs t-b t-on-info" x="382" y="48">alt soru 1 · pay 2</text>
      <text class="t-xs t-on-info" x="382" y="67">Kıdemi yedi yıl olan çalışanın</text>
      <text class="t-xs t-on-info" x="382" y="84">yıllık izni kaç gün?</text>

      <rect class="n-info" x="285" y="150" width="195" height="70" rx="8" />
      <text class="t-xs t-b t-on-info" x="382" y="168">alt soru 2 · pay 1</text>
      <text class="t-xs t-on-info" x="382" y="187">Evden haftada kaç gün</text>
      <text class="t-xs t-on-info" x="382" y="204">çalışabilirim?</text>

      <path class="l" d="M480 65 H496" marker-end="url(#r07m-ah)" />
      <path class="l" d="M480 185 H496" marker-end="url(#r07m-ah)" />

      <rect class="n" x="500" y="30" width="100" height="70" rx="8" />
      <text class="t-xs t-b" x="550" y="48">BM25, ilk 2</text>
      <text class="t-xs t-mono" x="550" y="67">izin#1</text>
      <text class="t-xs t-mono" x="550" y="84">izin#2</text>

      <rect class="n" x="500" y="150" width="100" height="70" rx="8" />
      <text class="t-xs t-b" x="550" y="168">BM25, ilk 1</text>
      <text class="t-xs t-mono" x="550" y="192">uzaktan#1</text>

      <path class="l" d="M600 65 L616 100" marker-end="url(#r07m-ah)" />
      <path class="l" d="M600 185 L616 150" marker-end="url(#r07m-ah)" />

      <rect class="n-tip" x="620" y="55" width="85" height="140" rx="8" />
      <text class="t-xs t-b t-on-tip" x="662" y="78">bağlam</text>
      <text class="t-xs t-mono t-on-tip" x="662" y="104">izin#1</text>
      <text class="t-xs t-mono t-on-tip" x="662" y="124">izin#2</text>
      <text class="t-xs t-mono t-on-tip" x="662" y="144">uzaktan#1</text>
      <text class="t-xs t-on-tip" x="662" y="174">3 parça</text>

      <text class="t-xs t-muted" x="360" y="246">Aynı 3 parçalık bütçeyle tek arama: seyahat#1, izin#1, uzaktan#1; izin#2 dışarıda kaldı.</text>
    </svg>
  </DiagramFrame>
</template>
