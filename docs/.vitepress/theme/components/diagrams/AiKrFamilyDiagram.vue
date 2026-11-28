<template>
  <DiagramFrame caption="Üç yakın akraba. Anlamsal ağlar düğüm ve etiketli kenar fikrini getirdi; ontolojiler bu fikre biçimsel, mantık temelli bir anlam kazandırdı; bilgi grafları ise çoğu zaman bir ontolojiyi şema olarak kullanıp milyonlarca gerçek varlık hakkında olgu tuttu. Üçü de aynı çekirdeği paylaşır, bu yüzden sınırları keskin değildir.">
    <svg viewBox="0 0 720 370" role="img" aria-labelledby="yzc6-title yzc6-desc">
      <title id="yzc6-title">Anlamsal ağ, ontoloji ve bilgi grafı karşılaştırması</title>
      <desc id="yzc6-desc">Yan yana üç kart: anlamsal ağ, ontoloji ve bilgi grafı. Her kartta amaç, biçimsellik, ölçek ve örnek satırları vardır. Anlamsal ağdan ontolojiye "biçimselleşti", ontolojiden bilgi grafına "şemayı verir" diye etiketli eğri oklar gider. Kartların altında ortak çekirdeği anlatan bir şerit bulunur: düğümler ve etiketli kenarlar.</desc>
      <defs>
        <marker id="yzc6-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-accent" d="M125 40 C125 20 340 20 350 35" marker-end="url(#yzc6-ah-accent)" />
      <text class="t-xs t-accent" x="238" y="10">biçimselleşti</text>
      <path class="l-accent" d="M370 35 C380 20 595 20 595 35" marker-end="url(#yzc6-ah-accent)" />
      <text class="t-xs t-accent" x="482" y="10">şemayı verir</text>

      <rect class="n" x="20" y="40" width="210" height="240" rx="8" />
      <rect class="n-info" x="20" y="40" width="210" height="46" rx="8" />
      <text class="t-b t-on-info" x="125" y="56">Anlamsal ağ</text>
      <text class="t-xs t-on-info" x="125" y="74">1956'dan beri</text>
      <text class="t-xs t-b t-start" x="32" y="104">Amaç</text>
      <text class="t-xs t-muted t-start" x="32" y="120">kavramları ve belleği</text>
      <text class="t-xs t-muted t-start" x="32" y="134">çizerek modellemek</text>
      <text class="t-xs t-b t-start" x="32" y="158">Biçimsellik</text>
      <text class="t-xs t-muted t-start" x="32" y="174">düşük; bağlantıların</text>
      <text class="t-xs t-muted t-start" x="32" y="188">anlamı çoğu zaman belirsiz</text>
      <text class="t-xs t-b t-start" x="32" y="212">Ölçek</text>
      <text class="t-xs t-muted t-start" x="32" y="228">genellikle küçük ağlar</text>
      <text class="t-xs t-b t-start" x="32" y="252">Örnek</text>
      <text class="t-xs t-muted t-start" x="32" y="268">Quillian'ın ağları, WordNet</text>

      <rect class="n" x="255" y="40" width="210" height="240" rx="8" />
      <rect class="n-accent" x="255" y="40" width="210" height="46" rx="8" />
      <text class="t-b t-on-accent" x="360" y="56">Ontoloji</text>
      <text class="t-xs t-on-accent" x="360" y="74">1990'lardan beri</text>
      <text class="t-xs t-b t-start" x="267" y="104">Amaç</text>
      <text class="t-xs t-muted t-start" x="267" y="120">bir alanın ortak sözlüğünü</text>
      <text class="t-xs t-muted t-start" x="267" y="134">ve kurallarını tanımlamak</text>
      <text class="t-xs t-b t-start" x="267" y="158">Biçimsellik</text>
      <text class="t-xs t-muted t-start" x="267" y="174">yüksek; anlamı mantıkla</text>
      <text class="t-xs t-muted t-start" x="267" y="188">tanımlı (RDFS, OWL)</text>
      <text class="t-xs t-b t-start" x="267" y="212">Ölçek</text>
      <text class="t-xs t-muted t-start" x="267" y="228">düzinelerden yüz bin terime</text>
      <text class="t-xs t-b t-start" x="267" y="252">Örnek</text>
      <text class="t-xs t-muted t-start" x="267" y="268">Gene Ontology, schema.org</text>

      <rect class="n" x="490" y="40" width="210" height="240" rx="8" />
      <rect class="n-tip" x="490" y="40" width="210" height="46" rx="8" />
      <text class="t-b t-on-tip" x="595" y="56">Bilgi grafı</text>
      <text class="t-xs t-on-tip" x="595" y="74">2012'den beri yaygın</text>
      <text class="t-xs t-b t-start" x="502" y="104">Amaç</text>
      <text class="t-xs t-muted t-start" x="502" y="120">gerçek varlıklar hakkında</text>
      <text class="t-xs t-muted t-start" x="502" y="134">olguları saklayıp sorgulamak</text>
      <text class="t-xs t-b t-start" x="502" y="158">Biçimsellik</text>
      <text class="t-xs t-muted t-start" x="502" y="174">değişken; şema çoğu zaman</text>
      <text class="t-xs t-muted t-start" x="502" y="188">bir ontolojiden gelir</text>
      <text class="t-xs t-b t-start" x="502" y="212">Ölçek</text>
      <text class="t-xs t-muted t-start" x="502" y="228">milyonlarca varlık</text>
      <text class="t-xs t-b t-start" x="502" y="252">Örnek</text>
      <text class="t-xs t-muted t-start" x="502" y="268">Wikidata, Google Bilgi Grafı</text>

      <path class="l l-dash" d="M125 280 V306" />
      <path class="l l-dash" d="M360 280 V306" />
      <path class="l l-dash" d="M595 280 V306" />

      <rect class="n-strong" x="20" y="308" width="680" height="46" rx="6" />
      <text class="t-sm t-b" x="360" y="324">Ortak çekirdek</text>
      <text class="t-xs t-muted" x="360" y="342">kavramlar ya da varlıklar düğüm, aralarındaki ilişkiler etiketli kenar olarak yazılır</text>
    </svg>
  </DiagramFrame>
</template>
