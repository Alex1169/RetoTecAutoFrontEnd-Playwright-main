module.exports = {
  default: [
    '--require', 'tests/steps/**/*.js',
    '--format', 'progress',
    '--format', 'html:cucumber-report.html',
    '--format', 'json:cucumber-report.json',
    'tests/features'
  ].join(' ')
};
