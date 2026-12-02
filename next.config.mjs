// Old blog URLs from before the December 2026 rewrite, so existing links keep working.
const blogRedirects = {
  'duvi-started-as-a-one-week-project':
    'what-i-learned-making-a-voice-agent-fast',
  'duvi-is-finally-live': 'duvi-is-live',
  'i-vibe-coded-an-ai-ecosystem':
    'teaching-a-small-model-to-learn-from-its-own-answers',
  'launching-vox-on-product-hunt': 'carrying-context-between-chats',
  'nalum-is-now-on-alumni-nsut-ac-in': 'building-the-network-i-wanted-at-nsut',
  'techhub-is-a-shared-memory-for-coding-agents':
    'coding-agents-and-stale-knowledge',
};

const nextConfig = {
  async redirects() {
    return [
      ...Object.entries(blogRedirects).map(([from, to]) => ({
        source: `/blog/${from}`,
        destination: `/blog/${to}`,
        permanent: true,
      })),
      {
        source: '/blog/one-year-of-building-digiiq',
        destination: '/blog',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
