import * as vite from 'vite';

const jsxInJs = {
  name: 'jsx-in-js',
  enforce: 'pre',
  async transform(code, id) {
    const path = id.split('?')[0].replace(/\\/g, '/');
    if (!/\/src\/.*\.js$/.test(path) || path.includes('/node_modules/')) return null;
    if (vite.transformWithOxc) {
      return vite.transformWithOxc(code, path, { lang: 'jsx', jsx: { runtime: 'automatic' } });
    }
    if (vite.transformWithEsbuild) {
      return vite.transformWithEsbuild(code, path, { loader: 'jsx', jsx: 'automatic' });
    }
    return null;
  },
};

export default vite.defineConfig({
  plugins: [jsxInJs],
  // สำหรับขั้นสแกน dependency
  optimizeDeps: {
    esbuildOptions: { loader: { '.js': 'jsx' } },
    rolldownOptions: { moduleTypes: { '.js': 'jsx' } },
  },
});
