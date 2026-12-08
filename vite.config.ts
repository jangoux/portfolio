import mdx from '@mdx-js/rollup'
import react from '@vitejs/plugin-react'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'
import { defineConfig } from 'vite'

/**
 * GitHub Pages serve o site em /<nome-do-repo>/. O workflow passa BASE_PATH
 * a partir do nome do repositório; localmente (e em <usuario>.github.io) fica '/'.
 */
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [
    {
      enforce: 'pre',
      ...mdx({
        providerImportSource: '@mdx-js/react',
        // o bloco de metadados no topo do case vira `export const frontmatter`
        remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter],
      }),
    },
    react({ include: /\.(mdx|jsx|tsx|ts|js)$/ }),
  ],
})
