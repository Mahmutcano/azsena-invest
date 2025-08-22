"use client"

import { useState, useEffect } from "react"
import type { Locale } from "@/lib/i18n"

type TranslationData = Record<string, any>

const translations = {
  tr: {
    nav: {
      about: "Hakkımızda",
      development: "Proje Geliştirme",
      management: "Proje Yönetimi",
      agriculture: "Tarım",
      blog: "Blog & Haberler",
      contact: "İletişim",
    },
    whatsapp: {
      message: "Merhaba! Aszena Invest hakkında bilgi almak istiyorum.",
      tooltip: "WhatsApp ile iletişime geçin",
    },
    common: {
      learnMore: "Daha Fazla Bilgi",
      contactUs: "İletişime Geçin",
      getStarted: "Başlayın",
      years: "yıl",
      experience: "deneyim",
      projects: "proje",
      investors: "yatırımcı",
    },
    home: {
      hero: {
        title: "Budapeşte'nin En Değerli Gayrimenkul Yatırımları",
        subtitle:
          "2010'dan beri faaliyet gösteren Aszena Invest, ~30 yıllık ülke tecrübesi ile doğru lokasyonda seçilmiş projeler geliştiren yatırım şirketi.",
        cta: "Yatırım Fırsatlarını Keşfedin",
      },
      features: {
        experience: {
          title: "30+ Yıllık Deneyim",
          description: "Macaristan pazarında derin bilgi birikimi",
        },
        location: {
          title: "Stratejik Lokasyonlar",
          description: "Budapeşte'nin en değerli bölgelerinde projeler",
        },
        expertise: {
          title: "Uzman Ekip",
          description: "Proje geliştirme ve yönetiminde profesyonel hizmet",
        },
      },
    },
    agriculture: {
      title: "Tarım Yatırımları",
      subtitle: "Sürdürülebilir Tarım Yatırımları",
      description: "Macaristan'ın verimli topraklarında sürdürülebilir tarım yatırımları ile geleceğe yatırım yapın",
      hero: {
        title: "Tarım Yatırımları",
        subtitle: "Macaristan'ın verimli topraklarında sürdürülebilir tarım yatırımları ile geleceğe yatırım yapın"
      },
      features: {
        technology: {
          title: "Modern Tarım Teknolojileri",
          description: "En son teknoloji ile donatılmış tarım arazileri ve ekipmanları ile verimlilik maksimize edilir."
        },
        sustainability: {
          title: "Sürdürülebilir Üretim",
          description: "Çevre dostu tarım uygulamaları ile hem karlı hem de sürdürülebilir üretim modelleri."
        },
        returns: {
          title: "Yüksek Getiri Potansiyeli",
          description: "AB pazarına yakınlık ve kaliteli toprak yapısı ile yüksek getiri sağlayan yatırım fırsatları."
        }
      },
      services: {
        title: "Tarım Hizmetlerimiz",
        items: [
          "Tarım arazisi satın alma ve yönetimi",
          "Modern tarım teknolojileri entegrasyonu",
          "Sürdürülebilir tarım uygulamaları",
          "Ürün çeşitlendirme ve pazar analizi",
          "AB tarım destekleri ve hibeleri",
          "Tarım ekipmanları ve altyapı yatırımları"
        ]
      },
      benefits: {
        title: "Tarım Yatırımlarının Avantajları",
        items: [
          "AB pazarına yakınlık ve kolay erişim",
          "Kaliteli toprak yapısı ve iklim koşulları",
          "Devlet destekleri ve hibeler",
          "Sürdürülebilir ve uzun vadeli getiri",
          "Düşük risk profili",
          "Çeşitlendirme fırsatı"
        ]
      }
    },
    statistics: {
      title: "Başarılarımız Rakamlarla",
      subtitle: "Yıllar içinde elde ettiğimiz başarıları ve güvenilirliğimizi gösteren rakamlar",
      totalProjects: "Toplam Proje",
      projectsValue: "150+",
      totalInvestors: "Toplam Yatırımcı",
      investorsValue: "500+",
      totalValue: "Toplam Değer",
      valueAmount: "€50M+",
    },
    blog: {
      title: "Blog & Haberler",
      subtitle: "Gayrimenkul piyasası ve yatırım fırsatları hakkında güncel bilgiler",
      readMore: "Devamını Oku",
      posts: [
        {
          id: 1,
          slug: "budapeste-gayrimenkul-piyasasi-2024",
          title: "Budapeşte Gayrimenkul Piyasası 2024 Analizi",
          excerpt:
            "2024 yılında Budapeşte gayrimenkul piyasasının durumu ve gelecek projeksiyonları hakkında detaylı analiz.",
          category: "Piyasa Analizi",
          date: "15 Aralık 2024",
          author: "Aszena Invest Analiz Ekibi",
          readTime: "8 dk okuma",
          content: `
            <h2>Budapeşte Gayrimenkul Piyasasının Genel Durumu</h2>
            <p>2024 yılı Budapeşte gayrimenkul piyasası için önemli gelişmelerin yaşandığı bir dönem oldu. Avrupa'nın kalbi konumundaki bu güzel şehir, yatırımcılar için cazip fırsatlar sunmaya devam ediyor.</p>
            
            <h3>Piyasa Trendleri</h3>
            <p>Bu yıl boyunca gözlemlediğimiz temel trendler şunlar:</p>
            <ul>
              <li>Merkezi bölgelerde fiyat artışı %8-12 arasında gerçekleşti</li>
              <li>Yabancı yatırımcı ilgisi özellikle lüks konut segmentinde arttı</li>
              <li>Kısa dönemli kiralama piyasası güçlü büyüme gösterdi</li>
              <li>Ticari gayrimenkul sektöründe toparlanma sinyalleri belirginleşti</li>
            </ul>
            
            <h3>Gelecek Projeksiyonları</h3>
            <p>2025 yılı için öngörülerimiz oldukça olumlu. Özellikle stratejik lokasyonlarda yer alan projelerimizin değer artışı potansiyeli yüksek görünüyor.</p>
            
            <p>Detaylı piyasa analizi ve yatırım fırsatları hakkında daha fazla bilgi almak için bizimle iletişime geçebilirsiniz.</p>
          `,
        },
        {
          id: 2,
          slug: "yabanci-yatirimcilar-icin-macaristan-rehberi",
          title: "Yabancı Yatırımcılar İçin Macaristan Rehberi",
          excerpt: "Macaristan'da gayrimenkul yatırımı yapmak isteyen yabancı yatırımcılar için kapsamlı rehber.",
          category: "Yatırım Rehberi",
          date: "10 Aralık 2024",
          author: "Hukuk ve Vergi Danışmanı",
          readTime: "12 dk okuma",
          content: `
            <h2>Macaristan'da Gayrimenkul Yatırımının Avantajları</h2>
            <p>Macaristan, yabancı yatırımcılar için birçok avantaj sunan bir ülke. AB üyesi olması, stabil ekonomisi ve cazip vergi oranları ile dikkat çekiyor.</p>
            
            <h3>Yasal Çerçeve</h3>
            <p>Yabancı yatırımcılar için gayrimenkul alım süreçleri:</p>
            <ul>
              <li>AB vatandaşları için herhangi bir kısıtlama bulunmuyor</li>
              <li>AB dışı vatandaşlar için özel izin prosedürü gerekli</li>
              <li>Şirket kurarak yatırım yapma seçeneği mevcut</li>
              <li>Vergi avantajları ve teşvikler bulunuyor</li>
            </ul>
            
            <h3>Finansman Seçenekleri</h3>
            <p>Macar bankaları yabancı yatırımcılara çeşitli finansman seçenekleri sunuyor. Kredi oranları AB ortalamasının altında seyrediyor.</p>
            
            <h3>Bölge Seçimi</h3>
            <p>Farklı Budapest bölgeleri kendi benzersiz avantajlarına sahip. Merkezi bölgeler yüksek kira getirisi sunuyor, ancak çevre bölgeleri kapital artışı potansiyeli yüksek görünüyor.</p>
            
            <p>Yatırım sürecinizde size rehberlik etmek için buradayız. Contact us for detailed information.</p>
          `,
        },
        {
          id: 3,
          slug: "2025-yilinda-dikkat-edilmesi-gereken-trendler",
          title: "2025 Yılında Dikkat Edilmesi Gereken Trendler",
          excerpt: "Gelecek yıl gayrimenkul sektöründe öne çıkacak trendler ve yatırım fırsatları.",
          category: "Haberler",
          date: "5 Aralık 2024",
          author: "Piyasa Araştırma Uzmanı",
          readTime: "6 dk okuma",
          content: `
            <h2>2025'te Gayrimenkul Sektörünü Şekillendirecek Trendler</h2>
            <p>Significant changes are expected in the real estate sector next year. Closely following these trends is critical for your investment decisions.</p>
            
            <h3>Teknoloji Entegrasyonu</h3>
            <p>Akıllı ev teknolojileri ve sürdürülebilir yapı malzemeleri will become even more important. Investors prefer projects with these features.</p>
            
            <h3>Hibrit Çalışma Modeli Etkisi</h3>
            <p>Pandemi sonrası changing work habits also affect housing preferences:</p>
            <ul>
              <li>Demand for homes with home offices is increasing</li>
              <li>Areas away from city center but with good transport connections are popular</li>
              <li>Complexes with co-working spaces are preferred</li>
            </ul>
            
            <h3>Sürdürülebilirlik</h3>
            <p>Environmentally friendly projects are preferred more by both investors and tenants. Energy-efficient buildings are more profitable in the long run.</p>
            
            <h3>Kısa Dönemli Kiralama</h3>
            <p>With the recovery of tourism, the Airbnb-style short-term rental market will continue to grow.</p>
            
            <p>Contact us for information about our projects prepared considering these trends.</p>
          `,
        },
      ],
    },
    blogPage: {
      title: "Blog & Haberler",
      subtitle: "Gayrimenkul piyasası ve yatırım fırsatları hakkında en güncel haberler ve analizler",
      readMore: "Devamını Oku",
      backToBlog: "Blog'a Dön",
      publishedBy: "Yayınlayan:",
      contactUs: "İletişime Geçin",
    },
    faq: {
      title: "Sıkça Sorulan Sorular",
      subtitle: "Yatırım süreçleri ve hizmetlerimiz hakkında merak ettikleriniz",
      questions: [
        {
          question: "Minimum yatırım tutarı nedir?",
          answer:
            "Minimum yatırım tutarı proje türüne göre değişmektedir. Genellikle €100.000'dan başlayan yatırım seçeneklerimiz bulunmaktadır. Detaylı bilgi için bizimle iletişime geçebilirsiniz.",
        },
        {
          question: "Yatırım sürecinde hangi hizmetleri sağlıyorsunuz?",
          answer:
            "Proje tespitinden teslim aşamasına kadar tüm süreçlerde yanınızdayız. Fizibilite analizi, yasal süreçler, izin takibi, inşaat yönetimi ve yatırım danışmanlığı hizmetleri sunuyoruz.",
        },
        {
          question: "Projeleriniz hangi bölgelerde yer alıyor?",
          answer:
            "Ağırlıklı olarak Budapeşte'nin merkezi ve gelişen bölgelerinde projelerimiz bulunmaktadır. Stratejik lokasyon seçimi konusunda uzman ekibimizle en değerli alanları tespit ediyoruz.",
        },
        {
          question: "Yabancı yatırımcılar için özel avantajlar var mı?",
          answer:
            "Evet, yabancı yatırımcılar için özel vergi avantajları ve teşvikler bulunmaktadır. Ayrıca tüm yasal süreçlerde rehberlik ederek yatırım sürecinizi kolaylaştırıyoruz.",
        },
        {
          question: "Proje tamamlanma süreleri ne kadar?",
          answer:
            "Proje büyüklüğüne göre değişmekle birlikte, ortalama 18-36 ay arasında projelerimizi tamamlıyoruz. Her proje için detaylı zaman planlaması yaparak yatırımcılarımızı bilgilendiriyoruz.",
        },
      ],
    },
    about: {
      title: "Hakkımızda",
      subtitle: "Güvenilir Yatırım Ortağınız",
      description:
        "Aszena Invest, 2010'dan beri faaliyet gösteren; ~30 yıllık ülke tecrübesi ve sektörel bilgi birikimiyle, Budapeşte başta olmak üzere doğru lokasyonda seçilmiş projeler geliştiren yatırım şirketi.",
      mission: {
        title: "Misyonumuz",
        description:
          "Türkiye & Arap coğrafyası ve Macaristan iç ortaklıkları ile güvenilir, şeffaf ve karlı yatırım fırsatları sunmak.",
      },
      vision: {
        title: "Vizyonumuz",
        description:
          "Budapeşte gayrimenkul pazarında lider konumda, uluslararası yatırımcıların tercih ettiği güvenilir partner olmak.",
      },
    },
    development: {
      title: "Proje Geliştirme",
      subtitle: "Off-Market Fırsatlar ve Nadir Lokasyonlar",
      description:
        "Proje geliştirmede 'off-market' ve nadir lokasyonları tespit etme, detaylı fizibilite ve izin/ilişki yönetimi konularında uzmanız.",
      approach: {
        title: "Yaklaşımımız",
        description:
          "Genelde doğrudan inşaat yapmaktan ziyade geliştirme ve yatırımcıya sunum yaklaşımı benimseriz.",
      },
      targetMarket: {
        title: "Hedef Pazarımız",
        description: "Türkiye & Arap coğrafyası ve Macaristan iç ortaklıkları",
      },
      services: {
        title: "Geliştirme Hizmetlerimiz",
        items: [
          "Off-market fırsat tespiti",
          "Lokasyon analizi ve seçimi",
          "Fizibilite çalışmaları ve pazar araştırması",
          "İzin ve ruhsat yönetimi",
          "Tasarım ve planlama koordinasyonu",
          "Yatırımcı sunumu ve ortaklık geliştirme",
          "Proje yapılandırması ve finansal planlama"
        ]
      },
      process: {
        title: "Geliştirme Sürecimiz",
        steps: [
          {
            title: "Pazar Araştırması",
            description: "Pazar trendleri ve yatırım fırsatlarının kapsamlı analizi"
          },
          {
            title: "Lokasyon Tespiti",
            description: "Off-market ve nadir yatırım lokasyonlarının bulunması"
          },
          {
            title: "Fizibilite Çalışması",
            description: "Detaylı finansal ve teknik fizibilite analizi"
          },
          {
            title: "İzin Yönetimi",
            description: "Yasal gereksinimlerin yönetimi ve gerekli izinlerin alınması"
          },
          {
            title: "Proje Geliştirme",
            description: "Stratejik geliştirme ve yatırımcı sunumu"
          }
        ]
      }
    },
    management: {
      title: "Proje Yönetimi",
      subtitle: "Bütçe, Zaman ve Kalite Optimizasyonu",
      description:
        "Proje yönetiminde doğru ortaklık/şirket kurgusu, finansal yapı ve vergi uygunluğu konularında kapsamlı hizmet sunuyoruz.",
      services: [
        "Proper partnership/company structure",
        "Financial structure and tax compliance",
        "Planning and zoning processes",
        "Permit and license tracking",
        "Right architects and solution partners",
        "Implementation coordination",
        "Budget-time-quality optimization",
      ],
      goal: {
        title: "Hedefimiz",
        description: "En yüksek yatırım değerini sağlamak",
      },
    },
    contact: {
      title: "İletişim",
      subtitle: "Yatırım Fırsatları İçin Bizimle İletişime Geçin",
      form: {
        name: "Ad Soyad",
        email: "E-posta",
        phone: "Telefon",
        message: "Mesajınız",
        submit: "Gönder",
        success: "Mesajınız başarıyla gönderildi!",
        error: "Bir hata oluştu. Lütfen tekrar deneyin.",
      },
      info: {
        address: "Budapeşte, Macaristan",
        email: "info@aszenainvest.com",
        phone: "+36 XX XXX XXXX",
      },
    },
    developmentSummary: {
      title: "Proje Geliştirme",
      subtitle: "Off-Market Fırsatlar ve Stratejik Lokasyonlar",
      description:
        "We identify rare off-market opportunities and provide our investors with the most valuable projects through detailed feasibility analyses and professional permit management.",
      cta: "Development Services",
      features: ["Off-Market Discovery", "Feasibility Analysis", "Permit Management", "Investor Presentation"],
    },
    managementSummary: {
      title: "Proje Yönetimi",
      subtitle: "Bütçe, Zaman ve Kalite Optimizasyonu",
      description:
        "We maximize your investment value through proper partnership structure, financial planning and tax compliance.",
      cta: "Management Services",
      features: ["Financial Structure", "Zoning Processes", "License Tracking", "Quality Control"],
    },
  },
  en: {
    nav: {
      about: "About",
      development: "Development",
      management: "Management",
      agriculture: "Agriculture",
      blog: "Blog & News",
      contact: "Contact",
    },
    whatsapp: {
      message: "Hello! I would like to get information about Aszena Invest.",
      tooltip: "Contact us via WhatsApp",
    },
    common: {
      learnMore: "Learn More",
      contactUs: "Contact Us",
      getStarted: "Get Started",
      years: "years",
      experience: "experience",
      projects: "projects",
      investors: "investors",
    },
    home: {
      hero: {
        title: "Budapest's Most Valuable Real Estate Investments",
        subtitle:
          "Operating since 2010, Aszena Invest is an investment company that develops carefully selected projects in prime locations, primarily in Budapest, with ~30 years of country experience.",
        cta: "Explore Investment Opportunities",
      },
      features: {
        experience: {
          title: "30+ Years Experience",
          description: "Deep knowledge and expertise in the Hungarian market",
        },
        location: {
          title: "Strategic Locations",
          description: "Projects in Budapest's most valuable districts",
        },
        expertise: {
          title: "Expert Team",
          description: "Professional service in project development and management",
        },
      },
    },
    agriculture: {
      title: "Agricultural Investments",
      subtitle: "Sustainable Agricultural Investments",
      description: "Invest in the future with sustainable agricultural investments in Hungary's fertile lands",
      hero: {
        title: "Agricultural Investments",
        subtitle: "Invest in the future with sustainable agricultural investments in Hungary's fertile lands"
      },
      features: {
        technology: {
          title: "Modern Agricultural Technologies",
          description: "Productivity is maximized with agricultural lands and equipment equipped with the latest technology."
        },
        sustainability: {
          title: "Sustainable Production",
          description: "Both profitable and sustainable production models with environmentally friendly agricultural practices."
        },
        returns: {
          title: "High Return Potential",
          description: "Investment opportunities that provide high returns through proximity to the EU market and quality soil structure."
        }
      },
      services: {
        title: "Our Agricultural Services",
        items: [
          "Agricultural land acquisition and management",
          "Modern agricultural technology integration",
          "Sustainable agricultural practices",
          "Product diversification and market analysis",
          "EU agricultural subsidies and grants",
          "Agricultural equipment and infrastructure investments"
        ]
      },
      benefits: {
        title: "Benefits of Agricultural Investments",
        items: [
          "Proximity to EU market and easy access",
          "Quality soil structure and climate conditions",
          "Government support and grants",
          "Sustainable and long-term returns",
          "Low risk profile",
          "Diversification opportunity"
        ]
      }
    },
    statistics: {
      title: "Our Success in Numbers",
      subtitle: "Numbers that demonstrate our achievements and reliability over the years",
      totalProjects: "Total Projects",
      projectsValue: "150+",
      totalInvestors: "Total Investors",
      investorsValue: "500+",
      totalValue: "Total Value",
      valueAmount: "€50M+",
    },
    blog: {
      title: "Blog & News",
      subtitle: "Latest insights on real estate market and investment opportunities",
      readMore: "Read More",
      posts: [
        {
          id: 1,
          slug: "budapest-real-estate-market-analysis-2024",
          title: "Budapest Real Estate Market Analysis 2024",
          excerpt: "Detailed analysis of Budapest real estate market conditions and future projections for 2024.",
          category: "Market Analysis",
          date: "December 15, 2024",
          author: "Aszena Invest Analysis Team",
          readTime: "8 min read",
          content: `
            <h2>Overall State of Budapest Real Estate Market</h2>
            <p>2024 has been a year of significant developments for the Budapest real estate market. This beautiful city at the heart of Europe continues to offer attractive opportunities for investors.</p>
            
            <h3>Market Trends</h3>
            <p>The key trends we observed throughout this year include:</p>
            <ul>
              <li>Price increases in central areas ranged between 8-12%</li>
              <li>Foreign investor interest increased particularly in the luxury housing segment</li>
              <li>Short-term rental market showed strong growth</li>
              <li>Recovery signals in the commercial real estate sector became evident</li>
            </ul>
            
            <h3>Future Projections</h3>
            <p>Our forecasts for 2025 are quite positive. The value appreciation potential of our projects in strategic locations appears high.</p>
            
            <p>For more information about detailed market analysis and investment opportunities, please contact us.</p>
          `,
        },
        {
          id: 2,
          slug: "hungary-guide-for-foreign-investors",
          title: "Hungary Guide for Foreign Investors",
          excerpt: "Comprehensive guide for foreign investors looking to invest in Hungarian real estate.",
          category: "Investment Guide",
          date: "December 10, 2024",
          author: "Legal and Tax Advisor",
          readTime: "12 min read",
          content: `
            <h2>Advantages of Real Estate Investment in Hungary</h2>
            <p>Hungary is a country that offers many advantages for foreign investors. It stands out with its EU membership, stable economy, and attractive tax rates.</p>
            
            <h3>Legal Framework</h3>
            <p>Real estate purchase processes for foreign investors:</p>
            <ul>
              <li>No restrictions for EU citizens</li>
              <li>Special permit procedure required for non-EU citizens</li>
              <li>Option to invest through company establishment</li>
              <li>Tax advantages and incentives available</li>
            </ul>
            
            <h3>Financing Options</h3>
            <p>Hungarian banks offer various financing options to foreign investors. Credit rates are below the EU average.</p>
            
            <h3>Area Selection</h3>
            <p>Different areas of Budapest have their own unique advantages. Central areas offer high rental yields, while peripheral areas offer capital appreciation potential.</p>
            
            <p>We are here to guide you through your investment process. Contact us for detailed information.</p>
          `,
        },
        {
          id: 3,
          slug: "trends-to-watch-in-2025",
          title: "Trends to Watch in 2025",
          excerpt: "Emerging trends and investment opportunities in the real estate sector for the coming year.",
          category: "News",
          date: "December 5, 2024",
          author: "Market Research Specialist",
          readTime: "6 min read",
          content: `
            <h2>Trends That Will Shape the Real Estate Sector in 2025</h2>
            <p>Significant changes are expected in the real estate sector next year. Closely following these trends is critical for your investment decisions.</p>
            
            <h3>Technology Integration</h3>
            <p>Smart home technologies and sustainable building materials will become even more important. Investors prefer projects with these features.</p>
            
            <h3>Hybrid Work Model Impact</h3>
            <p>Post-pandemic changing work habits also affect housing preferences:</p>
            <ul>
              <li>Demand for homes with home offices is increasing</li>
              <li>Areas away from city center but with good transport connections are popular</li>
              <li>Complexes with co-working spaces are preferred</li>
            </ul>
            
            <h3>Sustainability</h3>
            <p>Environmentally friendly projects are preferred more by both investors and tenants. Energy-efficient buildings are more profitable in the long run.</p>
            
            <h3>Short-term Rentals</h3>
            <p>With the recovery of tourism, the Airbnb-style short-term rental market will continue to grow.</p>
            
            <p>Contact us for information about our projects prepared considering these trends.</p>
          `,
        },
      ],
    },
    blogPage: {
      title: "Blog & News",
      subtitle: "Latest news and analysis on real estate market and investment opportunities",
      readMore: "Read More",
      backToBlog: "Back to Blog",
      publishedBy: "Published by:",
      contactUs: "Contact Us",
    },
    faq: {
      title: "Frequently Asked Questions",
      subtitle: "Everything you need to know about our investment processes and services",
      questions: [
        {
          question: "What is the minimum investment amount?",
          answer:
            "The minimum investment amount varies depending on the project type. We typically have investment options starting from €100,000. Please contact us for detailed information.",
        },
        {
          question: "What services do you provide during the investment process?",
          answer:
            "We are with you throughout the entire process from project identification to delivery. We provide feasibility analysis, legal processes, permit tracking, construction management, and investment consulting services.",
        },
        {
          question: "In which areas are your projects located?",
          answer:
            "Our projects are mainly located in central and developing areas of Budapest. With our expert team, we identify the most valuable areas through strategic location selection.",
        },
        {
          question: "Are there special advantages for foreign investors?",
          answer:
            "Yes, there are special tax advantages and incentives for foreign investors. We also facilitate your investment process by providing guidance through all legal procedures.",
        },
        {
          question: "How long do project completion times take?",
          answer:
            "Although it varies depending on the project size, we complete our projects on average between 18-36 months. We make detailed time planning for each project and inform our investors.",
        },
      ],
    },
    about: {
      title: "About",
      subtitle: "Your Trusted Investment Partner",
      description:
        "Aszena Invest is an investment company operating since 2010, developing carefully selected projects primarily in Budapest with ~30 years of country experience and sector knowledge.",
      mission: {
        title: "Our Mission",
        description:
          "To provide reliable, transparent and profitable investment opportunities through partnerships with Turkey & Arab region and Hungarian domestic partnerships.",
      },
      vision: {
        title: "Our Vision",
        description:
          "To be the leading and trusted partner preferred by international investors in the Budapest real estate market.",
      },
    },
    development: {
      title: "Project Development",
      subtitle: "Off-Market Opportunities and Rare Locations",
      description:
        "We specialize in identifying 'off-market' and rare locations, detailed feasibility studies, and permit/relationship management in project development.",
      approach: {
        title: "Our Approach",
        description:
          "We generally adopt a development and investor presentation approach rather than direct construction.",
      },
      targetMarket: {
        title: "Our Target Market",
        description: "Turkey & Arab region and Hungarian domestic partnerships",
      },
      services: {
        title: "Our Development Services",
        items: [
          "Off-market opportunity identification",
          "Location analysis and selection",
          "Feasibility studies and market research",
          "Permit and licensing management",
          "Design and planning coordination",
          "Investor presentation and partnership development",
          "Project structuring and financial planning"
        ]
      },
      process: {
        title: "Our Development Process",
        steps: [
          {
            title: "Market Research",
            description: "Comprehensive analysis of market trends and investment opportunities"
          },
          {
            title: "Location Identification",
            description: "Finding off-market and rare investment locations"
          },
          {
            title: "Feasibility Study",
            description: "Detailed financial and technical feasibility analysis"
          },
          {
            title: "Permit Management",
            description: "Navigating regulatory requirements and obtaining necessary permits"
          },
          {
            title: "Project Development",
            description: "Strategic development and investor presentation"
          }
        ]
      }
    },
    management: {
      title: "Project Management",
      subtitle: "Budget, Time and Quality Optimization",
      description:
        "We provide comprehensive services in project management including proper partnership/company structure, financial structure and tax compliance.",
      services: [
        "Proper partnership/company structure",
        "Financial structure and tax compliance",
        "Planning and zoning processes",
        "Permit and license tracking",
        "Right architects and solution partners",
        "Implementation coordination",
        "Budget-time-quality optimization",
      ],
      goal: {
        title: "Our Goal",
        description: "To ensure the highest investment value",
      },
    },
    contact: {
      title: "Contact",
      subtitle: "Get in Touch for Investment Opportunities",
      form: {
        name: "Full Name",
        email: "Email",
        phone: "Phone",
        message: "Your Message",
        submit: "Send",
        success: "Your message has been sent successfully!",
        error: "An error occurred. Please try again.",
      },
      info: {
        address: "Budapest, Hungary",
        email: "info@aszenainvest.com",
        phone: "+36 XX XXX XXXX",
      },
    },
    developmentSummary: {
      title: "Project Development",
      subtitle: "Off-Market Opportunities and Strategic Locations",
      description:
        "We identify rare off-market opportunities and provide our investors with the most valuable projects through detailed feasibility analyses and professional permit management.",
      cta: "Development Services",
      features: ["Off-Market Discovery", "Feasibility Analysis", "Permit Management", "Investor Presentation"],
    },
    managementSummary: {
      title: "Project Management",
      subtitle: "Budget, Time and Quality Optimization",
      description:
        "We maximize your investment value through proper partnership structure, financial planning and tax compliance.",
      cta: "Management Services",
      features: ["Financial Structure", "Zoning Processes", "License Tracking", "Quality Control"],
    },
  },
}

export function useTranslations(locale: Locale = "tr") {
  const [translationData, setTranslationData] = useState<TranslationData>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTranslationData(translations[locale] || translations.tr)
    setLoading(false)
  }, [locale])

  const t = (key: string): any => {
    if (loading) {
      if (key.includes("posts") || key.includes("questions") || key.includes("features")) {
        return []
      }
      return key
    }

    const keys = key.split(".")
    let value = translationData

    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = value[k]
      } else {
        if (key.includes("posts") || key.includes("questions") || key.includes("features")) {
          return []
        }
        return key // Return key if translation not found
      }
    }

    return value !== undefined ? value : key
  }

  return { t, loading }
}
