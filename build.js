const fs = require('fs');
const { minify } = require('html-minifier-terser');
const JavaScriptObfuscator = require('javascript-obfuscator');

async function build() {
    const html = fs.readFileSync('index.html', 'utf8');

    const optimized = await minify(html, {
        collapseWhitespace: true,
        removeComments: true,
        removeRedundantAttributes: true,
        removeEmptyAttributes: true,
        minifyCSS: true,
        minifyJS: (js) => {
            return JavaScriptObfuscator.obfuscate(js, {
                compact: true,
                controlFlowFlattening: false,
                stringArray: true,
                stringArrayEncoding: ['base64'],
                rotateStringArray: true
            }).getObfuscatedCode();
        }
    });

    fs.mkdirSync('dist', { recursive: true });
    fs.writeFileSync('dist/index.html', optimized);

    console.log('HTML minificado y JavaScript ofuscado correctamente.');
}

build().catch(error => {
    console.error(error);
    process.exit(1);
});
