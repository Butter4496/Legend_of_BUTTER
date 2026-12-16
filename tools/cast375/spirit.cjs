'use strict'
const {ink,paper}=require('./ink.cjs')
function skull(g,shape='mask'){
 const {p,flat,oval,line}=g
 const eye=shape==='sari'?'M-8 -1L2 -5Q3 4 -4 4Q-8 4 -8 -1Z':
  shape==='maison'?'M-7 2Q-8 -6 0 -5L3 0Q-2 6 -7 2Z':
  'M-8 -1L1 -5Q4 3 -3 4Q-7 4 -8 -1Z'
 p('fffefa','M-13 -4C-13 -13 -2 -17 6 -12Q15 -7 11 3L13 6Q14 11 9 10Q9 14 5 12Q.6 16 -3 10Q-16 7 -13 -4Z',ink,1.4)
 flat('e4cdd1','M-12 -1Q-8 9 4 6Q7 4 10 0L10 4L12 7L9 9L6 11Q0 13 -1 9Q-11 7 -12 -1Z')
 p('4b2332',eye,ink,1.1);line('M8.8 10L7.7 7.7M4.8 12L3.1 9.4',ink,1.2)
 if(shape==='mask')oval(-4.7,-1.6,1.83,1.05,'783d4d',null,1,-23)
}
function wisp(g,high=false){
 const {p,flat,line}=g
 p(high?'dbfaff':'f5eaff','M0 -9C.5 -5 -8 -.7 -5 5C-3 10 6 8 5 2Q5 0 3 -1Q4 -5 0 -9Z','865873',1.35)
 flat('64bddf','M0 -5Q.2 -1 2 1L3 1Q6 8 -1 6Q-5 5 0 -5Z')
 flat('b3ffff','M0 1L-.4 4L2 5Z')
}
module.exports={skull,wisp}
