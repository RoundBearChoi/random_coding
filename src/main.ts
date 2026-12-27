import {
  Engine,
  Label,
  Font,
  Color,
  Vector,
  DisplayMode,
  FontUnit,
  TextAlign,
  BaseAlign,
} from 'excalibur';

const game = new Engine({
  width: 1280,
  height: 720,
  canvasElementId: 'game',
  displayMode: DisplayMode.Fixed,
  backgroundColor: Color.fromHex('#1a1a1a'),
});

async function start_game() {
  const hello = new Label({
    text: 'Hello World',
    pos: new Vector(400, 300),
    font: new Font({
      family: 'Arial, sans-serif',
      size: 48,
      unit: FontUnit.Px,
      textAlign: TextAlign.Center,
      baseAlign: BaseAlign.Middle,
    }),
    color: Color.White,
    anchor: new Vector(0.5, 0.5),
  });

  game.add(hello);
  await game.start();
  console.log('✅ Excalibur sandbox started');
}

start_game();
