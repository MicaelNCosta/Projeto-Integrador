class Layer{
    constructor(game,width,heigth,speedModifiler,image){
        this.game = game;
        this.width = width;
        this.heigth = heigth;
        this.speedModifiler = speedModifiler;
        this.image = image;
        this.x = 0;
        this.y = 0;
    }
    update(){
        if(this.x <= -this.width) this.x = 0;else this.x -= this.game.speedModifiler;
    }
    draw(ctx){
        ctx.drawImage(this.image,
            this.y,
            this.width,
            this.heigth);
        ctx.drawImage(this.image,
            this.x + this.width,
            this.y,
            this.width,
            this.heigth);
    }

    }
    
    export class Background{
        constructor(game){
            this.game = game;
            this.width = 1667;
            this.heigth = 500;
            const g = id => document.getElementById(id);
            this.layers = [
                new Layer(game,this.width,this.heigth,0,g('layer1')),
                new Layer(game,this.width,this.heigth,0.2,g('layer2')),
                new Layer(game,this.width,this.heigth,0.4,g('layer3')),
                new Layer(game,this.width,this.heigth,0.8,g('layer4')),
                new Layer(game,this.width,this.heigth,1.0,g('layer5')),
            ]};

    update(){
        this.layers.forEach(l => l.update())
    }

    draw(ctx){
        this.layers.forEach(l => l.update())
    }
}