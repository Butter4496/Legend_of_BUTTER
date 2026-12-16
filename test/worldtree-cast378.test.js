import test from 'node:test';
import assert from 'node:assert/strict';
import silhouette from '../tools/cast378/silhouette.cjs';

const {solidPieces}=silhouette;
function count(rows,x=0) {
 const rgba=Uint8Array.from(rows.join('').split('').flatMap(c=>[0,0,0,c==='#'?255:c==='+'?69:0]));
 return solidPieces(rgba,rows[0].length,x,rows.length);
}

test('378 permits thin diagonal cuffs, shafts and one-pixel antialiasing fringe',()=>{
 assert.equal(count(['##...','##...','..#..','...##','#..##']),1);
 assert.equal(count(['.....','.##..','...+.','....#','....#']),2);
 assert.equal(count(['...','.#.','...']),0);
});

test('378 flags a detached hand without crossing rows or adjacent sprites',()=>{
 assert.equal(count(['...##','##...','.....','.....','.....']),2);
 const strip=['...##...','...##...','........','....##..'];
 assert.equal(count(strip,0),1);
 assert.equal(count(strip,4),2);
});
