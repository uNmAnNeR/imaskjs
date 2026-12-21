import IMask, { type FactoryArg, type MaskedOptions } from '../esm/index.js';

const options: FactoryArg = { mask: '000' };
const maskedOptions: MaskedOptions = { mask: '000' };
IMask.createMask(options);
export { maskedOptions };
