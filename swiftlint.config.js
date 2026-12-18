const ionic = require('@ionic/swiftlint-config');

module.exports = {
  ...ionic,
  // node-swiftlint writes the resolved config to a temporary directory.
  included: [`${__dirname}/ios/Plugin`, `${__dirname}/ios/PluginTests`],
  opt_in_rules: ionic.opt_in_rules.filter((rule) => rule !== 'unused_import'),
  analyzer_rules: ['unused_import'],
};
