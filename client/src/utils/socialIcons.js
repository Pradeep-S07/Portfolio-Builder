import React from 'react';
import { 
  FiGithub, 
  FiLinkedin, 
  FiTwitter, 
  FiInstagram, 
  FiFacebook, 
  FiYoutube, 
  FiGlobe, 
  FiExternalLink 
} from 'react-icons/fi';

// Platform values that match the backend schema
export const SOCIAL_PLATFORMS = [
  { value: 'github', label: 'GitHub', icon: FiGithub },
  { value: 'linkedin', label: 'LinkedIn', icon: FiLinkedin },
  { value: 'twitter', label: 'Twitter', icon: FiTwitter },
  { value: 'instagram', label: 'Instagram', icon: FiInstagram },
  { value: 'facebook', label: 'Facebook', icon: FiFacebook },
  { value: 'youtube', label: 'YouTube', icon: FiYoutube },
  { value: 'website', label: 'Personal Website', icon: FiGlobe },
  { value: 'other', label: 'Other', icon: FiExternalLink }
];

// Function to get icon component for a platform
export const getSocialIcon = (platform) => {
  const platformData = SOCIAL_PLATFORMS.find(p => p.value === platform);
  if (platformData) {
    const IconComponent = platformData.icon;
    return <IconComponent className="w-5 h-5" />;
  }
  return <FiExternalLink className="w-5 h-5" />;
};

// Function to get label for a platform
export const getSocialLabel = (platform) => {
  const platformData = SOCIAL_PLATFORMS.find(p => p.value === platform);
  return platformData ? platformData.label : platform;
};

// Function to get platform data by value
export const getPlatformData = (platform) => {
  return SOCIAL_PLATFORMS.find(p => p.value === platform);
};
