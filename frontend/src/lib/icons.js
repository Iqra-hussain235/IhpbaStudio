import {
  Globe, Heart, PartyPopper, Gem, Cake, Crown, Sparkles, Moon,
  Palette, Smartphone, Share2, Layers, Headset, Users, Infinity as InfinityIcon,
  Box, Briefcase, Send, Star, Music, Camera, MapPin, Calendar, Gift,
  Bell, Flower2, Church, Glasses, MessageCircle, Award, Zap,
} from 'lucide-react';
import { Heart as HeartFallback } from 'lucide-react';

export const iconComponents = {
  Globe, Heart, PartyPopper, Gem, Cake, Crown, Sparkles, Moon,
  Palette, Smartphone, Share2, Layers, Headset, Users, Infinity: InfinityIcon,
  Box, Briefcase, Send, Star, Music, Camera, MapPin, Calendar, Gift,
  Bell, Flower2, Church, Glasses, MessageCircle, Award, Zap,
};

export function getIcon(name) {
  return iconComponents[name] || HeartFallback;
}
