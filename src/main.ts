import {
  Engine,
  Label,
  Font,
  Color,
  Vector,
  DisplayMode,
} from 'excalibur';

const game = new Engine({
  width: 1280,
  height: 720,
  canvasElementId: 'game',
  displayMode: DisplayMode.Fixed,
  backgroundColor: Color.fromHex('#1a1a1a'),
});

const hello = new Label({
  text: 'Hello World',
  
  pos: new Vector(400, 300),
  
  font: new Font({
    family: 'Arial, sans-serif',
    size: 48,
    unit: 'px',
    color: Color.White,
    textAlign: 'center',
    baseAlign: 'middle',
  }),
  
  anchor: new Vector(0.5, 0.5),
});

game.add(hello);

game.start().then(() => {
  console.log('✅ Excalibur sandbox started');
});
