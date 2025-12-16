
import { After, Before, setDefaultTimeout } from '@cucumber/cucumber';
import type { WorldType } from './world';

setDefaultTimeout(60_000);


// Before(async function (this: WorldType) {
//   await this.pw.open();

// });

After(async function (this: WorldType) {
  await this.pw.close();
});
