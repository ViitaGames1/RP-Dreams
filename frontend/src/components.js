import React, { useState, useEffect } from 'react';

// Header Component
export const Header = () => {
  const [showCookieModal, setShowCookieModal] = useState(false);
  
  useEffect(() => {
    // Show cookie modal after a short delay
    const timer = setTimeout(() => setShowCookieModal(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold">
            <span className="text-gray-400">Blue</span>
            <span className="text-blue-400">Lights</span>
            <span className="text-white">RP</span>
          </div>
          <nav className="hidden md:flex space-x-8 text-gray-300">
            <a href="#" className="hover:text-blue-400 transition-colors">Domů</a>
            <a href="#" className="hover:text-blue-400 transition-colors">O nás</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Wiki</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Tým</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Discord</a>
          </nav>
          <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg text-white font-semibold transition-colors">
            Přihlásit se
          </button>
        </div>
      </header>

      {/* Cookie Modal */}
      {showCookieModal && (
        <div className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-50 bg-gray-800 rounded-lg p-6 shadow-xl">
          <div className="flex items-start mb-4">
            <div className="text-blue-400 mr-3 mt-1">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-2">Soubory cookies a ochrana osobních údajů</h3>
              <p className="text-gray-300 text-sm mb-4">
                Používáme soubory cookies a podobné technologie k zajištění správného fungování našich služeb, analýze návštěvnosti a zlepšování uživatelského zážitku. Cookies nám také pomáhají s autentizací přes Discord a ukládáním vašich preferencí.
              </p>
              <div className="text-xs text-gray-400 mb-4 space-y-1">
                <p><strong className="text-white">Nezbytné cookies:</strong> Potřebné pro základní funkčnost webu (přihlášení, navigace)</p>
                <p><strong className="text-white">Analytické cookies:</strong> Pomáhají nám pochopit, jak návštěvníci používají web</p>
                <p><strong className="text-white">Funkční cookies:</strong> Ukládají vaše preference a nastavení</p>
              </div>
              <p className="text-xs text-gray-400 mb-4">
                Více informací najdete v našich <a href="#" className="text-blue-400 hover:underline">zásadách ochrany osobních údajů</a>.
              </p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setShowCookieModal(false)}
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white text-sm font-medium transition-colors"
                >
                  Přijmout vše
                </button>
                <button 
                  onClick={() => setShowCookieModal(false)}
                  className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded text-white text-sm font-medium transition-colors"
                >
                  Odmítnout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Hero Section Component
export const HeroSection = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1600686212592-0ca8a392c945?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxwb2xpY2UlMjBlbWVyZ2VuY3l8ZW58MHx8fGJsdWV8MTc1NDc1ODUyOHww&ixlib=rb-4.1.0&q=85"
          alt="Emergency services background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-bold mb-6">
          <span className="text-gray-400">Blue</span>
          <span className="text-blue-400">Lights</span>
          <span className="text-white">RP</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
          Vítejte v nejmodernějším roleplay serveru zaměřeném na realistický integrovaný záchranný systém v Robloxu.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-lg text-white font-semibold text-lg transition-all transform hover:scale-105">
            Připojit se na Discord
          </button>
          <button className="border-2 border-white/30 hover:border-blue-400 px-8 py-4 rounded-lg text-white font-semibold text-lg transition-all transform hover:scale-105">
            Zjistit více
          </button>
        </div>
      </div>
    </div>
  );
};

// Stats Component
export const StatsSection = () => {
  const stats = [
    { number: "40+", label: "Aktivních hráčů" },
    { number: "1425+", label: "Discord komunita" },
    { number: "3-4", label: "Směny týdně" }
  ];

  return (
    <div className="py-16 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">{stat.number}</div>
              <div className="text-gray-300 text-lg">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Factions Section Component
export const FactionsSection = () => {
  const factions = [
    {
      title: "Policie",
      description: "Udržujte pořádek, vyšetřujte trestné činy a chraňte občany města. Staňte se součástí policejního sboru a zažijte realistické policejní zásahy.",
      features: ["Hlídková činnost", "Vyšetřování", "Zásahové jednotky"],
      image: "https://images.pexels.com/photos/14439157/pexels-photo-14439157.jpeg",
      bgColor: "from-blue-900/20 to-blue-800/20"
    },
    {
      title: "Hasiči",
      description: "Bojujte s požáry, zachraňujte lidi z hořících budov a poskytujte technickou pomoc při nehodách. Staňte se hrdinou v hasičském sboru.",
      features: ["Hašení požárů", "Technické zásahy", "Záchranné operace"],
      image: "https://images.unsplash.com/photo-1508255217-db3e84049cc8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwyfHxmaXJlZmlnaHRlciUyMHJlc2N1ZXxlbnwwfHx8Ymx1ZXwxNzU0NzU4NTMzfDA&ixlib=rb-4.1.0&q=85",
      bgColor: "from-red-900/20 to-red-800/20"
    },
    {
      title: "Záchranná služba",
      description: "Poskytujte první pomoc, transportujte pacienty a zachraňujte životy. Jako člen záchranné služby budete čelit náročným situacím každý den.",
      features: ["První pomoc", "Transport pacientů", "Letecká záchranná služba"],
      image: "https://images.stockcake.com/public/f/b/3/fb3a8136-15fd-4138-b51f-c5c17ddb9bea_large/ambulance-in-city-stockcake.jpg",
      bgColor: "from-green-900/20 to-green-800/20"
    }
  ];

  return (
    <div className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Dostupné frakce</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Vyberte si svou roli v integrovaném záchranném systému a zažijte realistické roleplay
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {factions.map((faction, index) => (
            <div key={index} className="group">
              <div className="relative overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={faction.image}
                    alt={faction.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${faction.bgColor}`}></div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3">{faction.title}</h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">{faction.description}</p>
                  
                  <ul className="space-y-2">
                    {faction.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-300">
                        <span className="text-blue-400 mr-3">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Why Play Section Component
export const WhyPlaySection = () => {
  const features = [
    {
      title: "Přátelská komunita",
      description: "Připojte se k naší rostoucí komunitě hráčů, kteří sdílejí vášeň pro realistické roleplay.",
      icon: "👥"
    },
    {
      title: "Realistické scénáře",
      description: "Zažijte realistické scénáře a události, které prověří vaše schopnosti a týmovou spolupráci.",
      icon: "🎯"
    },
    {
      title: "Propracovaný systém",
      description: "Náš server nabízí propracovaný systém s detailními vozidly, budovami a vybavením.",
      icon: "⚙️"
    },
    {
      title: "Pravidelné aktualizace",
      description: "Těšte se na pravidelné aktualizace a nový obsah, který udržuje hru svěží a zajímavou.",
      icon: "🔄"
    }
  ];

  return (
    <div className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Proč hrát s námi</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Blue Lights Roleplay nabízí jedinečný zážitek, který nenajdete nikde jinde
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// How to Join Section Component
export const HowToJoinSection = () => {
  const steps = [
    {
      number: 1,
      title: "Připojte se na Discord",
      description: "Prvním krokem je připojení na náš Discord server, kde najdete všechny potřebné informace a můžete se seznámit s komunitou.",
      link: "Discord",
      href: "https://discord.gg/BlueLightsRoleplay"
    },
    {
      number: 2,
      title: "Přihlaste se na webu",
      description: "Přihlaste se na našem webu pomocí svého Discord účtu. Tím propojíte svůj účet s naším systémem.",
      link: "Přihlásit se",
      href: "#"
    },
    {
      number: 3,
      title: "Vyplňte allowlist formulář",
      description: "Vyplňte náš online allowlist formulář. Odpovězte na všechny otázky upřímně a pečlivě.",
      link: "Přihlásit se pro vyplnění",
      href: "#"
    },
    {
      number: 4,
      title: "Počkejte na schválení",
      description: "Po odeslání formuláře počkejte na schválení od našich administrátorů. Stav své žádosti můžete sledovat ve svém profilu.",
      subtitle: "Administrátoři vaši žádost posoudí co nejdříve"
    },
    {
      number: 5,
      title: "Připojte se na groupku",
      description: "Po úspěšném schválení se připojte na naši Roblox groupku, která je nezbytná pro hraní na serveru.",
      link: "Připojit se na groupku",
      href: "https://www.roblox.com/communities/14022329/BlueLights-Roleplay-Nejlep-RP-z-itek#!/about"
    },
    {
      number: 6,
      title: "Počkejte na směnu a začněte hrát",
      description: "Posledním krokem je počkat na směnu. Jakmile bude směna aktivní, můžete se připojit do hry a začít svou kariéru v integrovaném záchranném systému!",
      subtitle: "Informace o směnách najdete na Discord serveru"
    }
  ];

  return (
    <div className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Jak začít</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Připojit se k Blue Lights Roleplay je jednoduché - stačí následovat tyto kroky
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col md:flex-row items-start mb-12 last:mb-0">
              <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-8">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-2xl font-bold text-white">
                  {step.number}
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-300 mb-4 leading-relaxed">{step.description}</p>
                
                {step.subtitle && (
                  <p className="text-gray-400 italic mb-4">{step.subtitle}</p>
                )}
                
                {step.link && (
                  <a
                    href={step.href}
                    className="inline-block bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-white font-semibold transition-colors"
                  >
                    {step.link}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Gaming world showcase */}
        <div className="mt-20 text-center">
          <div className="relative inline-block">
            <img
              src="https://images.pexels.com/photos/65943/helicopter-flying-medical-float-65943.jpeg"
              alt="Realistický herní svět"
              className="rounded-2xl w-full max-w-2xl mx-auto shadow-2xl"
            />
            <div className="absolute inset-0 bg-black/30 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <h3 className="text-3xl font-bold text-white mb-4">Realistický herní svět</h3>
                <p className="text-xl text-gray-200">Prozkoumejte detailně zpracovaný svět s propracovanými lokacemi</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Allowlist Info Section Component
export const AllowlistInfoSection = () => {
  return (
    <div className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-center">Vážení uchazeči,</h2>
            
            <div className="prose prose-invert max-w-none">
              <p className="text-gray-300 leading-relaxed mb-6">
                srdečně vás vítáme na našem serveru BlueLights, kde se specializujeme na herní styl typu DOJRP. 
                Děkujeme za zájem o naši komunitu. Naše komunita je uzavřená a proto si bedlivě hlídáme příjem nových uchazečů. 
                Chceme vás touto zprávou informovat o procesu allowlistu, který je nezbytný pro získání plných práv na našem serveru a tedy i přístupu na něj.
              </p>

              <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6 mb-6">
                <h3 className="text-xl font-bold text-red-400 mb-3">⚠️ Upozornění:</h3>
                <p className="text-gray-300">
                  Jsme uzavřená komunita a tak vás můžeme bez udání důvodu vyhodit a případně nevpustit do komunity. 
                  Berte toto prosím na vědomí. Všechny členy komunity si hlídáme a očekáváme od nich maximální snahu udržet kvalitní akce.
                </p>
              </div>

              <h3 className="text-2xl font-bold text-blue-400 mb-4">📝 Allowlist</h3>
              <p className="text-gray-300 mb-6">
                Naším cílem je udržet prostředí na serveru přátelské, bezpečné, vysoce kvalitní a především vybíráme tedy členy, 
                kteří se umí chovat a respektovat základní pravidla ať už slušného chování tak i základní pravidla komunity a herního světa 
                a nedělá jim problém se přizpůsobit komunitě. Předtím, než budete moci plně využívat všechny funkce serveru, 
                je potřeba úspěšně projít Allowlist procesem.
              </p>

              <h3 className="text-2xl font-bold text-blue-400 mb-4">🎯 Tři pokusy:</h3>
              <p className="text-gray-300 mb-6">
                Každý uchazeč má tři pokusy k úspěšnému absolvování formuláře. 
                Tyto pokusy jsou dostupné v rámci 1 pokus na den čili 1 za 24 hodin od zahájení procesu přezkoušení.
              </p>

              <h3 className="text-2xl font-bold text-blue-400 mb-4">🔞 Věková omezení:</h3>
              <p className="text-gray-300 mb-8">
                Náš server je přístupný pouze pro členy starší 15ti let.
              </p>

              <div className="text-center">
                <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-lg text-white font-semibold text-lg transition-all transform hover:scale-105">
                  Přihlásit se pro vyplnění
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Call to Action Section Component
export const CallToActionSection = () => {
  return (
    <div className="py-20 bg-black">
      <div className="container mx-auto px-4 text-center">
        <div className="relative inline-block mb-12">
          <img
            src="https://images.stockcake.com/public/d/9/a/d9aa1f7c-44f7-44b8-8370-d3af427ca5d4_large/speeding-ambulance-downtown-stockcake.jpg"
            alt="Policista zásahové jednotky"
            className="rounded-2xl w-full max-w-2xl mx-auto shadow-2xl"
          />
          <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>
        </div>

        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Připoj se ještě dnes!
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
          Hledáme nové hráče, kteří mají zájem o realistické roleplay v integrovaném záchranném systému. 
          Neváhej a staň se součástí naší profesionální komunity už dnes.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-lg text-white font-semibold text-lg transition-all transform hover:scale-105">
            Discord
          </button>
          <button className="border-2 border-blue-400 hover:bg-blue-400 hover:text-black px-8 py-4 rounded-lg text-blue-400 font-semibold text-lg transition-all transform hover:scale-105">
            Začni ještě dnes
          </button>
        </div>
      </div>
    </div>
  );
};

// Footer Component
export const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-2xl font-bold mb-4 md:mb-0">
            <span className="text-gray-400">Blue</span>
            <span className="text-blue-400">Lights</span>
            <span className="text-white">RP</span>
          </div>
          <div className="flex space-x-6 text-gray-300">
            <a href="#" className="hover:text-blue-400 transition-colors">Discord</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Roblox</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Pravidla</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Kontakt</a>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-6 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; 2025 Blue Lights Roleplay. Všechna práva vyhrazena.</p>
          <p className="mt-2">Oficiální stránky Blue Lights Roleplay serveru</p>
        </div>
      </div>
    </footer>
  );
};