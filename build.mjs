import esbuild from 'esbuild';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const options = {
  entryPoints: ['app/App.tsx'],
  bundle: true,
  jsx: 'automatic',
  target: 'es2022',
  charset: 'utf8',
  define: {
    'process.env.NODE_ENV': '"production"'
  },
  minify: true,
  legalComments: 'none',
  outfile: 'docs/app.js'
};
const data = readdirSync('docs/data').filter(f => /^pack\d+\.js$/.test(f)).sort();
const tags = data.map(name => '<script defer src="./data/' + name + '"></script>').join('\n');
writeFileSync('docs/index.html', readFileSync('app/template.html', 'utf8').replace('<!-- PACKS -->', tags));
const notices = ['react', 'react-dom', 'scheduler', 'lucide-react'].map(pkg => pkg + '\n' + readFileSync('node_modules/' + pkg + '/LICENSE', 'utf8'));
writeFileSync('docs/NOTICE.txt', notices.join('\n\n'));
if (process.argv.includes('--serve')) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  await ctx.serve({
    host: '127.0.0.1',
    port: 4173,
    servedir: 'docs'
  });
  console.log('http://127.0.0.1:4173');
} else await esbuild.build(options);
