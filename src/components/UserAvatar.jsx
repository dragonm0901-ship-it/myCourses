import React from 'react';

/**
 * @param {{
 *  name?: string,
 *  email?: string,
 *  size?: 'sm' | 'md' | 'lg' | 'xl',
 *  className?: string
 * }} props
 */
const UserAvatar = ({ name, email, size = 'md', className = '' }) => {
  const getInitials = (n) => {
    if (!n) return '?';
    return n.split(' ').map(i => i[0]).join('').toUpperCase().slice(0, 2);
  };

  const getGradient = (str) => {
    if (!str) return 'from-brand-blue to-indigo-600';
    const hash = str.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const gradients = [
      'from-brand-blue to-indigo-600',
      'from-brand-orange to-rose-500',
      'from-brand-lime to-emerald-600',
      'from-purple-500 to-brand-blue',
      'from-amber-400 to-brand-orange',
      'from-cyan-400 to-blue-600'
    ];
    return gradients[hash % gradients.length];
  };

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-xl'
  };

  const identifier = name || email || 'Guest';
  const initials = getInitials(identifier);
  const gradientClass = getGradient(identifier);

  return (
    <div className={`shrink-0 flex items-center justify-center rounded-xl bg-gradient-to-br ${gradientClass} text-white font-black shadow-sm ${sizeClasses[size]} ${className}`}>
      {initials}
    </div>
  );
};

export default UserAvatar;
