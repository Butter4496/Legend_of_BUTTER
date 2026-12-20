import {test} from 'node:test';
import assert from 'node:assert/strict';
import {paintPath} from '../worldtree-painted-path.js?v=cup394';
import {brush} from '../worldtree-field-miniatures.js';

function context(t){
 const previous=globalThis.Path2D;
 globalThis.Path2D=class{constructor(d){this.source=d;}};
 t.after(()=>{if(previous)globalThis.Path2D=previous;else delete globalThis.Path2D;});
 return {operations:[],
  fill(p){this.operations.push(['fill',p,this.fillStyle]);},
  stroke(p){this.operations.push(['stroke',p,this.strokeStyle,this.lineWidth]);}
 };
}

test('repeated outlines share geometry across brushes but always use the current fill, gradient and stroke',t=>{
 const a=context(t),b=context(t),gradient={},d='M8 0Q1 3 4 4Z';
 brush(a).path(d,'pink','brown',.55);
 brush(b).path(d,gradient);
 paintPath(b,d,null,'gold',1.2);
 const path=a.operations[0][1];
 assert.equal(path.source,d);
 assert.deepEqual(a.operations,[['fill',path,'pink'],['stroke',path,'brown',.55]]);
 assert.deepEqual(b.operations,[['fill',path,gradient],['stroke',path,'gold',1.2]]);
 for(const [,p] of [...a.operations,...b.operations])assert.equal(p,path);
});

test('moving geometry stays bounded and mutable or very long paths never persist across frames',t=>{
 const c=context(t);
 function draw(d){paintPath(c,d,'ink');return c.operations.pop()[1];}
 const d='M16 0L0 3Z',first=draw(d);
 assert.equal(draw(d),first);
 for(let i=0;i<256;i++)draw('M'+i+' 0L2 3');
 assert.notEqual(draw(d),first);
 const mask=new Path2D(d),large='M0 0'+'L2 3'.repeat(150);
 assert.notEqual(draw(mask),draw(mask));
 assert.notEqual(draw(large),draw(large));
});
