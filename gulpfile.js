const gulp = require('gulp');
const fileInclude = require('gulp-file-include');
const sass = require('gulp-sass')(require('sass'));
const htmlmin = require('gulp-htmlmin');
const csso = require('gulp-csso');
const autoprefixer = require('gulp-autoprefixer');
const clean = require('gulp-clean');
const server = require('gulp-server-livereload');

gulp.task('html', () => gulp.src('src/html/*.html')
    .pipe(fileInclude({ prefix: '@@' }))
    .pipe(htmlmin({ collapseWhitespace: true }))
    .pipe(gulp.dest('dist/html')));

gulp.task('style', () => gulp.src('src/scss/main/*.scss', { base: 'src/scss' })
    .pipe(sass())
    .pipe(autoprefixer({ overrideBrowserslist: ['last 2 versions'] }))
    .pipe(csso())
    .pipe(gulp.dest('dist/css')));

gulp.task('js', () => gulp.src('src/js/*.js')
    .pipe(gulp.dest('dist/js')));

gulp.task('images', () => gulp.src('src/img/**/*')
    .pipe(gulp.dest('dist/img')));

gulp.task('fonts', () => gulp.src('src/scss/fonts/*.ttf')
    .pipe(gulp.dest('dist/fonts')));

gulp.task('server', () => gulp.src('dist/')
    .pipe(server({
        livereload: true,
        open: true,
        port: 8000,
        defaultFile: 'html/index.html'
    })));

gulp.task('watch', () => {
    gulp.watch(['src/html/*.html', 'src/parts/*.html'], gulp.series('html'));
    gulp.watch('src/scss/**/*.scss', gulp.series('style'));
    gulp.watch('src/scss/fonts/*.ttf', gulp.series('fonts'));
    gulp.watch('src/js/*.js', gulp.series('js'));
    gulp.watch('src/img/**/*', gulp.series('images'));
});

gulp.task('clean', () => gulp.src('dist/', { read: false, allowEmpty: true })
    .pipe(clean()));

gulp.task('build', gulp.parallel('html', 'style', 'js', 'images', 'fonts'));
gulp.task('default', gulp.series('clean', 'build', gulp.parallel('server', 'watch')));
