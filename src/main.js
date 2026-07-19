const gameConfig = {
  type: Phaser.AUTO,
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  parent: "game-container",
  pixelArt: false,
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: PLAYER.gravityY },
      debug: false,
    },
  },
  scene: [BootScene, MenuScene, Level1Scene, Level2Scene, Level3Scene, Level4Scene, Level5Scene, EndScene],
};

new Phaser.Game(gameConfig);
