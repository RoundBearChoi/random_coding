import {
  Label,
  Font,
  Color,
  Vector,
  DisplayMode,
  FontUnit,
  TextAlign,
  BaseAlign,
} from 'excalibur';

class HelloText {
  private label: Label;

  constructor(
    text: string,
    private some_value_0: number,
    private some_value_1: number,
  ) {
    this.label = new Label();
  }

  some_func() {
    console.log("here's some func");
  }
}
