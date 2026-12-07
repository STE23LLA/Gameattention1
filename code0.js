gdjs.Test_32SceneCode = {};
gdjs.Test_32SceneCode.localVariables = [];
gdjs.Test_32SceneCode.idToCallbackMap = new Map();
gdjs.Test_32SceneCode.GDPlayerObjects1= [];
gdjs.Test_32SceneCode.GDPlayerObjects2= [];
gdjs.Test_32SceneCode.GDPlayerObjects3= [];
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects1= [];
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects2= [];
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects3= [];
gdjs.Test_32SceneCode.GDStrawberryObjects1= [];
gdjs.Test_32SceneCode.GDStrawberryObjects2= [];
gdjs.Test_32SceneCode.GDStrawberryObjects3= [];
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects1= [];
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects2= [];
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects3= [];
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects1= [];
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects2= [];
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects3= [];
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects1= [];
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects2= [];
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects3= [];
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects1= [];
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects2= [];
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects3= [];
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects1= [];
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects2= [];
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects3= [];
gdjs.Test_32SceneCode.GDOriginObjects1= [];
gdjs.Test_32SceneCode.GDOriginObjects2= [];
gdjs.Test_32SceneCode.GDOriginObjects3= [];
gdjs.Test_32SceneCode.GDleftObjects1= [];
gdjs.Test_32SceneCode.GDleftObjects2= [];
gdjs.Test_32SceneCode.GDleftObjects3= [];
gdjs.Test_32SceneCode.GDrightObjects1= [];
gdjs.Test_32SceneCode.GDrightObjects2= [];
gdjs.Test_32SceneCode.GDrightObjects3= [];
gdjs.Test_32SceneCode.GDEaterObjects1= [];
gdjs.Test_32SceneCode.GDEaterObjects2= [];
gdjs.Test_32SceneCode.GDEaterObjects3= [];
gdjs.Test_32SceneCode.GDConfettiObjects1= [];
gdjs.Test_32SceneCode.GDConfettiObjects2= [];
gdjs.Test_32SceneCode.GDConfettiObjects3= [];
gdjs.Test_32SceneCode.GDPixiDustObjects1= [];
gdjs.Test_32SceneCode.GDPixiDustObjects2= [];
gdjs.Test_32SceneCode.GDPixiDustObjects3= [];
gdjs.Test_32SceneCode.GDNewSpriteObjects1= [];
gdjs.Test_32SceneCode.GDNewSpriteObjects2= [];
gdjs.Test_32SceneCode.GDNewSpriteObjects3= [];
gdjs.Test_32SceneCode.GDGrassObjects1= [];
gdjs.Test_32SceneCode.GDGrassObjects2= [];
gdjs.Test_32SceneCode.GDGrassObjects3= [];
gdjs.Test_32SceneCode.GDDoorObjects1= [];
gdjs.Test_32SceneCode.GDDoorObjects2= [];
gdjs.Test_32SceneCode.GDDoorObjects3= [];


gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDStrawberryObjects1Objects = Hashtable.newFrom({"Strawberry": gdjs.Test_32SceneCode.GDStrawberryObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDConfettiObjects1Objects = Hashtable.newFrom({"Confetti": gdjs.Test_32SceneCode.GDConfettiObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDOriginObjects2Objects = Hashtable.newFrom({"Origin": gdjs.Test_32SceneCode.GDOriginObjects2});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDrightObjects2Objects = Hashtable.newFrom({"right": gdjs.Test_32SceneCode.GDrightObjects2});
gdjs.Test_32SceneCode.eventsList0 = function(runtimeScene) {

{

/* Reuse gdjs.Test_32SceneCode.GDOriginObjects2 */
gdjs.copyArray(runtimeScene.getObjects("right"), gdjs.Test_32SceneCode.GDrightObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDOriginObjects2Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDrightObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDOriginObjects2 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDOriginObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDOriginObjects2[i].returnVariable(gdjs.Test_32SceneCode.GDOriginObjects2[i].getVariables().getFromIndex(0)).setString("left");
}
}
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDOriginObjects1Objects = Hashtable.newFrom({"Origin": gdjs.Test_32SceneCode.GDOriginObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDleftObjects1Objects = Hashtable.newFrom({"left": gdjs.Test_32SceneCode.GDleftObjects1});
gdjs.Test_32SceneCode.eventsList1 = function(runtimeScene) {

{

/* Reuse gdjs.Test_32SceneCode.GDOriginObjects1 */
gdjs.copyArray(runtimeScene.getObjects("left"), gdjs.Test_32SceneCode.GDleftObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDOriginObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDleftObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDOriginObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDOriginObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDOriginObjects1[i].returnVariable(gdjs.Test_32SceneCode.GDOriginObjects1[i].getVariables().getFromIndex(0)).setString("right");
}
}
}

}


};gdjs.Test_32SceneCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Origin"), gdjs.Test_32SceneCode.GDOriginObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDOriginObjects2.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDOriginObjects2[i].getVariableString(gdjs.Test_32SceneCode.GDOriginObjects2[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDOriginObjects2[k] = gdjs.Test_32SceneCode.GDOriginObjects2[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDOriginObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDOriginObjects2 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDOriginObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDOriginObjects2[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDOriginObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDOriginObjects2[i].getBehavior("Flippable").flipX(false);
}
}

{ //Subevents
gdjs.Test_32SceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Origin"), gdjs.Test_32SceneCode.GDOriginObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDOriginObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDOriginObjects1[i].getVariableString(gdjs.Test_32SceneCode.GDOriginObjects1[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDOriginObjects1[k] = gdjs.Test_32SceneCode.GDOriginObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDOriginObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDOriginObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDOriginObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDOriginObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDOriginObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDOriginObjects1[i].getBehavior("Flippable").flipX(true);
}
}

{ //Subevents
gdjs.Test_32SceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.Test_32SceneCode.eventsList3 = function(runtimeScene) {

};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDOriginObjects1Objects = Hashtable.newFrom({"Origin": gdjs.Test_32SceneCode.GDOriginObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPixiDustObjects1Objects = Hashtable.newFrom({"PixiDust": gdjs.Test_32SceneCode.GDPixiDustObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects2});
gdjs.Test_32SceneCode.asyncCallback10913956 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Test_32SceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects2);

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects2Objects, 300, 0, "");
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDPlayerObjects2[i].getBehavior("Resizable").setSize(542, 384);
}
}
gdjs.Test_32SceneCode.localVariables.length = 0;
}
gdjs.Test_32SceneCode.idToCallbackMap.set(10913956, gdjs.Test_32SceneCode.asyncCallback10913956);
gdjs.Test_32SceneCode.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Test_32SceneCode.localVariables);
for (const obj of gdjs.Test_32SceneCode.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Test_32SceneCode.asyncCallback10913956(runtimeScene, asyncObjectsList)), 10913956, asyncObjectsList);
}
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDDoorObjects1Objects = Hashtable.newFrom({"Door": gdjs.Test_32SceneCode.GDDoorObjects1});
gdjs.Test_32SceneCode.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("left"), gdjs.Test_32SceneCode.GDleftObjects1);
gdjs.copyArray(runtimeScene.getObjects("right"), gdjs.Test_32SceneCode.GDrightObjects1);
{for(var i = 0, len = gdjs.Test_32SceneCode.GDleftObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDleftObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDrightObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDrightObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Strawberry"), gdjs.Test_32SceneCode.GDStrawberryObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDStrawberryObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Eater"), gdjs.Test_32SceneCode.GDEaterObjects1);
/* Reuse gdjs.Test_32SceneCode.GDStrawberryObjects1 */
gdjs.Test_32SceneCode.GDConfettiObjects1.length = 0;

