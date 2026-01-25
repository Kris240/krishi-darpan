// Quick test to verify translations are accessible
const { translations, t } = require('./src/utils/translations');

console.log('\n=== TRANSLATION TEST ===');
console.log('1. translations object exists:', !!translations);
console.log('2. translations.common exists:', !!translations.common);
console.log('3. translations.common.getFertilizerPlan exists:', !!translations.common.getFertilizerPlan);
console.log('4. getFertilizerPlan value:', translations.common.getFertilizerPlan);
console.log('5. t() function test:', t('common', 'getFertilizerPlan', 'hi'));
console.log('=== TEST COMPLETE ===\n');
