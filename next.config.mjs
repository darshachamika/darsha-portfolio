export default {
  devIndicators: false,
  ...(process.env.GITHUB_PAGES === 'true' && {
    output: 'export',
    trailingSlash: true,
  }),
}
