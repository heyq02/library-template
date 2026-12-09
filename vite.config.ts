import { liangmi } from '@liangmi/vp-config'

export default liangmi({
  pack: {
    format: ['esm', 'cjs'],
    fixedExtension: false,
    attw: true,
    publint: true,
    sourcemap: true,
    target: 'es2015',
    unused: true
  }
})
