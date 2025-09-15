import React from 'react';
import { Github, Twitter, Instagram, MessageCircle, Gamepad2, Linkedin } from 'lucide-react';

const SocialLink = ({ platform, url, className = "" }) => {
  const getIcon = (platform) => {
    const iconProps = { size: 24, strokeWidth: 1.5 };
    
    switch (platform.toLowerCase()) {
      case 'github':
        return <Github {...iconProps} />;
      case 'twitter':
      case 'x':
        return <Twitter {...iconProps} />;
      case 'instagram':
        return <Instagram {...iconProps} />;
      case 'discord':
        return <MessageCircle {...iconProps} />;
      case 'roblox':
        return <Gamepad2 {...iconProps} />;
      case 'linkedin':
        return <Linkedin {...iconProps} />;
      default:
        return <div className="w-6 h-6" />;
    }
  };

  const getPlatformColor = (platform) => {
    switch (platform.toLowerCase()) {
      case 'github':
        return 'hover:bg-gray-700 hover:text-white';
      case 'twitter':
      case 'x':
        return 'hover:bg-blue-500 hover:text-white';
      case 'instagram':
        return 'hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-white';
      case 'discord':
        return 'hover:bg-indigo-600 hover:text-white';
      case 'roblox':
        return 'hover:bg-green-500 hover:text-white';
      case 'linkedin':
        return 'hover:bg-blue-600 hover:text-white';
      default:
        return 'hover:bg-gray-600 hover:text-white';
    }
  };

  return (
    <a
      href={url || '#'}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        group relative overflow-hidden
        bg-white/10 backdrop-blur-sm border border-white/20
        rounded-xl p-6 
        flex flex-col items-center justify-center gap-3
        transition-all duration-500 ease-out
        hover:scale-105 hover:shadow-2xl hover:shadow-white/20
        cursor-pointer min-h-[120px]
        ${getPlatformColor(platform)}
        ${className}
      `}
    >
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Icon */}
      <div className="relative z-10 transform group-hover:scale-110 transition-transform duration-300">
        {getIcon(platform)}
      </div>
      
      {/* Platform name */}
      <span className="relative z-10 text-sm font-medium text-white/80 group-hover:text-white transition-colors duration-300 capitalize">
        {platform}
      </span>
      
      {/* Shine effect */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out" />
    </a>
  );
};

export default SocialLink;