// Encoder failures: a code and its parameters (the keys of `BarcodeText`
// and the placeholders of their messages) plus the English reason that
// `onInvalid` reports. Each encoder carries only its own messages.

import { formatMessage } from '../../internal/message.js';

export type BarcodeReason =
  | 'emptyValue' | 'asciiOnly' | 'latin1Only' | 'invalidCharacter' | 'invalidCheckDigit' | 'numericOnly' | 'digitCount' | 'capacity' | 'unencodable' | 'unknownType'
  | 'gs1Syntax' | 'aiLength' | 'aiNumeric' | 'aiCheckDigit'
  | 'code32Digits' | 'code11Characters' | 'codabarCharacters' | 'codeSet' | 'upcEDigits' | 'upcENumberSystem'
  | 'numericMode' | 'alphanumericMode' | 'versionRange' | 'versionCapacity'
  | 'asciiNumeric' | 'gs1Ascii' | 'unknownSize' | 'sizeCapacity'
  | 'numericCompaction' | 'textCompaction' | 'pdf417ErrorCorrection' | 'pdf417Columns' | 'pdf417Rows' | 'codewordCount' | 'rowHeightRatio' | 'doesNotFit' | 'gridCapacity'
  | 'gtin' | 'limitedGtin' | 'characterCount' | 'compressedField' | 'cannotEncode' | 'dataCharacterCount' | 'segmentsPerRow' | 'dotCodeColumns' | 'dotCapacity';

export interface EncodeFailure {
  readonly ok: false;
  readonly reason: string;
  /** `maskRange`: an encoder option no component has. */
  readonly code: BarcodeReason | 'maskRange';
  readonly params: Readonly<Record<string, string | number>>;
}

export const fail = (code: EncodeFailure['code'], message: string, params: EncodeFailure['params'] = {}): EncodeFailure => ({ ok: false, reason: formatMessage(message, params), code, params });
