
module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: ['support/*.ts', 'features/steps/*.ts'],
    paths: ['features/**/*.feature'],
    format: ['progress', 'html:./reports/cucumber.html'],
    parallel: 0
  }
}