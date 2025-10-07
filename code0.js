gdjs.Game_32BreakoutCode = {};
gdjs.Game_32BreakoutCode.localVariables = [];
gdjs.Game_32BreakoutCode.GDPaddleObjects1= [];
gdjs.Game_32BreakoutCode.GDPaddleObjects2= [];
gdjs.Game_32BreakoutCode.GDPaddleObjects3= [];
gdjs.Game_32BreakoutCode.GDBrickObjects1= [];
gdjs.Game_32BreakoutCode.GDBrickObjects2= [];
gdjs.Game_32BreakoutCode.GDBrickObjects3= [];
gdjs.Game_32BreakoutCode.GDBallObjects1= [];
gdjs.Game_32BreakoutCode.GDBallObjects2= [];
gdjs.Game_32BreakoutCode.GDBallObjects3= [];
gdjs.Game_32BreakoutCode.GDBarrierObjects1= [];
gdjs.Game_32BreakoutCode.GDBarrierObjects2= [];
gdjs.Game_32BreakoutCode.GDBarrierObjects3= [];
gdjs.Game_32BreakoutCode.GDScoreObjects1= [];
gdjs.Game_32BreakoutCode.GDScoreObjects2= [];
gdjs.Game_32BreakoutCode.GDScoreObjects3= [];
gdjs.Game_32BreakoutCode.GDLivesObjects1= [];
gdjs.Game_32BreakoutCode.GDLivesObjects2= [];
gdjs.Game_32BreakoutCode.GDLivesObjects3= [];
gdjs.Game_32BreakoutCode.GDGameOverTextObjects1= [];
gdjs.Game_32BreakoutCode.GDGameOverTextObjects2= [];
gdjs.Game_32BreakoutCode.GDGameOverTextObjects3= [];
gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1= [];
gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects2= [];
gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects3= [];


