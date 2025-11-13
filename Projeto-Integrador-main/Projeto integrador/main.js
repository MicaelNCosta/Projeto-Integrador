import { InputHandler } from './input.js';
import { Background } from './layer.js';
import { Player } from './player.js';

window.addEventListener('load', () => {
    const canvas = document.getElementById('canvas1');
    const ctx = canvas.getContext('2d');
    canvas.width = 900;
    canvas.height = 500;
  
    class Game {
      constructor(width, height){
        this.width = width;
        this.height = height;
        this.groundMargin = 80;
        this.speed = 0;
        this.maxSpeed = 4;


        //obj
        this.input = new InputHandler();
        this.player = new Player(this);
        this.background = new Background(this);
      }
      update(dt){
        this.speed = this.input.keys.includes('ArrowRigth') ? this.maxSpeed : 0;
        this.background.update();
        this.player.update(this.input.keys,dt);
      }
      draw(context){
        this.background.draw(context);
        this.player.draw(context);
        
      }
    }
  
    const game = new Game(canvas.width, canvas.height);
    let lastTime = 0;
    function animate(timeStamp){
      const deltaTime = timeStamp - lastTime;
      lastTime = timeStamp;
      game.update(deltaTime);
      game.draw(ctx);
      requestAnimationFrame(animate);
    }
    animate(0);
  });