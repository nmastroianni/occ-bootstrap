import { type Config, type ConfigPlugin } from 'postcss-load-config'
import postcssPrefixSelector from 'postcss-prefix-selector'

const config: Config = {
  plugins: [
    postcssPrefixSelector({
      prefix: '.occ',
      exclude: ['html', 'body'],
    }) as unknown as ConfigPlugin,
  ],
}

export default config
