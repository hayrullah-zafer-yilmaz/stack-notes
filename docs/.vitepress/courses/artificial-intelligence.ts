import type { Course } from './types'

export const artificialIntelligence: Course = {
  slug: 'artificial-intelligence',
  title: 'Yapay Zeka',
  mark: 'AI',
  summary: 'Yapay zekayı ve büyük dil modellerini temelinden keşfedin.',
  chapters: [
    {
      no: 3,
      slug: '03-fundamentals',
      title: 'Yapay Zeka Temelleri',
      summary:
        'Yapay zekanın ne olduğu, tarihçesi ve türleri; bilgi temsili, akıl yürütme, arama ve planlama, akıllı ajanlar, uygulamalar, etik ve yönetişim.',
      topics: [
        {
          slug: 'artificial-intelligence',
          title: 'Yapay zeka (Artificial Intelligence)',
          summary: 'Yapay zekanın tanımları, amacı ve bilgisayar biliminin içindeki yeri.'
        },
        {
          slug: 'history',
          title: 'Yapay zekanın tarihçesi (History of Artificial Intelligence)',
          summary: 'Turing’den Dartmouth’a, yapay zeka kışlarından derin öğrenme çağına.'
        },
        {
          slug: 'evolution',
          title: 'Yapay zekanın evrimi (AI Evolution)',
          summary: 'Kurallardan veriye, veriden büyük modellere uzanan yaklaşım değişimleri.'
        },
        {
          slug: 'narrow-ai',
          title: 'Dar yapay zeka (Narrow AI)',
          summary: 'Tek bir işte iyi olan sistemler; bugünkü yapay zekanın neredeyse tamamı.'
        },
        {
          slug: 'general-ai',
          title: 'Genel yapay zeka (General AI)',
          summary: 'Her işi öğrenebilen zeka fikri; güçlü ve zayıf yapay zeka ayrımı.'
        },
        {
          slug: 'agi',
          title: 'Yapay genel zeka (AGI)',
          summary: 'AGI’nin tanımları, nasıl ölçülebileceği ve üzerindeki tartışmalar.'
        },
        {
          slug: 'asi',
          title: 'Yapay süper zeka (ASI)',
          summary: 'İnsanı her alanda aşan zeka varsayımı, zeka patlaması ve hizalama sorunu.'
        },
        {
          slug: 'symbolic-ai',
          title: 'Sembolik yapay zeka (Symbolic AI)',
          summary: 'Bilgiyi semboller ve kurallarla temsil eden klasik yaklaşım.'
        },
        {
          slug: 'statistical-ai',
          title: 'İstatistiksel yapay zeka (Statistical AI)',
          summary: 'Belirsizliği olasılıkla ele alan, veriden öğrenen yaklaşım.'
        },
        {
          slug: 'connectionist-ai',
          title: 'Bağlantıcı yapay zeka (Connectionist AI)',
          summary: 'Yapay sinir ağları ve bilginin bağlantı ağırlıklarında saklanması.'
        },
        {
          slug: 'rule-based-systems',
          title: 'Kural tabanlı sistemler (Rule-Based Systems)',
          summary: 'EĞER–İSE kuralları, olgular ve kuralları sırayla işleten döngü.'
        },
        {
          slug: 'expert-systems',
          title: 'Uzman sistemler (Expert Systems)',
          summary: 'Bir uzmanın bilgisini kurallara döken sistemler; MYCIN ve XCON örnekleri.'
        },
        {
          slug: 'knowledge-representation',
          title: 'Bilgi temsili (Knowledge Representation)',
          summary: 'Dünyaya dair bilginin bilgisayarın akıl yürütebileceği biçimde yazılması.'
        },
        {
          slug: 'knowledge-graphs',
          title: 'Bilgi grafları (Knowledge Graphs)',
          summary: 'Varlıkları ve aralarındaki ilişkileri düğüm ve kenarlarla tutan yapılar.'
        },
        {
          slug: 'semantic-networks',
          title: 'Anlamsal ağlar (Semantic Networks)',
          summary: 'Kavramları ve “bir türüdür” gibi ilişkileri ağ olarak çizen temsil.'
        },
        {
          slug: 'ontologies',
          title: 'Ontolojiler (Ontologies)',
          summary: 'Bir alanın kavramlarını, sınıflarını ve kurallarını ortak bir sözlükte toplamak.'
        },
        {
          slug: 'inference-engines',
          title: 'Çıkarım motorları (Inference Engines)',
          summary: 'Bilgi tabanından yeni sonuç üreten bileşen; ileri ve geri zincirleme.'
        },
        {
          slug: 'logical-reasoning',
          title: 'Mantıksal akıl yürütme (Logical Reasoning)',
          summary: 'Önerme mantığı, doğruluk tabloları ve geçerli çıkarım kuralları.'
        },
        {
          slug: 'deductive-reasoning',
          title: 'Tümdengelimli akıl yürütme (Deductive Reasoning)',
          summary: 'Genel kuraldan kesin sonuca; kıyas ve modus ponens.'
        },
        {
          slug: 'inductive-reasoning',
          title: 'Tümevarımlı akıl yürütme (Inductive Reasoning)',
          summary: 'Örneklerden genel kurala; makine öğrenmesinin temelindeki çıkarım.'
        },
        {
          slug: 'abductive-reasoning',
          title: 'Abdüktif akıl yürütme (Abductive Reasoning)',
          summary: 'Gözlemi en iyi açıklayan nedeni bulmak; teşhis ve hata ayıklama.'
        },
        {
          slug: 'search-algorithms',
          title: 'Arama algoritmaları (Search Algorithms)',
          summary: 'Problemi arama olarak kurmak; bilgisiz ve bilgili arama.'
        },
        {
          slug: 'breadth-first-search',
          title: 'Genişlik öncelikli arama (Breadth-First Search)',
          summary: 'Katman katman ilerleyen arama, kuyruk yapısı ve en kısa yol.'
        },
        {
          slug: 'depth-first-search',
          title: 'Derinlik öncelikli arama (Depth-First Search)',
          summary: 'Bir dalın sonuna kadar inen arama, yığın yapısı ve geri izleme.'
        },
        {
          slug: 'a-star-search',
          title: 'A* araması (A* Search)',
          summary: 'Yol maliyeti ile tahmini kalan maliyeti birleştiren en bilinen arama.'
        },
        {
          slug: 'heuristic-search',
          title: 'Sezgisel arama (Heuristic Search)',
          summary: 'Hedefe ne kadar kaldığını tahmin eden fonksiyonlar ve açgözlü arama.'
        },
        {
          slug: 'constraint-satisfaction',
          title: 'Kısıt sağlama problemleri (Constraint Satisfaction Problems)',
          summary: 'Değişkenler, alanlar ve kısıtlar; sudoku ve harita boyama.'
        },
        {
          slug: 'planning-systems',
          title: 'Planlama sistemleri (Planning Systems)',
          summary: 'Hedefe götüren eylem dizisini bulmak; STRIPS ve eylem şemaları.'
        },
        {
          slug: 'decision-making',
          title: 'Karar verme (Decision Making)',
          summary: 'Belirsizlik altında seçim; beklenen fayda ve karar ağaçları.'
        },
        {
          slug: 'state-space-search',
          title: 'Durum uzayı araması (State Space Search)',
          summary: 'Durumlar, eylemler ve geçişlerle problemi bir graf olarak görmek.'
        },
        {
          slug: 'intelligent-agents',
          title: 'Akıllı ajanlar (Intelligent Agents)',
          summary: 'Algılayan ve eyleyen sistemler; ajan fonksiyonu ve ajan programı.'
        },
        {
          slug: 'autonomous-systems',
          title: 'Otonom sistemler (Autonomous Systems)',
          summary: 'İnsan müdahalesi olmadan çalışan sistemler ve özerklik seviyeleri.'
        },
        {
          slug: 'multi-agent-systems',
          title: 'Çok ajanlı sistemler (Multi-Agent Systems)',
          summary: 'Birden fazla ajanın iş birliği, rekabeti ve iletişimi.'
        },
        {
          slug: 'agent-environments',
          title: 'Ajan ortamları (Agent Environments)',
          summary: 'Ortamın özellikleri: gözlemlenebilirlik, belirlenimcilik, dinamiklik.'
        },
        {
          slug: 'agent-rationality',
          title: 'Ajanlarda rasyonellik (Agent Rationality)',
          summary: 'Doğru davranışın ölçüsü; başarım ölçütü ve PEAS tanımı.'
        },
        {
          slug: 'agent-architectures',
          title: 'Ajan mimarileri (Agent Architectures)',
          summary: 'Algıdan eyleme giden yolun düzeni; katmanlı ve BDI mimarileri.'
        },
        {
          slug: 'reactive-agents',
          title: 'Tepkisel ajanlar (Reactive Agents)',
          summary: 'Algıya doğrudan tepki veren basit ve model tabanlı refleks ajanlar.'
        },
        {
          slug: 'goal-based-agents',
          title: 'Hedef tabanlı ajanlar (Goal-Based Agents)',
          summary: 'Eylemlerini bir hedefe ulaşıp ulaşmadığına göre seçen ajanlar.'
        },
        {
          slug: 'utility-based-agents',
          title: 'Fayda tabanlı ajanlar (Utility-Based Agents)',
          summary: 'Sonuçları sayıyla puanlayıp en iyisini seçen ajanlar.'
        },
        {
          slug: 'learning-agents',
          title: 'Öğrenen ajanlar (Learning Agents)',
          summary: 'Deneyimle gelişen ajanlar; eleştirmen, öğrenme ve keşif bileşenleri.'
        },
        {
          slug: 'problem-solving',
          title: 'Yapay zeka ile problem çözme (AI Problem Solving)',
          summary: 'Problemi tanımlamaktan çözümü değerlendirmeye uzanan adımlar.'
        },
        {
          slug: 'applications',
          title: 'Yapay zeka uygulamaları (AI Applications)',
          summary: 'Sağlıktan ulaşıma, dilden görüntüye yapay zekanın kullanıldığı alanlar.'
        },
        {
          slug: 'ethics',
          title: 'Yapay zeka etiği (AI Ethics)',
          summary: 'Önyargı, mahremiyet, sorumluluk ve adalet soruları.'
        },
        {
          slug: 'responsible-ai',
          title: 'Sorumlu yapay zeka (Responsible AI)',
          summary: 'Etik ilkeleri geliştirme sürecinin her adımına taşıyan uygulamalar.'
        },
        {
          slug: 'explainable-ai',
          title: 'Açıklanabilir yapay zeka (Explainable AI)',
          summary: 'Bir modelin kararını neden verdiğini anlamak ve açıklamak.'
        },
        {
          slug: 'governance',
          title: 'Yapay zeka yönetişimi (AI Governance)',
          summary: 'Kurallar, standartlar ve yasalar; AB Yapay Zeka Yasası ve NIST çerçevesi.'
        }
      ]
    },
    {
      no: 10,
      slug: '10-large-language-models',
      title: 'Büyük Dil Modelleri (LLM)',
      summary:
        "LLM'lerin türleri ve anatomisi, bağlam içi öğrenme, metin üretimi ve örnekleme, çıktı kontrolü, mimariler ve model aileleri, ön eğitim, eğitim verisi ve büyük ölçekte eğitim.",
      topics: [
        {
          slug: 'large-language-models',
          title: 'Büyük dil modelleri (Large Language Models)',
          summary: "LLM'in ne olduğu, nasıl çalıştığı ve neleri yapıp neleri yapamadığı."
        },
        {
          slug: 'foundation-models',
          title: 'Temel modeller (Foundation Models)',
          summary: 'Geniş veriyle bir kez eğitilip pek çok işe uyarlanan modeller.'
        },
        {
          slug: 'pretrained-models',
          title: 'Önceden eğitilmiş modeller (Pretrained Models)',
          summary: 'Sıfırdan eğitmek yerine hazır bir modelden başlamanın mantığı.'
        },
        {
          slug: 'base-models',
          title: 'Taban modeller (Base Models)',
          summary: 'Yalnızca metni sürdürmeyi bilen, talimat almamış ham modeller.'
        },
        {
          slug: 'instruction-tuned-models',
          title: 'Talimatla ayarlanmış modeller (Instruction-Tuned Models)',
          summary: 'İstenen işi yapmayı öğrenmiş modeller ve taban modelden farkları.'
        },
        {
          slug: 'chat-models',
          title: 'Sohbet modelleri (Chat Models)',
          summary: 'Mesaj rolleri, sohbet şablonları ve çok turlu konuşma.'
        },
        {
          slug: 'reasoning-models',
          title: 'Akıl yürüten modeller (Reasoning Models)',
          summary: 'Cevap vermeden önce düşünen modeller ve büyük akıl yürütme modelleri.'
        },
        {
          slug: 'multilingual-models',
          title: 'Çok dilli modeller (Multilingual Models)',
          summary: 'Birden fazla dilde çalışan modeller ve Türkçenin durumu.'
        },
        {
          slug: 'open-weight-models',
          title: 'Açık ağırlıklı modeller (Open-Weight Models)',
          summary: 'Ağırlıkları indirilebilen modeller, lisansları ve kullanım alanları.'
        },
        {
          slug: 'closed-weight-models',
          title: 'Kapalı ağırlıklı modeller (Closed-Weight Models)',
          summary: 'Yalnızca API üzerinden kullanılan modeller; avantajlar ve sınırlar.'
        },
        {
          slug: 'model-parameters',
          title: 'Model parametreleri (Model Parameters)',
          summary: 'Modelin öğrendiği sayılar ve "7B", "70B" gibi ifadelerin anlamı.'
        },
        {
          slug: 'model-weights',
          title: 'Model ağırlıkları (Model Weights)',
          summary: 'Ağırlıkların nasıl saklandığı, dosya boyutu ve bellek ihtiyacı.'
        },
        {
          slug: 'model-architecture',
          title: 'Model mimarisi (Model Architecture)',
          summary: "Bir LLM'in parçaları: gömme, Transformer blokları ve çıktı katmanı."
        },
        {
          slug: 'model-layers',
          title: 'Model katmanları (Model Layers)',
          summary: 'Üst üste dizilen bloklar ve her katmanın metni nasıl işlediği.'
        },
        {
          slug: 'hidden-dimensions',
          title: 'Gizli boyut (Hidden Dimensions)',
          summary: "Her token'ı temsil eden vektörün genişliği ve modele etkisi."
        },
        {
          slug: 'attention-heads',
          title: 'Dikkat başlıkları (Attention Heads)',
          summary: 'Dikkat mekanizması, çok başlıklı dikkat ve GQA.'
        },
        {
          slug: 'vocabulary-size',
          title: 'Sözlük boyutu (Vocabulary Size)',
          summary: 'Modelin tanıdığı token sayısı ve Türkçe metne etkisi.'
        },
        {
          slug: 'context-length',
          title: 'Bağlam uzunluğu (Context Length)',
          summary: 'Modelin bir seferde görebildiği token sayısı ve uzun bağlamın bedeli.'
        },
        {
          slug: 'training-tokens',
          title: "Eğitim token'ları (Training Tokens)",
          summary: 'Modelin eğitimde gördüğü metin miktarı ve neden önemli olduğu.'
        },
        {
          slug: 'model-scale',
          title: 'Model ölçeği (Model Scale)',
          summary: 'Parametre, veri ve hesaplamanın birlikte büyümesi.'
        },
        {
          slug: 'scaling-laws',
          title: 'Ölçekleme yasaları (Scaling Laws)',
          summary: 'Kaplan ve Chinchilla yasaları; büyüklük ile başarı arasındaki ilişki.'
        },
        {
          slug: 'emergent-abilities',
          title: 'Ortaya çıkan yetenekler (Emergent Abilities)',
          summary: 'Ölçek büyüyünce beliren yetenekler ve bu iddianın tartışması.'
        },
        {
          slug: 'in-context-learning',
          title: 'Bağlam içi öğrenme (In-Context Learning)',
          summary: "Ağırlıklar değişmeden, yalnızca prompt'taki örneklerle öğrenme."
        },
        {
          slug: 'few-shot-learning',
          title: 'Az örnekle öğrenme (Few-Shot Learning)',
          summary: "Prompt'a birkaç örnek koyarak modele görevi göstermek."
        },
        {
          slug: 'one-shot-learning',
          title: 'Tek örnekle öğrenme (One-Shot Learning)',
          summary: 'Tek bir örnekle biçim ve görev öğretmek.'
        },
        {
          slug: 'zero-shot-learning',
          title: 'Örneksiz öğrenme (Zero-Shot Learning)',
          summary: 'Hiç örnek vermeden yalnızca talimatla görev yaptırmak.'
        },
        {
          slug: 'prompt-based-learning',
          title: 'Prompt tabanlı öğrenme (Prompt-Based Learning)',
          summary: 'Görevleri metin tamamlama olarak yeniden kurmak.'
        },
        {
          slug: 'next-token-prediction',
          title: 'Sonraki token tahmini (Next Token Prediction)',
          summary: "LLM'lerin tek temel işi: sıradaki token'ı tahmin etmek."
        },
        {
          slug: 'autoregressive-modeling',
          title: 'Özbağlanımlı modelleme (Autoregressive Modeling)',
          summary: "Her token'ı öncekilere bakarak tek tek üretmek ve KV önbelleği."
        },
        {
          slug: 'token-probability',
          title: 'Token olasılığı (Token Probability)',
          summary: "Her olası token'a verilen olasılık ve log olasılıklar."
        },
        {
          slug: 'logits',
          title: 'Logit değerleri (Logits)',
          summary: 'Modelin ham çıktı puanları ve olasılığa dönüşmeden önceki hali.'
        },
        {
          slug: 'softmax',
          title: 'Softmax olasılıkları (Softmax Probabilities)',
          summary: 'Logitleri toplamı 1 olan olasılıklara çeviren fonksiyon.'
        },
        {
          slug: 'sampling',
          title: 'Örnekleme (Sampling)',
          summary: 'Olasılık dağılımından token seçmek ve rastgeleliğin rolü.'
        },
        {
          slug: 'greedy-decoding',
          title: 'Açgözlü kod çözme (Greedy Decoding)',
          summary: "Her adımda en olası token'ı seçmek; avantajları ve tuzakları."
        },
        {
          slug: 'temperature',
          title: 'Sıcaklık (Temperature)',
          summary: 'Dağılımı keskinleştiren ya da düzleştiren ayar.'
        },
        {
          slug: 'top-k-sampling',
          title: 'Top-k örnekleme (Top-K Sampling)',
          summary: 'Yalnızca en olası k token arasından seçmek.'
        },
        {
          slug: 'top-p-sampling',
          title: 'Top-p örnekleme (Nucleus Sampling)',
          summary: "Toplam olasılığı p'ye ulaşan en küçük token kümesinden seçmek."
        },
        {
          slug: 'repetition-penalty',
          title: 'Tekrar cezası (Repetition Penalty)',
          summary: "Daha önce geçen token'ların puanını düşürerek tekrarı azaltmak."
        },
        {
          slug: 'frequency-penalty',
          title: 'Sıklık cezası (Frequency Penalty)',
          summary: 'Bir token ne kadar sık geçtiyse o kadar ceza vermek.'
        },
        {
          slug: 'presence-penalty',
          title: 'Varlık cezası (Presence Penalty)',
          summary: "Bir kez geçen her token'a sabit ceza vererek konuyu çeşitlendirmek."
        },
        {
          slug: 'beam-search',
          title: 'Işın araması (Beam Search)',
          summary: 'Birden fazla aday diziyi aynı anda izleyen kod çözme yöntemi.'
        },
        {
          slug: 'stop-sequences',
          title: 'Durdurma dizileri (Stop Sequences)',
          summary: 'Üretimi belirli bir metinde kesmek.'
        },
        {
          slug: 'max-output-tokens',
          title: "En fazla çıktı token'ı (Maximum Output Tokens)",
          summary: 'Cevap uzunluğunu sınırlamak, maliyet ve yarıda kesilen cevaplar.'
        },
        {
          slug: 'structured-output',
          title: 'Yapılandırılmış çıktı (Structured Output)',
          summary: 'Modelden programın okuyabileceği biçimde, şemaya uygun çıktı almak.'
        },
        {
          slug: 'constrained-decoding',
          title: 'Kısıtlı kod çözme (Constrained Decoding)',
          summary: "Geçersiz token'ları üretim sırasında maskelemek."
        },
        {
          slug: 'json-mode',
          title: 'JSON modu (JSON Mode)',
          summary: 'Geçerli JSON üretmeyi garanti eden mod ve şema uyumundan farkı.'
        },
        {
          slug: 'grammar-based-decoding',
          title: 'Dilbilgisi tabanlı kod çözme (Grammar-Based Decoding)',
          summary: 'Biçimsel bir dilbilgisiyle çıktıyı kısıtlamak.'
        },
        {
          slug: 'speculative-decoding',
          title: 'Spekülatif kod çözme (Speculative Decoding)',
          summary: 'Küçük bir taslak modelle üretimi hızlandırmak; destekli üretim.'
        },
        {
          slug: 'gpt-architecture',
          title: 'GPT mimarisi (GPT Architecture)',
          summary: 'Yalnızca kod çözücüden oluşan GPT ailesi ve gelişimi.'
        },
        {
          slug: 'bert-architecture',
          title: 'BERT mimarisi (BERT Architecture)',
          summary: 'Çift yönlü kodlayıcı, maskeli dil modeli ve kullanım alanları.'
        },
        {
          slug: 't5-architecture',
          title: 'T5 mimarisi (T5 Architecture)',
          summary: 'Her görevi metinden metne çeviren kodlayıcı-kod çözücü model.'
        },
        {
          slug: 'llama-architecture',
          title: 'LLaMA mimarisi (LLaMA Architecture)',
          summary: "Meta'nın açık model ailesi; RMSNorm, SwiGLU ve RoPE."
        },
        {
          slug: 'mistral-architecture',
          title: 'Mistral mimarisi (Mistral Architecture)',
          summary: 'Kayan pencere dikkati ve GQA ile verimli modeller.'
        },
        {
          slug: 'mixtral-architecture',
          title: 'Mixtral mimarisi (Mixtral Architecture)',
          summary: "Mistral'in seyrek uzman karışımı modeli."
        },
        {
          slug: 'qwen-architecture',
          title: 'Qwen mimarisi (Qwen Architecture)',
          summary: "Alibaba'nın çok dilli model ailesi."
        },
        {
          slug: 'gemma-architecture',
          title: 'Gemma mimarisi (Gemma Architecture)',
          summary: "Google'ın açık ağırlıklı model ailesi."
        },
        {
          slug: 'phi-architecture',
          title: 'Phi mimarisi (Phi Architecture)',
          summary: "Microsoft'un küçük ama özenle seçilmiş veriyle eğitilen modelleri."
        },
        {
          slug: 'deepseek-architecture',
          title: 'DeepSeek mimarisi (DeepSeek Architecture)',
          summary: 'MLA, ince taneli MoE ve düşük maliyetli eğitim.'
        },
        {
          slug: 'closed-model-architectures',
          title: 'Claude ve Gemini mimarisi (Claude and Gemini Architecture)',
          summary: 'Kapalı modeller hakkında bilinenler ve bilinmeyenler.'
        },
        {
          slug: 'encoder-decoder-models',
          title: 'Kodlayıcı-kod çözücü modeller (Encoder-Decoder Models)',
          summary: 'Girdiyi okuyan ve çıktıyı yazan iki parçalı modeller.'
        },
        {
          slug: 'decoder-only-models',
          title: 'Yalnızca kod çözücü modeller (Decoder-Only Models)',
          summary: "Bugünkü LLM'lerin çoğunun kullandığı tek parçalı yapı."
        },
        {
          slug: 'mixture-of-experts',
          title: 'Uzman karışımı (Mixture of Experts)',
          summary: 'Her token için uzmanların yalnızca bir kısmını çalıştıran yapı.'
        },
        {
          slug: 'expert-and-router-networks',
          title: 'Uzman ve yönlendirici ağlar (Expert and Router Networks)',
          summary: "Uzmanların ne öğrendiği ve yönlendiricinin token'ları nasıl dağıttığı."
        },
        {
          slug: 'sparse-and-dense-models',
          title: 'Seyrek ve yoğun modeller (Sparse Activation and Dense Models)',
          summary: "Her token'da tüm parametreleri ya da bir kısmını kullanan modeller."
        },
        {
          slug: 'multimodal-llms',
          title: "Çok modlu LLM'ler (Multimodal LLMs)",
          summary: 'Metnin yanında görüntü ve ses anlayan modeller.'
        },
        {
          slug: 'small-language-models',
          title: 'Küçük dil modelleri (SLM)',
          summary: 'Telefonda ve dizüstünde çalışabilen küçük modeller.'
        },
        {
          slug: 'pretraining',
          title: 'Ön eğitim (Pretraining)',
          summary: 'Modelin büyük metin derleminden dili öğrendiği ilk aşama.'
        },
        {
          slug: 'continued-pretraining',
          title: 'Sürdürülen ön eğitim (Continued Pretraining)',
          summary: 'Hazır bir modelin ön eğitimine yeni veriyle devam etmek.'
        },
        {
          slug: 'domain-adaptive-pretraining',
          title: 'Alana uyarlanmış ön eğitim (Domain-Adaptive Pretraining)',
          summary: 'Modeli tıp, hukuk gibi bir alanın metinleriyle uyarlamak.'
        },
        {
          slug: 'task-adaptive-pretraining',
          title: 'Göreve uyarlanmış ön eğitim (Task-Adaptive Pretraining)',
          summary: 'Modeli hedef görevin etiketsiz verisiyle uyarlamak.'
        },
        {
          slug: 'instruction-tuning',
          title: 'Talimat ayarı (Instruction Tuning)',
          summary: 'Talimat ve cevap çiftleriyle modele istenen işi yapmayı öğretmek.'
        },
        {
          slug: 'supervised-fine-tuning',
          title: 'Denetimli ince ayar (SFT)',
          summary: 'Etiketli örneklerle ince ayar ve sohbet modellerindeki yeri.'
        },
        {
          slug: 'data-curation',
          title: 'Veri küratörlüğü (Data Curation)',
          summary: 'Eğitim verisini toplamak, seçmek ve dengelemek.'
        },
        {
          slug: 'dataset-filtering',
          title: 'Veri kümesi filtreleme (Dataset Filtering)',
          summary: 'Düşük kaliteli, zararlı ve gereksiz metinleri ayıklamak.'
        },
        {
          slug: 'data-deduplication',
          title: 'Yinelenen verinin ayıklanması (Data Deduplication)',
          summary: 'Aynı ya da çok benzer metinleri bulup çıkarmak.'
        },
        {
          slug: 'data-contamination',
          title: 'Veri kirlenmesi (Data Contamination)',
          summary: 'Test sorularının eğitim verisine sızması ve sonuçlara etkisi.'
        },
        {
          slug: 'training-corpus',
          title: 'Eğitim derlemi (Training Corpus)',
          summary: 'Modelin eğitildiği metinlerin kaynakları ve karışımı.'
        },
        {
          slug: 'tokenization-pipeline',
          title: 'Tokenizasyon hattı (Tokenization Pipeline)',
          summary: "Metnin token kimliklerine dönüşmesi; BPE ve özel token'lar."
        },
        {
          slug: 'distributed-training',
          title: 'Dağıtık eğitim (Distributed Training)',
          summary: "Bir modeli birden fazla GPU'da eğitmenin temel fikirleri."
        },
        {
          slug: 'data-parallelism',
          title: 'Veri paralelliği (Data Parallelism)',
          summary: "Her GPU'ya modelin bir kopyasını ve verinin bir parçasını vermek."
        },
        {
          slug: 'model-parallelism',
          title: 'Model paralelliği (Model Parallelism)',
          summary: "Tek GPU'ya sığmayan modeli GPU'lara bölmek."
        },
        {
          slug: 'pipeline-parallelism',
          title: 'Ardışık düzen paralelliği (Pipeline Parallelism)',
          summary: "Katmanları GPU'lara dağıtıp bir üretim bandı gibi çalıştırmak."
        },
        {
          slug: 'tensor-parallelism',
          title: 'Tensör paralelliği (Tensor Parallelism)',
          summary: "Tek bir katmanın matrislerini GPU'lara bölmek."
        },
        {
          slug: 'sequence-parallelism',
          title: 'Dizi paralelliği (Sequence Parallelism)',
          summary: "Token dizisini GPU'lara bölerek bellekten tasarruf etmek."
        },
        {
          slug: 'context-parallelism',
          title: 'Bağlam paralelliği (Context Parallelism)',
          summary: "Çok uzun bağlamları GPU'lara dağıtarak eğitmek."
        },
        {
          slug: 'zero-optimization',
          title: 'ZeRO optimizasyonu (ZeRO Optimization)',
          summary: 'Optimize edici durumunu, gradyanları ve ağırlıkları paylaştırmak.'
        },
        {
          slug: 'gradient-checkpointing',
          title: 'Gradyan kontrol noktaları (Gradient Checkpointing)',
          summary: 'Ara sonuçları yeniden hesaplayarak bellekten tasarruf etmek.'
        },
        {
          slug: 'gradient-accumulation',
          title: 'Gradyan biriktirme (Gradient Accumulation)',
          summary: 'Küçük parçalarla büyük toplu iş (batch) etkisi elde etmek.'
        },
        {
          slug: 'mixed-precision-training',
          title: 'Karma hassasiyetli eğitim (Mixed Precision Training)',
          summary: 'FP32, FP16, BF16 ve FP8 ile hızlı ve az bellekli eğitim.'
        },
        {
          slug: 'training-stability',
          title: 'Eğitim kararlılığı (Training Stability)',
          summary: 'Kayıp sıçramaları, patlayan gradyanlar ve önlemleri.'
        },
        {
          slug: 'loss-monitoring',
          title: 'Kayıp izleme (Loss Monitoring)',
          summary: 'Eğitim ve doğrulama kaybını izlemek ve eğrileri okumak.'
        },
        {
          slug: 'training-checkpoints',
          title: 'Eğitim kontrol noktaları (Training Checkpoints)',
          summary: 'Eğitimi kaydetmek, kaldığı yerden sürdürmek ve sürüm seçmek.'
        },
        {
          slug: 'model-evaluation',
          title: 'Model değerlendirme ve doğrulama (Model Evaluation and Validation)',
          summary: 'Kıyaslama testleri, doğrulama kümeleri ve değerlendirmenin tuzakları.'
        }
      ]
    },
    {
      no: 15,
      slug: '15-prompt-engineering',
      title: 'Prompt Mühendisliği (Prompt Engineering)',
      summary:
        "Prompt'un yapısı ve mesaj rolleri, talimat ve bağlam tasarımı, örnekli prompt'lar, akıl yürütme teknikleri, yapılandırılmış çıktı ve araç çağırma, çok modlu prompt'lar, iyileştirme, test ve prompt güvenliği.",
      topics: [
        {
          slug: 'prompt-engineering-fundamentals',
          title: 'Prompt mühendisliğinin temelleri (Prompt Engineering Fundamentals)',
          summary: "Prompt mühendisliğinin ne olduğu, neden gerektiği ve bir prompt'un modele nasıl ulaştığı."
        },
        {
          slug: 'prompt-design',
          title: 'Prompt tasarımı (Prompt Design)',
          summary: 'İyi bir prompt tasarlamanın adımları: hedef, okur, başarı ölçütü ve yineleme.'
        },
        {
          slug: 'prompt-structure',
          title: 'Prompt yapısı (Prompt Structure)',
          summary: "Bir prompt'un parçaları: rol, görev, bağlam, girdi, örnekler ve çıktı biçimi."
        },
        {
          slug: 'system-prompts',
          title: "Sistem prompt'ları (System Prompts)",
          summary: 'Modelin bütün sohbet boyunca uyacağı kuralları veren sistem mesajı.'
        },
        {
          slug: 'developer-prompts',
          title: "Geliştirici prompt'ları (Developer Prompts)",
          summary: 'Geliştirici rolü, mesajlar arasındaki yetki sırası ve uygulama kuralları.'
        },
        {
          slug: 'user-prompts',
          title: "Kullanıcı prompt'ları (User Prompts)",
          summary: 'Kullanıcı mesajının yeri, güvenilmeyen girdi olarak ele alınması ve iyi kullanıcı mesajları.'
        },
        {
          slug: 'assistant-messages',
          title: 'Asistan mesajları (Assistant Messages)',
          summary: 'Modelin önceki cevapları, sohbet geçmişi ve cevabın başını önceden yazmak.'
        },
        {
          slug: 'role-based-prompting',
          title: 'Rol tabanlı prompt (Role-Based Prompting)',
          summary: 'Modele bir uzman rolü vermek: ne zaman yardımcı olur, ne zaman olmaz.'
        },
        {
          slug: 'persona-prompting',
          title: "Persona prompt'u (Persona Prompting)",
          summary: 'Modelin konuşma kişiliğini tanımlamak: ton, üslup ve tutarlılık.'
        },
        {
          slug: 'instruction-design',
          title: 'Talimat tasarımı (Instruction Design)',
          summary: 'Açık, ölçülebilir ve tek anlamlı talimatlar yazmak.'
        },
        {
          slug: 'context-design',
          title: 'Bağlam tasarımı (Context Design)',
          summary: 'Modele hangi bilginin, hangi sırayla ve ne kadar verileceğine karar vermek.'
        },
        {
          slug: 'prompt-templates',
          title: 'Prompt şablonları (Prompt Templates)',
          summary: "Sabit metinle değişen parçaları ayıran, yeniden kullanılabilir prompt'lar."
        },
        {
          slug: 'prompt-variables',
          title: 'Prompt değişkenleri (Prompt Variables)',
          summary: 'Şablondaki yer tutucuları güvenle doldurmak ve doğrulamak.'
        },
        {
          slug: 'prompt-formatting',
          title: 'Prompt biçimlendirme (Prompt Formatting)',
          summary: "Başlıklar, listeler ve boşluklarla prompt'u okunur kılmak."
        },
        {
          slug: 'prompt-constraints',
          title: 'Prompt kısıtları (Prompt Constraints)',
          summary: "Uzunluk, kapsam, dil ve üslup sınırlarını prompt'ta tanımlamak."
        },
        {
          slug: 'prompt-delimiters',
          title: 'Prompt ayraçları (Prompt Delimiters)',
          summary: 'Talimatı veriden ayırmak için tırnaklar, etiketler ve işaretler.'
        },
        {
          slug: 'zero-shot-prompting',
          title: 'Örneksiz prompt (Zero-Shot Prompting)',
          summary: 'Yalnızca talimatla görev yaptırmak ve talimatı güçlendirmek.'
        },
        {
          slug: 'one-shot-prompting',
          title: 'Tek örnekli prompt (One-Shot Prompting)',
          summary: 'Tek bir örnekle biçimi göstermek ve örneğin kopyalanma riski.'
        },
        {
          slug: 'few-shot-prompting',
          title: 'Az örnekli prompt (Few-Shot Prompting)',
          summary: 'Örneklerin seçimi, sırası, dengesi ve etiket yanlılıkları.'
        },
        {
          slug: 'chain-of-thought-prompting',
          title: 'Düşünce zinciri (Chain-of-Thought Prompting)',
          summary: 'Modelden ara adımları yazmasını istemek; CoT türleri ve sınırları.'
        },
        {
          slug: 'self-consistency',
          title: 'Öz tutarlılık (Self-Consistency)',
          summary: 'Aynı soruya birçok akıl yürütme ürettirip çoğunluk oyuyla cevap seçmek.'
        },
        {
          slug: 'tree-of-thoughts',
          title: 'Düşünce ağacı (Tree of Thoughts)',
          summary: 'Ara adımları bir ağaçta dallandırıp değerlendirerek çözüm aramak.'
        },
        {
          slug: 'graph-of-thoughts',
          title: 'Düşünce çizgesi (Graph of Thoughts)',
          summary: 'Düşünceleri birleştiren ve iyileştiren çizge yapısında akıl yürütme.'
        },
        {
          slug: 'least-to-most-prompting',
          title: 'En kolaydan en zora prompt (Least-to-Most Prompting)',
          summary: 'Problemi alt problemlere bölüp kolaydan zora doğru çözmek.'
        },
        {
          slug: 'react-prompting',
          title: "ReAct prompt'u (ReAct Prompting)",
          summary: 'Düşünce ve eylemi sırayla yazdırarak araç kullanan akıl yürütme.'
        },
        {
          slug: 'plan-and-solve-prompting',
          title: "Planla ve çöz prompt'u (Plan-and-Solve Prompting)",
          summary: 'Önce plan yazdırıp sonra planı adım adım uygulatmak.'
        },
        {
          slug: 'structured-prompting',
          title: 'Yapılandırılmış prompt (Structured Prompting)',
          summary: "Prompt'u bölümlere ayırıp her bölüme belirli bir iş vermek."
        },
        {
          slug: 'output-formatting',
          title: 'Çıktı biçimlendirme (Output Formatting)',
          summary: 'Cevabın biçimini tanımlamak ve programla okunabilir kılmak.'
        },
        {
          slug: 'json-prompting',
          title: "JSON prompt'u (JSON Prompting)",
          summary: 'Prompt ile JSON çıktısı istemek, doğrulamak ve onarmak.'
        },
        {
          slug: 'xml-prompting',
          title: "XML prompt'u (XML Prompting)",
          summary: "XML etiketleriyle prompt'u bölmek ve etiketli çıktı almak."
        },
        {
          slug: 'markdown-prompting',
          title: "Markdown prompt'u (Markdown Prompting)",
          summary: 'Markdown ile prompt yazmak ve Markdown çıktısını güvenle kullanmak.'
        },
        {
          slug: 'schema-based-prompting',
          title: 'Şema tabanlı prompt (Schema-Based Prompting)',
          summary: 'JSON Schema ile çıktının yapısını tanımlamak ve denetlemek.'
        },
        {
          slug: 'tool-calling-prompts',
          title: "Fonksiyon ve araç çağırma prompt'ları (Function and Tool Calling Prompts)",
          summary: 'Araç tanımları yazmak, modelin araç çağrısını işlemek ve sonucu geri vermek.'
        },
        {
          slug: 'multimodal-prompting',
          title: 'Çok modlu prompt (Multimodal Prompting)',
          summary: "Metni görüntü, ses ve videoyla birlikte veren prompt'lar."
        },
        {
          slug: 'image-prompting',
          title: "Görüntü prompt'u (Image Prompting)",
          summary: 'Görüntüyü anlamak ve görüntü üretmek için prompt yazmak.'
        },
        {
          slug: 'audio-prompting',
          title: "Ses prompt'u (Audio Prompting)",
          summary: "Konuşmayı yazıya dökmek, sesi anlamak ve ses üretmek için prompt'lar."
        },
        {
          slug: 'video-prompting',
          title: "Video prompt'u (Video Prompting)",
          summary: 'Video anlamak ve video üretmek için prompt yazmak.'
        },
        {
          slug: 'prompt-chaining',
          title: 'Prompt zincirleme (Prompt Chaining)',
          summary: 'Bir işi birbirine çıktı veren prompt adımlarına bölmek.'
        },
        {
          slug: 'prompt-routing',
          title: 'Prompt yönlendirme (Prompt Routing)',
          summary: "Gelen isteği sınıflandırıp uygun prompt'a ya da modele göndermek."
        },
        {
          slug: 'prompt-optimization',
          title: 'Prompt iyileştirme (Prompt Optimization)',
          summary: "Prompt'u ölçerek, adım adım ve kontrollü biçimde iyileştirmek."
        },
        {
          slug: 'automatic-prompt-optimization',
          title: 'Otomatik prompt iyileştirme (Automatic Prompt Optimization)',
          summary: "Prompt'ları bir algoritmaya ya da başka bir modele iyileştirtmek."
        },
        {
          slug: 'prompt-compression',
          title: 'Prompt sıkıştırma (Prompt Compression)',
          summary: "Anlamı koruyarak prompt'taki token sayısını azaltmak."
        },
        {
          slug: 'context-compression',
          title: 'Bağlam sıkıştırma (Context Compression)',
          summary: 'Uzun belgeleri ve sohbet geçmişini bağlam penceresine sığdırmak.'
        },
        {
          slug: 'prompt-versioning',
          title: 'Prompt sürümleme (Prompt Versioning)',
          summary: "Prompt'ları kod gibi sürümlemek, karşılaştırmak ve geri almak."
        },
        {
          slug: 'prompt-testing',
          title: 'Prompt testi (Prompt Testing)',
          summary: "Prompt'lar için test kümeleri, denetimler ve gerileme testleri."
        },
        {
          slug: 'prompt-evaluation',
          title: 'Prompt değerlendirme (Prompt Evaluation)',
          summary: 'Prompt çıktılarını ölçütlerle, insanlarla ve modellerle puanlamak.'
        },
        {
          slug: 'prompt-injection',
          title: 'İstem enjeksiyonu (Prompt Injection)',
          summary: 'Doğrudan ve dolaylı enjeksiyon saldırıları ve neden tam çözülemedikleri.'
        },
        {
          slug: 'prompt-leakage',
          title: 'Prompt sızıntısı (Prompt Leakage)',
          summary: "Sistem prompt'unun ve prompt'taki gizli bilgilerin dışarı sızması."
        },
        {
          slug: 'jailbreak-attacks',
          title: 'Jailbreak saldırıları (Jailbreak Attacks)',
          summary: 'Modelin güvenlik kurallarını aşmaya yönelik prompt teknikleri.'
        },
        {
          slug: 'adversarial-prompting',
          title: 'Düşmanca prompt (Adversarial Prompting)',
          summary: 'Modeli yanıltmak için tasarlanmış girdiler ve kırmızı takım çalışması.'
        },
        {
          slug: 'prompt-security',
          title: 'Prompt güvenliği (Prompt Security)',
          summary: 'Katmanlı savunma: ayrım, en az yetki, denetim ve izleme.'
        }
      ]
    },
    {
      no: 16,
      slug: '16-embeddings-and-vector-databases',
      title: 'Gömme Vektörleri ve Vektör Veritabanları (Embeddings and Vector Databases)',
      summary:
        'Gömme vektörlerinin türleri ve modelleri, benzerlik ve uzaklık ölçüleri, anlamsal arama, en yakın komşu araması, vektör veritabanları, hibrit arama ve yeniden sıralama, indeks türleri, ölçekleme ve vektör veritabanı teknolojileri.',
      topics: [
        {
          slug: 'embeddings',
          title: 'Gömme vektörleri (Embeddings)',
          summary: 'Metni ve başka verileri, anlamı koruyan sayı listelerine çevirmek.'
        },
        {
          slug: 'vector-representations',
          title: 'Vektör temsilleri (Vector Representations)',
          summary: 'Veriyi sayı listesi olarak temsil etmenin yolları: one-hot, sayım ve öğrenilmiş vektörler.'
        },
        {
          slug: 'dense-embeddings',
          title: 'Yoğun gömme vektörleri (Dense Embeddings)',
          summary: 'Bütün boyutları dolu, kısa ve öğrenilmiş vektörler.'
        },
        {
          slug: 'sparse-embeddings',
          title: 'Seyrek gömme vektörleri (Sparse Embeddings)',
          summary: 'Çoğu boyutu sıfır olan, sözcüklere bağlı uzun vektörler; TF-IDF ve öğrenilmiş seyrek modeller.'
        },
        {
          slug: 'token-embeddings',
          title: 'Token gömme vektörleri (Token Embeddings)',
          summary: "Bir LLM'in token kimliklerini vektörlere çeviren gömme tablosu."
        },
        {
          slug: 'word-embeddings',
          title: 'Sözcük gömme vektörleri (Word Embeddings)',
          summary: 'Word2vec, GloVe ve fastText; sözcük benzetmeleri ve sınırları.'
        },
        {
          slug: 'sentence-embeddings',
          title: 'Cümle gömme vektörleri (Sentence Embeddings)',
          summary: 'Bir cümlenin tamamını tek bir vektörle temsil etmek; havuzlama ve Sentence-BERT.'
        },
        {
          slug: 'document-embeddings',
          title: 'Belge gömme vektörleri (Document Embeddings)',
          summary: 'Uzun belgeleri parçalara bölmek ve belge düzeyinde vektörler üretmek.'
        },
        {
          slug: 'image-embeddings',
          title: 'Görüntü gömme vektörleri (Image Embeddings)',
          summary: 'Görüntüleri vektöre çevirmek ve benzer görüntüleri bulmak.'
        },
        {
          slug: 'audio-embeddings',
          title: 'Ses gömme vektörleri (Audio Embeddings)',
          summary: 'Ses kayıtlarını, konuşmayı ve konuşmacıları vektörlerle temsil etmek.'
        },
        {
          slug: 'multimodal-embeddings',
          title: 'Çok modlu gömme vektörleri (Multimodal Embeddings)',
          summary: 'Metni ve görüntüyü aynı uzayda buluşturan CLIP tarzı modeller.'
        },
        {
          slug: 'semantic-representations',
          title: 'Anlamsal temsiller (Semantic Representations)',
          summary: 'Anlamın vektörlerde nasıl kodlandığı ve dağılımsal hipotez.'
        },
        {
          slug: 'embedding-dimensions',
          title: 'Gömme boyutları (Embedding Dimensions)',
          summary: 'Vektör uzunluğunun kaliteye, belleğe ve hıza etkisi; kısaltılabilen vektörler.'
        },
        {
          slug: 'embedding-models',
          title: 'Gömme modelleri (Embedding Models)',
          summary: 'Gömme vektörü üreten modeller, nasıl eğitildikleri ve nasıl seçildikleri.'
        },
        {
          slug: 'embedding-spaces',
          title: 'Gömme uzayları (Embedding Spaces)',
          summary: 'Vektörlerin bulunduğu uzayın geometrisi ve farklı modellerin uzayları.'
        },
        {
          slug: 'vector-similarity',
          title: 'Vektör benzerliği (Vector Similarity)',
          summary: 'İki vektörün ne kadar benzediğini ölçmek: benzerlik ve uzaklık ölçüleri.'
        },
        {
          slug: 'cosine-similarity',
          title: 'Kosinüs benzerliği (Cosine Similarity)',
          summary: 'İki vektör arasındaki açıya dayanan benzerlik ölçüsü.'
        },
        {
          slug: 'euclidean-distance',
          title: 'Öklid uzaklığı (Euclidean Distance)',
          summary: 'İki nokta arasındaki düz çizgi uzaklığı ve kosinüs benzerliğiyle ilişkisi.'
        },
        {
          slug: 'manhattan-distance',
          title: 'Manhattan uzaklığı (Manhattan Distance)',
          summary: 'Boyut farklarının mutlak değerlerinin toplamı ve kullanıldığı yerler.'
        },
        {
          slug: 'dot-product-similarity',
          title: 'Nokta çarpımı benzerliği (Dot Product Similarity)',
          summary: 'Hem yönü hem uzunluğu hesaba katan benzerlik ve en büyük iç çarpım araması.'
        },
        {
          slug: 'vector-normalization',
          title: 'Vektör normalleştirme (Vector Normalization)',
          summary: 'Vektörleri birim uzunluğa getirmek ve benzerlik ölçülerini eşitlemek.'
        },
        {
          slug: 'semantic-similarity',
          title: 'Anlamsal benzerlik (Semantic Similarity)',
          summary: 'Anlamca yakınlığı ölçmek, eşik seçmek ve ölçünün sınırlarını bilmek.'
        },
        {
          slug: 'semantic-search',
          title: 'Anlamsal arama (Semantic Search)',
          summary: 'Sözcük eşleşmesi yerine anlama göre arama yapmak.'
        },
        {
          slug: 'nearest-neighbor-search',
          title: 'Benzerlik ve en yakın komşu araması (Similarity and Nearest Neighbor Search)',
          summary: 'Bir sorguya en yakın k vektörü bulma problemi.'
        },
        {
          slug: 'exact-nearest-neighbor-search',
          title: 'Kesin en yakın komşu araması ve düz indeks (Exact Nearest Neighbor Search and Flat Index)',
          summary: 'Bütün vektörleri tek tek karşılaştıran kaba kuvvet araması.'
        },
        {
          slug: 'approximate-nearest-neighbor',
          title: 'Yaklaşık en yakın komşu araması (Approximate Nearest Neighbor, ANN)',
          summary: 'Biraz doğruluktan vazgeçerek aramayı büyük ölçüde hızlandırmak.'
        },
        {
          slug: 'vector-quantization',
          title: 'Vektör nicemleme (Vector Quantization)',
          summary: 'Vektörleri daha az bitle saklamak: skaler, ikili ve kod kitabıyla nicemleme.'
        },
        {
          slug: 'embedding-alignment',
          title: 'Gömme hizalama (Embedding Alignment)',
          summary: 'Farklı uzaylardaki vektörleri eşleştirmek ve dilleri hizalamak.'
        },
        {
          slug: 'embedding-drift',
          title: 'Gömme kayması (Embedding Drift)',
          summary: 'Model ya da veri değiştikçe vektörlerin kayması ve yeniden indeksleme.'
        },
        {
          slug: 'embedding-evaluation',
          title: 'Gömme değerlendirme (Embedding Evaluation)',
          summary: 'Gömme modellerini MTEB gibi testlerle ve kendi verinizle ölçmek.'
        },
        {
          slug: 'vector-databases',
          title: 'Vektör veritabanları (Vector Databases)',
          summary: 'Vektörleri saklayan, indeksleyen ve benzerliğe göre arayan veritabanları.'
        },
        {
          slug: 'vector-indexing',
          title: 'Vektör indeksleme (Vector Indexing)',
          summary: 'Aramayı hızlandıran indeks yapılarının genel resmi.'
        },
        {
          slug: 'vector-storage',
          title: 'Vektör depolama (Vector Storage)',
          summary: 'Vektörlerin bellekte ve diskte saklanması; boyut ve maliyet hesabı.'
        },
        {
          slug: 'vector-retrieval',
          title: 'Vektör getirme (Vector Retrieval)',
          summary: 'Sorgudan sonuç listesine: top-k, eşik ve sonuçların işlenmesi.'
        },
        {
          slug: 'metadata-filtering',
          title: 'Üst veri filtreleme (Metadata Filtering)',
          summary: 'Vektör aramasını tarih, kategori ve yetki gibi alanlarla daraltmak.'
        },
        {
          slug: 'hybrid-search',
          title: 'Hibrit arama (Hybrid Search)',
          summary: 'Anahtar sözcük aramasını ve vektör aramasını birleştirmek.'
        },
        {
          slug: 'dense-retrieval',
          title: 'Yoğun getirme (Dense Retrieval)',
          summary: 'Yoğun vektörlerle belge getirmek; DPR ve benzeri yöntemler.'
        },
        {
          slug: 'sparse-retrieval',
          title: 'Seyrek getirme (Sparse Retrieval)',
          summary: 'Sözcük tabanlı getirme ve öğrenilmiş seyrek modeller.'
        },
        {
          slug: 'full-text-search',
          title: 'Tam metin araması (Full-Text Search)',
          summary: 'Ters indeks, sözcüklere ayırma ve kök bulma ile metin araması.'
        },
        {
          slug: 'bm25',
          title: 'BM25 sıralama fonksiyonu (BM25)',
          summary: 'Terim sıklığı, ters belge sıklığı ve uzunluk düzeltmesiyle belgeleri puanlamak.'
        },
        {
          slug: 'reciprocal-rank-fusion',
          title: 'Karşılıklı sıra birleştirme (Reciprocal Rank Fusion, RRF)',
          summary: 'Farklı aramaların sonuçlarını sıralarına göre birleştirmek.'
        },
        {
          slug: 'reranking',
          title: 'Yeniden sıralama (Reranking)',
          summary: 'İlk aramadan gelen adayları daha güçlü bir modelle yeniden sıralamak.'
        },
        {
          slug: 'bi-encoders',
          title: 'Çift kodlayıcılar (Bi-Encoders)',
          summary: 'Sorguyu ve belgeyi ayrı ayrı vektöre çeviren hızlı modeller.'
        },
        {
          slug: 'cross-encoders',
          title: 'Çapraz kodlayıcılar (Cross-Encoders)',
          summary: 'Sorguyu ve belgeyi birlikte okuyan, daha doğru ama daha yavaş modeller.'
        },
        {
          slug: 'hnsw',
          title: 'HNSW indeksi (Hierarchical Navigable Small World)',
          summary: 'Katmanlı bir yakınlık çizgesiyle hızlı yaklaşık arama.'
        },
        {
          slug: 'ivf',
          title: 'IVF indeksi (Inverted File Index)',
          summary: 'Vektörleri kümelere ayırıp yalnızca yakın kümelerde aramak.'
        },
        {
          slug: 'product-quantization',
          title: 'Çarpım nicemleme (Product Quantization)',
          summary: 'Vektörü parçalara bölüp her parçayı bir kod kitabıyla sıkıştırmak.'
        },
        {
          slug: 'ivf-pq',
          title: 'IVF-PQ indeksi (IVF-PQ)',
          summary: 'Kümelemeyi ve çarpım nicemlemeyi birleştiren, bellek dostu indeks.'
        },
        {
          slug: 'index-optimization',
          title: 'İndeks iyileştirme (Index Optimization)',
          summary: 'İndeks ayarlarını doğruluk, hız ve bellek dengesine göre seçmek.'
        },
        {
          slug: 'index-recall',
          title: 'İndeks duyarlılığı (Index Recall)',
          summary: 'Yaklaşık aramanın gerçek en yakın komşuların ne kadarını bulduğunu ölçmek.'
        },
        {
          slug: 'index-latency',
          title: 'İndeks gecikmesi (Index Latency)',
          summary: 'Arama süresini ölçmek: yüzdelik dilimler, verim ve gecikme bütçesi.'
        },
        {
          slug: 'vector-database-scaling',
          title: 'Vektör veritabanını ölçekleme (Vector Database Scaling)',
          summary: 'Milyonlarca ve milyarlarca vektörde bellek, hız ve maliyet.'
        },
        {
          slug: 'distributed-vector-search',
          title: 'Dağıtık vektör araması (Distributed Vector Search)',
          summary: 'Aramayı birden çok makineye yaymak ve sonuçları birleştirmek.'
        },
        {
          slug: 'vector-database-replication',
          title: 'Vektör veritabanında kopyalama (Vector Database Replication)',
          summary: 'Verinin kopyalarıyla dayanıklılık ve okuma kapasitesi sağlamak.'
        },
        {
          slug: 'vector-database-sharding',
          title: 'Vektör veritabanında parçalama (Vector Database Sharding)',
          summary: 'Veriyi parçalara bölüp makinelere dağıtmak.'
        },
        {
          slug: 'faiss',
          title: 'FAISS kütüphanesi (FAISS)',
          summary: "Meta'nın vektör arama kütüphanesi: indeks türleri ve kullanımı."
        },
        {
          slug: 'chroma',
          title: 'Chroma veritabanı (Chroma)',
          summary: 'Geliştirici dostu, gömülü çalışabilen açık kaynak vektör veritabanı.'
        },
        {
          slug: 'qdrant',
          title: 'Qdrant veritabanı (Qdrant)',
          summary: 'Rust ile yazılmış, filtrelemesi güçlü açık kaynak vektör veritabanı.'
        },
        {
          slug: 'milvus',
          title: 'Milvus veritabanı (Milvus)',
          summary: 'Büyük ölçek için tasarlanmış, dağıtık açık kaynak vektör veritabanı.'
        },
        {
          slug: 'weaviate',
          title: 'Weaviate veritabanı (Weaviate)',
          summary: 'Nesne ve vektörü birlikte saklayan, hibrit aramalı açık kaynak veritabanı.'
        },
        {
          slug: 'pinecone',
          title: 'Pinecone veritabanı (Pinecone)',
          summary: 'Tam yönetilen, sunucusuz bulut vektör veritabanı.'
        },
        {
          slug: 'lancedb',
          title: 'LanceDB veritabanı (LanceDB)',
          summary: 'Lance sütunlu biçimi üzerinde çalışan gömülü vektör veritabanı.'
        },
        {
          slug: 'pgvector',
          title: 'pgvector eklentisi (pgvector)',
          summary: "PostgreSQL'e vektör tipi, uzaklık operatörleri ve vektör indeksleri ekleyen eklenti."
        },
        {
          slug: 'elasticsearch-vector-search',
          title: 'Elasticsearch vektör araması (Elasticsearch Vector Search)',
          summary: "Elasticsearch'te dense_vector alanı, kNN araması ve hibrit arama."
        },
        {
          slug: 'opensearch-vector-search',
          title: 'OpenSearch vektör araması (OpenSearch Vector Search)',
          summary: "OpenSearch'ün k-NN eklentisi, motorları ve sinirsel arama."
        },
        {
          slug: 'redis-vector-search',
          title: 'Redis vektör araması (Redis Vector Search)',
          summary: "Redis'te vektör alanları, indeksler ve düşük gecikmeli arama."
        },
        {
          slug: 'vespa',
          title: 'Vespa arama motoru (Vespa)',
          summary: 'Büyük ölçekte arama, sıralama ve vektör aramasını birleştiren platform.'
        }
      ]
    },
    {
      no: 17,
      slug: '17-retrieval-augmented-generation',
      title: 'Getirmeyle Zenginleştirilmiş Üretim (Retrieval-Augmented Generation, RAG)',
      summary:
        "RAG'in temelleri ve mimarisi, sorgu ve bağlam işleme, cevap ve atıf üretme, belge alımı ve parçalama, indeksi güncel tutma, getirme teknikleri ve sorgu dönüşümleri, yeniden sıralama ve bağlam sıkıştırma, ileri RAG yaklaşımları, üretimde RAG ve RAG değerlendirmesi.",
      topics: [
        {
          slug: 'retrieval-augmented-generation',
          title: 'Getirmeyle zenginleştirilmiş üretim (Retrieval-Augmented Generation)',
          summary: "Bir LLM'e cevaplamadan önce ilgili belgeleri bulup vermek: neden gerekir, ne çözer, ne çözmez."
        },
        {
          slug: 'rag-architecture',
          title: 'RAG mimarisi (RAG Architecture)',
          summary: 'Bir RAG sisteminin bileşenleri: belge deposu, indeks, getirici, prompt kurucu ve LLM.'
        },
        {
          slug: 'rag-pipeline',
          title: 'RAG hattı (RAG Pipeline)',
          summary: 'Çevrim dışı indeksleme hattı ile çevrim içi sorgu hattı ve aralarındaki veri akışı.'
        },
        {
          slug: 'retrieval-pipeline',
          title: 'Getirme hattı (Retrieval Pipeline)',
          summary: 'Sorgudan sıralı parçalara: sorgu işleme, arama, filtreleme, birleştirme ve yeniden sıralama adımları.'
        },
        {
          slug: 'generation-pipeline',
          title: 'Üretim hattı (Generation Pipeline)',
          summary: 'Getirilen parçalardan cevaba: prompt kurma, modeli çağırma, cevabı denetleme ve biçimlendirme.'
        },
        {
          slug: 'knowledge-grounding',
          title: 'Bilgiye dayandırma (Knowledge Grounding)',
          summary: 'Modelin cevabını verilen kaynaklara bağlamak ve kaynakta olmayanı söylememesini sağlamak.'
        },
        {
          slug: 'external-knowledge-retrieval',
          title: 'Dış bilgi getirme (External Knowledge Retrieval)',
          summary: 'Modelin ağırlıklarında olmayan güncel ya da özel bilgiyi dış kaynaklardan getirmek.'
        },
        {
          slug: 'context-injection',
          title: 'Bağlam ekleme (Context Injection)',
          summary: "Getirilen metni prompt'a yerleştirmek: konum, ayraçlar, talimatla veri ayrımı."
        },
        {
          slug: 'document-retrieval',
          title: 'Belge getirme (Document Retrieval)',
          summary: 'Bir sorguya göre bütün belgeleri bulmak ve parça düzeyinde getirmeyle farkı.'
        },
        {
          slug: 'context-retrieval',
          title: 'Bağlam getirme (Context Retrieval)',
          summary: 'Cevap için gereken metni, bağlam penceresine sığacak boyutta ve doğru parçalardan getirmek.'
        },
        {
          slug: 'query-processing',
          title: 'Sorgu işleme (Query Processing)',
          summary: 'Kullanıcının sorusunu aramaya hazırlamak: temizleme, sohbet geçmişini katma, dil ve biçim düzeltme.'
        },
        {
          slug: 'query-understanding',
          title: 'Sorguyu anlama (Query Understanding)',
          summary: 'Sorgunun amacını, varlıklarını, kısıtlarını ve türünü çıkarmak.'
        },
        {
          slug: 'query-embedding',
          title: 'Sorgu gömme (Query Embedding)',
          summary: 'Sorguyu vektöre çevirmek: asimetrik modeller, sorgu önekleri ve önbellek.'
        },
        {
          slug: 'document-embedding',
          title: 'Belge gömme (Document Embedding)',
          summary: 'İndeksleme sırasında parçaları vektöre çevirmek: batch, başlık ekleme ve model değişikliği.'
        },
        {
          slug: 'semantic-retrieval',
          title: 'Anlamsal getirme (Semantic Retrieval)',
          summary: 'Sözcük eşleşmesi yerine anlam benzerliğiyle parça getirmek ve sınırları.'
        },
        {
          slug: 'context-assembly',
          title: 'Bağlamı birleştirme (Context Assembly)',
          summary: 'Getirilen parçaları sıralamak, tekilleştirmek, kırpmak ve token bütçesine sığdırmak.'
        },
        {
          slug: 'context-ranking',
          title: 'Bağlam sıralama (Context Ranking)',
          summary: 'Hangi parçanın bağlamda hangi sırada yer alacağına karar vermek.'
        },
        {
          slug: 'answer-generation',
          title: 'Cevap üretme (Answer Generation)',
          summary: "Bağlama dayalı cevap prompt'u, bilinmeyeni kabul etme ve cevap biçimi."
        },
        {
          slug: 'source-attribution',
          title: 'Kaynak gösterme (Source Attribution)',
          summary: 'Cevaptaki her bilginin hangi belgeden geldiğini kullanıcıya göstermek.'
        },
        {
          slug: 'citation-generation',
          title: 'Atıf üretme (Citation Generation)',
          summary: 'Modelin cümle düzeyinde atıf üretmesi, atıf biçimleri ve atıfların kodla doğrulanması.'
        },
        {
          slug: 'data-ingestion',
          title: 'Veri alımı (Data Ingestion)',
          summary: 'Belgeleri kaynaklarından alıp RAG indeksine kadar taşıyan hattın bütünü.'
        },
        {
          slug: 'document-loading',
          title: 'Belge yükleme (Document Loading)',
          summary: "Dosyalardan, web sayfalarından, veritabanlarından ve API'lerden belge okumak."
        },
        {
          slug: 'document-parsing',
          title: 'Belge ayrıştırma (Document Parsing)',
          summary: 'PDF, HTML, Word ve tabloları metne ve yapıya çevirmek.'
        },
        {
          slug: 'document-extraction',
          title: 'Belgeden bilgi çıkarma (Document Extraction)',
          summary: 'Taranmış belgelerden, tablolardan ve görsellerden metin ve alan çıkarmak.'
        },
        {
          slug: 'document-normalization',
          title: 'Belge normalleştirme (Document Normalization)',
          summary: 'Unicode, boşluk, satır sonu ve biçim farklarını tek bir düzene getirmek.'
        },
        {
          slug: 'document-cleaning',
          title: 'Belge temizleme (Document Cleaning)',
          summary: 'Üst bilgi, alt bilgi, menü, tekrar eden ve anlamsız metni ayıklamak.'
        },
        {
          slug: 'document-preprocessing',
          title: 'Belge ön işleme (Document Preprocessing)',
          summary: 'Ayrıştırmadan parçalamaya kadar olan adımların sırası ve hangisinin ne zaman gerektiği.'
        },
        {
          slug: 'document-metadata',
          title: 'Belge üst verisi (Document Metadata)',
          summary: 'Her parçayla birlikte saklanacak kaynak, tarih, yetki ve başlık bilgileri.'
        },
        {
          slug: 'metadata-extraction',
          title: 'Üst veri çıkarma (Metadata Extraction)',
          summary: 'Üst veriyi dosyadan, metinden kurallarla ya da bir LLM ile çıkarmak.'
        },
        {
          slug: 'document-classification',
          title: 'Belge sınıflandırma (Document Classification)',
          summary: 'Belgeleri türüne, konusuna ya da gizlilik düzeyine göre etiketlemek.'
        },
        {
          slug: 'document-deduplication',
          title: 'Belge tekilleştirme (Document Deduplication)',
          summary: 'Birebir ve neredeyse aynı belgeleri bulup indekse bir kez almak.'
        },
        {
          slug: 'document-versioning',
          title: 'Belge sürümleme (Document Versioning)',
          summary: 'Bir belgenin sürümlerini izlemek ve cevapta doğru sürümü kullanmak.'
        },
        {
          slug: 'document-chunking',
          title: 'Belgeyi parçalama (Document Chunking)',
          summary: 'Belgeleri getirilebilir parçalara bölmek: neden gerekir ve hangi yöntemler vardır.'
        },
        {
          slug: 'chunk-size',
          title: 'Parça boyutu (Chunk Size)',
          summary: 'Parça boyutunun getirme kalitesine, bağlama ve maliyete etkisi.'
        },
        {
          slug: 'chunk-overlap',
          title: 'Parça örtüşmesi (Chunk Overlap)',
          summary: 'Ardışık parçalar arasında metin paylaşmak: ne kazandırır, ne kaybettirir.'
        },
        {
          slug: 'recursive-chunking',
          title: 'Özyinelemeli parçalama (Recursive Chunking)',
          summary: 'Paragraf, satır, cümle ve sözcük sınırlarını sırayla deneyerek bölmek.'
        },
        {
          slug: 'semantic-chunking',
          title: 'Anlamsal parçalama (Semantic Chunking)',
          summary: 'Ardışık cümlelerin anlam benzerliğine bakarak konu değişen yerden bölmek.'
        },
        {
          slug: 'sentence-based-chunking',
          title: 'Cümle tabanlı parçalama (Sentence-Based Chunking)',
          summary: 'Metni cümlelere ayırıp cümleleri parçalara toplamak ve Türkçede cümle sınırı.'
        },
        {
          slug: 'token-based-chunking',
          title: 'Token tabanlı parçalama (Token-Based Chunking)',
          summary: 'Parça boyutunu karakterle değil token ile ölçmek ve modelin sınırına uymak.'
        },
        {
          slug: 'parent-child-chunking',
          title: 'Ebeveyn-çocuk parçalama (Parent-Child Chunking)',
          summary: 'Küçük parçalarla aramak, onları içeren büyük parçaları bağlama koymak.'
        },
        {
          slug: 'hierarchical-chunking',
          title: 'Hiyerarşik parçalama (Hierarchical Chunking)',
          summary: 'Belgenin bölüm, alt bölüm ve paragraf yapısını parçalara taşımak.'
        },
        {
          slug: 'contextual-chunking',
          title: 'Bağlamsal parçalama (Contextual Chunking)',
          summary: 'Her parçaya, belgenin içindeki yerini anlatan kısa bir bağlam eklemek.'
        },
        {
          slug: 'late-chunking',
          title: 'Geç parçalama (Late Chunking)',
          summary: 'Önce belgenin tamamını kodlayıp token vektörlerini sonra parçalara bölmek.'
        },
        {
          slug: 'document-indexing',
          title: 'Belge indeksleme (Document Indexing)',
          summary: 'Parçaları, vektörleri ve üst veriyi aranabilir indekslere yazmak.'
        },
        {
          slug: 'incremental-indexing',
          title: 'Artımlı indeksleme (Incremental Indexing)',
          summary: 'Yalnızca yeni ve değişen belgeleri işleyerek indeksi güncel tutmak.'
        },
        {
          slug: 're-indexing',
          title: 'Yeniden indeksleme (Re-Indexing)',
          summary: 'Gömme modeli ya da parçalama değişince indeksi baştan kurmak ve kesintisiz geçiş.'
        },
        {
          slug: 'document-updates',
          title: 'Belge güncelleme (Document Updates)',
          summary: 'Değişen bir belgenin eski parçalarını yenileriyle tutarlı biçimde değiştirmek.'
        },
        {
          slug: 'document-deletion',
          title: 'Belge silme (Document Deletion)',
          summary: 'Silinen belgenin bütün parçalarını, kopyalarını ve önbellek kayıtlarını kaldırmak.'
        },
        {
          slug: 'dense-retrieval',
          title: "RAG'de yoğun getirme (Dense Retrieval)",
          summary: 'Yoğun getirmenin RAG hattındaki yeri: parça düzeyi, ilk k seçimi ve tipik hatalar.'
        },
        {
          slug: 'sparse-retrieval',
          title: "RAG'de seyrek getirme (Sparse Retrieval)",
          summary: "Seyrek getirmenin RAG'de kurtardığı sorgular: kodlar, adlar ve nadir terimler."
        },
        {
          slug: 'hybrid-retrieval',
          title: 'Hibrit getirme (Hybrid Retrieval)',
          summary: 'Yoğun ve seyrek getirmeyi bir RAG hattında birleştirmek ve ağırlıkları ayarlamak.'
        },
        {
          slug: 'keyword-retrieval',
          title: 'Anahtar sözcükle getirme (Keyword Retrieval)',
          summary: 'Tam eşleşme, ifade araması ve Türkçe ekler karşısında anahtar sözcük araması.'
        },
        {
          slug: 'multi-query-retrieval',
          title: 'Çoklu sorguyla getirme (Multi-Query Retrieval)',
          summary: 'Bir sorudan birkaç farklı sorgu üretip sonuçları birleştirmek.'
        },
        {
          slug: 'query-expansion',
          title: 'Sorgu genişletme (Query Expansion)',
          summary: 'Sorguya eş anlamlılar, ilgili terimler ya da üretilmiş metin eklemek.'
        },
        {
          slug: 'query-rewriting',
          title: 'Sorguyu yeniden yazma (Query Rewriting)',
          summary: 'Belirsiz ya da sohbete bağlı soruyu arama için tek başına anlaşılır bir sorguya çevirmek.'
        },
        {
          slug: 'query-decomposition',
          title: 'Sorguyu alt sorulara bölme (Query Decomposition)',
          summary: 'Karmaşık bir soruyu ayrı ayrı aranabilecek alt sorulara ayırmak.'
        },
        {
          slug: 'query-routing',
          title: 'Sorgu yönlendirme (Query Routing)',
          summary: 'Bir sorguyu doğru indekse, araca ya da hatta yönlendirmek.'
        },
        {
          slug: 'hyde',
          title: 'Varsayımsal belge gömme vektörleri (Hypothetical Document Embeddings, HyDE)',
          summary: 'Önce varsayımsal bir cevap üretip onun vektörüyle aramak.'
        },
        {
          slug: 'parent-document-retrieval',
          title: 'Ebeveyn belge getirme (Parent Document Retrieval)',
          summary: 'Bulunan küçük parça yerine onu içeren büyük parçayı ya da belgeyi bağlama vermek.'
        },
        {
          slug: 'self-query-retrieval',
          title: 'Kendi sorgusunu kuran getirme (Self-Query Retrieval)',
          summary: "Bir LLM'in doğal dildeki sorudan anlamsal sorgu ve üst veri filtresi çıkarması."
        },
        {
          slug: 'metadata-filtering',
          title: "RAG'de üst veri filtreleme (Metadata Filtering)",
          summary: "RAG'de tarih, kaynak ve yetki filtreleri ve filtrenin cevap kalitesine etkisi."
        },
        {
          slug: 'contextual-retrieval',
          title: 'Bağlamsal getirme (Contextual Retrieval)',
          summary: 'Parçalara bağlam ekleyerek hem vektör hem BM25 aramasını iyileştirmek.'
        },
        {
          slug: 'multi-hop-retrieval',
          title: 'Çok adımlı getirme (Multi-Hop Retrieval)',
          summary: 'Cevabı birden çok belgeyi zincirleyerek bulan, adım adım getirme.'
        },
        {
          slug: 'graph-based-retrieval',
          title: 'Graf tabanlı getirme (Graph-Based Retrieval)',
          summary: 'Belgeler ve varlıklar arasındaki bağlantıları izleyerek getirmek.'
        },
        {
          slug: 'reranking',
          title: "RAG'de yeniden sıralama (Reranking)",
          summary: "Yeniden sıralamanın RAG'deki yeri: kaç parça getirilir, kaçı bağlama girer."
        },
        {
          slug: 'cross-encoder-reranking',
          title: 'Çapraz kodlayıcıyla yeniden sıralama (Cross-Encoder Reranking)',
          summary: 'RAG hattına çapraz kodlayıcı eklemek: girdi biçimi, eşik ve gecikme.'
        },
        {
          slug: 'colbert',
          title: 'ColBERT geç etkileşim modeli (ColBERT)',
          summary: "Token düzeyinde vektörlerle MaxSim puanı, ColBERTv2 ve RAG'de kullanımı."
        },
        {
          slug: 'reciprocal-rank-fusion',
          title: "RAG'de karşılıklı sıra birleştirme (Reciprocal Rank Fusion)",
          summary: 'Birden çok getiricinin ve çoklu sorgunun sonuç listelerini RRF ile birleştirmek.'
        },
        {
          slug: 'retrieval-compression',
          title: 'Getirilen bağlamı sıkıştırma (Retrieval and Contextual Compression)',
          summary: 'Getirilen parçalardan yalnızca soruyla ilgili kısmı bırakmak: seçme, özetleme ve token budama.'
        },
        {
          slug: 'lost-in-the-middle',
          title: 'Ortada kaybolma sorunu (Lost-in-the-Middle Problem)',
          summary: 'Uzun bağlamın ortasındaki bilginin daha az kullanılması ve parça sırasının etkisi.'
        },
        {
          slug: 'naive-rag',
          title: 'Basit RAG (Naive RAG)',
          summary: 'Getir, ekle, üret: en basit RAG hattı ve tipik başarısızlıkları.'
        },
        {
          slug: 'advanced-rag',
          title: 'Gelişmiş RAG (Advanced RAG)',
          summary: 'Getirmeden önce ve sonra eklenen iyileştirmelerle kurulan RAG.'
        },
        {
          slug: 'modular-rag',
          title: 'Modüler RAG (Modular RAG)',
          summary: "RAG'i değiştirilebilir modüllerden ve akış kalıplarından kurmak."
        },
        {
          slug: 'agentic-rag',
          title: 'Ajan tabanlı RAG (Agentic RAG)',
          summary: 'Getirmeyi bir aracı olarak kullanan, ne zaman ve neyi arayacağına karar veren ajan.'
        },
        {
          slug: 'adaptive-rag',
          title: 'Uyarlanabilir RAG (Adaptive RAG)',
          summary: 'Sorunun zorluğuna göre getirmesiz, tek adımlı ya da çok adımlı yol seçmek.'
        },
        {
          slug: 'corrective-rag',
          title: 'Düzeltici RAG (Corrective RAG, CRAG)',
          summary: 'Getirilen belgelerin kalitesini değerlendirip gerekirse düzeltmek ya da başka kaynağa gitmek.'
        },
        {
          slug: 'self-rag',
          title: 'Kendini değerlendiren RAG (Self-RAG)',
          summary: 'Modelin ne zaman getireceğine karar verdiği ve kendi cevabını eleştirdiği yaklaşım.'
        },
        {
          slug: 'graphrag',
          title: 'GraphRAG yaklaşımı (GraphRAG)',
          summary: 'Belgelerden bilgi grafı ve topluluk özetleri çıkarıp küresel sorulara cevap vermek.'
        },
        {
          slug: 'knowledge-graph-rag',
          title: 'Bilgi grafıyla RAG (Knowledge Graph RAG)',
          summary: 'Hazır bir bilgi grafını sorgulayarak cevaba yapılandırılmış bilgi eklemek.'
        },
        {
          slug: 'lightrag',
          title: 'LightRAG yaklaşımı (LightRAG)',
          summary: 'Graf ve vektör aramasını iki düzeyli anahtar sözcüklerle birleştiren hafif yaklaşım.'
        },
        {
          slug: 'raptor',
          title: 'RAPTOR yaklaşımı (RAPTOR)',
          summary: 'Parçaları özyinelemeli kümeleyip özetleyerek bir ağaç kurmak ve ağaçta aramak.'
        },
        {
          slug: 'hierarchical-rag',
          title: 'Hiyerarşik RAG (Hierarchical RAG)',
          summary: 'Önce özetlerde, sonra ayrıntılarda arayan çok düzeyli getirme.'
        },
        {
          slug: 'multimodal-rag',
          title: 'Çok modlu RAG (Multimodal RAG)',
          summary: 'Metnin yanında görüntü, tablo, ses ve videoyu getirip kullanmak.'
        },
        {
          slug: 'vision-rag',
          title: 'Görüntü verisiyle RAG (Vision RAG)',
          summary: 'Sayfaları görüntü olarak indekslemek ve görüntüden cevap üretmek.'
        },
        {
          slug: 'audio-rag',
          title: 'Ses verisiyle RAG (Audio RAG)',
          summary: 'Ses kayıtlarını yazıya dökerek ya da doğrudan sesle getirmek.'
        },
        {
          slug: 'video-rag',
          title: 'Video verisiyle RAG (Video RAG)',
          summary: 'Videoyu sahnelere, karelere ve konuşma metnine bölüp getirmek.'
        },
        {
          slug: 'sql-rag',
          title: 'SQL ile RAG (SQL RAG)',
          summary: "Doğal dildeki soruyu SQL'e çevirip yapılandırılmış veriden cevap üretmek."
        },
        {
          slug: 'hybrid-rag',
          title: 'Hibrit RAG (Hybrid RAG)',
          summary: 'Vektör araması, graf ve yapılandırılmış veriyi tek bir cevapta birleştirmek.'
        },
        {
          slug: 'temporal-rag',
          title: 'Zamana duyarlı RAG (Temporal RAG)',
          summary: 'Tarihi, geçerlilik süresini ve güncelliği getirmede ve cevapta hesaba katmak.'
        },
        {
          slug: 'streaming-rag',
          title: 'Akışlı RAG (Streaming RAG)',
          summary: 'Cevabı akış halinde üretmek ve sürekli gelen veriyi indekse almak.'
        },
        {
          slug: 'real-time-rag',
          title: 'Gerçek zamanlı RAG (Real-Time RAG)',
          summary: 'Saniyeler içinde değişen veriyi, indeks gecikmesi olmadan cevaba katmak.'
        },
        {
          slug: 'multi-tenant-rag',
          title: 'Çok kiracılı RAG (Multi-Tenant RAG)',
          summary: 'Birden çok müşterinin verisini aynı sistemde birbirinden yalıtmak.'
        },
        {
          slug: 'domain-specific-rag',
          title: 'Alana özgü RAG (Domain-Specific RAG)',
          summary: 'Hukuk, sağlık ve finans gibi alanlarda terim, kaynak ve doğrulama gereksinimleri.'
        },
        {
          slug: 'enterprise-rag',
          title: 'Kurumsal RAG (Enterprise RAG)',
          summary: 'Yetki, denetim kaydı, veri yönetişimi ve ölçekle kurum içi RAG.'
        },
        {
          slug: 'rag-caching',
          title: "RAG'de önbellekleme (RAG Caching)",
          summary: 'Gömme, getirme, prompt ve cevap düzeyinde önbellek; anlamsal önbellek ve geçersiz kılma.'
        },
        {
          slug: 'rag-evaluation',
          title: 'RAG değerlendirmesi (RAG Evaluation)',
          summary: 'Getirmeyi ve üretimi ayrı ayrı ölçmek: test kümesi, ölçüler ve değerlendirme döngüsü.'
        },
        {
          slug: 'retrieval-evaluation',
          title: 'Getirme değerlendirmesi (Retrieval Evaluation)',
          summary: 'Recall@k, kesinlik, MRR ve nDCG ile getirme aşamasını ölçmek.'
        },
        {
          slug: 'generation-evaluation',
          title: 'Üretim değerlendirmesi (Generation Evaluation)',
          summary: 'Cevabın doğruluğunu, eksiksizliğini ve biçimini ölçmek; LLM ile değerlendirme.'
        },
        {
          slug: 'faithfulness-evaluation',
          title: 'Dayanaklılık ve sadakat değerlendirmesi (Groundedness and Faithfulness Evaluation)',
          summary: 'Cevaptaki her iddianın getirilen bağlamla desteklenip desteklenmediğini ölçmek.'
        },
        {
          slug: 'context-relevance',
          title: 'Bağlam ilgisi (Context Relevance)',
          summary: 'Getirilen bağlamın soruyla ne kadar ilgili olduğunu ölçmek.'
        },
        {
          slug: 'answer-relevance',
          title: 'Cevap ilgisi (Answer Relevance)',
          summary: 'Cevabın sorulan soruya gerçekten cevap verip vermediğini ölçmek.'
        },
        {
          slug: 'citation-accuracy',
          title: 'Atıf doğruluğu (Citation Accuracy)',
          summary: 'Atıfların gerçekten iddiayı desteklediğini ve eksik atıf olmadığını ölçmek.'
        }
      ]
    }
  ]
}
