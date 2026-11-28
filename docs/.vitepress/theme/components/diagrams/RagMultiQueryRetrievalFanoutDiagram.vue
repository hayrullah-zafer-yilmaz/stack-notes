<template>
  <DiagramFrame caption="Çoklu sorguyla getirmenin akışı, tatil sorusu üzerinde. LLM aynı soruyu belgelerin sözcükleriyle soran üç sorgu yazıyor; özgün soru da listede kalıyor. Her sorgu ayrı bir arama; aramalar birbirinden bağımsız olduğu için paralel çalışabilir. Sonuçlar RRF ya da tekil birleşimle tek listeye iniyor, uzlaşma kuralı birinci parçanın en az iki sorgudan gelip gelmediğine bakıyor ve bağlama ilk k parça giriyor.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="r07i-title r07i-desc">
      <title id="r07i-title">Bir sorudan dört sorgu, dört arama ve tek bir bağlam</title>
      <desc id="r07i-desc">Soldan sağa akış. Kullanıcı sorusu, Tatile çıkacağım, kimden onay almam gerekiyor, sorgu üreten LLM'e gidiyor. LLM'den dört kutuya ok çıkıyor: özgün soru, BM25 sonucu boş; İzin talepleri kime iletilir, sonuç izin 3, izin 1, izin 2; İzin onayını yönetici mi verir, sonuç uzaktan 1, izin 3, izin 1; İzin başvurusu kime yapılır, sonuç izin 3, izin 1, izin 2. Dört kutudan birleştirme kutusuna ok gidiyor: RRF ile ilk k, ya da tekil birleşim. Ardından uzlaşma kuralı, birinci parça en az iki sorguda mı, ve en sonda bağlam, ilk k parça.</desc>
      <defs>
        <marker id="r07i-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="15" y="103" width="120" height="80" rx="8" />
      <text class="t-xs t-muted" x="75" y="122">soru</text>
      <text class="t-xs" x="75" y="141">Tatile çıkacağım,</text>
      <text class="t-xs" x="75" y="157">kimden onay almam</text>
      <text class="t-xs" x="75" y="173">gerekiyor?</text>

      <path class="l" d="M135 143 H155" marker-end="url(#r07i-ah)" />
      <rect class="n-accent" x="159" y="113" width="100" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="209" y="135">LLM</text>
      <text class="t-xs t-on-accent" x="209" y="155">sorgu üretir</text>

      <text class="t-xs t-muted" x="410" y="18">N + 1 sorgu, N + 1 arama</text>
      <path class="l" d="M259 143 L286 53" marker-end="url(#r07i-ah)" />
      <path class="l" d="M259 143 L286 113" marker-end="url(#r07i-ah)" />
      <path class="l" d="M259 143 L286 173" marker-end="url(#r07i-ah)" />
      <path class="l" d="M259 143 L286 233" marker-end="url(#r07i-ah)" />

      <rect class="n" x="290" y="30" width="240" height="46" rx="6" />
      <text class="t-xs t-b" x="410" y="45">özgün soru</text>
      <text class="t-xs t-mono t-muted" x="410" y="62">BM25: (boş)</text>

      <rect class="n-info" x="290" y="90" width="240" height="46" rx="6" />
      <text class="t-xs t-on-info" x="410" y="105">İzin talepleri kime iletilir?</text>
      <text class="t-xs t-mono t-on-info" x="410" y="122">izin#3  izin#1  izin#2</text>

      <rect class="n-info" x="290" y="150" width="240" height="46" rx="6" />
      <text class="t-xs t-on-info" x="410" y="165">İzin onayını yönetici mi verir?</text>
      <text class="t-xs t-mono t-on-info" x="410" y="182">uzaktan#1  izin#3  izin#1</text>

      <rect class="n-info" x="290" y="210" width="240" height="46" rx="6" />
      <text class="t-xs t-on-info" x="410" y="225">İzin başvurusu kime yapılır?</text>
      <text class="t-xs t-mono t-on-info" x="410" y="242">izin#3  izin#1  izin#2</text>

      <path class="l" d="M530 53 L551 113" marker-end="url(#r07i-ah)" />
      <path class="l" d="M530 113 L551 133" marker-end="url(#r07i-ah)" />
      <path class="l" d="M530 173 L551 153" marker-end="url(#r07i-ah)" />
      <path class="l" d="M530 233 L551 173" marker-end="url(#r07i-ah)" />

      <rect class="n-strong" x="555" y="98" width="150" height="90" rx="8" />
      <text class="t-sm t-b" x="630" y="120">birleştir</text>
      <text class="t-xs" x="630" y="143">RRF → ilk k</text>
      <text class="t-xs t-muted" x="630" y="163">ya da tekil birleşim</text>

      <path class="l" d="M630 188 V214" marker-end="url(#r07i-ah)" />
      <rect class="n-warn" x="555" y="218" width="150" height="50" rx="8" />
      <text class="t-xs t-b t-on-warn" x="630" y="235">uzlaşma kuralı</text>
      <text class="t-xs t-on-warn" x="630" y="253">birinci en az 2 sorguda</text>

      <path class="l" d="M630 268 V286" marker-end="url(#r07i-ah)" />
      <rect class="n-tip" x="555" y="290" width="150" height="34" rx="8" />
      <text class="t-xs t-b t-on-tip" x="630" y="307">bağlam: ilk k parça</text>

      <text class="t-xs t-muted" x="280" y="290">Aramalar birbirinden bağımsızdır, paralel çalışabilir.</text>
      <text class="t-xs t-muted" x="280" y="308">Maliyet: 1 LLM çağrısı, 4 arama, daha büyük bağlam.</text>
    </svg>
  </DiagramFrame>
</template>
