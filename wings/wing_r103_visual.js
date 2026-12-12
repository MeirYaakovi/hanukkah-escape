/* wing_r103_visual: שלטים קטנים עומדים (לוח קלאקטה וכד') הוצגו הפוך (מראה) כשמסתכלים עליהם מאחור, כי הם מישור דו-צדדי עם טקסטורה אחת.
   כאן מוסיפים לכל שלט קטן כזה פנים אחוריים נפרד עם הטקסט בכיוון הנכון. לא נוגעים בשלט המקורי. */
addWing('r103_visual', function(C){
  var THREE=C.THREE, list=[];
  C.scene.traverse(function(m){
    if(!m.isMesh||!m.geometry||m.geometry.type!=='PlaneGeometry'||m.userData._r103back)return;
    var mt=m.material;
    if(!mt||Array.isArray(mt)||mt.side!==THREE.DoubleSide||!mt.map||!mt.map.isCanvasTexture)return;
    var p=m.geometry.parameters;
    if(p.width>1.5||p.height>1.5||p.width<0.3||p.height<0.1)return;
    list.push(m);
  });
  list.forEach(function(m){
    var bm=m.material.clone();bm.side=THREE.FrontSide;bm.polygonOffset=true;bm.polygonOffsetFactor=-2;bm.polygonOffsetUnits=-2;
    var b=new THREE.Mesh(m.geometry,bm);b.rotation.y=Math.PI;b.position.z=-0.004;b.userData._r103back=1;b.raycast=function(){};
    m.add(b);
  });
});
