export function flyoutPosition(anchor,viewport,count,gap=5){
  const size=Math.max(26,Math.min(42,anchor.width||30));
  const height=count*size+Math.max(0,count-1)*gap;
  const right=anchor.right+gap,left=anchor.left-size-gap;
  const x=right+size<=viewport.width?right:Math.max(0,left);
  return {x,y:Math.max(4,Math.min(anchor.top,viewport.height-height-4)),size,height};
}