gdjs.Game_32BreakoutCode.mapOfGDgdjs_9546Game_959532BreakoutCode_9546GDBallObjects1Objects = Hashtable.newFrom({"Ball": gdjs.Game_32BreakoutCode.GDBallObjects1});
gdjs.Game_32BreakoutCode.mapOfGDgdjs_9546Game_959532BreakoutCode_9546GDPaddleObjects1ObjectsGDgdjs_9546Game_959532BreakoutCode_9546GDBrickObjects1ObjectsGDgdjs_9546Game_959532BreakoutCode_9546GDBarrierObjects1Objects = Hashtable.newFrom({"Paddle": gdjs.Game_32BreakoutCode.GDPaddleObjects1, "Brick": gdjs.Game_32BreakoutCode.GDBrickObjects1, "Barrier": gdjs.Game_32BreakoutCode.GDBarrierObjects1});
gdjs.Game_32BreakoutCode.mapOfGDgdjs_9546Game_959532BreakoutCode_9546GDPaddleObjects1ObjectsGDgdjs_9546Game_959532BreakoutCode_9546GDBrickObjects1ObjectsGDgdjs_9546Game_959532BreakoutCode_9546GDBarrierObjects1Objects = Hashtable.newFrom({"Paddle": gdjs.Game_32BreakoutCode.GDPaddleObjects1, "Brick": gdjs.Game_32BreakoutCode.GDBrickObjects1, "Barrier": gdjs.Game_32BreakoutCode.GDBarrierObjects1});
gdjs.Game_32BreakoutCode.mapOfGDgdjs_9546Game_959532BreakoutCode_9546GDBallObjects1Objects = Hashtable.newFrom({"Ball": gdjs.Game_32BreakoutCode.GDBallObjects1});
gdjs.Game_32BreakoutCode.mapOfGDgdjs_9546Game_959532BreakoutCode_9546GDBrickObjects1Objects = Hashtable.newFrom({"Brick": gdjs.Game_32BreakoutCode.GDBrickObjects1});
gdjs.Game_32BreakoutCode.mapOfGDgdjs_9546Game_959532BreakoutCode_9546GDBrickObjects1Objects = Hashtable.newFrom({"Brick": gdjs.Game_32BreakoutCode.GDBrickObjects1});
gdjs.Game_32BreakoutCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.getSceneInstancesCount(runtimeScene, gdjs.Game_32BreakoutCode.mapOfGDgdjs_9546Game_959532BreakoutCode_9546GDBrickObjects1Objects) == 0;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32BreakoutCode.GDBallObjects1 */
{runtimeScene.getGame().getVariables().getFromIndex(1).add(1);
}
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDBallObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDBallObjects1[i].clearForces();
}
}
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDBallObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDBallObjects1[i].setPosition(600,300);
}
}
{gdjs.evtTools.runtimeScene.createObjectsFromExternalLayout(runtimeScene, gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(1)), 0, 0, 0);
}
}

}


};gdjs.Game_32BreakoutCode.eventsList1 = function(runtimeScene) {

{

/* Reuse gdjs.Game_32BreakoutCode.GDBallObjects1 */
/* Reuse gdjs.Game_32BreakoutCode.GDBrickObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32BreakoutCode.mapOfGDgdjs_9546Game_959532BreakoutCode_9546GDBallObjects1Objects, gdjs.Game_32BreakoutCode.mapOfGDgdjs_9546Game_959532BreakoutCode_9546GDBrickObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32BreakoutCode.GDBrickObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Score"), gdjs.Game_32BreakoutCode.GDScoreObjects1);
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDBrickObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDBrickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "breakout-assets\\breakout-assets\\impactMining_000.ogg", false, 100, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).add(10);
}
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDScoreObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDScoreObjects1[i].getBehavior("Text").setText(gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(0)));
}
}

{ //Subevents
gdjs.Game_32BreakoutCode.eventsList0(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32BreakoutCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Ball"), gdjs.Game_32BreakoutCode.GDBallObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32BreakoutCode.GDBallObjects2.length;i<l;++i) {
    if ( gdjs.Game_32BreakoutCode.GDBallObjects2[i].hasNoForces() ) {
        isConditionTrue_0 = true;
        gdjs.Game_32BreakoutCode.GDBallObjects2[k] = gdjs.Game_32BreakoutCode.GDBallObjects2[i];
        ++k;
    }
}
gdjs.Game_32BreakoutCode.GDBallObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32BreakoutCode.GDBallObjects2 */
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDBallObjects2.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDBallObjects2[i].addPolarForce(70 + gdjs.random(40), 400, 1);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Paddle"), gdjs.Game_32BreakoutCode.GDPaddleObjects2);
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDPaddleObjects2.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDPaddleObjects2[i].setX(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ball"), gdjs.Game_32BreakoutCode.GDBallObjects1);
gdjs.copyArray(runtimeScene.getObjects("Barrier"), gdjs.Game_32BreakoutCode.GDBarrierObjects1);
gdjs.copyArray(runtimeScene.getObjects("Brick"), gdjs.Game_32BreakoutCode.GDBrickObjects1);
gdjs.copyArray(runtimeScene.getObjects("Paddle"), gdjs.Game_32BreakoutCode.GDPaddleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32BreakoutCode.mapOfGDgdjs_9546Game_959532BreakoutCode_9546GDBallObjects1Objects, gdjs.Game_32BreakoutCode.mapOfGDgdjs_9546Game_959532BreakoutCode_9546GDPaddleObjects1ObjectsGDgdjs_9546Game_959532BreakoutCode_9546GDBrickObjects1ObjectsGDgdjs_9546Game_959532BreakoutCode_9546GDBarrierObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32BreakoutCode.GDBallObjects1 */
/* Reuse gdjs.Game_32BreakoutCode.GDBarrierObjects1 */
/* Reuse gdjs.Game_32BreakoutCode.GDBrickObjects1 */
/* Reuse gdjs.Game_32BreakoutCode.GDPaddleObjects1 */
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDBallObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDBallObjects1[i].getBehavior("Bounce").BounceOff(gdjs.Game_32BreakoutCode.mapOfGDgdjs_9546Game_959532BreakoutCode_9546GDPaddleObjects1ObjectsGDgdjs_9546Game_959532BreakoutCode_9546GDBrickObjects1ObjectsGDgdjs_9546Game_959532BreakoutCode_9546GDBarrierObjects1Objects, null);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "breakout-assets\\breakout-assets\\impactSoft_medium_004.ogg", false, 100, 1);
}

{ //Subevents
gdjs.Game_32BreakoutCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32BreakoutCode.mapOfGDgdjs_9546Game_959532BreakoutCode_9546GDBallObjects1Objects = Hashtable.newFrom({"Ball": gdjs.Game_32BreakoutCode.GDBallObjects1});
gdjs.Game_32BreakoutCode.mapOfGDgdjs_9546Game_959532BreakoutCode_9546GDBallObjects2Objects = Hashtable.newFrom({"Ball": gdjs.Game_32BreakoutCode.GDBallObjects2});
gdjs.Game_32BreakoutCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() > 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Game_32BreakoutCode.GDBallObjects1, gdjs.Game_32BreakoutCode.GDBallObjects2);

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Game_32BreakoutCode.mapOfGDgdjs_9546Game_959532BreakoutCode_9546GDBallObjects2Objects, 600, 300, "");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 0);
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32BreakoutCode.GDBallObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Brick"), gdjs.Game_32BreakoutCode.GDBrickObjects1);
gdjs.copyArray(runtimeScene.getObjects("GameOverText"), gdjs.Game_32BreakoutCode.GDGameOverTextObjects1);
/* Reuse gdjs.Game_32BreakoutCode.GDLivesObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Paddle"), gdjs.Game_32BreakoutCode.GDPaddleObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayAgainButton"), gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score"), gdjs.Game_32BreakoutCode.GDScoreObjects1);
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDPaddleObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDPaddleObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDBallObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDBallObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDBrickObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDBrickObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDScoreObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDScoreObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDLivesObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDLivesObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDGameOverTextObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDGameOverTextObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.setTimeScale(runtimeScene, 0);
}
}

}


};gdjs.Game_32BreakoutCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.getSceneInstancesCount(runtimeScene, gdjs.Game_32BreakoutCode.mapOfGDgdjs_9546Game_959532BreakoutCode_9546GDBallObjects1Objects) == 0;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Lives"), gdjs.Game_32BreakoutCode.GDLivesObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(2).sub(1);
}
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDLivesObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDLivesObjects1[i].getBehavior("Animation").setAnimationIndex(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2)));
}
}

{ //Subevents
gdjs.Game_32BreakoutCode.eventsList3(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32BreakoutCode.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("GameOverText"), gdjs.Game_32BreakoutCode.GDGameOverTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayAgainButton"), gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1);
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDGameOverTextObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDGameOverTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Lives"), gdjs.Game_32BreakoutCode.GDLivesObjects1);
{gdjs.playerAuthentication.displayAuthenticationBanner(runtimeScene);
}
{gdjs.evtTools.runtimeScene.createObjectsFromExternalLayout(runtimeScene, "0", 0, 0, 0);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(3);
}
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDLivesObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDLivesObjects1[i].getBehavior("Animation").setAnimationIndex(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2)));
}
}
}

}


{


gdjs.Game_32BreakoutCode.eventsList2(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Ball"), gdjs.Game_32BreakoutCode.GDBallObjects1);
gdjs.copyArray(runtimeScene.getObjects("Brick"), gdjs.Game_32BreakoutCode.GDBrickObjects1);
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDBallObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDBallObjects1[i].addForceTowardObject((gdjs.Game_32BreakoutCode.GDBrickObjects1.length !== 0 ? gdjs.Game_32BreakoutCode.GDBrickObjects1[0] : null), 20, 1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ball"), gdjs.Game_32BreakoutCode.GDBallObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32BreakoutCode.GDBallObjects1.length;i<l;++i) {
    if ( gdjs.Game_32BreakoutCode.GDBallObjects1[i].getY() > 725 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32BreakoutCode.GDBallObjects1[k] = gdjs.Game_32BreakoutCode.GDBallObjects1[i];
        ++k;
    }
}
gdjs.Game_32BreakoutCode.GDBallObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32BreakoutCode.GDBallObjects1 */
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDBallObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDBallObjects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Game_32BreakoutCode.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PlayAgainButton"), gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1.length;i<l;++i) {
    if ( gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1[k] = gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1[i];
        ++k;
    }
}
gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("GameOverText"), gdjs.Game_32BreakoutCode.GDGameOverTextObjects1);
/* Reuse gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1 */
{gdjs.evtTools.runtimeScene.setTimeScale(runtimeScene, 1);
}
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDGameOverTextObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDGameOverTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1.length ;i < len;++i) {
    gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1[i].hide();
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(3);
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(0);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game Breakout", false);
}
}

}


};

