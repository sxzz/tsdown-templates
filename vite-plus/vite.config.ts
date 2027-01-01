import { defineConfig } from 'vite-plus'

export default defineConfig({
  pack: {
    dts: {
      generator: 'tsrs',
    },
    exports: true,
  },
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
  fmt: {
    printWidth: 80,
    semi: false,
    singleQuote: true,
    trailingComma: 'all',
  },
})
