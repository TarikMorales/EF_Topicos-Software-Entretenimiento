import Phaser from "phaser";

export default class Floor extends Phaser.Physics.Arcade.Sprite {

    constructor(scene, x, y) {
        super(scene, x, y, "floor");

        scene.add.existing(this);
        scene.physics.add.existing(this, true);

        this.body.setSize(25, 25);
        this.body.setOffset(125, 125); 
        this.refreshBody();

        this.setImmovable(true);
        this.body.allowGravity = false;
        this.setOrigin(0.5, 1);
        this.setScale(1.1);
        this.setDepth(10);

        const hitboxHeight = 70;
        const hitboxWidth = this.width * 1.1;
    }
}
