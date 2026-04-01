const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const sourcemaps = require('gulp-sourcemaps');
const autoprefixer = require('gulp-autoprefixer');
const cleanCSS = require('gulp-clean-css');

// Paths configuration
const paths = {
  scss: {
    src: 'wwwroot/Styles/**/*.scss',
    dest: 'wwwroot/Styles/'
  }
};

// Compile SCSS for development
function compileSass() {
  return gulp.src(paths.scss.src)
    .pipe(sourcemaps.init())
    .pipe(sass().on('error', sass.logError))
    .pipe(autoprefixer())
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.scss.dest));
}

// Compile SCSS for production
function compileSassProduction() {
  return gulp.src(paths.scss.src)
    .pipe(sass().on('error', sass.logError))
    .pipe(autoprefixer())
    .pipe(cleanCSS())
    .pipe(gulp.dest(paths.scss.dest));
}

// Watch files
function watchFiles() {
  console.log('Watching SCSS files for changes...');
  gulp.watch(paths.scss.src, compileSass);
}

// Export tasks
exports.sass = compileSass;
exports.build = compileSass;
exports.production = compileSassProduction;
exports.watch = watchFiles;
exports.default = gulp.series(compileSass, watchFiles);