{for(var i = 0, len = gdjs.Test_32SceneCode.GDStrawberryObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDStrawberryObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/pickups/apple_bite.ogg", false, 100, 1);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDConfettiObjects1Objects, (( gdjs.Test_32SceneCode.GDStrawberryObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDStrawberryObjects1[0].getPointX("")), (( gdjs.Test_32SceneCode.GDStrawberryObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDStrawberryObjects1[0].getPointY("")), "");
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDEaterObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDEaterObjects1[i].getBehavior("Text").setText("I have eaten " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
}

}


{


gdjs.Test_32SceneCode.eventsList2(runtimeScene);
}


{


gdjs.Test_32SceneCode.eventsList3(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Origin"), gdjs.Test_32SceneCode.GDOriginObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDOriginObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDPlayerObjects1 */
gdjs.Test_32SceneCode.GDPixiDustObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPixiDustObjects1Objects, (( gdjs.Test_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDPlayerObjects1[0].getCenterXInScene()), (( gdjs.Test_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDPlayerObjects1[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDPlayerObjects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Test_32SceneCode.eventsList4(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() >= 4);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Door"), gdjs.Test_32SceneCode.GDDoorObjects1);
{for(var i = 0, len = gdjs.Test_32SceneCode.GDDoorObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDDoorObjects1[i].getBehavior("Animation").setAnimationName("Open");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Door"), gdjs.Test_32SceneCode.GDDoorObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDDoorObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDDoorObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDDoorObjects1[i].getBehavior("Animation").getAnimationName() == "Open" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDDoorObjects1[k] = gdjs.Test_32SceneCode.GDDoorObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDDoorObjects1.length = k;
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "End", false);
}
}

}


};

gdjs.Test_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Test_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects3.length = 0;
gdjs.Test_32SceneCode.GDStrawberryObjects1.length = 0;
gdjs.Test_32SceneCode.GDStrawberryObjects2.length = 0;
gdjs.Test_32SceneCode.GDStrawberryObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects3.length = 0;
gdjs.Test_32SceneCode.GDOriginObjects1.length = 0;
gdjs.Test_32SceneCode.GDOriginObjects2.length = 0;
gdjs.Test_32SceneCode.GDOriginObjects3.length = 0;
gdjs.Test_32SceneCode.GDleftObjects1.length = 0;
gdjs.Test_32SceneCode.GDleftObjects2.length = 0;
gdjs.Test_32SceneCode.GDleftObjects3.length = 0;
gdjs.Test_32SceneCode.GDrightObjects1.length = 0;
gdjs.Test_32SceneCode.GDrightObjects2.length = 0;
gdjs.Test_32SceneCode.GDrightObjects3.length = 0;
gdjs.Test_32SceneCode.GDEaterObjects1.length = 0;
gdjs.Test_32SceneCode.GDEaterObjects2.length = 0;
gdjs.Test_32SceneCode.GDEaterObjects3.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects1.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects2.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects3.length = 0;
gdjs.Test_32SceneCode.GDPixiDustObjects1.length = 0;
gdjs.Test_32SceneCode.GDPixiDustObjects2.length = 0;
gdjs.Test_32SceneCode.GDPixiDustObjects3.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects3.length = 0;
gdjs.Test_32SceneCode.GDGrassObjects1.length = 0;
gdjs.Test_32SceneCode.GDGrassObjects2.length = 0;
gdjs.Test_32SceneCode.GDGrassObjects3.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects1.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects2.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects3.length = 0;

gdjs.Test_32SceneCode.eventsList5(runtimeScene);
gdjs.Test_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TLeftObjects3.length = 0;
gdjs.Test_32SceneCode.GDStrawberryObjects1.length = 0;
gdjs.Test_32SceneCode.GDStrawberryObjects2.length = 0;
gdjs.Test_32SceneCode.GDStrawberryObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TRightObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595TMiddleObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BLeftObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BMiddleObjects3.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects1.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects2.length = 0;
gdjs.Test_32SceneCode.GDWindow_9595BRightObjects3.length = 0;
gdjs.Test_32SceneCode.GDOriginObjects1.length = 0;
gdjs.Test_32SceneCode.GDOriginObjects2.length = 0;
gdjs.Test_32SceneCode.GDOriginObjects3.length = 0;
gdjs.Test_32SceneCode.GDleftObjects1.length = 0;
gdjs.Test_32SceneCode.GDleftObjects2.length = 0;
gdjs.Test_32SceneCode.GDleftObjects3.length = 0;
gdjs.Test_32SceneCode.GDrightObjects1.length = 0;
gdjs.Test_32SceneCode.GDrightObjects2.length = 0;
gdjs.Test_32SceneCode.GDrightObjects3.length = 0;
gdjs.Test_32SceneCode.GDEaterObjects1.length = 0;
gdjs.Test_32SceneCode.GDEaterObjects2.length = 0;
gdjs.Test_32SceneCode.GDEaterObjects3.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects1.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects2.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects3.length = 0;
gdjs.Test_32SceneCode.GDPixiDustObjects1.length = 0;
gdjs.Test_32SceneCode.GDPixiDustObjects2.length = 0;
gdjs.Test_32SceneCode.GDPixiDustObjects3.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects3.length = 0;
gdjs.Test_32SceneCode.GDGrassObjects1.length = 0;
gdjs.Test_32SceneCode.GDGrassObjects2.length = 0;
gdjs.Test_32SceneCode.GDGrassObjects3.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects1.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects2.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects3.length = 0;


return;

}

gdjs['Test_32SceneCode'] = gdjs.Test_32SceneCode;
