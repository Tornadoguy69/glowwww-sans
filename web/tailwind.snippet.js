// tailwind.config.js, merge into theme.extend
module.exports = {
  theme: { extend: {
    fontFamily: { glow: ['"Glowwww Sans"', 'Inter', 'system-ui', 'sans-serif'] },
    colors: { glow: { ink: '#1C1917', orb: '#222222', red: '#E53935', paper: '#F4F1EC' } },
    fontSize: {
      micro: ['.75rem', { lineHeight: '1', letterSpacing: '.14em' }],
      display: ['clamp(4.5rem,2rem + 10vw,11rem)', { lineHeight: '.86', letterSpacing: '-.035em', fontWeight: '900' }],
      h1: ['clamp(3rem,1.6rem + 5.6vw,6rem)', { lineHeight: '.92', letterSpacing: '-.03em', fontWeight: '900' }],
      h2: ['clamp(2rem,1.4rem + 2.4vw,3.25rem)', { lineHeight: '1', letterSpacing: '-.025em', fontWeight: '800' }],
    },
  } },
};