gdjs.Game_32BreakoutCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Game_32BreakoutCode.GDPaddleObjects1.length = 0;
gdjs.Game_32BreakoutCode.GDPaddleObjects2.length = 0;
gdjs.Game_32BreakoutCode.GDPaddleObjects3.length = 0;
gdjs.Game_32BreakoutCode.GDBrickObjects1.length = 0;
gdjs.Game_32BreakoutCode.GDBrickObjects2.length = 0;
gdjs.Game_32BreakoutCode.GDBrickObjects3.length = 0;
gdjs.Game_32BreakoutCode.GDBallObjects1.length = 0;
gdjs.Game_32BreakoutCode.GDBallObjects2.length = 0;
gdjs.Game_32BreakoutCode.GDBallObjects3.length = 0;
gdjs.Game_32BreakoutCode.GDBarrierObjects1.length = 0;
gdjs.Game_32BreakoutCode.GDBarrierObjects2.length = 0;
gdjs.Game_32BreakoutCode.GDBarrierObjects3.length = 0;
gdjs.Game_32BreakoutCode.GDScoreObjects1.length = 0;
gdjs.Game_32BreakoutCode.GDScoreObjects2.length = 0;
gdjs.Game_32BreakoutCode.GDScoreObjects3.length = 0;
gdjs.Game_32BreakoutCode.GDLivesObjects1.length = 0;
gdjs.Game_32BreakoutCode.GDLivesObjects2.length = 0;
gdjs.Game_32BreakoutCode.GDLivesObjects3.length = 0;
gdjs.Game_32BreakoutCode.GDGameOverTextObjects1.length = 0;
gdjs.Game_32BreakoutCode.GDGameOverTextObjects2.length = 0;
gdjs.Game_32BreakoutCode.GDGameOverTextObjects3.length = 0;
gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1.length = 0;
gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects2.length = 0;
gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects3.length = 0;

