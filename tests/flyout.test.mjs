import {test} from "node:test";
import assert from "node:assert/strict";
import {flyoutPosition} from "../scripts/flyout.mjs";
test("third column aligns beside the selected tool and stays within the viewport",()=>{
 assert.deepEqual(flyoutPosition({left:48,right:78,top:80,width:30},{width:1000,height:700},6),{x:83,y:80,size:30,height:205});
 const bottom=flyoutPosition({left:48,right:78,top:650,width:30},{width:1000,height:700},6);assert.equal(bottom.y+bottom.height,696);
 assert.equal(flyoutPosition({left:970,right:1000,top:10,width:30},{width:1000,height:700},3).x,935);
});
