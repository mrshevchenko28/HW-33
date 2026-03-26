/* jshint esversion: 6 */

const { src, dest, watch, series, parallel, task } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const browserSync = require('browser-sync').create();
const postcss = require('gulp-postcss');
const autoprefixer = require('autoprefixer');
const sortMediaQueries = require('postcss-sort-media-queries');
const csscomb = require('gulp-csscomb');
const rename = require('gulp-rename');
const cssnano = require('cssnano');

const PATH = {
  scssRoot: './assets/scss/style.scss',
  scssAll: './assets/scss/**/*.scss',
  scssFolder: './assets/scss/',
  cssFolder: './assets/css/',
  htmlAll: './*.html',
  jsAll: './assets/js/**/*.js'
};

const PLUGINS = [
  autoprefixer({ 
    overrideBrowserslist: ['last 5 versions'],
    cascade: true 
  }),
  sortMediaQueries({ sort: 'desktop-first' })
];


function compileScss() {
  return src(PATH.scssRoot)
    .pipe(sass({ 
        silenceDeprecations: ['import', 'legacy-js-api'] 
    }).on('error', sass.logError))
    .pipe(postcss(PLUGINS))
    .pipe(csscomb()) 
    .pipe(dest(PATH.cssFolder))
    .pipe(browserSync.stream());
}

function minifyCss() {
  return src(`${PATH.cssFolder}style.css`)
    .pipe(postcss([cssnano()]))
    .pipe(rename({ suffix: '.min' }))
    .pipe(dest(PATH.cssFolder))
    .pipe(browserSync.stream());
}

function comb() {
  return src(PATH.scssAll)
    .pipe(csscomb('.csscomb.json'))
    .pipe(dest(PATH.scssFolder));
}

function serve() {
  browserSync.init({
    server: {
      baseDir: './'
    }
  });

  watch(PATH.scssAll, series(compileScss, minifyCss));
  watch(PATH.htmlAll).on('change', browserSync.reload);
  watch(PATH.jsAll).on('change', browserSync.reload);
}

task('scss', series(compileScss, minifyCss));
task('comb', comb);
task('watch', serve);
task('default', series(compileScss, minifyCss, serve));