gdjs.Game_32BreakoutCode.eventsList5(runtimeScene);
gdjs.Game_32BreakoutCode.GDPaddleObjects1.length = 0;
gdjs.Game_32BreakoutCode.GDPaddleObjects2.length = 0;
gdjs.Game_32BreakoutCode.GDPaddleObjects3.length = 0;
gdjs.Game_32BreakoutCode.GDBrickObjects1.length = 0;
gdjs.Game_32BreakoutCode.GDBrickObjects2.length = 0;
gdjs.Game_32BreakoutCode.GDBrickObjects3.length = 0;
gdjs.Game_32BreakoutCode.GDBallObjects1.length = 0;
gdjs.Game_32BreakoutCode.GDBallObjects2.length = 0;
gdjs.Game_32BreakoutCode.GDBallObjects3.length = 0;
gdjs.Game_32BreakoutCode.GDBarrierObjects1.length = 0;
gdjs.Game_32BreakoutCode.GDBarrierObjects2.length = 0;
gdjs.Game_32BreakoutCode.GDBarrierObjects3.length = 0;
gdjs.Game_32BreakoutCode.GDScoreObjects1.length = 0;
gdjs.Game_32BreakoutCode.GDScoreObjects2.length = 0;
gdjs.Game_32BreakoutCode.GDScoreObjects3.length = 0;
gdjs.Game_32BreakoutCode.GDLivesObjects1.length = 0;
gdjs.Game_32BreakoutCode.GDLivesObjects2.length = 0;
gdjs.Game_32BreakoutCode.GDLivesObjects3.length = 0;
gdjs.Game_32BreakoutCode.GDGameOverTextObjects1.length = 0;
gdjs.Game_32BreakoutCode.GDGameOverTextObjects2.length = 0;
gdjs.Game_32BreakoutCode.GDGameOverTextObjects3.length = 0;
gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects1.length = 0;
gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects2.length = 0;
gdjs.Game_32BreakoutCode.GDPlayAgainButtonObjects3.length = 0;


return;

}

gdjs['Game_32BreakoutCode'] = gdjs.Game_32BreakoutCode;
