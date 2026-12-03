const test = require('node:test');
const assert = require('node:assert');
const { nearestPointToLine } = require('../index.js');
test('the closer lamp is returned', () => {
  const lamps = { type:'FeatureCollection', features:[
    { type:'Feature', properties:{name:'far'}, geometry:{ type:'Point', coordinates:[1,3] } },
    { type:'Feature', properties:{name:'near'}, geometry:{ type:'Point', coordinates:[2,0.2] } }
  ]};
  const rail = { type:'Feature', properties:{name:'span'}, geometry:{ type:'LineString', coordinates:[[0,0],[4,0]] } };
  const out = nearestPointToLine(lamps, rail);
  assert.strictEqual(out.properties.name, 'near');
  assert.strictEqual(typeof out.properties.dist, 'number');
  assert.strictEqual(rail.geometry.coordinates[0][0], 0);
});
