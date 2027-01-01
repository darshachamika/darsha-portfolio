const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export default {
  devIndicators: false,
  ...(basePath && { basePath }),
  ...(process.env.GITHUB_PAGES === 'true' && {
    output: 'export',
    trailingSlash: true,
  }),
}
