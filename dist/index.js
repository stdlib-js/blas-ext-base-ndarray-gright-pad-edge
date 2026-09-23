"use strict";var d=function(i,r){return function(){try{return r||i((r={exports:{}}).exports,r),r.exports}catch(e){throw (r=0, e)}};};var n=d(function(m,v){
var q=require('@stdlib/ndarray-base-numel-dimension/dist'),a=require('@stdlib/ndarray-base-stride/dist'),t=require('@stdlib/ndarray-base-offset/dist'),u=require('@stdlib/ndarray-base-data-buffer/dist'),g=require('@stdlib/ndarray-base-ndarraylike2scalar/dist'),c=require('@stdlib/blas-ext-base-gright-pad-edge/dist').ndarray;function o(i){var r=i[0],e=i[1],s=g(i[2]);return c(q(r,0),s,u(r),a(r,0),t(r),u(e),a(e,0),t(e)),e}v.exports=o
});var f=n();module.exports=f;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
