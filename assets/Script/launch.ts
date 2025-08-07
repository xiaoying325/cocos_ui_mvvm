import { VM } from "./modelView/ViewModel";


const { ccclass, property } = cc._decorator;

@ccclass
export default class launch extends cc.Component {

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {
        // 向服务器请求大厅数据,
        // 更新Hobbydata中的titile 
        //VM.get('hobby').setValue('title', "游戏大厅");

        // loader接口去加载我们的大厅UI


        //2. 我们先加载UI
        // 

        VM.get('hobby').setValue('title', "游戏大厅");
    }

    // update (dt) {}
}
