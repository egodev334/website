import React from "react";
import "./App.css";
import RainEffect from "./components/RainEffect";
import SocialLink from "./components/SocialLink";
import ContactSection from "./components/ContactSection";

const socialLinks = [
  { platform: "roblox", url: "#" },
  { platform: "twitter", url: "#" },
  { platform: "discord", url: "#" },
  { platform: "instagram", url: "#" },
  { platform: "github", url: "#" },
  { platform: "linkedin", url: "#" }
];

function App() {
  return (
    <div className="App">
      {/* Rain Effect Background */}
      <RainEffect />
      
      {/* Main Content */}
      <div className="relative z-10 min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900">
        
        {/* Hero Section */}
        <section className="relative min-h-screen flex flex-col items-center justify-center px-6">
          {/* Background Text - Eg4dev3 */}
          <div className="absolute inset-0 flex items-end justify-center pointer-events-none pb-32">
            <h1 className="background-text text-[15vw] md:text-[12vw] lg:text-[10vw] text-white/6 select-none tracking-widest">
              Eg4dev3
            </h1>
          </div>
          
          {/* Main Title - Egomen */}
          <div className="relative z-20 text-center mb-20">
            <h1 className="egomen-title text-8xl md:text-9xl lg:text-[12rem] text-white mb-8 transform hover:scale-105 transition-all duration-700 cursor-default">
              Egomen
            </h1>
            <p className="text-xl md:text-2xl text-white/80 font-light tracking-wide">
              Developer & Creator
            </p>
          </div>
          
          {/* Social Links Grid */}
          <div className="relative z-20 w-full max-w-4xl">
            <h2 className="text-2xl md:text-3xl text-white text-center mb-12 font-medium">
              İlgilendiğim Alanlar
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
              {socialLinks.map((link, index) => (
                <SocialLink
                  key={index}
                  platform={link.platform}
                  url={link.url}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                />
              ))}
            </div>
          </div>
        </section>
        
        {/* Additional Sections for Infinite Scroll */}
        <section className="relative py-32 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="about-title text-5xl md:text-6xl text-white mb-16 font-bold">
              Hakkımda
            </h2>
            <div className="about-content max-w-4xl mx-auto">
              <p className="about-text text-xl md:text-2xl text-white/70 leading-relaxed mb-8">
                <span className="highlight-word">Merhaba!</span> Ben <span className="highlight-word">Egomen</span>, yazılım geliştirme ve yaratıcı projeler konusunda 
                <span className="highlight-word"> tutkulu</span> bir geliştiriciyim.
              </p>
              <p className="about-text text-xl md:text-2xl text-white/70 leading-relaxed mb-8">
                <span className="highlight-word">Teknoloji dünyasında</span> kendimi sürekli geliştirmeye odaklanıyorum ve 
                <span className="highlight-word"> yeni deneyimler</span> keşfetmeyi seviyorum.
              </p>
              <p className="about-text text-xl md:text-2xl text-white/70 leading-relaxed">
                Her projede <span className="highlight-word">yaratıcılık</span> ve <span className="highlight-word">teknik mükemmellik</span> 
                arasında mükemmel dengeyi kurmaya çalışıyorum.
              </p>
            </div>
          </div>
        </section>
        
        {/* Skills Section */}
        <section className="relative py-32 px-6 bg-white/5">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-5xl md:text-6xl text-white mb-16 font-bold">
              Yetenekler
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                "Frontend Development",
                "Backend Development", 
                "Game Development",
                "UI/UX Design",
                "Mobile Development",
                "Creative Coding"
              ].map((skill, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-8 hover:bg-white/15 transition-all duration-300 hover:scale-105">
                  <h3 className="text-xl font-semibold text-white mb-4">{skill}</h3>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-400 to-purple-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${Math.random() * 40 + 60}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Contact Section */}
        <ContactSection />
        
        {/* Footer */}
        <footer className="relative py-12 px-6 border-t border-white/10">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-white/60">
              © 2025 Egomen. Tüm hakları saklıdır.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;