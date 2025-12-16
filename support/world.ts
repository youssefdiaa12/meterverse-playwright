
import { setWorldConstructor } from '@cucumber/cucumber';
import { PW } from './playwright';

class MeterVerseWorld {
  pw: PW = new PW();
}

setWorldConstructor(MeterVerseWorld);

export type WorldType = MeterVerseWorld;
