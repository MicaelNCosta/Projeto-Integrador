export class Player{
    constructor(game){
        this.game = game;
        this.width = 100;
        this.heigth = 91.3;
        this.x = 0;
        this.y = this.game.heigth - this.heigth - 80;
        this.vy = 0;
        this.weigth = 1;
        this.image = document.getElementById('player');
        this.frameX = 0;
        this.frameY = 0;
        this.maxFrame = 0;
        this.fps = 20;
        this.frameInterval = 1000/this.fps;
        this.frameTimer = 0;
        this.speed = 0;
        this.maxSpeed = 5;

    }

    onGround(){
        return this.y >= this.game.heigth - this.heigth - 80;
    }

    update(input,deltaTime){
        //mov laterais
        if(input.includes('ArrowRight')) this.speed = this.maxSpeed;
        else if(input.includes('ArrowLeft')) this.speed = this.maxSpeed;
        else this.speed = 0;
        this.x += this.speed;
        if(this.x < 0) this.x = 0;
        if(this.x > this.game.width - this.width) this.x = this.game.width - this.width;
        //mov supInf
        if(input.includes('ArrowUp') && this.onGround()) this.vy = -27;
        this.y += this.vy;
        if(!this.onGround()) this.vy +=this.weigth; else this.vy = 0;
        if(this.y > this.game.heigth - this.heigth-80) this.y = this.game.heigth - this.heigth -80;
        if(this.frameTimer > this.frameInterval){
            this.frameTimer =0;
            this.frameX = (this.frameX < this.maxFrame) ? this.frameX+1:0;
        }

    }

    draw(ctx){
        ctx.strokeStyle = '#222';
        ctx.strokeRect(this.x,this.y,this.width,this.heigth);
        ctx.drawImage(
        this.image, 
        this.frameX*this.width, 
        this.frameY*this.height, 
        this.width, 
        this.height, 
        this.x, 
        this.y, 
        this.width, 
        this.height
        );
    }
}